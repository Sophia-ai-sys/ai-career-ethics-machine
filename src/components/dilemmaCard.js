(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 간결한 결과 요약 패널 (요약 보기 클릭 시에만 표시)
   */
  function renderSummaryPanel(opt, side, level, isOpen) {
    const dom = App.dom;
    const s = opt.summary;
    const stakeholders = s.affectedStakeholders
      .map(function (item) {
        return '<li>' + dom.esc(item) + '</li>';
      })
      .join('');

    return (
      '<aside class="summary-panel summary-' +
      side.toLowerCase() +
      (isOpen ? ' open' : '') +
      '" aria-label="선택 ' +
      side +
      ' 요약">' +
      '  <div class="summary-label">선택 ' +
      side +
      ' 핵심 영향</div>' +
      '  <ul class="summary-list">' +
      stakeholders +
      '  </ul>' +
      '  <div class="summary-note">' +
      dom.icon('info', 14) +
      '    <span>' +
      dom.esc(s.principleNote[level]) +
      '</span>' +
      '  </div>' +
      '</aside>'
    );
  }

  /**
   * 핵심만 담은 깔끔한 A/B 선택 카드 (중복 배지·장황한 상태 문구 제거)
   */
  function renderChoiceCard(scenario, opt, side, level, selectedChoice, summaryOpen) {
    const dom = App.dom;
    const isSelected = selectedChoice === side;

    return (
      '<div class="choice-column">' +
      '  <button type="button" class="choice-card ' +
      (isSelected ? 'selected' : '') +
      ' side-' +
      side.toLowerCase() +
      '" data-select-choice="' +
      side +
      '" aria-pressed="' +
      (isSelected ? 'true' : 'false') +
      '">' +
      '    <div class="choice-card-head">' +
      '      <span class="choice-badge">선택 ' +
      side +
      '</span>' +
      (isSelected
        ? '<span class="choice-status">' + dom.icon('checkCircle', 16) + ' 선택됨</span>'
        : '') +
      '    </div>' +
      '    <div class="choice-visual">' +
      App.illustrations.renderSceneIllustration(scenario.sceneType, side) +
      '    </div>' +
      '    <div class="choice-body">' +
      '      <h3 class="choice-title">' +
      dom.esc(opt.actionTitle[level]) +
      '</h3>' +
      '      <p class="choice-result">' +
      dom.esc(opt.shortResult[level]) +
      '</p>' +
      '    </div>' +
      '  </button>' +
      '  <div class="summary-toggle-wrap">' +
      '    <button type="button" class="btn-summary-toggle ' +
      (summaryOpen ? 'is-open' : '') +
      '" data-toggle-summary="' +
      side +
      '">' +
      (summaryOpen ? dom.icon('eyeOff', 14) + ' 요약 닫기' : dom.icon('eye', 14) + ' 요약 보기') +
      '    </button>' +
      '  </div>' +
      '  <div class="summary-mobile-slot">' +
      renderSummaryPanel(opt, side, level, summaryOpen) +
      '  </div>' +
      '</div>'
    );
  }

  /**
   * 선택적 접기/펼치기 토론·메모 서랍 (기본은 접혀 있어 한눈에 집중)
   */
  function renderDiscussDrawer(scenario, decision, level, isOpen) {
    if (!isOpen) return '';
    const dom = App.dom;
    const memo = (decision && decision.memo) || '';

    const thinkingHtml =
      scenario.thinkingPoints && scenario.thinkingPoints.length > 0
        ? '<div class="drawer-tags">' +
          '<span class="drawer-tag-label">생각할 점</span>' +
          scenario.thinkingPoints
            .map(function (pt) {
              return '<span class="thinking-chip">' + dom.esc(pt) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    const debateHtml =
      scenario.debateOptions && scenario.debateOptions.length > 0
        ? '<div class="drawer-tags">' +
          '<span class="drawer-tag-label">선택 토의</span>' +
          scenario.debateOptions
            .map(function (opt, i) {
              return '<span class="debate-chip">' + (i + 1) + '. ' + dom.esc(opt) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    return (
      '<section class="discuss-drawer" id="discuss-drawer" aria-label="토론 질문 및 한 줄 메모">' +
      '  <div class="drawer-row">' +
      '    <div class="drawer-q">' +
      '      <div class="discuss-label">' +
      dom.icon('messageSquare', 14) +
      ' 함께 이야기할 질문</div>' +
      '      <p>' +
      dom.esc(scenario.discussionQuestion[level]) +
      '</p>' +
      thinkingHtml +
      debateHtml +
      '    </div>' +
      '    <div class="drawer-memo">' +
      '      <label for="reflection-memo">나의 한 줄 이유 <span class="muted">(선택 · 개인정보 금지)</span></label>' +
      '      <textarea id="reflection-memo" rows="2" maxlength="300" placeholder="' +
      (level === 'elementary'
        ? '이 선택을 고른 이유를 짧게 적어 보세요.'
        : '판단의 핵심 근거를 한 줄로 정리해 보세요.') +
      '">' +
      dom.esc(memo) +
      '</textarea>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  }

  App.dilemmaCard = {
    renderSummaryPanel: renderSummaryPanel,
    renderChoiceCard: renderChoiceCard,
    renderDiscussDrawer: renderDiscussDrawer,
  };
})(window);
