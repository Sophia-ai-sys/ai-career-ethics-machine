(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function buildTextReport(state, scenarios, axisResults) {
    const level = state.level;
    const levelLabel = level === 'elementary' ? '초등 5~6학년' : '중등 1~3학년';
    const lines = [];

    lines.push('================================================');
    lines.push('AI 직업윤리 머신 · 나의 판단 기록 및 윤리 카드');
    lines.push('대상 트랙: ' + levelLabel);
    lines.push('================================================');
    lines.push('');
    lines.push('※ 이 기록은 도덕성 점수나 정답 채점이 아닙니다.');
    lines.push('   AI와 함께 일할 때 내가 중요하게 여긴 기준을 돌아보는 활동 기록입니다.');
    lines.push('');

    lines.push('[1. 6대 AI 직업윤리 스펙트럼 요약]');
    axisResults.forEach(function (r, idx) {
      const pos =
        r.score === null
          ? '판단 보류(건너뜀)'
          : r.score > 0
          ? r.axis.rightLabel + ' 쪽 (+' + r.score + ')'
          : r.score < 0
          ? r.axis.leftLabel + ' 쪽 (' + r.score + ')'
          : '균형 (0)';
      lines.push(
        idx + 1 + '. ' + r.axis.title + ' : ' + pos
      );
    });
    lines.push('');

    lines.push('[2. 상황별 나의 선택과 이유]');
    scenarios.forEach(function (s, idx) {
      const dec = state.decisions[s.id] || {};
      const choiceText =
        dec.choice === 'A'
          ? '선택 A - ' + s.optionA.actionTitle[level]
          : dec.choice === 'B'
          ? '선택 B - ' + s.optionB.actionTitle[level]
          : dec.choice === 'skip'
          ? '건너뜀'
          : '미응답';
      lines.push(
        idx + 1 + '. [' + s.locationTag + ' · ' + s.jobTitle + '] ' + s.prompt[level]
      );
      lines.push('   - 나의 선택: ' + choiceText);
      if (dec.selectedReasons && dec.selectedReasons.length > 0) {
        lines.push('   - 판단 기준: ' + dec.selectedReasons.join(', '));
      }
      if (dec.memo && dec.memo.trim()) {
        lines.push('   - 나의 이유: ' + dec.memo.trim());
      }
      lines.push('   - 토론 질문: ' + s.discussionQuestion[level]);
      lines.push('');
    });

    lines.push(
      level === 'elementary'
        ? '[3. 나의 AI 사용 약속 카드]'
        : '[3. 나의 미래 직업 윤리 카드]'
    );
    const p = state.pledge;
    if (p.nickname && p.nickname.trim()) {
      lines.push('별명/번호: ' + p.nickname.trim());
    }
    if (level === 'elementary') {
      lines.push(
        '선택한 약속: ' +
          (p.checkedPromises.length > 0 ? p.checkedPromises.join(' / ') : '(선택 없음)')
      );
      lines.push('나만의 약속 1: ' + (p.customRules[0] || '(미작성)'));
      lines.push('나만의 약속 2: ' + (p.customRules[1] || '(미작성)'));
      lines.push('나만의 약속 3: ' + (p.customRules[2] || '(미작성)'));
    } else {
      lines.push('관심 직업: ' + (p.targetJob || '(미작성)'));
      lines.push('AI가 도울 일: ' + (p.aiRole || '(미작성)'));
      lines.push('사람이 책임질 일: ' + (p.humanRole || '(미작성)'));
      lines.push('윤리 원칙 1: ' + (p.customRules[0] || '(미작성)'));
      lines.push('윤리 원칙 2: ' + (p.customRules[1] || '(미작성)'));
      lines.push('윤리 원칙 3: ' + (p.customRules[2] || '(미작성)'));
    }
    lines.push('');
    lines.push('참고: MIT Moral Machine 구조를 교육용 비충돌 직업윤리 딜레마로 재구성');

    return lines.join('\n');
  }

  function downloadTextReport(state, scenarios, axisResults) {
    const text = buildTextReport(state, scenarios, axisResults);
    const blob = new Blob(['\ufeff' + text], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      'AI직업윤리_' +
      (state.level === 'elementary' ? '초등' : '중등') +
      '_생각기록.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  App.exportReport = {
    buildTextReport: buildTextReport,
    downloadTextReport: downloadTextReport,
  };
})(window);
