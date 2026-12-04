"""
오프라인 단일 HTML 번들러
ai-career-ethics-machine/index.html 이 참조하는 로컬 CSS·JS와
17장 수업 프레젠테이션(slides.html)까지 모두 인라인하여
dist-offline/index.html (인터넷·설치 불필요 1개 파일 배포본)을 생성합니다.
"""

from pathlib import Path
import json
import re
import shutil

ROOT = Path(__file__).resolve().parent.parent
INDEX_HTML = ROOT / "index.html"
SLIDES_HTML = ROOT / "slides.html"
OUT_DIR = ROOT / "dist-offline"
OUT_HTML = OUT_DIR / "index.html"
OUT_SLIDES = OUT_DIR / "slides.html"

EMBED_PPT_RUNTIME = """
<script>
/* Offline Embedded 17-Slide PPT Viewer */
(function () {
  'use strict';
  var overlay = null;

  function closePpt() {
    if (overlay) {
      overlay.remove();
      overlay = null;
      document.body.style.overflow = '';
    }
  }

  function openPpt() {
    if (overlay || !window.__EMBEDDED_SLIDES_HTML__) return;
    overlay = document.createElement('div');
    overlay.id = 'embedded-ppt-overlay';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:9999;background:#0b1120;display:flex;flex-direction:column;';
    var frame = document.createElement('iframe');
    frame.title = '디지털 시민성 & AI 직업 윤리 수업 PPT';
    frame.style.cssText = 'width:100%;height:100%;border:0;';
    frame.setAttribute('allowfullscreen', '');
    frame.srcdoc = window.__EMBEDDED_SLIDES_HTML__;
    overlay.appendChild(frame);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    frame.addEventListener('load', function () {
      try { frame.contentWindow.focus(); } catch (e) {}
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href="slides.html"]') : null;
    if (!link) return;
    e.preventDefault();
    openPpt();
  });

  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'CLOSE_EMBEDDED_PPT') {
      closePpt();
    }
  });
})();
</script>
"""


def build_offline() -> Path:
    html = INDEX_HTML.read_text(encoding="utf-8")

    # 1) <link rel="stylesheet" href="src/..." /> 인라인 치환
    def inline_css(match: re.Match) -> str:
        rel_path = match.group(1)
        css_path = ROOT / rel_path
        css_content = css_path.read_text(encoding="utf-8")
        return f"<style>\n/* Inlined from {rel_path} */\n{css_content}\n</style>"

    html = re.sub(
        r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',
        inline_css,
        html,
    )

    # 2) <script src="src/..."></script> 인라인 치환
    def inline_js(match: re.Match) -> str:
        rel_path = match.group(1)
        js_path = ROOT / rel_path
        js_content = js_path.read_text(encoding="utf-8")
        js_content = js_content.replace("</script>", "<\\/script>")
        return f"<script>\n/* Inlined from {rel_path} */\n{js_content}\n</script>"

    html = re.sub(
        r'<script\s+src="([^"]+)"></script>',
        inline_js,
        html,
    )

    # 3) slides.html 전체를 JSON 문자열로 내장해 단일 파일에서도 '수업 PPT' 즉시 실행
    if SLIDES_HTML.exists():
        slides_src = SLIDES_HTML.read_text(encoding="utf-8")
        encoded = json.dumps(slides_src, ensure_ascii=False).replace("</", "<\\/")
        embed_block = (
            f"<script>\nwindow.__EMBEDDED_SLIDES_HTML__ = {encoded};\n</script>"
            + EMBED_PPT_RUNTIME
        )
        html = html.replace("</body>", embed_block + "\n</body>")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    OUT_HTML.write_text(html, encoding="utf-8")

    # dist-offline/slides.html 도 함께 배치해 직접 URL 접속도 보장
    if SLIDES_HTML.exists():
        shutil.copyfile(SLIDES_HTML, OUT_SLIDES)

    return OUT_HTML


if __name__ == "__main__":
    out = build_offline()
    size_kb = out.stat().st_size / 1024
    print(f"Built offline bundle (with embedded PPT): {out} ({size_kb:.1f} KB)")
