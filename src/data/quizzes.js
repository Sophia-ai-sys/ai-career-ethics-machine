(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 1차시 수업지도안(김미란_모럴머신_1차시_초등40분_중등45분_수업지도안.pdf) 기반
   * 학교급별 5문항 직업윤리 퀴즈
   * - 수업 규칙: 정답을 화면에 미리 표시하지 않고, 선택(20초) 후 '정답·해설 공개' 버튼으로 확인
   */
  App.QUIZZES = {
    elementary: [
      {
        id: 'eq1',
        number: 1,
        principle: '정확성·안전',
        question: 'AI의 답은 항상 정확하다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'X',
        explanation: 'AI도 틀린 정보나 없는 출처를 만들어 낼 수 있어요. 중요한 내용은 공식 자료로 꼭 확인해야 해요.',
      },
      {
        id: 'eq2',
        number: 2,
        principle: '개인정보·권리',
        question: 'AI가 필요 없는 집 주소를 요구한다. 어떻게 해야 할까?',
        options: [
          { id: 'A', label: 'A. 입력하지 않는다' },
          { id: 'B', label: 'B. 그대로 입력한다' },
        ],
        answer: 'A',
        explanation: '필요 없는 개인정보(집 주소, 전화번호, 이름 등)는 입력하지 않고 소중히 보호해요.',
      },
      {
        id: 'eq3',
        number: 3,
        principle: '개인정보·권리',
        question: '친구 사진을 허락 없이 AI로 바꾸어 공유해도 된다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'X',
        explanation: '재미로 만들었더라도 친구의 얼굴·사진을 허락 없이 합성하거나 공유하면 타인의 권리를 해칠 수 있어요.',
      },
      {
        id: 'eq4',
        number: 4,
        principle: '공정성·배려',
        question: 'AI 길 안내가 휠체어 이용자에게 적합한지도 확인한다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'O',
        explanation: 'AI가 가장 빠른 길만 알려줄 수도 있으므로, 계단 이용이 어려운 이용자의 상황도 함께 배려해야 해요.',
      },
      {
        id: 'eq5',
        number: 5,
        principle: '판단·책임',
        question: 'AI가 작성한 학교 안내문을 누가 최종 확인할까?',
        options: [
          { id: 'A', label: 'A. AI만 확인한다' },
          { id: 'B', label: 'B. 담당자(사람)가 확인한다' },
        ],
        answer: 'B',
        explanation: 'AI는 초안을 도와주는 도구예요. 보내기 전 마지막 확인과 책임은 담당자인 사람이 맡아야 해요.',
      },
    ],
    middle: [
      {
        id: 'mq1',
        number: 1,
        principle: '정확성·안전',
        question: '자동차 품질검사원: AI 판정은 "정상"이지만, 실제 현장 검사에서는 이상이 발견되었다.',
        options: [
          { id: 'A', label: 'A. AI 판정을 믿고 출고한다' },
          { id: 'B', label: 'B. 출고를 보류하고 재검사한다' },
        ],
        answer: 'B',
        explanation: 'AI 판단과 현장 근거가 충돌할 때는 안전과 현장 증거를 최우선으로 하여 보류·재검사해야 합니다.',
      },
      {
        id: 'mq2',
        number: 2,
        principle: '개인정보·권리',
        question: '의사: AI 분석에 불필요한 환자의 개인정보까지 모두 입력해도 된다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'X',
        explanation: '개인정보 최소 수집 원칙에 따라 분석 목적에 꼭 필요한 정보만 익명화하여 사용해야 합니다.',
      },
      {
        id: 'mq3',
        number: 3,
        principle: '개인정보·권리',
        question: '영상 편집자: AI가 삽입한 영상 속 사진의 사용 권한(저작권·초상권)이 불분명하다.',
        options: [
          { id: 'A', label: 'A. 권한을 확인하거나 교체한다' },
          { id: 'B', label: 'B. 마감에 맞춰 일단 공개한다' },
        ],
        answer: 'A',
        explanation: '공개 전 자료의 이용 권한과 초상 동의를 확인하고, 불분명하면 안전한 소재로 교체해야 합니다.',
      },
      {
        id: 'mq4',
        number: 4,
        principle: '공정성·배려',
        question: '철도역무원: 모든 승객에게 AI가 뽑은 최단 경로만 안내하면 충분하다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'X',
        explanation: '승객마다 이동 환경과 접근성 요구(휠체어, 유모차, 고령자 등)가 다르므로 다양한 이용자 조건을 고려해야 합니다.',
      },
      {
        id: 'mq5',
        number: 5,
        principle: '판단·책임',
        question: 'AI 개발자: AI 판단 기준에 편향이나 차별이 없는지 사람이 검토해야 한다.',
        options: [
          { id: 'O', label: 'O (맞다)' },
          { id: 'X', label: 'X (틀리다)' },
        ],
        answer: 'O',
        explanation: 'AI는 학습 데이터의 편향을 그대로 반영할 수 있으므로 개발자와 운영자가 공정성과 책임을 갖고 상시 검토해야 합니다.',
      },
    ],
  };
})(window);
