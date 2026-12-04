(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderHomePage(state) {
    const dom = App.dom;
    const isElem = state.level === 'elementary';
    const coreLen = App.getScenarios(state.level, 'core5').length;
    const allLen = App.getScenarios(state.level, 'all').length;
    const elemCoreLen = App.ELEMENTARY_CORE_SCENARIOS.length;
    const midCoreLen = App.MIDDLE_CORE_SCENARIOS.length;

    const principlesHtml = App.PRINCIPLES.map(function (p) {
      return (
        '<article class="principle-card">' +
        '  <div class="principle-icon" style="background:' +
        p.bg +
        ';color:' +
        p.color +
        '">' +
        dom.icon(p.icon, 20) +
        '  </div>' +
        '  <h4>' +
        dom.esc(p.name) +
        '</h4>' +
        '  <p>' +
        dom.esc(p[state.level]) +
        '</p>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="page-narrow">' +
      '  <section class="hero-card">' +
      '    <div class="hero-eyebrow">' +
      dom.icon('compass', 15) +
      '      <span>2027 AI 디지털 시민성 &amp; 미래진로 교육</span>' +
      '    </div>' +
      '    <h1 class="hero-title">AI 시대, 올바른 판단을 하는<br/>미래 직업인의 선택</h1>' +
      '    <p class="hero-desc">' +
      '      AI가 빠른 답을 내놓는 일상과 직업 현장에서 <strong>속도와 안전, 편리함과 개인정보, 효율과 배려</strong>가 부딪힌다면 어떤 선택을 하시겠나요? ' +
      '      학교급별 맞춤 AI 윤리 딜레마를 직접 판단하고, 나의 직업윤리 스펙트럼과 윤리 카드를 완성해 보세요.' +
      '    </p>' +
      '    <div class="cta-stack">' +
      '      <button type="button" class="btn btn-coral" data-start-pack="core5">' +
      dom.icon('compass', 18) +
      '        <span>' +
      (isElem
        ? '초등 고학년 핵심 딜레마 시작 (' + coreLen + '문항)'
        : '중등 미래 직업 AI 윤리 시작 (' + coreLen + '문항)') +
      '</span>' +
      '      </button>' +
      '      <button type="button" class="btn btn-navy" data-start-pack="all">' +
      dom.icon('sparkles', 18) +
      '        <span>전체 딜레마 체험하기 (' +
      allLen +
      '문항)</span>' +
      '      </button>' +
      '      <button type="button" class="btn btn-primary" data-nav="quiz">' +
      dom.icon('helpCircle', 18) +
      '        <span>직업윤리 5문항 퀴즈 풀기</span>' +
      '      </button>' +
      '      <button type="button" class="btn btn-outline" data-open-guide>' +
      dom.icon('bookOpen', 18) +
      '        <span>설명 및 수업 안내 보기</span>' +
      '      </button>' +
      '    </div>' +
      '    <div class="track-grid" role="radiogroup" aria-label="학교급 선택">' +
      '      <button type="button" class="track-card elementary ' +
      (isElem ? 'active' : '') +
      '" data-set-level="elementary">' +
      '        <div class="track-tag">초등 5~6학년 · 40분 차시</div>' +
      '        <h3>생활 속 AI 윤리 &amp; 직업 딜레마</h3>' +
      '        <p>얼굴 합성·숙제·게임 아이템·AI 그림·채팅·AI 동화책 앱(' +
      elemCoreLen +
      '문항) + 직업 현장(10문항)과 <strong>AI 사용 약속 카드</strong></p>' +
      '      </button>' +
      '      <button type="button" class="track-card middle ' +
      (!isElem ? 'active' : '') +
      '" data-set-level="middle">' +
      '        <div class="track-tag">중등 1~3학년 · 45분 차시</div>' +
      '        <h3>미래 직업에서의 AI 윤리</h3>' +
      '        <p>AI 채용·진단·숏폼 알고리즘·가짜 후기·상담·로봇(' +
      midCoreLen +
      '문항) + 직업 현장(10문항)과 <strong>미래 직업 윤리 카드</strong></p>' +
      '      </button>' +
      '    </div>' +
      '  </section>' +
      '  <section class="principles-section" aria-label="AI 직업윤리 4대 원칙">' +
      '    <h2 class="section-heading">오늘 함께 살펴볼 AI 직업윤리 4대 원칙</h2>' +
      '    <div class="principles-grid">' +
      principlesHtml +
      '    </div>' +
      '  </section>' +
      '</div>'
    );
  }

  App.homePage = {
    renderHomePage: renderHomePage,
  };
})(window);
