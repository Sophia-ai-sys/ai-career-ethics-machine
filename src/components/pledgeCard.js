(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function renderPledgeSection(state) {
    const dom = App.dom;
    const isElem = state.level === 'elementary';
    const p = state.pledge;

    const previewRules = p.customRules
      .map(function (r) {
        return (r || '').trim();
      })
      .filter(Boolean);

    const formHtml = isElem
      ? // 초등: 나의 AI 사용 약속 카드
        '<div class="pledge-form-pane">' +
        '  <div class="pledge-form-group">' +
        '    <label for="pledge-nick">별명 또는 번호 <span class="muted">(선택 · 실명 대신 별명 권장)</span></label>' +
        '    <input id="pledge-nick" type="text" class="form-control" maxlength="24" data-pledge-field="nickname" value="' +
        dom.esc(p.nickname) +
        '" placeholder="예: 미래탐험가 7번" />' +
        '  </div>' +
        '  <div class="pledge-form-group">' +
        '    <label>실천할 기본 약속 고르기</label>' +
        '    <div class="pledge-checks">' +
        App.PLEDGE_PRESETS.elementaryChecks
          .map(function (item, idx) {
            const checked = p.checkedPromises.indexOf(item) !== -1;
            return (
              '<label class="reason-chip ' +
              (checked ? 'checked' : '') +
              '">' +
              '  <input type="checkbox" data-pledge-check="' +
              idx +
              '" value="' +
              dom.esc(item) +
              '" ' +
              (checked ? 'checked' : '') +
              ' />' +
              '  <span>' +
              dom.esc(item) +
              '</span>' +
              '</label>'
            );
          })
          .join('') +
        '    </div>' +
        '  </div>' +
        '  <div class="pledge-form-group">' +
        '    <label>나만의 AI 사용 약속 3가지 적기</label>' +
        [0, 1, 2]
          .map(function (i) {
            return (
              '<input type="text" class="form-control" style="margin-bottom:8px" maxlength="80" data-pledge-rule="' +
              i +
              '" value="' +
              dom.esc(p.customRules[i] || '') +
              '" placeholder="약속 ' +
              (i + 1) +
              ': 예) 친구 사진은 허락받고 사용할게요." />'
            );
          })
          .join('') +
        '  </div>' +
        '</div>'
      : // 중등: 미래 직업 윤리 카드
        '<div class="pledge-form-pane">' +
        '  <div class="designer-row">' +
        '    <div class="pledge-form-group">' +
        '      <label for="pledge-nick">별명 또는 번호 <span class="muted">(선택)</span></label>' +
        '      <input id="pledge-nick" type="text" class="form-control" maxlength="24" data-pledge-field="nickname" value="' +
        dom.esc(p.nickname) +
        '" placeholder="예: 2모둠 탐험가" />' +
        '    </div>' +
        '    <div class="pledge-form-group">' +
        '      <label for="pledge-job">관심 미래 직업</label>' +
        '      <input id="pledge-job" list="job-presets" type="text" class="form-control" maxlength="40" data-pledge-field="targetJob" value="' +
        dom.esc(p.targetJob) +
        '" placeholder="예: 자동차 품질검사원" />' +
        '      <datalist id="job-presets">' +
        App.PLEDGE_PRESETS.middleJobSuggestions
          .map(function (j) {
            return '<option value="' + dom.esc(j) + '"></option>';
          })
          .join('') +
        '      </datalist>' +
        '    </div>' +
        '  </div>' +
        '  <div class="pledge-form-group">' +
        '    <label for="pledge-ai-role">이 직업에서 AI가 도울 일</label>' +
        '    <input id="pledge-ai-role" type="text" class="form-control" maxlength="100" data-pledge-field="aiRole" value="' +
        dom.esc(p.aiRole) +
        '" placeholder="예: 대량 검사 데이터 분석 및 이상 후보 1차 분류" />' +
        '  </div>' +
        '  <div class="pledge-form-group">' +
        '    <label for="pledge-human-role">이 직업에서 사람이 끝까지 책임질 일</label>' +
        '    <input id="pledge-human-role" type="text" class="form-control" maxlength="100" data-pledge-field="humanRole" value="' +
        dom.esc(p.humanRole) +
        '" placeholder="예: 현장 이상 최종 확인, 안전 보류 및 출고 승인 책임" />' +
        '  </div>' +
        '  <div class="pledge-form-group">' +
        '    <label>내가 지킬 직업윤리 원칙 3가지</label>' +
        [0, 1, 2]
          .map(function (i) {
            return (
              '<input type="text" class="form-control" style="margin-bottom:8px" maxlength="90" data-pledge-rule="' +
              i +
              '" value="' +
              dom.esc(p.customRules[i] || '') +
              '" placeholder="원칙 ' +
              (i + 1) +
              ': 예) 원자료와 AI 판단을 대조해 검증한다." />'
            );
          })
          .join('') +
        '  </div>' +
        '</div>';

    const previewHtml = isElem
      ? '<div class="pledge-preview-card" id="pledge-card-preview">' +
        '  <div class="pledge-card-kicker">2027 AI 디지털 시민성 · 1차시 산출물</div>' +
        '  <h3 class="pledge-card-title">나의 AI 사용 약속 카드</h3>' +
        '  <div class="pledge-card-box">' +
        '    <strong>함께 지키는 약속</strong>' +
        '    <ul>' +
        (p.checkedPromises.length > 0
          ? p.checkedPromises
              .map(function (c) {
                return '<li>' + dom.esc(c) + '</li>';
              })
              .join('')
          : '<li>왼쪽에서 실천할 약속을 골라 보세요!</li>') +
        '    </ul>' +
        '  </div>' +
        '  <div class="pledge-card-box">' +
        '    <strong>나만의 약속</strong>' +
        '    <ol>' +
        (previewRules.length > 0
          ? previewRules
              .map(function (r) {
                return '<li>' + dom.esc(r) + '</li>';
              })
              .join('')
          : '<li>나만의 AI 사용 약속을 적어 완성해 보세요.</li>') +
        '    </ol>' +
        '  </div>' +
        '  <div class="pledge-card-footer">' +
        '    <span>약속한 사람: ' +
        dom.esc(p.nickname || '미래 직업탐험가') +
        '</span>' +
        '    <span>공통 기준: 확인 · 보호 · 배려 · 책임</span>' +
        '  </div>' +
        '</div>'
      : '<div class="pledge-preview-card middle-card" id="pledge-card-preview">' +
        '  <div class="pledge-card-kicker">2027 AI 디지털 시민성 &amp; 미래진로 · 1차시 산출물</div>' +
        '  <h3 class="pledge-card-title">미래 직업 윤리 카드</h3>' +
        '  <div class="pledge-card-box">' +
        '    <div><strong>관심 직업:</strong> ' +
        dom.esc(p.targetJob || '(관심 직업을 입력해 주세요)') +
        '</div>' +
        '    <div style="margin-top:6px"><strong>AI가 도울 일:</strong> ' +
        dom.esc(p.aiRole || '(미작성)') +
        '</div>' +
        '    <div style="margin-top:6px"><strong>사람이 책임질 일:</strong> ' +
        dom.esc(p.humanRole || '(미작성)') +
        '</div>' +
        '  </div>' +
        '  <div class="pledge-card-box">' +
        '    <strong>내가 지킬 직업윤리 원칙 3가지</strong>' +
        '    <ol>' +
        (previewRules.length > 0
          ? previewRules
              .map(function (r) {
                return '<li>' + dom.esc(r) + '</li>';
              })
              .join('')
          : '<li>원칙 1~3을 입력하면 카드에 바로 반영됩니다.</li>') +
        '    </ol>' +
        '  </div>' +
        '  <div class="pledge-card-footer">' +
        '    <span>작성자: ' +
        dom.esc(p.nickname || '미래 직업인') +
        '</span>' +
        '    <span>공통 통과 기준: 검증 · 권리 · 배려 · 책임</span>' +
        '  </div>' +
        '</div>';

    return (
      '<section class="pledge-section" aria-label="1차시 윤리 카드 작성">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">' +
      '    <div>' +
      '      <h2 class="section-heading" style="margin-bottom:4px">' +
      dom.icon('award', 22) +
      ' ' +
      (isElem ? '나의 AI 사용 약속 카드 만들기' : '미래 직업 윤리 카드 만들기') +
      '</h2>' +
      '      <p class="muted" style="margin:0;font-size:14.5px">' +
      (isElem
        ? '오늘 체험한 딜레마를 바탕으로 다음 차시 미션에서도 계속 지킬 나만의 약속 카드를 완성해요.'
        : '관심 직업을 골라 AI 보조 영역과 인간의 책임 영역, 나만의 직업윤리 원칙 3가지를 정리합니다.') +
      '</p>' +
      '    </div>' +
      '  </div>' +
      '  <div class="pledge-grid">' +
      formHtml +
      previewHtml +
      '  </div>' +
      '</section>'
    );
  }

  App.pledgeCard = {
    renderPledgeSection: renderPledgeSection,
  };
})(window);
