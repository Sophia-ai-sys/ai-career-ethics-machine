(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderHighlightCards(highlights) {
    const dom = App.dom;
    if (!highlights || !highlights.strongest) {
      return (
        '<div class="disclaimer-banner">' +
        dom.icon('info', 20) +
        '<span>아직 선택한 딜레마가 없습니다. 딜레마 체험에서 1개 이상 선택하면 내 가치 나침반이 표시됩니다.</span>' +
        '</div>'
      );
    }

    const s = highlights.strongest;
    const d = highlights.mostDeliberated;

    return (
      '<section class="highlights-grid" aria-label="핵심 판단 가치 요약">' +
      '  <article class="highlight-card">' +
      '    <div class="highlight-kicker">가장 단단히 지킨 직업윤리 가치</div>' +
      '    <div class="highlight-emblem">' +
      dom.icon(s.sideIcon, 34) +
      '    </div>' +
      '    <h2 class="highlight-title">' +
      dom.esc(s.sideLabel) +
      '</h2>' +
      '    <p class="highlight-desc">' +
      dom.esc(s.summary) +
      '</p>' +
      '  </article>' +
      '  <article class="highlight-card secondary">' +
      '    <div class="highlight-kicker">' +
      (d && d.mixed ? '가장 치열하게 균형을 고민한 영역' : '다른 가치를 위해 가장 많이 절충한 영역') +
      '</div>' +
      '    <div class="highlight-emblem">' +
      dom.icon(d ? d.sideIcon : 'scale', 34) +
      '    </div>' +
      '    <h2 class="highlight-title">' +
      dom.esc(d ? d.sideLabel : '-') +
      '</h2>' +
      '    <p class="highlight-desc">' +
      dom.esc(d ? d.summary : '') +
      '</p>' +
      '  </article>' +
      '</section>'
    );
  }

  /**
   * 모럴 머신 가로형 스펙트럼 슬라이더 SVG (파란 마커 '나' vs 주황 마커 '참고 분포')
   */
  function renderSingleAxisSvg(result) {
    const trackLeft = 36;
    const trackRight = 564;
    const trackW = trackRight - trackLeft;
    const centerX = trackLeft + trackW / 2;

    function scoreToX(val) {
      const clamped = Math.max(-100, Math.min(100, val));
      return trackLeft + ((clamped + 100) / 200) * trackW;
    }

    const refX = scoreToX(result.axis.benchmark);
    const hasMe = result.score !== null;
    const meX = hasMe ? scoreToX(result.score) : centerX;

    // 마커 라벨 겹침 방지: 나(위쪽), 참고 분포(아래쪽)
    const meFill = '#2563EB';
    const refFill = '#F59E0B';

    return (
      '<svg viewBox="0 0 600 84" class="spectrum-svg" role="img" aria-label="' +
      App.dom.esc(result.axis.title) +
      ' 스펙트럼">' +
      // 트랙 배경
      '<rect x="' +
      trackLeft +
      '" y="36" width="' +
      trackW +
      '" height="12" rx="6" fill="#E2E8F0"/>' +
      // 중앙 기준선에서 내 위치까지 색 채우기
      (hasMe
        ? '<rect x="' +
          Math.min(centerX, meX) +
          '" y="36" width="' +
          Math.max(4, Math.abs(meX - centerX)) +
          '" height="12" rx="6" fill="' +
          meFill +
          '" fill-opacity="0.24"/>'
        : '') +
      // 눈금선 (좌, 중앙, 우)
      '<line x1="' +
      centerX +
      '" y1="28" x2="' +
      centerX +
      '" y2="56" stroke="#64748B" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<line x1="' +
      trackLeft +
      '" y1="33" x2="' +
      trackLeft +
      '" y2="51" stroke="#94A3B8" stroke-width="2"/>' +
      '<line x1="' +
      trackRight +
      '" y1="33" x2="' +
      trackRight +
      '" y2="51" stroke="#94A3B8" stroke-width="2"/>' +
      // 참고 분포 마커 (아래쪽 주황)
      '<circle cx="' +
      refX +
      '" cy="42" r="7.5" fill="' +
      refFill +
      '" stroke="#FFFFFF" stroke-width="2"/>' +
      '<text x="' +
      refX +
      '" y="74" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">참고 분포</text>' +
      // 나의 마커 (위쪽 파랑)
      (hasMe
        ? '<line x1="' +
          meX +
          '" y1="22" x2="' +
          meX +
          '" y2="42" stroke="' +
          meFill +
          '" stroke-width="2"/>' +
          '<circle cx="' +
          meX +
          '" cy="42" r="9.5" fill="' +
          meFill +
          '" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<rect x="' +
          (meX - 20) +
          '" y="4" width="40" height="18" rx="9" fill="' +
          meFill +
          '"/>' +
          '<text x="' +
          meX +
          '" y="17" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800">나</text>'
        : '<rect x="' +
          (centerX - 46) +
          '" y="4" width="92" height="19" rx="9" fill="#94A3B8"/>' +
          '<text x="' +
          centerX +
          '" y="17.5" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">판단 보류</text>') +
      '</svg>'
    );
  }

  function renderSpectrumSection(axisResults, level) {
    const dom = App.dom;
    const cardsHtml = axisResults
      .map(function (r) {
        return (
          '<article class="spectrum-card">' +
          '  <div class="spectrum-card-top">' +
          '    <h3>' +
          dom.esc(r.axis.title) +
          '</h3>' +
          '    <span class="principle-pill">' +
          dom.esc(r.axis.principle) +
          '</span>' +
          '  </div>' +
          '  <div class="spectrum-poles">' +
          '    <span class="pole-item">' +
          dom.icon(r.axis.leftIcon, 16) +
          ' ' +
          dom.esc(r.axis.leftLabel) +
          '</span>' +
          '    <span class="pole-item">' +
          dom.esc(r.axis.rightLabel) +
          ' ' +
          dom.icon(r.axis.rightIcon, 16) +
          '</span>' +
          '  </div>' +
          '  <div class="spectrum-svg-wrap">' +
          renderSingleAxisSvg(r) +
          '  </div>' +
          '  <p class="spectrum-comment">' +
          dom.esc(App.scoring.describeAxisPosition(r, level)) +
          '</p>' +
          '</article>'
        );
      })
      .join('');

    return (
      '<section aria-label="6대 AI 직업윤리 스펙트럼">' +
      '  <div class="spectrum-legend">' +
      '    <span><span class="legend-dot legend-me"></span>나 (나의 선택 경향)</span>' +
      '    <span><span class="legend-dot legend-ref"></span>참고 분포 (수업 토론 기준선 · 정답 아님)</span>' +
      '  </div>' +
      '  <div class="spectrum-list">' +
      cardsHtml +
      '  </div>' +
      '</section>'
    );
  }

  App.spectrumChart = {
    renderHighlightCards: renderHighlightCards,
    renderSpectrumSection: renderSpectrumSection,
  };
})(window);
