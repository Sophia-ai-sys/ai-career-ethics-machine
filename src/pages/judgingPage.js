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
        dom.icon('compass', 36, 'spin-gear') +
        '<span>다음 상황을 불러오는 중...</span>' +
        '</div>'
      );
    }

    const leftSummaryOpen = state.summaryOpen.A;
    const rightSummaryOpen = state.summaryOpen.B;

    const coreLen = App.getScenarios(level, 'core5').length;
    const workLen = App.getScenarios(level, 'workplace10').length;
    const allLen = App.getScenarios(level, 'all').length;

    const packTabsHtml =
      '<div class="pack-tabs" role="tablist" aria-label="딜레마 세트 선택">' +
      [
        {
          id: 'core5',
          label:
            level === 'elementary'
              ? '초등 핵심 ' + coreLen + '문항'
              : '중등 미래직업 ' + coreLen + '문항',
        },
        { id: 'workplace10', label: '직업 현장 ' + workLen + '문항' },
        { id: 'all', label: '전체 ' + allLen + '문항' },
      ]
        .map(function (p) {
          return (
            '<button type="button" role="tab" class="pack-tab ' +
            (state.scenarioPack === p.id ? 'active' : '') +
            '" data-set-pack="' +
            p.id +
            '" aria-selected="' +
            (state.scenarioPack === p.id ? 'true' : 'false') +
            '">' +
            dom.esc(p.label) +
            '</button>'
          );
        })
        .join('') +
      '</div>';

    const thinkingHtml =
      scenario.thinkingPoints && scenario.thinkingPoints.length > 0
        ? '<div class="thinking-points-bar">' +
          '  <span class="thinking-label">' +
          dom.icon('sparkles', 14) +
          ' 생각할 점</span>' +
          scenario.thinkingPoints
            .map(function (pt) {
              return '<span class="thinking-chip">' + dom.esc(pt) + '</span>';
            })
            .join('') +
          '</div>'
        : '';

    const debateHtml =
      scenario.debateOptions && scenario.debateOptions.length > 0
        ? '<div class="debate-bar">' +
          '  <span class="debate-label">' +
          dom.icon('messageSquare', 14) +
          ' 선택 토의 관점</span>' +
          scenario.debateOptions
            .map(function (opt, i) {
              return (
                '<span class="debate-chip">' +
                (i + 1) +
                '. ' +
                dom.esc(opt) +
                '</span>'
              );
            })
            .join('') +
          '</div>'
        : '';

    return (
      '<section aria-label="직업윤리 딜레마 판단">' +
      packTabsHtml +
      '  <div class="judging-topbar">' +
      '    <div class="job-meta">' +
      '      <span class="job-pill">' +
      dom.esc(scenario.locationTag) +
      ' · ' +
      dom.esc(scenario.jobTitle) +
      '</span>' +
      '      <span class="principle-pill">' +
      dom.esc(scenario.principleCategory) +
      '</span>' +
      '    </div>' +
      '    <div class="judging-controls">' +
      '      <label class="mode-switch" title="켜면 선택 후 이유를 기록하고 토론 질문을 확인합니다">' +
      '        <input type="checkbox" data-toggle-reflect ' +
      (state.reflectionMode ? 'checked' : '') +
      ' />' +
      '        <span>수업·이유 기록 모드</span>' +
      '      </label>' +
      '      <span class="progress-counter">' +
      (idx + 1) +
      ' / ' +
      total +
      '</span>' +
      '    </div>' +
      '  </div>' +
      '  <div class="progress-bar" role="progressbar" aria-valuenow="' +
      pct +
      '" aria-valuemin="0" aria-valuemax="100">' +
      '    <div class="progress-fill" style="width:' +
      pct +
      '%"></div>' +
      '  </div>' +
      '  <div class="judging-prompt-box">' +
      '    <h1 class="judging-prompt">' +
      dom.esc(scenario.prompt[level]) +
      '</h1>' +
      '    <p class="judging-story">' +
      dom.esc(scenario.contextStory[level]) +
      '</p>' +
      thinkingHtml +
      debateHtml +
      '  </div>' +
      // 모럴 머신형 4열 스테이지 (좌측 요약 | 선택 A | 선택 B | 우측 요약)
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
      (state.reflectionMode
        ? App.dilemmaCard.renderReflectionPanel(scenario, decision, level)
        : '') +
      '  <div class="judging-footer-actions">' +
      '    <div class="action-group">' +
      '      <button type="button" class="btn btn-outline" data-prev-scenario ' +
      (idx === 0 ? 'disabled' : '') +
      '>' +
      dom.icon('chevronLeft', 16) +
      ' 이전 상황</button>' +
      '      <button type="button" class="btn btn-subtle" data-skip-scenario>이 상황 건너뛰기</button>' +
      '    </div>' +
      '    <div class="action-group">' +
      '      <button type="button" class="btn btn-primary" data-next-scenario ' +
      (!decision.choice ? 'disabled' : '') +
      '>' +
      (idx === total - 1 ? '결과 스펙트럼 보기' : '다음 상황') +
      ' ' +
      dom.icon('chevronRight', 16) +
      '</button>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  }

  App.judgingPage = {
    renderJudgingPage: renderJudgingPage,
  };
})(window);
