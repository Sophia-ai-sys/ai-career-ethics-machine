(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderSummaryPanel(opt, side, level, isOpen) {
    const dom = App.dom;
    const s = opt.summary;
    const stakeholders = s.affectedStakeholders
      .map(function (item) {
        return '<li>' + dom.esc(item) + '</li>';
      })
      .join('');
    const benefits = s.benefitTags
      .map(function (t) {
        return '<span class="mini-tag tag-safe">+ ' + dom.esc(t) + '</span>';
      })
      .join('');
    const risks = s.riskTags
      .map(function (t) {
        return '<span class="mini-tag tag-warn">! ' + dom.esc(t) + '</span>';
      })
      .join('');

    return (
      '<aside class="summary-panel summary-' +
      side.toLowerCase() +
      (isOpen ? ' open' : '') +
      '" aria-label="선택 ' +
      side +
      ' 상세 요약">' +
      '  <div class="summary-inner">' +
      '    <div class="summary-label">선택 ' +
      side +
      ' 결과 요약</div>' +
      '    <p class="summary-cause">' +
      dom.esc(s.cause[level]) +
      '</p>' +
      '    <div class="summary-subhead">영향을 받는 사람들</div>' +
      '    <ul class="summary-list">' +
      stakeholders +
      '    </ul>' +
      '    <div class="summary-tags">' +
      benefits +
      risks +
      '    </div>' +
      '    <div class="summary-note">' +
      dom.icon('info', 14) +
      '      <span>' +
      dom.esc(s.principleNote[level]) +
      '</span>' +
      '    </div>' +
      '  </div>' +
      '</aside>'
    );
  }

  function renderChoiceCard(scenario, opt, side, level, selectedChoice, summaryOpen) {
    const dom = App.dom;
    const isSelected = selectedChoice === side;
    const badgesHtml = (opt.badges || [])
      .map(function (b) {
        return (
          '<span class="scene-badge badge-' +
          dom.esc(b.tone) +
          '">' +
          dom.esc(b.label) +
          '</span>'
        );
      })
      .join('');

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
      '      <span class="choice-status">' +
      (isSelected ? dom.icon('checkCircle', 16) + ' 선택됨' : '이 선택 고르기') +
      '</span>' +
      '    </div>' +
      '    <div class="choice-visual">' +
      App.illustrations.renderSceneIllustration(scenario.sceneType, side) +
      '      <div class="badge-row">' +
      badgesHtml +
      '      </div>' +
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
      (summaryOpen ? dom.icon('eyeOff', 15) + ' 숨기기' : dom.icon('eye', 15) + ' 요약 보기') +
      '    </button>' +
      '  </div>' +
      '  <div class="summary-mobile-slot">' +
      renderSummaryPanel(opt, side, level, summaryOpen) +
      '  </div>' +
      '</div>'
    );
  }

  function renderReflectionPanel(scenario, decision, level) {
    const dom = App.dom;
    if (!decision || !decision.choice || decision.choice === 'skip') {
      return '';
    }
    const reasons = App.REASONS[level];
    const selectedReasons = decision.selectedReasons || [];
    const memo = decision.memo || '';

    const chipsHtml = reasons
      .map(function (r, i) {
        const checked = selectedReasons.indexOf(r) !== -1;
        return (
          '<label class="reason-chip ' +
          (checked ? 'checked' : '') +
          '">' +
          '  <input type="checkbox" data-reason-idx="' +
          i +
          '" value="' +
          dom.esc(r) +
          '" ' +
          (checked ? 'checked' : '') +
          ' />' +
          '  <span>' +
          dom.esc(r) +
          '</span>' +
          '</label>'
        );
      })
      .join('');

    return (
      '<section class="reflection-box" id="reflection-panel" aria-label="선택 이유 돌아보기">' +
      '  <div class="reflection-head">' +
      '    <div>' +
      '      <h3>왜 선택 ' +
      dom.esc(decision.choice) +
      '를 골랐나요?</h3>' +
      '      <p>중요하게 생각한 기준을 골라 보거나 내 생각을 한 줄로 남겨 보세요. (선택 사항)</p>' +
      '    </div>' +
      '  </div>' +
      '  <div class="reason-grid">' +
      chipsHtml +
      '  </div>' +
      '  <div class="memo-wrap">' +
      '    <label for="reflection-memo">내 말로 적는 이유 <span class="muted">(개인정보·실명은 적지 마세요)</span></label>' +
      '    <textarea id="reflection-memo" rows="2" maxlength="400" placeholder="' +
      (level === 'elementary'
        ? '나는 …을 가장 중요하게 생각해서 이 선택을 했어요.'
        : '이 상황에서 …의 가치와 책임을 우선하여 선택했습니다.') +
      '">' +
      dom.esc(memo) +
      '</textarea>' +
      '    <div class="char-counter"><span id="memo-count">' +
      memo.length +
      '</span> / 400</div>' +
      '  </div>' +
      '  <div class="discussion-cards">' +
      '    <div class="discuss-card">' +
      '      <div class="discuss-label">' +
      dom.icon('compass', 15) +
      ' 다른 관점도 만나기</div>' +
      '      <p>' +
      dom.esc(scenario.otherPerspective[level]) +
      '</p>' +
      '    </div>' +
      '    <div class="discuss-card discuss-talk">' +
      '      <div class="discuss-label">' +
      dom.icon('messageSquare', 15) +
      ' 함께 이야기할 토론 질문</div>' +
      '      <p>' +
      dom.esc(scenario.discussionQuestion[level]) +
      '</p>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  }

  App.dilemmaCard = {
    renderSummaryPanel: renderSummaryPanel,
    renderChoiceCard: renderChoiceCard,
    renderReflectionPanel: renderReflectionPanel,
  };
})(window);
