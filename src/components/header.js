(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderHeader(state) {
    const dom = App.dom;
    const items = [
      { id: 'home', label: '홈' },
      { id: 'judging', label: '딜레마 체험' },
      { id: 'quiz', label: '윤리 퀴즈' },
    ];

    const navHtml = items
      .map(function (item) {
        const active =
          state.view === item.id ||
          (item.id === 'judging' && state.view === 'results');
        return (
          '<button type="button" class="nav-link ' +
          (active ? 'active' : '') +
          '" data-nav="' +
          item.id +
          '">' +
          dom.esc(item.label) +
          '</button>'
        );
      })
      .join('');

    const isElem = state.level === 'elementary';

    return (
      '<header class="site-header no-print">' +
      '  <div class="header-inner">' +
      '    <button type="button" class="brand-btn" data-nav="home" aria-label="AI 직업윤리 머신 홈으로">' +
      '      <span class="brand-gear">' +
      dom.icon('compass', 22) +
      '      </span>' +
      '      <span class="brand-title">AI 직업윤리 머신</span>' +
      '    </button>' +
      '    <nav class="main-nav" aria-label="주요 메뉴">' +
      navHtml +
      '      <a class="nav-link" href="slides.html" style="text-decoration:none">수업 PPT</a>' +
      '      <button type="button" class="nav-link" data-open-guide>수업 안내</button>' +
      '      <button type="button" class="level-pill" data-toggle-level title="초등/중등 난이도 전환">' +
      dom.icon('users', 15) +
      '        <span>' +
      (isElem ? '초등 5~6학년' : '중등 1~3학년') +
      '</span>' +
      '      </button>' +
      '    </nav>' +
      '  </div>' +
      '</header>'
    );
  }

  function renderGuideModal(state) {
    const dom = App.dom;
    const isElem = state.level === 'elementary';
    return (
      '<dialog id="guide-dialog" class="modal-dialog" aria-labelledby="guide-title">' +
      '  <div class="modal-head">' +
      '    <h2 id="guide-title">설명 및 교사용 수업 안내</h2>' +
      '    <button type="button" class="modal-close" data-close-guide aria-label="닫기">×</button>' +
      '  </div>' +
      '  <div class="modal-body">' +
      '    <p class="modal-lead"><strong>AI 직업윤리 머신</strong>은 MIT Moral Machine의 양자택일 비교·스펙트럼 시각화 구조를 <strong>「AI 시대의 직업 윤리」</strong> 교육에 맞게 비충돌(Non-violent) 방식으로 재구성한 웹앱입니다.</p>' +
      '    <div class="guide-grid">' +
      '      <div class="guide-box">' +
      '        <h3>1. 딜레마 체험 (핵심 5 + 현장 10)</h3>' +
      '        <p>초등 고학년 생활 AI 윤리 5선과 중등 미래 직업 AI 윤리 5선, 그리고 동탄역·오토랜드·미디어센터 등 직업 현장 10개 딜레마를 세트별로 골라 체험합니다. 각 카드 아래 <strong>요약 보기</strong>로 영향과 원칙을 확인하세요.</p>' +
      '      </div>' +
      '      <div class="guide-box">' +
      '        <h3>2. 결과 스펙트럼 & 약속 카드</h3>' +
      '        <p>완료 후 6대 직업윤리 스펙트럼에서 내 선택 경향을 참고 분포와 비교하고, 1차시 산출물인 <strong>' +
      (isElem ? '나의 AI 사용 약속 카드' : '미래 직업 윤리 카드') +
      '</strong>를 바로 작성·인쇄할 수 있습니다.</p>' +
      '      </div>' +
      '      <div class="guide-box">' +
      '        <h3>3. 직업윤리 퀴즈 &amp; 수업 PPT</h3>' +
      '        <p>지도안의 학교급별 5문항 퀴즈(20초 타이머·정답 숨김/공개)로 행동 기준을 점검하고, 상단 <strong>수업 PPT</strong> 메뉴에서 17장 슬라이드쇼로 바로 이동할 수 있습니다.</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="guide-principles">' +
      '      <h3>수업 운영 핵심 원칙</h3>' +
      '      <ul>' +
      '        <li><strong>채점·서열화 금지:</strong> 딜레마에는 정답이 없으며, 결과 스펙트럼은 도덕성 점수가 아니라 자신의 판단 기준을 돌아보는 토론 자료입니다.</li>' +
      '        <li><strong>비충돌 안전 설계:</strong> 사망·해골 묘사 없이 현실적인 직업 현장 딜레마만 다루며, 원하면 언제든 문항을 건너뛸 수 있습니다.</li>' +
      '        <li><strong>개인정보 비수집:</strong> 로그인이나 서버 전송 없이 브라우저 안에서만 동작합니다. 자유 메모에 실명·연락처 등 개인정보를 쓰지 않도록 안내해 주세요.</li>' +
      '      </ul>' +
      '    </div>' +
      '  </div>' +
      '  <div class="modal-foot">' +
      '    <button type="button" class="btn btn-primary" data-close-guide>확인했어요</button>' +
      '  </div>' +
      '</dialog>'
    );
  }

  App.header = {
    renderHeader: renderHeader,
    renderGuideModal: renderGuideModal,
  };
})(window);
