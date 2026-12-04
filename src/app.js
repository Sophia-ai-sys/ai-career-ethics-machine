(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function createDefaultPledge() {
    return {
      nickname: '',
      checkedPromises: [App.PLEDGE_PRESETS.elementaryChecks[0]],
      targetJob: '',
      aiRole: '',
      humanRole: '',
      customRules: ['', '', ''],
    };
  }

  const state = {
    view: 'home', // 'home' | 'judging' | 'results' | 'quiz'
    level: 'elementary', // 'elementary' | 'middle'
    scenarioPack: 'core5', // 'core5' | 'workplace10' | 'all'
    currentIndex: 0,
    reflectionMode: true, // true: 수업·이유 기록 모드 / false: 모럴 머신식 빠른 선택 모드
    summaryOpen: { A: false, B: false }, // 모럴 머신 Sticky 요약 보기 상태
    isTransitioning: false,
    decisions: {},
    pledge: createDefaultPledge(),
    sharedResult: null,
    quiz: {
      index: 0,
      answers: {},
      revealed: {},
      secondsLeft: 20,
      timerRunning: false,
    },
  };

  function getActiveScenarios() {
    return App.getScenarios(state.level, state.scenarioPack);
  }

  let quizTimerId = null;

  function stopQuizTimer() {
    if (quizTimerId) {
      clearInterval(quizTimerId);
      quizTimerId = null;
    }
    state.quiz.timerRunning = false;
  }

  function startQuizTimer() {
    stopQuizTimer();
    if (state.quiz.secondsLeft <= 0) state.quiz.secondsLeft = 20;
    state.quiz.timerRunning = true;
    quizTimerId = setInterval(function () {
      state.quiz.secondsLeft -= 1;
      if (state.quiz.secondsLeft <= 0) {
        state.quiz.secondsLeft = 0;
        stopQuizTimer();
        App.dom.showToast('20초가 지났어요! 선택을 마치고 정답·해설을 확인해 보세요.');
        render();
        return;
      }
      const el = document.getElementById('quiz-timer-display');
      if (el) {
        el.classList.toggle('urgent', state.quiz.secondsLeft <= 5);
        const sp = el.querySelector('span');
        if (sp) sp.textContent = '남은 시간: ' + state.quiz.secondsLeft + '초';
      }
    }, 1000);
  }

  function hydrateFromHash() {
    const h = global.location.hash;
    if (!h) return;
    const shared = App.shareCodec.decodeSharedResult(h);
    if (shared) {
      state.sharedResult = shared;
      state.level = shared.level;
      state.view = 'results';
    }
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          App.dom.showToast(successMsg);
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      App.dom.showToast(successMsg);
    } catch (e) {
      App.dom.showToast('링크 복사를 지원하지 않는 환경입니다.');
    }
    document.body.removeChild(ta);
  }

  function advanceScenario() {
    const active = getActiveScenarios();
    if (state.currentIndex < active.length - 1) {
      state.isTransitioning = true;
      render();
      setTimeout(function () {
        state.isTransitioning = false;
        state.currentIndex += 1;
        render();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }, 220);
    } else {
      state.sharedResult = null;
      state.view = 'results';
      render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function renderMainContent() {
    if (state.view === 'home') return App.homePage.renderHomePage(state);
    if (state.view === 'judging') return App.judgingPage.renderJudgingPage(state);
    if (state.view === 'results') return App.resultsPage.renderResultsPage(state);
    if (state.view === 'quiz') return App.quizPage.renderQuizPage(state);
    return App.homePage.renderHomePage(state);
  }

  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;

    root.innerHTML =
      App.header.renderHeader(state) +
      '<main class="page-wrap" id="main-content" tabindex="-1">' +
      renderMainContent() +
      '</main>' +
      '<footer class="site-footer no-print">' +
      '  <div>2027 AI 디지털 시민성 &amp; 미래진로 교육용 독립 웹앱 · 참고 구조: <a href="https://www.moralmachine.net/hl/kr" target="_blank" rel="noopener noreferrer">MIT Moral Machine</a></div>' +
      '  <div style="margin-top:4px;opacity:0.85">로그인·개인정보 수집 없음 · 모든 응답은 현재 브라우저 안에서만 처리되며 외부 서버로 전송되지 않습니다.</div>' +
      '</footer>' +
      App.header.renderGuideModal(state);
  }

  function updatePledgePreviewOnly() {
    const current = document.getElementById('pledge-card-preview');
    if (!current) return;
    const temp = document.createElement('div');
    temp.innerHTML = App.pledgeCard.renderPledgeSection(state);
    const fresh = temp.querySelector('#pledge-card-preview');
    if (fresh) {
      current.replaceWith(fresh);
    }
  }

  function handleClick(e) {
    const target = e.target.closest(
      'button, [data-nav], [data-set-level], [data-select-choice]'
    );
    if (!target) return;

    if (target.hasAttribute('data-open-guide')) {
      const dlg = document.getElementById('guide-dialog');
      if (dlg && dlg.showModal) dlg.showModal();
      return;
    }

    if (target.hasAttribute('data-close-guide')) {
      const dlg = document.getElementById('guide-dialog');
      if (dlg && dlg.close) dlg.close();
      return;
    }

    if (target.hasAttribute('data-toggle-level')) {
      stopQuizTimer();
      state.level = state.level === 'elementary' ? 'middle' : 'elementary';
      state.currentIndex = 0;
      state.quiz.index = 0;
      state.quiz.secondsLeft = 20;
      App.dom.showToast(
        state.level === 'elementary'
          ? '초등 5~6학년 트랙으로 전환했어요.'
          : '중등 1~3학년 트랙으로 전환했습니다.'
      );
      render();
      return;
    }

    if (target.hasAttribute('data-set-level')) {
      const nextLevel = target.getAttribute('data-set-level');
      if (nextLevel === 'elementary' || nextLevel === 'middle') {
        state.level = nextLevel;
        state.currentIndex = 0;
        render();
      }
      return;
    }

    if (target.hasAttribute('data-set-pack')) {
      const pack = target.getAttribute('data-set-pack');
      if (pack === 'core5' || pack === 'workplace10' || pack === 'all') {
        state.scenarioPack = pack;
        state.currentIndex = 0;
        render();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target.hasAttribute('data-start-pack')) {
      stopQuizTimer();
      const pack = target.getAttribute('data-start-pack');
      state.scenarioPack =
        pack === 'core5' || pack === 'workplace10' || pack === 'all'
          ? pack
          : 'core5';
      state.currentIndex = 0;
      state.sharedResult = null;
      state.view = 'judging';
      render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.hasAttribute('data-nav')) {
      stopQuizTimer();
      const dest = target.getAttribute('data-nav');
      state.sharedResult = null;
      state.view = dest;
      if (global.location.hash) {
        history.replaceState(null, '', global.location.pathname + global.location.search);
      }
      render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.hasAttribute('data-start-judging')) {
      stopQuizTimer();
      state.sharedResult = null;
      state.view = 'judging';
      render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 딜레마 선택 A / B
    if (target.hasAttribute('data-select-choice')) {
      const side = target.getAttribute('data-select-choice');
      const active = getActiveScenarios();
      const scenario = active[Math.min(state.currentIndex, active.length - 1)];
      const prev = state.decisions[scenario.id] || {
        choice: null,
        selectedReasons: [],
        memo: '',
      };
      state.decisions[scenario.id] = {
        choice: side,
        selectedReasons: prev.selectedReasons || [],
        memo: prev.memo || '',
      };

      if (!state.reflectionMode) {
        advanceScenario();
      } else {
        render();
        const rp = document.getElementById('reflection-panel');
        if (rp) rp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    // 모럴 머신 Sticky 요약 보기 / 숨기기 토글
    if (target.hasAttribute('data-toggle-summary')) {
      const side = target.getAttribute('data-toggle-summary');
      state.summaryOpen[side] = !state.summaryOpen[side];
      render();
      return;
    }

    if (target.hasAttribute('data-prev-scenario')) {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target.hasAttribute('data-skip-scenario')) {
      const active = getActiveScenarios();
      const scenario = active[Math.min(state.currentIndex, active.length - 1)];
      state.decisions[scenario.id] = {
        choice: 'skip',
        selectedReasons: [],
        memo: '',
      };
      advanceScenario();
      return;
    }

    if (target.hasAttribute('data-next-scenario')) {
      advanceScenario();
      return;
    }

    // 결과 페이지 액션
    if (target.hasAttribute('data-restart-judging')) {
      state.sharedResult = null;
      state.decisions = {};
      state.currentIndex = 0;
      state.view = 'judging';
      if (global.location.hash) {
        history.replaceState(null, '', global.location.pathname + global.location.search);
      }
      render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.hasAttribute('data-print-report')) {
      global.print();
      return;
    }

    if (target.hasAttribute('data-download-txt')) {
      const active = getActiveScenarios();
      const axisResults = App.scoring.computeSpectrum(
        active,
        state.decisions,
        App.ETHICS_AXES
      );
      App.exportReport.downloadTextReport(state, active, axisResults);
      App.dom.showToast('생각 기록과 윤리 카드를 텍스트 파일로 저장했어요.');
      return;
    }

    if (target.hasAttribute('data-copy-result-link')) {
      const active = getActiveScenarios();
      const axisResults = App.scoring.computeSpectrum(
        active,
        state.decisions,
        App.ETHICS_AXES
      );
      const done = active.filter(function (s) {
        const d = state.decisions[s.id];
        return d && (d.choice === 'A' || d.choice === 'B');
      }).length;
      const hash = App.shareCodec.encodeSharedResult(
        state.level,
        axisResults,
        done,
        active.length
      );
      const url = global.location.href.split('#')[0] + hash;
      copyToClipboard(url, '스펙트럼 요약 링크를 복사했어요! (개인 메모는 포함되지 않음)');
      return;
    }

    if (target.hasAttribute('data-edit-scenario')) {
      const idx = Number(target.getAttribute('data-edit-scenario'));
      if (!Number.isNaN(idx)) {
        state.currentIndex = idx;
        state.view = 'judging';
        render();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // 퀴즈 페이지 액션
    if (target.hasAttribute('data-quiz-pick')) {
      const list = App.QUIZZES[state.level];
      const q = list[state.quiz.index];
      state.quiz.answers[q.id] = target.getAttribute('data-quiz-pick');
      render();
      return;
    }

    if (target.hasAttribute('data-quiz-reveal')) {
      const list = App.QUIZZES[state.level];
      const q = list[state.quiz.index];
      state.quiz.revealed[q.id] = !state.quiz.revealed[q.id];
      if (state.quiz.revealed[q.id]) stopQuizTimer();
      render();
      return;
    }

    if (target.hasAttribute('data-quiz-timer-toggle')) {
      if (state.quiz.timerRunning) {
        stopQuizTimer();
      } else {
        startQuizTimer();
      }
      render();
      return;
    }

    if (target.hasAttribute('data-quiz-timer-reset')) {
      stopQuizTimer();
      state.quiz.secondsLeft = 20;
      render();
      return;
    }

    if (target.hasAttribute('data-quiz-prev')) {
      if (state.quiz.index > 0) {
        stopQuizTimer();
        state.quiz.index -= 1;
        state.quiz.secondsLeft = 20;
        render();
      }
      return;
    }

    if (target.hasAttribute('data-quiz-next')) {
      const list = App.QUIZZES[state.level];
      if (state.quiz.index < list.length - 1) {
        stopQuizTimer();
        state.quiz.index += 1;
        state.quiz.secondsLeft = 20;
        render();
      }
      return;
    }

    if (target.hasAttribute('data-quiz-reset-all')) {
      stopQuizTimer();
      state.quiz = {
        index: 0,
        answers: {},
        revealed: {},
        secondsLeft: 20,
        timerRunning: false,
      };
      render();
      return;
    }
  }

  function handleChange(e) {
    const el = e.target;

    if (el.hasAttribute('data-toggle-reflect')) {
      state.reflectionMode = el.checked;
      App.dom.showToast(
        state.reflectionMode
          ? '수업·이유 기록 모드를 켰어요.'
          : '빠른 선택 모드(클릭 즉시 다음 문항)로 전환했어요.'
      );
      render();
      return;
    }

    if (el.hasAttribute('data-reason-idx')) {
      const active = getActiveScenarios();
      const scenario = active[Math.min(state.currentIndex, active.length - 1)];
      const dec = state.decisions[scenario.id];
      if (!dec) return;
      const val = el.value;
      const list = dec.selectedReasons || [];
      if (el.checked) {
        if (list.indexOf(val) === -1) list.push(val);
      } else {
        dec.selectedReasons = list.filter(function (x) {
          return x !== val;
        });
      }
      const chip = el.closest('.reason-chip');
      if (chip) chip.classList.toggle('checked', el.checked);
      return;
    }

    if (el.hasAttribute('data-pledge-check')) {
      const val = el.value;
      if (el.checked) {
        if (state.pledge.checkedPromises.indexOf(val) === -1) {
          state.pledge.checkedPromises.push(val);
        }
      } else {
        state.pledge.checkedPromises = state.pledge.checkedPromises.filter(
          function (x) {
            return x !== val;
          }
        );
      }
      const chip = el.closest('.reason-chip');
      if (chip) chip.classList.toggle('checked', el.checked);
      updatePledgePreviewOnly();
    }
  }

  function handleInput(e) {
    const el = e.target;

    if (el.id === 'reflection-memo') {
      const active = getActiveScenarios();
      const scenario = active[Math.min(state.currentIndex, active.length - 1)];
      if (state.decisions[scenario.id]) {
        state.decisions[scenario.id].memo = el.value;
      }
      const cnt = document.getElementById('memo-count');
      if (cnt) cnt.textContent = String(el.value.length);
      return;
    }

    if (el.hasAttribute('data-pledge-field')) {
      const field = el.getAttribute('data-pledge-field');
      state.pledge[field] = el.value;
      updatePledgePreviewOnly();
      return;
    }

    if (el.hasAttribute('data-pledge-rule')) {
      const idx = Number(el.getAttribute('data-pledge-rule'));
      state.pledge.customRules[idx] = el.value;
      updatePledgePreviewOnly();
    }
  }

  function init() {
    hydrateFromHash();
    render();
    const root = document.getElementById('app-root');
    root.addEventListener('click', handleClick);
    root.addEventListener('change', handleChange);
    root.addEventListener('input', handleInput);
    global.addEventListener('hashchange', function () {
      hydrateFromHash();
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
