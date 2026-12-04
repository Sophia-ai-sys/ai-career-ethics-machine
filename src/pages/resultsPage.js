(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderResultsPage(state) {
    const dom = App.dom;
    const isShared = Boolean(state.sharedResult);
    const level = isShared ? state.sharedResult.level : state.level;

    let axisResults;
    let doneCount;
    let totalCount;

    const activeScenarios = App.getScenarios(state.level, state.scenarioPack);

    if (isShared) {
      totalCount = state.sharedResult.totalCount;
      doneCount = state.sharedResult.doneCount;
      axisResults = App.ETHICS_AXES.map(function (axis, i) {
        const s = state.sharedResult.scores[i];
        return {
          axisId: axis.id,
          axis: axis,
          score: s === undefined ? null : s,
          answeredCount: s === null || s === undefined ? 0 : 1,
          skippedCount: 0,
          leftHits: s !== null && s < 0 ? 1 : 0,
          rightHits: s !== null && s > 0 ? 1 : 0,
        };
      });
    } else {
      axisResults = App.scoring.computeSpectrum(
        activeScenarios,
        state.decisions,
        App.ETHICS_AXES
      );
      totalCount = activeScenarios.length;
      doneCount = activeScenarios.filter(function (sc) {
        const d = state.decisions[sc.id];
        return d && (d.choice === 'A' || d.choice === 'B');
      }).length;
    }

    const highlights = App.scoring.computeHighlights(axisResults, level);

    const actionBarHtml =
      '<div class="results-action-bar no-print">' +
      '  <button type="button" class="btn btn-coral" data-restart-judging>' +
      dom.icon('rotateCcw', 16) +
      ' 다시하기</button>' +
      '  <button type="button" class="btn btn-primary" data-print-report>' +
      dom.icon('printer', 16) +
      ' 결과·약속카드 인쇄 / PDF</button>' +
      (!isShared
        ? '  <button type="button" class="btn btn-navy" data-download-txt>' +
          dom.icon('download', 16) +
          ' 기록 저장 (.txt)</button>' +
          '  <button type="button" class="btn btn-outline" data-copy-result-link>' +
          dom.icon('share', 16) +
          ' 요약 링크 복사</button>'
        : '') +
      '</div>';

    const reviewHtml = !isShared
      ? '<section aria-label="상황별 선택 돌아보기">' +
        '  <h2 class="section-heading">상황별 나의 선택 돌아보기</h2>' +
        '  <div class="review-list">' +
        activeScenarios.map(function (sc, idx) {
          const d = state.decisions[sc.id] || {};
          const tagClass =
            d.choice === 'A' || d.choice === 'B'
              ? 'review-choice-tag'
              : 'review-choice-tag skip';
          const choiceLabel =
            d.choice === 'A'
              ? '선택 A · ' + sc.optionA.actionTitle[level]
              : d.choice === 'B'
              ? '선택 B · ' + sc.optionB.actionTitle[level]
              : d.choice === 'skip'
              ? '건너뛴 상황'
              : '미선택';

          return (
            '<article class="review-item">' +
            '  <div class="review-item-head">' +
            '    <h4>' +
            (idx + 1) +
            '. [' +
            dom.esc(sc.locationTag) +
            ' · ' +
            dom.esc(sc.jobTitle) +
            '] ' +
            dom.esc(sc.prompt[level]) +
            '</h4>' +
            '    <button type="button" class="btn btn-outline no-print" style="padding:5px 11px;font-size:13px" data-edit-scenario="' +
            idx +
            '">다시 선택</button>' +
            '  </div>' +
            '  <div style="margin-top:8px"><span class="' +
            tagClass +
            '">' +
            dom.esc(choiceLabel) +
            '</span></div>' +
            (d.selectedReasons && d.selectedReasons.length > 0
              ? '<p class="review-meta"><strong>선택한 기준:</strong> ' +
                dom.esc(d.selectedReasons.join(' · ')) +
                '</p>'
              : '') +
            (d.memo && d.memo.trim()
              ? '<p class="review-meta"><strong>나의 이유:</strong> ' +
                dom.esc(d.memo.trim()) +
                '</p>'
              : '') +
            '  <p class="review-meta"><strong>토론 질문:</strong> ' +
            dom.esc(sc.discussionQuestion[level]) +
            '</p>' +
            '</article>'
          );
        }).join('') +
        '  </div>' +
        '</section>'
      : '';

    return (
      '<div class="page-narrow">' +
      '  <div class="results-header">' +
      '    <span class="principle-pill">' +
      (isShared ? '공유된 AI 직업윤리 스펙트럼' : '체험 완료 · ' + doneCount + ' / ' + totalCount + '개 선택') +
      '</span>' +
      '    <h1>나의 AI 직업윤리 판단 스펙트럼</h1>' +
      '    <div class="disclaimer-banner">' +
      dom.icon('info', 20) +
      '      <span>이 결과는 <strong>도덕성 점수나 정답 여부가 아닙니다.</strong> AI와 함께 일할 때 내가 어떤 가치를 더 무겁게 고려하는지 살펴보고, 친구들과 서로 다른 이유를 나누기 위한 나침반입니다.</span>' +
      '    </div>' +
      actionBarHtml +
      '  </div>' +
      App.spectrumChart.renderHighlightCards(highlights) +
      App.spectrumChart.renderSpectrumSection(axisResults, level) +
      (!isShared ? App.pledgeCard.renderPledgeSection(state) : '') +
      reviewHtml +
      actionBarHtml +
      '</div>'
    );
  }

  App.resultsPage = {
    renderResultsPage: renderResultsPage,
  };
})(window);
