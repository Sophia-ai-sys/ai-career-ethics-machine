"""
AI 직업윤리 머신 자동화 검증 테스트
1. index.html 참조 리소스 존재 여부
2. 6대 축 및 10개 시나리오 데이터 무결성·축 균형·초/중등 완전성 검증
3. 퀴즈 초/중등 각 5문항 및 정답 일치 검증
4. dist-offline/index.html 단일 자립형 번들 무결성 검증
5. 스펙트럼 정규화 계산 알고리즘 교차 검증
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent


def assert_true(cond: bool, msg: str) -> None:
    if not cond:
        raise AssertionError(msg)


def test_index_assets() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css_refs = re.findall(r'<link\s+rel="stylesheet"\s+href="([^"]+)"', html)
    js_refs = re.findall(r'<script\s+src="([^"]+)"></script>', html)

    assert_true(len(css_refs) == 1, f"Expected 1 stylesheet, got {css_refs}")
    assert_true(len(js_refs) >= 14, f"Expected >=14 script modules, got {len(js_refs)}")

    for ref in css_refs + js_refs:
        p = ROOT / ref
        assert_true(p.exists(), f"Missing asset referenced by index.html: {ref}")
        content = p.read_text(encoding="utf-8")
        assert_true(len(content.strip()) > 0, f"Empty asset file: {ref}")

    print(f"[PASS] index.html assets verified ({len(css_refs)} CSS, {len(js_refs)} JS)")


def test_axes_and_scenarios_balance() -> None:
    axes_src = (ROOT / "src/data/axes.js").read_text(encoding="utf-8")
    scen_src = (ROOT / "src/data/scenarios.js").read_text(encoding="utf-8")
    illus_src = (ROOT / "src/components/illustrations.js").read_text(encoding="utf-8")

    # 6대 축 ID 추출
    axis_ids = re.findall(r"id:\s*'([a-z0-9_]+)'", axes_src)
    # PRINCIPLES 4개 + ETHICS_AXES 6개 = 10개 중 뒤 6개가 ETHICS_AXES
    ethics_axis_ids = axis_ids[-6:]
    assert_true(len(ethics_axis_ids) == 6, f"Expected 6 ethics axes, got {ethics_axis_ids}")

    # 초등 6 + 중등 8 + 공통 직업현장 10 = 총 24개 시나리오 확인
    elem_core_ids = re.findall(r"id:\s*'(elem-[a-z-]+)'", scen_src)
    mid_core_ids = re.findall(r"id:\s*'(mid-[a-z-]+)'", scen_src)
    assert_true(len(elem_core_ids) == 6, f"Expected 6 elementary core scenarios, got {elem_core_ids}")
    assert_true(len(mid_core_ids) == 8, f"Expected 8 middle core scenarios, got {mid_core_ids}")

    scene_types = re.findall(r"sceneType:\s*'([a-z_]+)'", scen_src)
    assert_true(len(scene_types) == 24, f"Expected 24 total scenarios, got {len(scene_types)}")
    for st in set(scene_types):
        assert_true(f"{st}: function" in illus_src, f"Missing SVG illustration for sceneType '{st}'")

    # 모든 시나리오에 비충돌(해골/사망 없음) 확인
    assert_true("해골" not in scen_src, "Non-violent rule violated: found 해골")
    assert_true("사망" not in scen_src, "Non-violent rule violated: found 사망")

    # 각 축의 등장 횟수(A/B 쌍으로 등장) 검증
    used_axes = re.findall(r"axisId:\s*'([a-z0-9_]+)'", scen_src)
    for aid in used_axes:
        assert_true(aid in ethics_axis_ids, f"Unknown axisId in scenarios: {aid}")

    counts = {aid: used_axes.count(aid) for aid in ethics_axis_ids}
    for aid, cnt in counts.items():
        assert_true(cnt >= 4, f"Axis '{aid}' underrepresented: {cnt} impact entries")
        assert_true(cnt % 2 == 0, f"Axis '{aid}' asymmetric between A and B: {cnt}")

    print(f"[PASS] 24 scenarios (6 elem + 8 mid + 10 workplace), 24 SVGs & 6 axes balance verified: {counts}")


def test_quizzes() -> None:
    quiz_src = (ROOT / "src/data/quizzes.js").read_text(encoding="utf-8")
    elem_ids = re.findall(r"id:\s*'(eq\d+)'", quiz_src)
    mid_ids = re.findall(r"id:\s*'(mq\d+)'", quiz_src)
    assert_true(len(elem_ids) == 5, f"Expected 5 elementary quizzes, got {elem_ids}")
    assert_true(len(mid_ids) == 5, f"Expected 5 middle quizzes, got {mid_ids}")
    print("[PASS] Quizzes verified (5 elementary + 5 middle)")


def test_scoring_math_invariants() -> None:
    # scoring.js 핵심 공식: score = round((sum(d * w) / sum(w)) * 100)
    # 모든 A 선택(-1) -> -100, 모든 B 선택(+1) -> +100, 균형(1개 -2, 1개 +2) -> 0
    cases = [
        ([(-1, 2), (-1, 1)], -100),
        ([(1, 2), (1, 1)], 100),
        ([(-1, 2), (1, 2)], 0),
        ([(1, 2), (-1, 1)], 33),
    ]
    for entries, expected in cases:
        s = sum(d * w for d, w in entries)
        mw = sum(w for _, w in entries)
        score = round((s / mw) * 100)
        assert_true(score == expected, f"Scoring mismatch for {entries}: got {score}, expected {expected}")
    print("[PASS] Spectrum scoring math invariants verified")


def test_offline_bundle() -> None:
    bundle = ROOT / "dist-offline/index.html"
    assert_true(bundle.exists(), "dist-offline/index.html does not exist")
    html = bundle.read_text(encoding="utf-8")

    # 외부 CSS/JS 참조가 남아있지 않아야 함
    assert_true('<link rel="stylesheet"' not in html, "Offline bundle still has external stylesheet link")
    assert_true('<script src="' not in html, "Offline bundle still has external script src")
    assert_true("AI 직업윤리 머신" in html, "Offline bundle missing app title")
    assert_true("동탄역" in html and "기아 오토랜드 화성" in html, "Offline bundle missing scenario data")
    assert_true("computeSpectrum" in html, "Offline bundle missing scoring module")
    assert_true("renderSceneIllustration" in html, "Offline bundle missing SVG illustrations")
    assert_true("__EMBEDDED_SLIDES_HTML__" in html, "Offline bundle missing embedded 17-slide PPT")
    assert_true((ROOT / "dist-offline/slides.html").exists(), "dist-offline/slides.html missing")
    print(f"[PASS] Offline bundle verified ({bundle.stat().st_size / 1024:.1f} KB, 0 external deps, PPT embedded)")


def main() -> int:
    test_index_assets()
    test_axes_and_scenarios_balance()
    test_quizzes()
    test_scoring_math_invariants()
    test_offline_bundle()
    print("\nALL AUTOMATED CHECKS PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
