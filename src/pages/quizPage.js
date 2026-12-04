(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderQuizPage(state) {
    const dom = App.dom;
    const list = App.QUIZZES[state.level];
    const qState = state.quiz;
    const idx = Math.min(qState.index, list.length - 1);
    const q = list[idx];
    const picked = qState.answers[q.id] || null;
    const revealed = Boolean(qState.revealed[q.id]);
    const pct = Math.round(((idx + 1) / list.length) * 100);

    const correctCount = list.filter(function (item) {
      return qState.revealed[item.id] && qState.answers[item.id] === item.answer;
    }).length;
    const revealedCount = list.filter(function (item) {
      return Boolean(qState.revealed[item.id]);
    }).length;

    const optionsHtml = q.options
      .map(function (opt) {
        let cls = 'quiz-option-btn';
        if (revealed) {
          if (opt.id === q.answer) cls += ' correct';
          else if (picked === opt.id) cls += ' wrong';
        } else if (picked === opt.id) {
          cls += ' picked';
        }
        return (
          '<button type="button" class="' +
          cls +
          '" data-quiz-pick="' +
          dom.esc(opt.id) +
          '">' +
          dom.esc(opt.label) +
          '</button>'
        );
      })
      .join('');

    return (
      '<div class="page-narrow">' +
      '  <div class="judging-topbar">' +
      '    <div class="job-meta">' +
      '      <span class="job-pill">' +
      (state.level === 'elementary' ? '초등 5~6학년' : '중등 1~3학년') +
      ' 직업윤리 퀴즈</span>' +
      '      <span class="principle-pill">' +
      dom.esc(q.principle) +
      '</span>' +
      '    </div>' +
      '    <span class="progress-counter">문항 ' +
      (idx + 1) +
      ' / ' +
      list.length +
      '</span>' +
      '  </div>' +
      '  <div class="progress-bar"><div class="progress-fill" style="width:' +
      pct +
      '%"></div></div>' +
      '  <section class="quiz-card">' +
      '    <div class="timer-bar">' +
      '      <div class="timer-display ' +
      (qState.secondsLeft <= 5 ? 'urgent' : '') +
      '" id="quiz-timer-display">' +
      dom.icon('clock', 20) +
      '        <span>남은 시간: ' +
      qState.secondsLeft +
      '초</span>' +
      '      </div>' +
      '      <div class="action-group">' +
      '        <button type="button" class="btn btn-outline" style="padding:7px 14px;font-size:13.5px" data-quiz-timer-toggle>' +
      (qState.timerRunning ? '일시정지' : '20초 타이머 시작') +
      '</button>' +
      '        <button type="button" class="btn btn-outline" style="padding:7px 14px;font-size:13.5px" data-quiz-timer-reset>초기화</button>' +
      '      </div>' +
      '    </div>' +
      '    <p class="muted" style="margin:0 0 8px;font-size:14px">수업 규칙: 먼저 스스로 선택(20초)한 뒤, <strong>정답·해설 공개</strong> 버튼을 눌러 이유를 함께 확인합니다.</p>' +
      '    <h1 class="judging-prompt" style="text-align:left;margin-bottom:8px">Q' +
      q.number +
      '. ' +
      dom.esc(q.question) +
      '</h1>' +
      '    <div class="quiz-options">' +
      optionsHtml +
      '    </div>' +
      '    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">' +
      '      <button type="button" class="btn btn-coral" data-quiz-reveal>' +
      (revealed ? dom.icon('eyeOff', 16) + ' 정답·해설 숨기기' : dom.icon('eye', 16) + ' 정답·해설 공개') +
      '</button>' +
      '      <span class="muted" style="font-size:14px">확인 완료: ' +
      revealedCount +
      ' / ' +
      list.length +
      '문항 (맞힌 문항 ' +
      correctCount +
      '개)</span>' +
      '    </div>' +
      (revealed
        ? '<div class="quiz-reveal-box">' +
          '  <h4>정답: ' +
          dom.esc(q.answer) +
          ' · [' +
          dom.esc(q.principle) +
          ']</h4>' +
          '  <p style="margin:0">' +
          dom.esc(q.explanation) +
          '</p>' +
          '</div>'
        : '') +
      '  </section>' +
      '  <div class="judging-footer-actions">' +
      '    <div class="action-group">' +
      '      <button type="button" class="btn btn-outline" data-quiz-prev ' +
      (idx === 0 ? 'disabled' : '') +
      '>' +
      dom.icon('chevronLeft', 16) +
      ' 이전 문항</button>' +
      '      <button type="button" class="btn btn-subtle" data-quiz-reset-all>퀴즈 처음부터</button>' +
      '    </div>' +
      '    <div class="action-group">' +
      (idx < list.length - 1
        ? '<button type="button" class="btn btn-primary" data-quiz-next>다음 문항 ' +
          dom.icon('chevronRight', 16) +
          '</button>'
        : '<button type="button" class="btn btn-coral" data-start-judging>딜레마 체험으로 이어가기 ' +
          dom.icon('chevronRight', 16) +
          '</button>') +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  App.quizPage = {
    renderQuizPage: renderQuizPage,
  };
})(window);
