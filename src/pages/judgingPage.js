(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderJudgingPage(state) {
    const dom = App.dom;
    const scenarios = App.getScenarios(state.level, state.scenarioPack);
    const total = scenarios.length;
    const idx = Math.min(state.currentIndex, total - 1);
    const scenario = scenarios[idx];
    const level = state.level;
    const decision = state.decisions[scenario.id] || {
      choice: null,
      selectedReasons: [],
      memo: '',
    };

    const pct = Math.round(((idx + 1) / total) * 100);

    if (state.isTransitioning) {
      return (
        '<div class="transition-overlay">' +
        dom.icon('compass', 32, 'spin-gear') +
        '<span>다음 상황을 불러오는 중...</span>' +
        '</div>'
      );
    }

    const leftSummaryOpen = state.summaryOpen.A;
    const rightSummaryOpen = state.summaryOpen.B;
    const coreLen = App.getScenarios(level, 'core5').length;
    const workLen = App.getScenarios(level, 'workplace10').length;
    const allLen = App.getScenarios(level, 'all').length;

    const packSelectHtml =
      '<select class="pack-select" data-pack-select aria-label="딜레마 세트 선택">' +
      '  <option value="core5" ' +
      (state.scenarioPack === 'core5' ? 'selected' : '') +
      '>' +
      (level === 'elementary'
        ? '초등 핵심 ' + coreLen + '문항'
        : '중등 미래직업 ' + coreLen + '문항') +
      '</option>' +
      '  <option value="workplace10" ' +
      (state.scenarioPack === 'workplace10' ? 'selected' : '') +
      '>직업 현장 ' +
      workLen +
      '문항</option>' +
      '  <option value="all" ' +
      (state.scenarioPack === 'all' ? 'selected' : '') +
      '>전체 ' +
      allLen +
      '문항</option>' +
      '</select>';

    return (
      '<section class="judging-clean" aria-label="직업윤리 딜레마 판단">' +
      // 1줄 통합 상단 메타 바
      '  <div class="judging-compact-bar">' +
      '    <div class="judging-bar-left">' +
      packSelectHtml +
      '      <span class="job-meta-text">' +
      dom.esc(scenario.jobTitle) +
      '</span>' +
      '    </div>' +
      '    <span class="progress-counter-clean">' +
      (idx + 1) +
      ' / ' +
      total +
      '</span>' +
      '  </div>' +
      '  <div class="progress-bar-slim" role="progressbar" aria-valuenow="' +
      pct +
      '" aria-valuemin="0" aria-valuemax="100">' +
      '    <div class="progress-fill" style="width:' +
      pct +
      '%"></div>' +
      '  </div>' +
      // 핵심 질문 + 간결한 상황 설명
      '  <div class="judging-prompt-clean">' +
      '    <h1 class="judging-prompt">' +
      dom.esc(scenario.prompt[level]) +
      '</h1>' +
      '    <p class="judging-story-clean">' +
      dom.esc(scenario.contextStory[level]) +
      '</p>' +
      '  </div>' +
      // 좌/우 2단 핵심 카드 스테이지 (+ 선택 시에만 열리는 Sticky 요약 패널)
      '  <div class="dilemma-stage">' +
      '    <div class="desktop-summary-slot ' +
      (leftSummaryOpen ? 'has-open' : '') +
      '">' +
      App.dilemmaCard.renderSummaryPanel(
        scenario.optionA,
        'A',
        level,
        leftSummaryOpen
      ) +
      '    </div>' +
      '    <div class="choices-pair">' +
      App.dilemmaCard.renderChoiceCard(
        scenario,
        scenario.optionA,
        'A',
        level,
        decision.choice,
        leftSummaryOpen
      ) +
      App.dilemmaCard.renderChoiceCard(
        scenario,
        scenario.optionB,
        'B',
        level,
        decision.choice,
        rightSummaryOpen
      ) +
      '    </div>' +
      '    <div class="desktop-summary-slot ' +
      (rightSummaryOpen ? 'has-open' : '') +
      '">' +
      App.dilemmaCard.renderSummaryPanel(
        scenario.optionB,
        'B',
        level,
        rightSummaryOpen
      ) +
      '    </div>' +
      '  </div>' +
      // 1줄 하단 컨트롤 바 (이전 · 건너뛰기 | 토론·메모 토글 · 다음 상황)
      '  <div class="judging-footer-actions">' +
      '    <div class="action-group">' +
      '      <button type="button" class="btn btn-outline btn-sm" data-prev-scenario ' +
      (idx === 0 ? 'disabled' : '') +
      '>' +
      dom.icon('chevronLeft', 15) +
      ' 이전</button>' +
      '      <button type="button" class="btn btn-subtle btn-sm" data-skip-scenario>건너뛰기</button>' +
      '    </div>' +
      '    <div class="action-group">' +
      '      <button type="button" class="btn btn-outline btn-sm ' +
      (state.discussOpen ? 'btn-active-outline' : '') +
      '" data-toggle-discuss>' +
      dom.icon('messageSquare', 15) +
      (state.discussOpen ? ' 토론·메모 닫기' : ' 토론·메모') +
      '</button>' +
      '      <button type="button" class="btn btn-primary" data-next-scenario ' +
      (!decision.choice ? 'disabled' : '') +
      '>' +
      (idx === total - 1 ? '결과 보기' : '다음 상황') +
      ' ' +
      dom.icon('chevronRight', 16) +
      '</button>' +
      '    </div>' +
      '  </div>' +
      App.dilemmaCard.renderDiscussDrawer(
        scenario,
        decision,
        level,
        state.discussOpen
      ) +
      '</section>'
    );
  }

  App.judgingPage = {
    renderJudgingPage: renderJudgingPage,
  };
})(window);
