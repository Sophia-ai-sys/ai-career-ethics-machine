"""
오프라인 단일 HTML 번들러
ai-career-ethics-machine/index.html 이 참조하는 로컬 CSS와 JS를 모두 인라인하여
dist-offline/index.html (인터넷·설치 불필요 단일 배포본)을 생성합니다.
"""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
INDEX_HTML = ROOT / "index.html"
OUT_DIR = ROOT / "dist-offline"
OUT_HTML = OUT_DIR / "index.html"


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
        # </script> 문자열이 내부에 있으면 안전하게 이스케이프
        js_content = js_content.replace("</script>", "<\\/script>")
        return f"<script>\n/* Inlined from {rel_path} */\n{js_content}\n</script>"

    html = re.sub(
        r'<script\s+src="([^"]+)"></script>',
        inline_js,
        html,
    )

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    OUT_HTML.write_text(html, encoding="utf-8")
    return OUT_HTML


if __name__ == "__main__":
    out = build_offline()
    size_kb = out.stat().st_size / 1024
    print(f"Built offline bundle: {out} ({size_kb:.1f} KB)")
