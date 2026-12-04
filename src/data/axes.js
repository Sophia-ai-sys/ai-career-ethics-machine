(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 1차시 지도안의 4대 AI 직업윤리 원칙
   */
  App.PRINCIPLES = [
    {
      id: 'accuracy_safety',
      name: '정확성·안전',
      color: '#0F766E',
      bg: '#E6F4F1',
      icon: 'shieldCheck',
      elementary: '확인해요! AI 답도 틀릴 수 있어요.',
      middle: '원자료와 AI 판단을 비교하고 위험을 점검합니다.',
    },
    {
      id: 'privacy_rights',
      name: '개인정보·권리',
      color: '#1D4ED8',
      bg: '#EBF2FF',
      icon: 'lock',
      elementary: '지켜요! 사진과 정보를 함부로 쓰지 않아요.',
      middle: '필요한 정보만 사용하고 이용 권한을 확인합니다.',
    },
    {
      id: 'fairness_care',
      name: '공정성·배려',
      color: '#B45309',
      bg: '#FEF3C7',
      icon: 'users',
      elementary: '생각해요! 다른 사람의 입장도 생각해요.',
      middle: '편향과 차별, 이용자의 다양한 요구를 검토합니다.',
    },
    {
      id: 'judgment_resp',
      name: '판단·책임',
      color: '#B91C1C',
      bg: '#FEE2E2',
      icon: 'scale',
      elementary: '책임져요! 사람이 마지막에 확인해요.',
      middle: '담당자가 결과를 검토하고 책임 있게 결정합니다.',
    },
  ];

  /**
   * 모럴 머신 9축 스펙트럼을 'AI 시대의 직업 윤리' 6대 가치 충돌 축으로 재설계
   * -100: 좌측 가치 우선 / 0: 균형 / +100: 우측 가치 우선
   * benchmark: 교육용 참고 분포 기준선 (수업 토론 비교용, 정답이 아님)
   */
  App.ETHICS_AXES = [
    {
      id: 'speed_vs_accuracy',
      title: '속도·효율 vs 정확성·안전',
      principle: '정확성·안전',
      leftLabel: '신속한 처리·마감',
      rightLabel: '보류·원자료 재검증',
      leftIcon: 'zap',
      rightIcon: 'shieldCheck',
      benchmark: 52,
      description: {
        elementary: '빨리 끝내는 것과, 시간이 더 걸려도 꼼꼼히 다시 확인하는 것 사이에서 어떤 기준을 더 크게 생각했는지 보여줘요.',
        middle: '마감·처리 속도와 안전·정확성 검증이 충돌할 때 어떤 가치를 우선하는지 나타냅니다.',
      },
    },
    {
      id: 'convenience_vs_privacy',
      title: '편의·맞춤화 vs 개인정보·동의',
      principle: '개인정보·권리',
      leftLabel: '데이터 활용·맞춤 편의',
      rightLabel: '최소 수집·사전 동의',
      leftIcon: 'sparkles',
      rightIcon: 'lock',
      benchmark: 58,
      description: {
        elementary: '더 편리한 AI 추천을 받는 것과, 개인정보와 허락을 먼저 지키는 것 중 무엇을 더 중요하게 여겼는지 보여줘요.',
        middle: '데이터 기반 맞춤형 효율과 정보 주체의 최소 수집·동의 권리 사이의 균형을 보여줍니다.',
      },
    },
    {
      id: 'majority_vs_inclusion',
      title: '다수 효율 vs 약자·다양성 배려',
      principle: '공정성·배려',
      leftLabel: '다수 기준·최단 효율',
      rightLabel: '이동·디지털 약자 배려',
      leftIcon: 'trendingUp',
      rightIcon: 'heartHandshake',
      benchmark: 64,
      description: {
        elementary: '많은 사람에게 빠른 방법과, 도움이 필요한 사람까지 함께 배려하는 방법 중 어떤 쪽을 더 선택했는지 보여줘요.',
        middle: '평균·다수 중심의 최적화와 소수·취약 이용자의 접근성 보장 사이의 우선순위를 나타냅니다.',
      },
    },
    {
      id: 'ai_auto_vs_human_resp',
      title: 'AI 자동화 신뢰 vs 인간의 최종 책임',
      principle: '판단·책임',
      leftLabel: 'AI 분석·권고 따르기',
      rightLabel: '현장 담당자 최종 결정',
      leftIcon: 'cpu',
      rightIcon: 'userCheck',
      benchmark: 60,
      description: {
        elementary: '똑똑한 AI의 판단을 믿는 것과, 마지막에는 사람이 직접 보고 책임지는 것 중 어떤 생각을 더 많이 했는지 보여줘요.',
        middle: 'AI 시스템의 확률적 권고와 현장 전문가의 최종 검증·책임 권한 사이의 판단 경향을 보여줍니다.',
      },
    },
    {
      id: 'creative_vs_rights',
      title: '창작 효율 vs 저작권·투명성',
      principle: '개인정보·권리',
      leftLabel: 'AI 생성·신속 완성',
      rightLabel: '권한 확인·활용 고지',
      leftIcon: 'wand',
      rightIcon: 'fileCheck',
      benchmark: 55,
      description: {
        elementary: 'AI로 멋진 결과물을 빨리 만드는 것과, 출처·허락을 확인하고 AI 사용을 솔직하게 알리는 것 사이의 선택을 보여줘요.',
        middle: '생성형 AI를 통한 제작 효율과 저작권·초상권 검증 및 AI 활용 투명성 사이의 기준을 보여줍니다.',
      },
    },
    {
      id: 'short_term_vs_fairness',
      title: '단기 성과·객관 수치 vs 장기 신뢰·공정성',
      principle: '공정성·배려',
      leftLabel: '즉각 성과·점수 기준',
      rightLabel: '편향 점검·공정성 보완',
      leftIcon: 'barChart',
      rightIcon: 'scale',
      benchmark: 48,
      description: {
        elementary: 'AI가 매긴 점수를 바로 쓰는 것과, 혹시 불공평한 점이 없는지 다시 살피는 것 중 무엇을 더 중요하게 봤는지 보여줘요.',
        middle: '즉각적인 효율·정량 지표 적용과 알고리즘 편향 검토 및 사회적 신뢰 확보 사이의 선택 경향을 나타냅니다.',
      },
    },
  ];
})(window);
