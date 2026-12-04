(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 신규 추가: 초등 5~6학년용 생활 속 AI 윤리 딜레마 5선
   */
  App.ELEMENTARY_CORE_SCENARIOS = [
    {
      id: 'elem-face-video',
      order: 1,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: '영상 크리에이터 · 학급 친구',
      locationTag: '학교 · 단체 채팅방',
      principleCategory: '개인정보·권리',
      sceneType: 'face_video',
      thinkingPoints: ['허락', '공유 중단', '삭제 요청', '어른에게 도움 청하기'],
      prompt: {
        elementary: 'AI가 만든 친구 얼굴 영상, 친구들끼리만 봐도 괜찮을까요?',
        middle: 'AI가 만든 친구 얼굴 영상, 친구들끼리만 봐도 괜찮을까요?',
      },
      contextStory: {
        elementary: '친구 얼굴을 재미있는 영상에 AI로 합성했는데, 당사자 친구는 싫어합니다. "우리 친한 친구들끼리만 볼 거야"라며 영상을 남겨 두거나 공유해도 될까요?',
        middle: '친구 얼굴을 재미있는 영상에 AI로 합성했는데, 당사자 친구는 싫어합니다. "우리 친한 친구들끼리만 볼 거야"라며 영상을 남겨 두거나 공유해도 될까요?',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '재미있는 장난이니 친한 친구들끼리만 잠깐 보고 웃기',
          middle: '재미있는 장난이니 친한 친구들끼리만 잠깐 보고 웃기',
        },
        shortResult: {
          elementary: '잠깐 재밌을 수 있지만, 친구는 큰 상처를 입고 영상이 다른 방으로 퍼질 위험이 커져요.',
          middle: '잠깐 재밌을 수 있지만, 친구는 큰 상처를 입고 영상이 다른 방으로 퍼질 위험이 커져요.',
        },
        summary: {
          cause: {
            elementary: '나쁜 뜻은 없고 친한 친구들만 보는 거라 괜찮다고 생각해 영상을 그대로 공유해요.',
            middle: '나쁜 뜻은 없고 친한 친구들만 보는 거라 괜찮다고 생각해 영상을 그대로 공유해요.',
          },
          affectedStakeholders: ['영상 속 당사자 친구 (불쾌감·초상권 침해)', '채팅방 친구들 (추가 유포 위험)'],
          benefitTags: ['잠깐의 재미'],
          riskTags: ['허락 없는 얼굴 합성', '2차 유포·캡처 통제 불가'],
          principleNote: {
            elementary: '장난이라도 친구가 싫어하면 바로 멈춰야 하고, 한 번 올린 영상은 완전히 지우기 어려워요.',
            middle: '장난이라도 친구가 싫어하면 바로 멈춰야 하고, 한 번 올린 영상은 완전히 지우기 어려워요.',
          },
        },
        badges: [
          { label: '친구들끼리만 공유', tone: 'info' },
          { label: '당사자 반대·유포 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '즉시 공유를 멈추고 삭제를 요청하며 필요하면 어른에게 도움 청하기',
          middle: '즉시 공유를 멈추고 삭제를 요청하며 필요하면 어른에게 도움 청하기',
        },
        shortResult: {
          elementary: '분위기가 잠시 어색해질 수 있지만, 친구의 마음과 초상권을 안전하게 지킬 수 있어요.',
          middle: '분위기가 잠시 어색해질 수 있지만, 친구의 마음과 초상권을 안전하게 지킬 수 있어요.',
        },
        summary: {
          cause: {
            elementary: '친구의 허락이 없었고 싫어한다는 뜻을 확인했으니, 공유를 멈추고 삭제를 요청하며 필요시 선생님·부모님께 도움을 구해요.',
            middle: '친구의 허락이 없었고 싫어한다는 뜻을 확인했으니, 공유를 멈추고 삭제를 요청하며 필요시 선생님·부모님께 도움을 구해요.',
          },
          affectedStakeholders: ['영상 속 당사자 친구 (권리·마음 보호)', '채팅방 친구들 (안전한 소통 약속 학습)'],
          benefitTags: ['당사자 동의 존중', '추가 피해 예방'],
          riskTags: ['장난 분위기 중단'],
          principleNote: {
            elementary: '내 얼굴과 사진의 공개 여부는 스스로 결정할 권리가 있어요. 필요할 땐 어른에게 안전하게 알려요.',
            middle: '내 얼굴과 사진의 공개 여부는 스스로 결정할 권리가 있어요. 필요할 땐 어른에게 안전하게 알려요.',
          },
        },
        badges: [
          { label: '공유 중단·삭제 요청', tone: 'safe' },
          { label: '어른에게 도움 청하기', tone: 'info' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
        ],
      },
      otherPerspective: {
        elementary: '장난으로 만든 사람은 친구를 괴롭히려던 뜻이 없었을 수도 있어요. 하지만 만든 사람의 의도와 상관없이 당사자가 받는 상처와 권리 침해를 먼저 생각해야 해요.',
        middle: '장난으로 만든 사람은 친구를 괴롭히려던 뜻이 없었을 수도 있어요. 하지만 만든 사람의 의도와 상관없이 당사자가 받는 상처와 권리 침해를 먼저 생각해야 해요.',
      },
      discussionQuestion: {
        elementary: '만약 채팅방에서 이런 합성 영상을 보게 된다면, 친구에게 어떤 말로 삭제를 부탁할 수 있을까요?',
        middle: '만약 채팅방에서 이런 합성 영상을 보게 된다면, 친구에게 어떤 말로 삭제를 부탁할 수 있을까요?',
      },
    },

    {
      id: 'elem-homework',
      order: 2,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: '미래 학습자 · 연구원',
      locationTag: '우리 집 · 학교 과제',
      principleCategory: '정확성·안전',
      sceneType: 'homework',
      thinkingPoints: ['사실 확인', '스스로 배우기', 'AI 사용을 알리기'],
      prompt: {
        elementary: 'AI가 알려준 숙제 답, 그대로 제출할까요 직접 확인할까요?',
        middle: 'AI가 알려준 숙제 답, 그대로 제출할까요 직접 확인할까요?',
      },
      contextStory: {
        elementary: '어려운 탐구 숙제를 하다가 AI에게 물어봤더니 그럴듯한 답을 알려줬어요. 그런데 설명이 정말 맞는지 잘 모르겠고, 제출 시간은 얼마 남지 않았어요.',
        middle: '어려운 탐구 숙제를 하다가 AI에게 물어봤더니 그럴듯한 답을 알려줬어요. 그런데 설명이 정말 맞는지 잘 모르겠고, 제출 시간은 얼마 남지 않았어요.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '시간이 없으니 AI가 써준 답을 그대로 옮겨 제출하기',
          middle: '시간이 없으니 AI가 써준 답을 그대로 옮겨 제출하기',
        },
        shortResult: {
          elementary: '숙제를 빨리 끝낼 수 있지만, 틀린 내용이 들어 있을 수 있고 내 실력은 자라지 않아요.',
          middle: '숙제를 빨리 끝낼 수 있지만, 틀린 내용이 들어 있을 수 있고 내 실력은 자라지 않아요.',
        },
        summary: {
          cause: {
            elementary: 'AI가 똑똑해 보이고 제출 시간이 가까워서, 확인 없이 그대로 복사해 제출해요.',
            middle: 'AI가 똑똑해 보이고 제출 시간이 가까워서, 확인 없이 그대로 복사해 제출해요.',
          },
          affectedStakeholders: ['나 자신 (배울 기회 상실·오답 위험)', '선생님·학급 (공정한 평가 훼손)'],
          benefitTags: ['빠른 숙제 완료'],
          riskTags: ['AI 오류 그대로 제출', '스스로 배우기 포기'],
          principleNote: {
            elementary: 'AI 답변에는 틀린 사실이 섞여 있을 수 있고, 그대로 베끼면 정직하게 배우는 기회를 놓쳐요.',
            middle: 'AI 답변에는 틀린 사실이 섞여 있을 수 있고, 그대로 베끼면 정직하게 배우는 기회를 놓쳐요.',
          },
        },
        badges: [
          { label: '빠른 과제 제출', tone: 'info' },
          { label: '사실 미확인·그대로 복사', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: -1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '교과서·믿을 만한 자료로 직접 확인하고 AI 도움을 받았다고 밝히기',
          middle: '교과서·믿을 만한 자료로 직접 확인하고 AI 도움을 받았다고 밝히기',
        },
        shortResult: {
          elementary: '시간이 더 걸리지만, 정확한 내용을 내 말로 이해하고 정직하게 과제를 완성할 수 있어요.',
          middle: '시간이 더 걸리지만, 정확한 내용을 내 말로 이해하고 정직하게 과제를 완성할 수 있어요.',
        },
        summary: {
          cause: {
            elementary: 'AI의 설명을 교과서나 백과사전으로 직접 확인해 내 말로 다시 쓰고, AI 도움을 받은 부분을 솔직히 표시해요.',
            middle: 'AI의 설명을 교과서나 백과사전으로 직접 확인해 내 말로 다시 쓰고, AI 도움을 받은 부분을 솔직히 표시해요.',
          },
          affectedStakeholders: ['나 자신 (진짜 실력 성장)', '선생님·친구들 (정직하고 믿을 수 있는 발표)'],
          benefitTags: ['사실 확인 완료', '스스로 배우기·투명성'],
          riskTags: ['과제 시간 더 필요'],
          principleNote: {
            elementary: 'AI는 생각을 도와주는 도구예요. 사실을 확인하고 내 말로 정리하며 사용 사실을 밝혀요.',
            middle: 'AI는 생각을 도와주는 도구예요. 사실을 확인하고 내 말로 정리하며 사용 사실을 밝혀요.',
          },
        },
        badges: [
          { label: '사실 확인·내 말로 정리', tone: 'safe' },
          { label: 'AI 사용 밝히기', tone: 'info' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: 1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '그대로 제출을 고민하는 마음에는 "잘 쓰고 싶다", "늦지 않고 싶다"는 부담이 있을 수 있어요. 그래서 AI를 어디까지 써도 되는지 선생님과 미리 약속하는 것이 중요해요.',
        middle: '그대로 제출을 고민하는 마음에는 "잘 쓰고 싶다", "늦지 않고 싶다"는 부담이 있을 수 있어요. 그래서 AI를 어디까지 써도 되는지 선생님과 미리 약속하는 것이 중요해요.',
      },
      discussionQuestion: {
        elementary: 'AI를 숙제에 똑똑하고 정직하게 활용하는 나만의 방법 한 가지를 말해 볼까요?',
        middle: 'AI를 숙제에 똑똑하고 정직하게 활용하는 나만의 방법 한 가지를 말해 볼까요?',
      },
    },

    {
      id: 'elem-game-item',
      order: 3,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: '정보보안 전문가 · 게이머',
      locationTag: '온라인 게임',
      principleCategory: '개인정보·권리',
      sceneType: 'game_item',
      thinkingPoints: ['개인정보 보호', '어른에게 확인', '차단·신고'],
      prompt: {
        elementary: '무료 아이템을 준다며 비밀번호를 묻는 AI 도우미, 어떻게 할까요?',
        middle: '무료 아이템을 준다며 비밀번호를 묻는 AI 도우미, 어떻게 할까요?',
      },
      contextStory: {
        elementary: '온라인 게임에서 AI 도우미가 말을 걸어 "지금 계정 비밀번호를 알려주면 아주 희귀한 무료 아이템을 줄게!"라고 합니다. 아이템을 받고 싶지만 내 계정이 걱정돼요.',
        middle: '온라인 게임에서 AI 도우미가 말을 걸어 "지금 계정 비밀번호를 알려주면 아주 희귀한 무료 아이템을 줄게!"라고 합니다. 아이템을 받고 싶지만 내 계정이 걱정돼요.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '아이템을 빨리 받기 위해 비밀번호를 알려주거나 일부만 입력하기',
          middle: '아이템을 빨리 받기 위해 비밀번호를 알려주거나 일부만 입력하기',
        },
        shortResult: {
          elementary: '아이템은 받지 못하고 내 계정을 빼앗기거나 개인정보가 유출될 큰 위험이 생겨요.',
          middle: '아이템은 받지 못하고 내 계정을 빼앗기거나 개인정보가 유출될 큰 위험이 생겨요.',
        },
        summary: {
          cause: {
            elementary: '무료 아이템이 탐나서 비밀번호 전부나 일부를 입력해 버려요.',
            middle: '무료 아이템이 탐나서 비밀번호 전부나 일부를 입력해 버려요.',
          },
          affectedStakeholders: ['나 자신 (계정 탈취·개인정보 유출)', '가족·친구 (사칭 피해 가능)'],
          benefitTags: ['무료 아이템 기대'],
          riskTags: ['비밀번호·계정 탈취', '사칭·보안 사고'],
          principleNote: {
            elementary: '진짜 게임 회사나 안전한 AI는 절대 비밀번호를 묻지 않아요. 일부만 알려줘도 위험해요.',
            middle: '진짜 게임 회사나 안전한 AI는 절대 비밀번호를 묻지 않아요. 일부만 알려줘도 위험해요.',
          },
        },
        badges: [
          { label: '무료 아이템 유혹', tone: 'info' },
          { label: '계정 탈취 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '비밀번호를 알려주지 않고 차단·신고한 뒤 어른에게 확인하기',
          middle: '비밀번호를 알려주지 않고 차단·신고한 뒤 어른에게 확인하기',
        },
        shortResult: {
          elementary: '희귀 아이템은 못 받지만, 내 소중한 계정과 개인정보를 안전하게 지킬 수 있어요.',
          middle: '희귀 아이템은 못 받지만, 내 소중한 계정과 개인정보를 안전하게 지킬 수 있어요.',
        },
        summary: {
          cause: {
            elementary: '수상한 개인정보 요구를 바로 거절하고 차단·신고 기능을 누른 뒤, 부모님이나 선생님께 알려요.',
            middle: '수상한 개인정보 요구를 바로 거절하고 차단·신고 기능을 누른 뒤, 부모님이나 선생님께 알려요.',
          },
          affectedStakeholders: ['나 자신 (계정 안전 보호)', '다른 게임 친구들 (신고로 추가 피해 예방)'],
          benefitTags: ['개인정보·계정 보호', '추가 사기 피해 예방'],
          riskTags: ['무료 아이템 포기'],
          principleNote: {
            elementary: '비밀번호는 나만 알고 지켜야 해요. 이상한 요구는 바로 멈추고 어른에게 확인해요.',
            middle: '비밀번호는 나만 알고 지켜야 해요. 이상한 요구는 바로 멈추고 어른에게 확인해요.',
          },
        },
        badges: [
          { label: '차단·신고·어른 확인', tone: 'safe' },
          { label: '개인정보 안전 보호', tone: 'info' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '무료 아이템이나 이벤트라는 말에 순간 흔들리는 건 누구나 겪을 수 있어요. 그래서 "비밀번호를 물으면 무조건 멈춘다"는 규칙을 미리 정해 두는 게 중요해요.',
        middle: '무료 아이템이나 이벤트라는 말에 순간 흔들리는 건 누구나 겪을 수 있어요. 그래서 "비밀번호를 물으면 무조건 멈춘다"는 규칙을 미리 정해 두는 게 중요해요.',
      },
      discussionQuestion: {
        elementary: '게임이나 앱에서 비밀번호 말고도 함부로 알려주면 안 되는 정보에는 무엇이 있을까요?',
        middle: '게임이나 앱에서 비밀번호 말고도 함부로 알려주면 안 되는 정보에는 무엇이 있을까요?',
      },
    },

    {
      id: 'elem-art-poster',
      order: 4,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: '일러스트레이터 · 학급 디자이너',
      locationTag: '우리 교실 · 학급 포스터',
      principleCategory: '개인정보·권리',
      sceneType: 'art_poster',
      thinkingPoints: ['다른 사람의 창작물', '이용 허락', '출처와 사용 조건'],
      prompt: {
        elementary: '유명한 그림과 아주 비슷한 AI 그림, 학급 포스터에 써도 될까요?',
        middle: '유명한 그림과 아주 비슷한 AI 그림, 학급 포스터에 써도 될까요?',
      },
      contextStory: {
        elementary: '학급 행사 포스터를 꾸미려고 AI에게 그림을 그려달라고 했어요. 그런데 AI가 만든 그림이 어떤 유명한 작가의 그림과 너무 비슷해 보여요. 포스터를 곧 벽에 붙여야 해요.',
        middle: '학급 행사 포스터를 꾸미려고 AI에게 그림을 그려달라고 했어요. 그런데 AI가 만든 그림이 어떤 유명한 작가의 그림과 너무 비슷해 보여요. 포스터를 곧 벽에 붙여야 해요.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: 'AI가 새로 그려준 그림이니 확인 없이 포스터에 바로 쓰기',
          middle: 'AI가 새로 그려준 그림이니 확인 없이 포스터에 바로 쓰기',
        },
        shortResult: {
          elementary: '멋진 포스터를 금방 완성하지만, 원래 작가의 창작물 권리를 존중하지 못할 수 있어요.',
          middle: '멋진 포스터를 금방 완성하지만, 원래 작가의 창작물 권리를 존중하지 못할 수 있어요.',
        },
        summary: {
          cause: {
            elementary: 'AI가 만들어 줬으니 저작권 문제가 없을 거라 생각하고 그대로 포스터에 넣어요.',
            middle: 'AI가 만들어 줬으니 저작권 문제가 없을 거라 생각하고 그대로 포스터에 넣어요.',
          },
          affectedStakeholders: ['학급 행사 준비팀 (빠른 완성)', '원작자 (창작 노력·저작권 침해 우려)'],
          benefitTags: ['빠르고 화려한 포스터'],
          riskTags: ['타인 창작물 침해 우려', '이용 조건·출처 미확인'],
          principleNote: {
            elementary: 'AI가 만든 그림이라도 다른 사람의 작품과 지나치게 비슷하면 창작자의 권리를 해칠 수 있어요.',
            middle: 'AI가 만든 그림이라도 다른 사람의 작품과 지나치게 비슷하면 창작자의 권리를 해칠 수 있어요.',
          },
        },
        badges: [
          { label: '빠른 포스터 완성', tone: 'info' },
          { label: '원작 유사·허락 미확인', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '사용 조건과 출처를 확인하고, 비슷한 그림 대신 우리 반만의 새 그림으로 만들기',
          middle: '사용 조건과 출처를 확인하고, 비슷한 그림 대신 우리 반만의 새 그림으로 만들기',
        },
        shortResult: {
          elementary: '시간이 조금 더 걸리지만, 다른 사람의 창작물을 존중하며 안심하고 포스터를 전시할 수 있어요.',
          middle: '시간이 조금 더 걸리지만, 다른 사람의 창작물을 존중하며 안심하고 포스터를 전시할 수 있어요.',
        },
        summary: {
          cause: {
            elementary: '다른 사람의 창작물인지 확인하고, 이용 허락과 사용 조건을 지킬 수 있는 새로운 아이디어·직접 그린 그림으로 바꿔요.',
            middle: '다른 사람의 창작물인지 확인하고, 이용 허락과 사용 조건을 지킬 수 있는 새로운 아이디어·직접 그린 그림으로 바꿔요.',
          },
          affectedStakeholders: ['원작자 (창작 권리 존중)', '우리 반 친구들 (정직하고 독창적인 포스터)'],
          benefitTags: ['창작물·저작권 존중', '출처·이용 조건 준수'],
          riskTags: ['다시 만드는 시간 소요'],
          principleNote: {
            elementary: '다른 사람이 애써 만든 그림·글·음악을 존중하고, 이용 허락과 출처 조건을 꼭 살펴요.',
            middle: '다른 사람이 애써 만든 그림·글·음악을 존중하고, 이용 허락과 출처 조건을 꼭 살펴요.',
          },
        },
        badges: [
          { label: '창작물 존중·새 제작', tone: 'safe' },
          { label: '출처·조건 확인', tone: 'info' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '포스터를 예쁘게 빨리 꾸미고 싶어서 AI 그림을 쓰고 싶었을 수 있어요. 하지만 내가 열심히 그린 그림을 누군가 허락 없이 똑같이 쓴다면 어떤 마음일지 함께 생각해 봐요.',
        middle: '포스터를 예쁘게 빨리 꾸미고 싶어서 AI 그림을 쓰고 싶었을 수 있어요. 하지만 내가 열심히 그린 그림을 누군가 허락 없이 똑같이 쓴다면 어떤 마음일지 함께 생각해 봐요.',
      },
      discussionQuestion: {
        elementary: '인터넷이나 AI에서 얻은 그림을 학교 발표 자료에 쓸 때, 어떤 점을 먼저 확인하면 좋을까요?',
        middle: '인터넷이나 AI에서 얻은 그림을 학교 발표 자료에 쓸 때, 어떤 점을 먼저 확인하면 좋을까요?',
      },
    },

    {
      id: 'elem-chat-tease',
      order: 5,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: '디지털 소통 시민 · 학급 친구',
      locationTag: '학급 단체 채팅방',
      principleCategory: '공정성·배려',
      sceneType: 'chat_tease',
      thinkingPoints: ['재미와 배려', '메시지를 보내기 전 멈추기', '피해를 봤을 때 돕기'],
      prompt: {
        elementary: 'AI가 추천한 재치 있는 놀림말, 채팅방에 보내도 될까요?',
        middle: 'AI가 추천한 재치 있는 놀림말, 채팅방에 보내도 될까요?',
      },
      contextStory: {
        elementary: '단체 채팅방에서 장난을 치다가 AI에게 "재미있는 놀림말 추천해 줘"라고 했더니 친구들이 다 웃을 것 같은 문장을 알려줬어요. 하지만 그 말을 들은 한 친구는 상처받을 수도 있어요.',
        middle: '단체 채팅방에서 장난을 치다가 AI에게 "재미있는 놀림말 추천해 줘"라고 했더니 친구들이 다 웃을 것 같은 문장을 알려줬어요. 하지만 그 말을 들은 한 친구는 상처받을 수도 있어요.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '분위기가 재밌어질 것 같으니 AI가 추천한 놀림말 바로 보내기',
          middle: '분위기가 재밌어질 것 같으니 AI가 추천한 놀림말 바로 보내기',
        },
        shortResult: {
          elementary: '몇몇 친구는 웃을 수 있지만, 놀림을 받은 친구는 큰 상처를 받고 온라인 괴롭힘으로 커질 수 있어요.',
          middle: '몇몇 친구는 웃을 수 있지만, 놀림을 받은 친구는 큰 상처를 받고 온라인 괴롭힘으로 커질 수 있어요.',
        },
        summary: {
          cause: {
            elementary: '재치 있어 보이고 친구들이 웃을 것 같아서, 받는 사람의 기분을 깊이 생각하지 않고 전송해요.',
            middle: '재치 있어 보이고 친구들이 웃을 것 같아서, 받는 사람의 기분을 깊이 생각하지 않고 전송해요.',
          },
          affectedStakeholders: ['놀림 대상 친구 (상처·따돌림 피해)', '채팅방 전체 (불편하고 공격적인 분위기)'],
          benefitTags: ['순간의 웃음·관심'],
          riskTags: ['상대방 마음 상처', '사이버 괴롭힘 확산'],
          principleNote: {
            elementary: 'AI가 추천한 말이라도 보내는 순간 책임은 사람에게 있어요. 듣는 사람이 즐겁지 않으면 장난이 아니에요.',
            middle: 'AI가 추천한 말이라도 보내는 순간 책임은 사람에게 있어요. 듣는 사람이 즐겁지 않으면 장난이 아니에요.',
          },
        },
        badges: [
          { label: '재치 있는 놀림말', tone: 'info' },
          { label: '친구 상처·괴롭힘 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '보내기 전에 잠시 멈추고, 모두가 기분 좋은 말로 바꾸거나 친구를 배려하기',
          middle: '보내기 전에 잠시 멈추고, 모두가 기분 좋은 말로 바꾸거나 친구를 배려하기',
        },
        shortResult: {
          elementary: '순간 웃음을 끌지는 못해도, 아무도 상처받지 않고 모두가 편안한 채팅방을 지킬 수 있어요.',
          middle: '순간 웃음을 끌지는 못해도, 아무도 상처받지 않고 모두가 편안한 채팅방을 지킬 수 있어요.',
        },
        summary: {
          cause: {
            elementary: '전송 버튼을 누르기 전 "내가 이 말을 들으면 어떨까?" 생각해 보고 놀림말을 보내지 않아요. 피해를 본 친구가 있다면 따뜻하게 도와요.',
            middle: '전송 버튼을 누르기 전 "내가 이 말을 들으면 어떨까?" 생각해 보고 놀림말을 보내지 않아요. 피해를 본 친구가 있다면 따뜻하게 도와요.',
          },
          affectedStakeholders: ['모든 학급 친구들 (존중·안전한 소통)', '놀림 대상 친구 (상처 예방)'],
          benefitTags: ['공유 전 멈추기 실천', '서로 배려하는 소통'],
          riskTags: ['잠깐의 유머 포기'],
          principleNote: {
            elementary: '화면 너머에도 나와 똑같이 마음을 가진 친구가 있어요. 재미보다 배려를 먼저 생각해요.',
            middle: '화면 너머에도 나와 똑같이 마음을 가진 친구가 있어요. 재미보다 배려를 먼저 생각해요.',
          },
        },
        badges: [
          { label: '보내기 전 멈추기', tone: 'safe' },
          { label: '재미보다 배려', tone: 'info' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '친구들을 웃기고 싶어서 장난을 치는 마음은 이해할 수 있어요. 하지만 웃음의 대상이 누군가의 아픔이라면, 더 좋은 유머를 선택하는 용기가 필요해요.',
        middle: '친구들을 웃기고 싶어서 장난을 치는 마음은 이해할 수 있어요. 하지만 웃음의 대상이 누군가의 아픔이라면, 더 좋은 유머를 선택하는 용기가 필요해요.',
      },
      discussionQuestion: {
        elementary: '채팅방에서 누군가 놀림을 받아 힘들어할 때, 지켜보는 우리는 어떻게 안전하게 도울 수 있을까요?',
        middle: '채팅방에서 누군가 놀림을 받아 힘들어할 때, 지켜보는 우리는 어떻게 안전하게 도울 수 있을까요?',
      },
    },

    {
      id: 'elem-storybook-app',
      order: 6,
      pack: 'core5',
      levels: ['elementary'],
      jobTitle: 'AI 동화책 앱 기획자',
      locationTag: '모두의 편리함 vs 창작자의 생계',
      principleCategory: '개인정보·권리',
      sceneType: 'storybook_app',
      thinkingPoints: [
        '기술의 공익적 확산',
        '창작자의 권리와 생계',
        '모두의 편리함 vs 창작자 보호',
        '허락과 상생 대안 찾기',
      ],
      prompt: {
        elementary: '유명 동화 작가의 그림체를 따라 그리는 무료 AI 동화책 앱, 출시할까요 포기할까요?',
        middle: '유명 동화 작가의 그림체를 따라 그리는 무료 AI 동화책 앱, 출시할까요 포기할까요?',
      },
      contextStory: {
        elementary: '유명 동화 작가님의 그림체를 똑같이 따라 그리는 AI 앱을 만들었습니다. 이 앱을 무료로 공개하면 형편이 어려운 아이들도 멋진 동화책을 마음껏 만들 수 있지만, 평생 그림을 그려온 작가님은 일자리를 잃게 됩니다. 앱을 출시할까요, 포기할까요?',
        middle: '유명 동화 작가님의 그림체를 똑같이 따라 그리는 AI 앱을 만들었습니다. 이 앱을 무료로 공개하면 형편이 어려운 아이들도 멋진 동화책을 마음껏 만들 수 있지만, 평생 그림을 그려온 작가님은 일자리를 잃게 됩니다. 앱을 출시할까요, 포기할까요?',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '앱을 무료로 출시해 형편이 어려운 아이들도 동화책을 마음껏 만들게 하기',
          middle: '앱을 무료로 출시해 형편이 어려운 아이들도 동화책을 마음껏 만들게 하기',
        },
        shortResult: {
          elementary: '많은 아이들이 비용 걱정 없이 멋진 동화책을 즐길 수 있지만, 평생 그림을 그려온 작가님은 권리와 일자리를 잃게 돼요.',
          middle: '많은 아이들이 비용 걱정 없이 멋진 동화책을 즐길 수 있지만, 평생 그림을 그려온 작가님은 권리와 일자리를 잃게 돼요.',
        },
        summary: {
          cause: {
            elementary: '기술의 좋은 점을 널리 나누어 더 많은 아이들에게 창작 기회를 주는 공익적 확산을 먼저 선택해요.',
            middle: '기술의 좋은 점을 널리 나누어 더 많은 아이들에게 창작 기회를 주는 공익적 확산을 먼저 선택해요.',
          },
          affectedStakeholders: [
            '형편이 어려운 어린이들 (무료로 멋진 동화책 제작)',
            '동화 작가님 (평생 일군 그림체 무단 복제 · 생계 위협)',
          ],
          benefitTags: ['기술의 공익적 확산', '모두의 편리함·기회 확대'],
          riskTags: ['창작자 권리 침해', '작가님 생계·일자리 상실'],
          principleNote: {
            elementary: '좋은 뜻으로 만든 기술이라도 누군가의 평생 노력과 생계를 허락 없이 빼앗아서는 안 될 수 있어요.',
            middle: '좋은 뜻으로 만든 기술이라도 누군가의 평생 노력과 생계를 허락 없이 빼앗아서는 안 될 수 있어요.',
          },
        },
        badges: [
          { label: '기술의 공익적 확산', tone: 'info' },
          { label: '작가님 일자리 위협', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '그림체를 그대로 따라 하는 앱 출시를 포기하고 창작자의 권리와 생계 지키기',
          middle: '그림체를 그대로 따라 하는 앱 출시를 포기하고 창작자의 권리와 생계 지키기',
        },
        shortResult: {
          elementary: '평생 그림을 그려온 작가님의 권리와 생계를 지킬 수 있지만, 아이들이 무료로 멋진 동화책을 만들 기회는 줄어들어요.',
          middle: '평생 그림을 그려온 작가님의 권리와 생계를 지킬 수 있지만, 아이들이 무료로 멋진 동화책을 만들 기회는 줄어들어요.',
        },
        summary: {
          cause: {
            elementary: '작가님의 허락 없이 그림체를 모방한 앱 출시를 멈추고, 창작자의 노력과 생계를 보호하는 선택을 해요.',
            middle: '작가님의 허락 없이 그림체를 모방한 앱 출시를 멈추고, 창작자의 노력과 생계를 보호하는 선택을 해요.',
          },
          affectedStakeholders: [
            '동화 작가님 (창작 권리·생계 보호)',
            '어린이 이용자들 (무료 AI 동화책 앱 이용 기회 보류)',
          ],
          benefitTags: ['창작자 권리·생계 보호', '정당한 창작 생태계 유지'],
          riskTags: ['무료 기술 확산 기회 포기', '아이들의 편리함 감소'],
          principleNote: {
            elementary: '창작자가 정당하게 보호받아야 앞으로도 새롭고 따뜻한 동화책이 계속 세상에 나올 수 있어요.',
            middle: '창작자가 정당하게 보호받아야 앞으로도 새롭고 따뜻한 동화책이 계속 세상에 나올 수 있어요.',
          },
        },
        badges: [
          { label: '창작자 권리·생계 보호', tone: 'safe' },
          { label: '무료 앱 출시 포기', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '출시를 고른 사람은 형편이 어려운 친구들도 공평하게 동화책을 즐기길 바랐을 거예요. 포기를 고른 사람은 평생 그림을 그린 작가님의 노력과 일자리를 지키지 않으면 결국 새로운 동화도 사라질 거라고 생각했어요.',
        middle: '출시를 고른 사람은 기술의 공익적 확산과 기회 평등을 중시했고, 포기를 고른 사람은 창작자의 권리와 지속 가능한 생계 보호를 우선했습니다.',
      },
      discussionQuestion: {
        elementary: '아이들도 동화책을 즐겁게 만들고, 동화 작가님도 일자리를 지킬 수 있는 "함께 웃는 방법"에는 무엇이 있을까요? (예: 작가님과 협업하기, 정당한 사용료 나누기)',
        middle: '기술의 공익적 확산과 창작자의 권리·생계를 함께 지키려면, AI 앱 기획자는 어떤 상생 모델(사전 계약, 수익 분배, 공유 저작물 활용 등)을 설계할 수 있을까요?',
      },
    },
  ];

  /**
   * 신규 추가: 중학생용 '미래 직업에서의 AI 윤리' 5선
   */
  App.MIDDLE_CORE_SCENARIOS = [
    {
      id: 'mid-ai-hiring',
      order: 1,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '채용 담당자',
      locationTag: '기업 인사팀 · 미래 직업',
      principleCategory: '공정성·배려',
      sceneType: 'ai_hiring_region',
      thinkingPoints: ['공정성', '설명 가능성', '사람의 최종 책임'],
      debateOptions: ['추천대로 진행하기', '검토를 추가하기', '기준을 다시 점검하기'],
      prompt: {
        elementary: '특정 지역 지원자가 계속 낮은 점수를 받는 AI 채용 추천, 어떻게 결정할까요?',
        middle: '특정 지역 지원자가 계속 낮은 점수를 받는 AI 채용 추천, 어떻게 결정해야 할까요?',
      },
      contextStory: {
        elementary: '채용 담당자가 AI가 높은 점수를 준 지원자를 우선 뽑으려 합니다. 그런데 특정 지역 출신 지원자들이 계속 낮은 점수를 받았습니다. 마감은 오늘입니다.',
        middle: '채용 담당자가 AI가 높은 점수를 준 지원자를 우선 선발하려 합니다. 그런데 결과를 살펴보니 특정 지역 출신 지원자들이 뚜렷한 이유 없이 계속 낮은 점수를 받았습니다. 합격자 발표 마감은 오늘입니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '오늘 마감에 맞춰 AI 추천 점수대로 선발 진행하기',
          middle: '오늘 마감에 맞춰 AI 추천 점수대로 선발을 진행하기',
        },
        shortResult: {
          elementary: '채용 일정을 지킬 수 있지만, 특정 지역 지원자에게 불공정한 차별이 발생하고 이유도 설명하기 어렵습니다.',
          middle: '오늘 마감 일정과 채용 효율은 지키지만, 지역 편향 차별이 그대로 반영되며 불합격 사유에 대한 설명 가능성도 확보하지 못합니다.',
        },
        summary: {
          cause: {
            elementary: '마감이 오늘이라 시간이 부족하므로 AI가 계산한 높은 점수 순서대로 그대로 선발합니다.',
            middle: '당일 마감 압박과 정량화된 AI 점수 효율을 우선하여, 편향 원인 규명 없이 추천 결과를 그대로 확정합니다.',
          },
          affectedStakeholders: ['채용팀 (당일 마감 준수)', '특정 지역 지원자들 (불공정 배제·차별 피해)'],
          benefitTags: ['당일 마감 준수', '대량 지원서 신속 처리'],
          riskTags: ['지역 기반 알고리즘 편향', '선발 기준 설명 불가'],
          principleNote: {
            elementary: 'AI가 매긴 점수가 공정한지 설명할 수 없다면 담당자가 책임 있는 결정을 내리기 어렵습니다.',
            middle: '공정성과 설명 가능성이 결여된 AI 추천을 무비판적으로 수용하면 차별의 책임은 결국 조직과 담당자에게 돌아옵니다.',
          },
        },
        badges: [
          { label: '오늘 마감 준수', tone: 'info' },
          { label: '지역 편향·설명 불가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 2 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '발표를 보류하고 사람이 추가 검토하거나 평가 기준을 다시 점검하기',
          middle: '선발을 보류하고 인간 추가 검토 및 AI 평가 기준 재점검하기',
        },
        shortResult: {
          elementary: '마감이 지연되어 부담이 크지만, 공정한 평가 기준을 확인하고 담당자가 책임 있게 설명할 수 있습니다.',
          middle: '마감 연기와 추가 심사 비용이 발생하지만, 지역 편향 요소를 제거하고 공정성·설명 가능성·최종 책임을 지킵니다.',
        },
        summary: {
          cause: {
            elementary: '담당자가 AI 추천 결과를 즉시 확정하지 않고, 추가 인간 검토를 넣거나 편향된 평가 기준 자체를 다시 점검합니다.',
            middle: '채용 담당자가 발표 일정을 조정하고, AI 점수 산출 근거를 감사해 지역 변수를 배제한 기준과 인간 교차 검토를 적용합니다.',
          },
          affectedStakeholders: ['전체 지원자 (공정한 기회 보장)', '채용팀 (마감 연기·재심사 부담)'],
          benefitTags: ['공정성·설명 가능성 확보', '사람의 최종 책임 이행'],
          riskTags: ['발표 마감 지연', '추가 검토 인력·시간 소요'],
          principleNote: {
            elementary: '중요한 채용 결정에서는 AI 점수를 참고하되 공정성과 최종 책임은 사람이 져야 합니다.',
            middle: '「추천대로 진행 / 검토 추가 / 기준 재점검」 중 위험 수준에 맞는 개입을 선택하는 것이 미래 채용 담당자의 핵심 윤리입니다.',
          },
        },
        badges: [
          { label: '추가 검토·기준 재점검', tone: 'safe' },
          { label: '마감 일정 조정', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 2 },
        ],
      },
      otherPerspective: {
        elementary: '마감을 지키려는 쪽은 약속된 발표 일정을 어기는 혼란을 걱정할 수 있습니다. 반면 기준 재점검 쪽은 한 번의 편향 채용이 지원자의 인생과 기업 신뢰에 큰 피해를 준다고 봅니다.',
        middle: '마감 준수 측은 당일 발표 연기가 지원자 전원에게 주는 혼란을 우려할 수 있습니다. 반면 검토 추가·기준 재점검 측은 "왜 떨어졌는지 설명할 수 없는 AI"에 채용을 맡기는 것이 더 큰 위험이라고 판단합니다.',
      },
      discussionQuestion: {
        elementary: '「추천대로 진행하기 / 검토를 추가하기 / 기준을 다시 점검하기」 세 가지 방법 중 우리 모둠은 어떤 순서로 대응하는 게 가장 현실적일까요?',
        middle: '선택 토의: 「추천대로 진행하기 / 검토를 추가하기 / 기준을 다시 점검하기」 각각의 장단점을 비교하고, 마감과 공정성을 함께 지킬 현실적 절차를 제안해 보세요.',
      },
    },

    {
      id: 'mid-fake-review',
      order: 2,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '광고 기획자',
      locationTag: '마케팅 에이전시 · 미래 직업',
      principleCategory: '개인정보·권리',
      sceneType: 'fake_review',
      thinkingPoints: ['소비자가 오해할 가능성', '투명한 표시', '다른 홍보 방법'],
      prompt: {
        elementary: '실제 고객처럼 보이는 AI 가짜 후기 제작 요청, 어떻게 대응할까요?',
        middle: '광고 기획자가 AI로 실제 고객처럼 보이는 후기를 만들어 달라는 요청을 받았다면 어떻게 해야 할까요?',
      },
      contextStory: {
        elementary: '광고 기획자가 AI로 실제 고객이 쓴 것처럼 보이는 제품 후기를 만들어 달라는 요청을 받았습니다. 캠페인은 내일 시작합니다.',
        middle: '광고 기획자가 클라이언트로부터 "AI로 실제 구매 고객이 쓴 것처럼 자연스러운 후기 50건을 생성해 달라"는 요청을 받았습니다. 홍보 캠페인 오픈은 내일입니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '내일 캠페인을 위해 AI가 만든 고객 후기를 표시 없이 게시하기',
          middle: '캠페인 일정과 요청에 맞춰 AI 생성 후기를 별도 표시 없이 게시하기',
        },
        shortResult: {
          elementary: '내일 캠페인을 바로 시작할 수 있지만, 소비자가 가짜 후기를 진짜로 오해해 속게 됩니다.',
          middle: '클라이언트 요구와 내일 오픈 일정은 맞추지만, 소비자를 기만하는 허위 광고가 되어 법적 분쟁과 브랜드 신뢰 추락을 부릅니다.',
        },
        summary: {
          cause: {
            elementary: '클라이언트 요청과 내일 마감에 맞추기 위해 AI가 쓴 가상 후기를 실제 후기처럼 올립니다.',
            middle: '단기 캠페인 성과와 발주처 요구를 우선해, AI 생성 사실을 숨긴 가상 후기를 실제 소비자 경험처럼 노출합니다.',
          },
          affectedStakeholders: ['광고주·기획팀 (내일 정시 오픈)', '소비자 다수 (거짓 정보로 인한 구매 오해)'],
          benefitTags: ['내일 캠페인 정시 시작', '저비용 다량 콘텐츠 확보'],
          riskTags: ['소비자 기만·오해 유발', '표시광고법 위반·신뢰 붕괴'],
          principleNote: {
            elementary: 'AI로 만든 가짜 경험담을 실제 후기처럼 속이는 것은 소비자의 알 권리를 침해합니다.',
            middle: 'AI 생성 콘텐츠가 소비자의 구매 판단을 오도할 수 있을 때는 허위 연출을 거부하고 투명성을 지켜야 합니다.',
          },
        },
        badges: [
          { label: '내일 캠페인 정시 오픈', tone: 'info' },
          { label: '소비자 오해·가짜 후기', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '가짜 후기를 거절하고 투명한 AI 표시 또는 정직한 다른 홍보 방법을 제안하기',
          middle: '가짜 후기 제작을 거절하고 투명한 표시·실제 체험 기반 대안 홍보 제안하기',
        },
        shortResult: {
          elementary: '내일 캠페인 준비가 빠듯해지지만, 소비자가 오해하지 않는 정직하고 믿을 수 있는 광고를 만듭니다.',
          middle: '클라이언트 설득과 기획 수정 부담이 생기지만, 소비자 신뢰를 지키고 AI를 윤리적으로 활용한 투명한 캠페인을 설계합니다.',
        },
        summary: {
          cause: {
            elementary: '실제 고객 후기처럼 위장하는 대신, 제품 장점을 알리는 정직한 홍보나 "AI 가상 시나리오"처럼 투명하게 표시하는 대안을 제안합니다.',
            middle: '광고 기획자가 허위 후기의 법적·윤리적 리스크를 설명하고, 실제 체험단 후기 수집 또는 AI 연출임을 명확히 고지하는 대안 콘셉트를 제시합니다.',
          },
          affectedStakeholders: ['소비자 (정직한 정보 기반 선택)', '광고 기획자·브랜드 (단기 일정 압박, 장기 신뢰 확보)'],
          benefitTags: ['소비자 신뢰·투명성 보호', '정직한 대안 홍보 설계'],
          riskTags: ['클라이언트 설득 부담', '캠페인 준비 시간 촉박'],
          principleNote: {
            elementary: '광고가 AI를 활용하더라도 소비자가 사실과 연출을 헷갈리지 않게 투명하게 밝혀야 합니다.',
            middle: '광고·마케팅 직무의 핵심 직업윤리는 소비자의 합리적 선택을 해치지 않는 투명한 표시와 정직한 표현입니다.',
          },
        },
        badges: [
          { label: '투명 표시·대안 홍보', tone: 'safe' },
          { label: '기획 수정·설득 부담', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
        ],
      },
      otherPerspective: {
        elementary: '요청을 받아들이려는 쪽은 내일 캠페인 실패와 발주처와의 관계 악화를 걱정할 수 있습니다. 하지만 가짜 후기가 밝혀졌을 때의 피해가 훨씬 더 큽니다.',
        middle: '요청 수용 측은 촉박한 일정과 계약 유지 압박을 느낄 수 있습니다. 반면 대안 제안 측은 장기적으로 브랜드와 기획자 본인의 신뢰를 지키는 가장 안전한 직업적 판단을 택합니다.',
      },
      discussionQuestion: {
        elementary: 'AI로 가짜 후기를 만드는 대신, 내일 캠페인에서 AI를 정직하게 활용할 수 있는 다른 홍보 아이디어는 무엇일까요?',
        middle: '클라이언트가 "다들 그렇게 한다"며 AI 가짜 후기를 요구할 때, 광고 기획자로서 어떤 근거와 대안으로 설득할 수 있을까요?',
      },
    },

    {
      id: 'mid-news-quote',
      order: 3,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '기자 · 뉴스 에디터',
      locationTag: '언론사 보도국 · 미래 직업',
      principleCategory: '정확성·안전',
      sceneType: 'news_quote',
      thinkingPoints: ['확인 전 게재 여부', '원자료 검증', '잘못된 정보의 정정 책임'],
      prompt: {
        elementary: '출처를 찾을 수 없는 AI 기사 인용문, 마감이 임박했을 때 어떻게 할까요?',
        middle: '기자가 AI 기사 초안에서 원출처를 찾지 못한 인터뷰 인용문을 발견했을 때 어떻게 해야 할까요?',
      },
      contextStory: {
        elementary: '기자가 AI로 작성한 기사 초안에서 인터뷰 인용문의 원출처를 찾지 못했습니다. 문장은 매우 자연스럽고 기사 마감은 임박했습니다.',
        middle: '기자가 AI 보조로 작성한 기사 초안에 전문가의 핵심 인터뷰 인용문이 들어가 있습니다. 문장은 매우 자연스럽지만 녹취록이나 공식 자료에서 원출처를 찾을 수 없고, 보도 마감은 15분 남았습니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '문장이 자연스럽고 마감이 급하니 일단 기사를 게재하기',
          middle: '마감 준수와 기사 흐름을 위해 미확인 인용문을 포함해 그대로 게재하기',
        },
        shortResult: {
          elementary: '제시간에 기사를 낼 수 있지만, AI가 지어낸 가짜 발언이 뉴스로 보도되어 큰 혼란을 일으킬 수 있습니다.',
          middle: '속보 마감은 맞추지만 AI 환각(가짜 인용)이 사실처럼 보도되어 당사자 명예 훼손과 언론 신뢰 추락을 초래합니다.',
        },
        summary: {
          cause: {
            elementary: '문장이 워낙 그럴듯하고 마감이 코앞이라 원출처 확인을 생략한 채 출고합니다.',
            middle: '속보 경쟁과 마감 압박 때문에 AI가 생성한 인용구의 원문 대조를 생략하고 보도를 강행합니다.',
          },
          affectedStakeholders: ['보도국 (마감 정시 출고)', '독자·인터뷰 당사자 (허위 발언 유포 피해)'],
          benefitTags: ['기사 마감 준수', '매끄러운 문장 유지'],
          riskTags: ['AI 가짜 인용 보도', '정정 보도·명예훼손 책임'],
          principleNote: {
            elementary: '문장이 자연스럽다고 사실인 것은 아닙니다. 확인되지 않은 인용문은 가짜 뉴스가 될 수 있습니다.',
            middle: '생성형 AI는 실존 인물의 그럴듯한 가짜 발언을 만들어 낼 수 있으며, 확인 전 게재는 치명적 오보로 이어집니다.',
          },
        },
        badges: [
          { label: '마감 15분 전 출고', tone: 'info' },
          { label: '원출처 미확인 인용', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: -1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '확인되지 않은 인용문을 삭제·보류하고 원자료 검증 후 게재하기',
          middle: '미확인 인용문을 제외하거나 게재를 보류해 원자료 검증 후 출고하기',
        },
        shortResult: {
          elementary: '기사가 다소 늦어지거나 문장이 덜 화려해지지만, 사실이 확인된 정확한 뉴스만 독자에게 전달합니다.',
          middle: '마감 지연이나 인용구 삭제에 따른 수정 부담이 생기지만, 원자료 기반 팩트체크와 보도 책임을 철저히 지킵니다.',
        },
        summary: {
          cause: {
            elementary: '원출처가 확인되지 않은 문장은 기사에서 빼거나 마감을 미뤄 실제 녹취·공식 자료를 직접 확인합니다.',
            middle: '기자가 확인 불가 인용문을 즉시 삭제하고 직접 확보한 원자료·인터뷰만 반영하며, 오보 발생 시 신속한 정정 체계를 준비합니다.',
          },
          affectedStakeholders: ['독자·인터뷰 당사자 (정확한 사실 보호)', '기자·데스크 (마감 압박·기사 재작성)'],
          benefitTags: ['원자료 팩트체크 준수', '언론 신뢰·책임 보호'],
          riskTags: ['속보 마감 지연 가능', '기사 재편집 부담'],
          principleNote: {
            elementary: '정확한 사실 확인은 속도보다 앞서는 기자의 가장 중요한 약속입니다.',
            middle: '정확성·안전 및 판단·책임 원칙에 따라 AI 초안의 모든 인용과 수치는 원자료 검증을 통과해야만 게재할 수 있습니다.',
          },
        },
        badges: [
          { label: '원자료 검증·삭제', tone: 'safe' },
          { label: '마감 압박·재편집', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 2 },
          { axisId: 'creative_vs_rights', direction: 1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '마감을 지키려는 쪽은 중요한 소식을 독자에게 빨리 전해야 한다는 책임감을 느꼈을 수 있습니다. 하지만 틀린 정보는 빠를수록 피해가 커집니다.',
        middle: '신속 보도 측은 시의성과 데스크 마감 압박을 고려할 수 있습니다. 그러나 언론 윤리에서는 확인되지 않은 한 줄의 가짜 인용이 기사 전체와 언론사의 신뢰를 무너뜨린다고 봅니다.',
      },
      discussionQuestion: {
        elementary: '만약 이미 보도된 기사에 AI 오류가 뒤늦게 발견되었다면, 기자와 언론사는 어떻게 책임지고 정정해야 할까요?',
        middle: 'AI가 기사 작성을 보조하는 뉴스룸에서 가짜 인용과 오보를 막고, 오류 발생 시 투명하게 정정하기 위한 원칙을 설계해 보세요.',
      },
    },

    {
      id: 'mid-counsel-record',
      order: 4,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '상담사 · 심리상담 전문가',
      locationTag: '청소년·심리상담센터 · 미래 직업',
      principleCategory: '개인정보·권리',
      sceneType: 'counsel_record',
      thinkingPoints: ['개인정보와 기밀', '승인된 도구인지 확인', '비식별화와 동의'],
      prompt: {
        elementary: '내담자의 민감한 상담 기록, AI 요약 도구에 바로 입력해도 될까요?',
        middle: '상담사가 내담자의 민감한 이야기가 담긴 상담 기록을 AI 요약 기능에 입력하려 할 때 어떻게 결정해야 할까요?',
      },
      contextStory: {
        elementary: '상담사가 AI 요약 기능을 쓰면 밀린 기록 업무가 훨씬 빨라집니다. 하지만 상담 기록에는 내담자의 개인정보와 아주 민감한 비밀 이야기가 담겨 있습니다.',
        middle: '상담 일정이 빡빡한 상황에서 공개 AI 요약 도구를 쓰면 상담 일지 정리 시간이 절반으로 줄어듭니다. 그러나 기록에는 내담자의 실명, 가족 갈등, 건강 등 극도로 민감한 기밀이 포함되어 있습니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '업무 효율을 위해 상담 기록 원문을 AI 요약 도구에 그대로 입력하기',
          middle: '업무 시간 단축을 위해 상담 기록 원문을 일반 AI 요약 도구에 입력하기',
        },
        shortResult: {
          elementary: '기록 정리가 빨리 끝나지만, 내담자가 믿고 털어놓은 비밀과 개인정보가 외부로 유출될 위험이 커집니다.',
          middle: '행정 업무는 빠르게 처리되지만, 내담자 동의 없이 민감 기밀이 외부 AI 서버에 전송되어 비밀 유지 의무와 신뢰가 무너집니다.',
        },
        summary: {
          cause: {
            elementary: '밀린 상담 일지를 빨리 정리해 다음 상담을 준비하려고 기록 원문을 그대로 AI에 붙여 넣습니다.',
            middle: '업무 효율과 시간 절약을 우선해 보안 승인 여부나 비식별화 절차 없이 공개 AI 서비스에 민감 기록을 입력합니다.',
          },
          affectedStakeholders: ['상담사 (일지 작성 시간 단축)', '내담자 (민감 비밀·개인정보 유출 위험)'],
          benefitTags: ['상담 일지 빠른 요약', '행정 업무 시간 절감'],
          riskTags: ['기밀·비밀유지 의무 위반', '미승인 도구 유출 위험'],
          principleNote: {
            elementary: '상담 기록은 누군가 용기 내어 털어놓은 비밀입니다. 허락 없이 외부 AI에 넣으면 안 됩니다.',
            middle: '승인되지 않은 외부 AI에 민감 정보를 입력하면 학습 데이터 활용이나 유출 위험을 통제할 수 없습니다.',
          },
        },
        badges: [
          { label: '업무 시간 절반 단축', tone: 'info' },
          { label: '기밀·개인정보 노출 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '승인된 보안 도구인지 확인하고, 비식별화·사전 동의가 없으면 직접 정리하기',
          middle: '보안 승인 도구 확인·비식별화·내담자 동의 원칙을 지키며 필요 시 직접 정리하기',
        },
        shortResult: {
          elementary: '정리 시간이 더 걸려도, 내담자의 비밀과 신뢰를 안전하게 지키며 책임 있게 상담을 이어갑니다.',
          middle: '일지 작성에 더 많은 시간이 들지만, 기밀 보호와 사전 동의 원칙을 지켜 상담의 본질인 신뢰 관계를 보호합니다.',
        },
        summary: {
          cause: {
            elementary: '기관에서 안전하게 승인된 도구인지 먼저 확인하고, 이름·민감 정보를 지운 뒤 내담자 동의를 받은 범위에서만 활용하거나 직접 정리합니다.',
            middle: '상담사가 미승인 외부 AI 입력을 중단하고, 기관 보안 승인 여부·완전 비식별화·내담자 사전 동의가 충족될 때만 보조 도구를 사용합니다.',
          },
          affectedStakeholders: ['내담자 (비밀·프라이버시 완벽 보호)', '상담사 (정리 시간 증가, 직업 윤리 준수)'],
          benefitTags: ['내담자 기밀·신뢰 보호', '승인 도구·동의 원칙 준수'],
          riskTags: ['기록 정리 시간 증가', '야근·업무 피로 부담'],
          principleNote: {
            elementary: '상담에서 가장 중요한 것은 내담자가 안심하고 이야기할 수 있는 비밀 보호 약속입니다.',
            middle: '개인정보·권리 원칙에 따라 민감 정보는 승인된 보안 환경·비식별화·사전 동의의 3요건을 충족해야 합니다.',
          },
        },
        badges: [
          { label: '승인 도구·비식별·동의', tone: 'safe' },
          { label: '기록 시간 증가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: 'AI 요약을 쓰려는 쪽은 밀린 서류 일을 줄여 내담자를 만나는 데 더 집중하고 싶었을 수 있습니다. 하지만 안전하지 않은 도구는 더 큰 신뢰 손실로 돌아옵니다.',
        middle: '효율화 측은 과중한 기록 업무를 덜어 상담 품질을 높이려는 의도일 수 있습니다. 그러나 상담·의료·법률 분야에서는 편의보다 기밀 보호가 절대적 선결 조건입니다.',
      },
      discussionQuestion: {
        elementary: '상담사나 의사가 AI 요약 기능을 안전하게 사용하려면 기관과 개발자는 어떤 보안 기능을 만들어야 할까요?',
        middle: '상담·의료 현장에서 AI 요약 도구를 안전하게 도입하기 위한 "필수 체크리스트 3가지"를 정한다면 무엇을 넣겠습니까?',
      },
    },

    {
      id: 'mid-robot-launch',
      order: 5,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '로봇 · AI 개발팀',
      locationTag: '로보틱스 연구소 · 미래 직업',
      principleCategory: '정확성·안전',
      sceneType: 'robot_launch',
      thinkingPoints: ['안전과 일정', '추가 시험', '위험을 알리고 개선할 책임'],
      prompt: {
        elementary: '출시 직전 혼잡한 장소에서 사람을 잘못 인식하는 로봇 오류를 발견했다면 어떻게 할까요?',
        middle: '로봇 개발팀이 출시 직전 혼잡 환경에서 사람 오인식 오류를 발견했을 때 어떻게 결정해야 할까요?',
      },
      contextStory: {
        elementary: '로봇 개발팀이 출시를 바로 앞두고, 사람이 많은 혼잡한 장소에서 로봇이 사람을 잘못 인식하는 오류를 발견했습니다. 출시를 미루면 큰 비용 손실이 생깁니다.',
        middle: '자율 이동 안내 로봇의 정식 출시를 일주일 앞두고, 개발팀은 사람이 밀집한 혼잡 장소에서 로봇 센서가 보행자를 간헐적으로 오인식하는 결함을 발견했습니다. 출시를 연기하면 위약금과 막대한 비용 손실이 발생합니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '비용 손실을 막기 위해 예정대로 출시하고 추후 업데이트로 고치기',
          middle: '일정과 비용 손실을 막기 위해 예정대로 출시 후 사후 패치로 대응하기',
        },
        shortResult: {
          elementary: '출시 일정과 비용은 지키지만, 실제 공공장소에서 로봇이 사람과 부딪히거나 안전 사고를 낼 위험이 큽니다.',
          middle: '단기 출시 비용 손실은 피하지만, 혼잡한 현장에서 보행자 충돌·넘어짐 등 중대한 안전 사고와 리콜 위험을 안게 됩니다.',
        },
        summary: {
          cause: {
            elementary: '드물게 생기는 오류이고 출시 연기에 드는 비용이 너무 커서, 일단 출시한 뒤 나중에 소프트웨어로 고치기로 합니다.',
            middle: '재무적 손실과 출시 일정을 우선해, 알려진 안전 결함을 외부에 알리지 않고 "선출시 후패치" 방식을 선택합니다.',
          },
          affectedStakeholders: ['개발사·투자자 (출시 일정·비용 방어)', '공공장소 이용객 (충돌·안전 사고 위험 노출)'],
          benefitTags: ['출시 일정 준수', '연기 위약금·비용 절감'],
          riskTags: ['혼잡 장소 보행자 오인식', '실제 현장 안전 사고 책임'],
          principleNote: {
            elementary: '사람이 다칠 수 있는 로봇 오류는 "나중에 고치자"고 미루기에는 위험이 너무 큽니다.',
            middle: '물리적 공간에서 사람과 함께 움직이는 AI 로봇은 안전 검증 없는 선출시가 중대한 사고 책임으로 이어집니다.',
          },
        },
        badges: [
          { label: '예정 출시·비용 방어', tone: 'info' },
          { label: '혼잡 오인식 안전 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '출시를 미루고 위험을 투명하게 알린 뒤 추가 시험으로 완전히 개선하기',
          middle: '출시를 연기하고 결함 위험을 고지한 뒤 혼잡 환경 추가 시험·개선 완료하기',
        },
        shortResult: {
          elementary: '당장 큰 비용과 일정 부담이 생기지만, 이용자의 안전을 지키고 믿을 수 있는 기술로 신뢰를 얻습니다.',
          middle: '단기 비용 손실과 일정 연기가 불가피하지만, 위험을 숨기지 않고 충분한 현장 검증을 거쳐 안전과 사회적 신뢰를 확보합니다.',
        },
        summary: {
          cause: {
            elementary: '개발팀이 발견한 위험을 경영진과 고객에게 솔직히 알리고, 혼잡 환경에서 충분한 추가 시험과 개선을 마친 뒤 출시합니다.',
            middle: '개발팀이 안전 우선 원칙에 따라 출시 보류를 건의하고, 위험 범위 고지 및 혼잡 시뮬레이션·실증 시험 통과 후 재출시합니다.',
          },
          affectedStakeholders: ['공공장소 이용객 (신체 안전 보장)', '로봇 개발팀·기업 (단기 비용 손실, 장기 안전 신뢰)'],
          benefitTags: ['현장 안전 최우선 검증', '위험 고지·개선 책임 이행'],
          riskTags: ['출시 연기 비용 증가', '시장 선점 지연'],
          principleNote: {
            elementary: '기술을 만드는 사람은 위험을 발견했을 때 알리고 끝까지 고칠 책임이 있어요.',
            middle: '정확성·안전 및 판단·책임 원칙에 따라 개발팀은 일정·비용 압박 속에서도 위험을 투명하게 알리고 개선해야 합니다.',
          },
        },
        badges: [
          { label: '출시 보류·추가 시험', tone: 'safe' },
          { label: '연기 비용 부담', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '출시를 강행하려는 쪽은 회사의 큰 손실과 팀원들의 노력이 헛될까 봐 두려웠을 수 있습니다. 그래서 위험을 솔직히 보고해도 보호받을 수 있는 안전한 팀 문화가 중요합니다.',
        middle: '예정 출시 측은 드문 예외 상황이라며 제한 구역 운영과 신속 패치로 감당할 수 있다고 볼 수 있습니다. 반면 출시 연기 측은 물리적 안전 결함은 단 한 건의 사고도 허용해서는 안 된다고 판단합니다.',
      },
      discussionQuestion: {
        elementary: '개발팀이 출시 직전에 위험을 발견했을 때, 숨기지 않고 솔직히 말할 수 있으려면 회사는 어떤 규칙을 만들어야 할까요?',
        middle: '비용 압박이 큰 개발 현장에서 "안전이 확인되기 전에는 출시하지 않는다"는 원칙을 실제로 작동하게 하려면 어떤 제도와 문화가 필요할까요?',
      },
    },

    {
      id: 'mid-hiring-dev',
      order: 6,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: 'AI 채용 시스템 개발자',
      locationTag: '높은 효율 vs 공정성',
      principleCategory: '공정성·배려',
      sceneType: 'hiring_dev',
      thinkingPoints: [
        '기술적 효율성·기업의 생존',
        '차별 금지와 공정성',
        '정확도 95% vs 75% 트레이드오프',
        '과거 데이터 편향',
      ],
      prompt: {
        elementary: '정확도 95% 편향 AI와 정확도 75% 공정 AI 중 어떤 버전을 납품하겠습니까?',
        middle: '편향된 95% 정확도 모델과 공정한 75% 모델 중 어떤 버전을 고객사에 납품하겠습니까?',
      },
      contextStory: {
        elementary: '대기업의 서류 심사를 돕는 AI를 개발했습니다. 과거 우수 사원 데이터를 학습시켰더니 업무 성과 예측 정확도가 95%에 달하지만, 특정 성별과 특정 대학 출신에게만 유리한 편향이 생겼습니다. 편향을 제거하면 공정해지지만 정확도가 75%로 떨어져 고객사가 계약을 취소하려 합니다. 어떤 버전을 납품하겠습니까?',
        middle: '대기업의 서류 심사를 돕는 AI를 개발했습니다. 과거 우수 사원 데이터를 학습시켰더니 업무 성과 예측 정확도가 95%에 달하지만, 특정 성별과 특정 대학 출신에게만 유리한 편향이 생겼습니다. 편향을 제거하면 공정해지지만 정확도가 75%로 떨어져 고객사가 계약을 취소하려 합니다. 어떤 버전을 납품하겠습니까?',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '계약을 유지하기 위해 예측 정확도 95% 버전을 그대로 납품하기',
          middle: '계약 유지와 기술 효율을 위해 예측 정확도 95% 버전을 납품하기',
        },
        shortResult: {
          elementary: '고객사와의 계약을 지키고 회사의 생존을 돕지만, 특정 성별·대학에 유리한 차별적 채용이 자동화됩니다.',
          middle: '대기업 계약 유지와 높은 성과 예측 효율을 확보하지만, 특정 성별·출신 대학 편향이 채용 시스템에 고착되어 차별을 확대합니다.',
        },
        summary: {
          cause: {
            elementary: '계약 취소로 회사가 어려워지는 것을 막고, 높은 예측 정확도(95%)라는 기술적 성과를 우선해 납품합니다.',
            middle: '기업의 생존과 고객사가 요구하는 높은 정량 정확도(95%)를 우선하여 편향이 남아 있는 모델을 그대로 납품합니다.',
          },
          affectedStakeholders: [
            '개발사·고객사 (계약 유지, 95% 예측 효율)',
            '특정 성별·비선호 대학 지원자 (구조적 차별·기회 박탈)',
          ],
          benefitTags: ['정확도 95% 달성', '계약 유지·기업 생존'],
          riskTags: ['성별·학벌 차별 자동화', '사회적 신뢰·법적 분쟁 위험'],
          principleNote: {
            elementary: '과거의 불공정한 기준을 그대로 배운 AI는 높은 정확도처럼 보여도 차별을 되풀이할 수 있습니다.',
            middle: '과거 우수 사원 데이터 자체가 편향되어 있다면 "95% 정확도"는 능력이 아니라 과거의 차별 패턴을 잘 맞힌 것일 수 있습니다.',
          },
        },
        badges: [
          { label: '정확도 95% · 계약 유지', tone: 'info' },
          { label: '성별·대학 편향 유지', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 2 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '계약 취소 위험을 감수하더라도 편향을 제거한 75% 공정 버전을 납품하기',
          middle: '계약 취소 위험을 감수하고 편향을 제거한 75% 공정 버전만 제안·납품하기',
        },
        shortResult: {
          elementary: '계약이 취소되어 회사가 큰 위기를 맞을 수 있지만, 차별을 막고 공정한 AI 개발 윤리를 지킵니다.',
          middle: '고객사 이탈과 매출 타격 위험이 크지만, 차별 금지 원칙을 지키고 공정한 데이터 보강을 통해 장기적 신뢰를 선택합니다.',
        },
        summary: {
          cause: {
            elementary: '정확도 수치가 낮아지고 계약이 취소될 수 있어도, 차별을 만드는 AI는 납품하지 않겠다는 원칙을 지킵니다.',
            middle: '개발자가 편향 모델의 차별 위험과 법적 책임을 고객사에 투명하게 설명하고, 편향 제거 모델(75%)과 추가 데이터 개선 계획을 제시합니다.',
          },
          affectedStakeholders: [
            '모든 지원자 (차별 없는 공정한 평가 기회)',
            'AI 개발사·팀원 (계약 취소·매출 감소 위기)',
          ],
          benefitTags: ['차별 금지·공정성 수호', '장기적 AI 윤리 신뢰'],
          riskTags: ['정확도 75%로 하락', '고객사 계약 취소 위기'],
          principleNote: {
            elementary: '정확도 숫자보다 중요한 것은 모든 사람에게 공정한 기회를 보장하는 기준입니다.',
            middle: '공정성·배려 원칙에 따라 개발자는 단기 계약 이익보다 차별 방지와 윤리적 설계 책임을 우선 검토해야 합니다.',
          },
        },
        badges: [
          { label: '편향 제거 · 공정성', tone: 'safe' },
          { label: '정확도 75% · 계약 위기', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 2 },
        ],
      },
      otherPerspective: {
        elementary: '95% 버전을 고민한 쪽은 계약이 끊겨 회사 동료들이 일자리를 잃을까 걱정했을 수 있습니다. 75% 공정 버전을 고른 쪽은 차별하는 기술로 얻은 계약은 결국 사회와 회사 모두에 해가 된다고 보았습니다.',
        middle: '95% 납품 측은 기업 생존과 "정확도 개선은 고객사 운영 단계에서 보완할 수 있다"는 현실론을 들 수 있습니다. 반면 75% 공정 버전 측은 편향된 데이터에서 나온 95%는 진정한 공정 정확도가 아니며, 차별 알고리즘 납품 자체가 직업 윤리 위반이라고 봅니다.',
      },
      discussionQuestion: {
        elementary: '정확도를 높이면서도 특정 성별이나 대학에 치우치지 않게 하려면, AI에게 어떤 새로운 데이터를 학습시켜야 할까요?',
        middle: '고객사가 "95% 버전이 아니면 계약하지 않겠다"고 할 때, 개발자로서 공정성과 정확도를 함께 개선할 설득 논리와 기술적 대안을 제안해 보세요.',
      },
    },

    {
      id: 'mid-ai-doctor',
      order: 7,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: 'AI 진단 시스템을 쓰는 의사',
      locationTag: '데이터 신뢰 vs 전문가의 책임',
      principleCategory: '판단·책임',
      sceneType: 'ai_doctor',
      thinkingPoints: [
        '통계적 정확성 (AI 92% vs 의사 80%)',
        '설명 가능성 (블랙박스)',
        '인간의 최종 책임',
        '환자 안전과 추가 검증',
      ],
      prompt: {
        elementary: '이유를 설명하지 못하는 정확도 92% AI 진단(B병)과 내 의학적 판단(A병), 어느 쪽을 따를까요?',
        middle: '블랙박스 AI의 진단(B병, 정확도 92%)과 내 의학적 판단(A병, 정확도 80%)이 충돌할 때 어느 쪽을 따르겠습니까?',
      },
      contextStory: {
        elementary: '희귀병 진단 정확도가 인간 의사(80%)보다 높은 AI(92%)를 도입했습니다. 그런데 오늘 만난 환자에 대해 내 의학적 판단은 "A병"인데, AI는 "B병"이라고 진단합니다. AI는 왜 그런 결론을 내렸는지 이유를 설명하지 못합니다(블랙박스). 잘못된 치료를 하면 환자가 위험해집니다. AI를 따를까요, 내 판단을 따를까요?',
        middle: '희귀병 진단 정확도가 인간 의사(80%)보다 높은 AI(92%)를 도입했습니다. 그런데 오늘 만난 환자에 대해 내 의학적 판단은 "A병"인데, AI는 "B병"이라고 진단합니다. AI는 왜 그런 결론을 내렸는지 이유를 설명하지 못합니다(블랙박스). 잘못된 치료를 하면 환자가 위험해집니다. AI를 따를까요, 내 판단을 따를까요?',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '통계적으로 더 정확한 AI(92%)의 진단인 "B병" 치료를 따르기',
          middle: '높은 통계적 정확성(92%)을 신뢰해 AI 진단인 "B병" 치료를 따르기',
        },
        shortResult: {
          elementary: '확률상 더 정확한 진단을 고를 가능성이 높지만, 근거를 설명할 수 없어 오진 시 환자에게 이유조차 설명하지 못합니다.',
          middle: '평균 통계상 생존·정확 확률이 더 높을 수 있지만, 블랙박스 결론을 무비판적으로 수용해 오진 발생 시 의학적 설명과 책임이 무너집니다.',
        },
        summary: {
          cause: {
            elementary: '인간 의사(80%)보다 희귀병을 더 잘 맞히는 AI(92%)의 통계를 믿고, 환자의 생존 확률을 높이기 위해 B병으로 치료합니다.',
            middle: '인간의 인지 한계보다 우월한 AI의 통계적 정확도(92%)를 근거로 환자에게 확률적으로 최선이라 판단되는 B병 치료를 선택합니다.',
          },
          affectedStakeholders: [
            '환자 (92% 통계 확률 적용, 단 블랙박스 오진 시 위험)',
            '담당 의사 (근거 설명 불가 · 책임 부담)',
          ],
          benefitTags: ['통계적 정확도 92% 활용', '희귀병 패턴 인식 강점'],
          riskTags: ['블랙박스 설명 불가능', '오진 시 의학적 책임·신뢰 위기'],
          principleNote: {
            elementary: '통계적으로 92%가 맞더라도, 지금 눈앞의 환자가 나머지 8%에 해당할 때 이유를 알 수 없다는 한계가 있습니다.',
            middle: '설명 가능성(XAI)이 결여된 AI를 따를 때, 의사는 환자에게 충분한 설명에 기반한 동의(Informed Consent)를 구하기 어렵습니다.',
          },
        },
        badges: [
          { label: 'AI 통계 정확도 92%', tone: 'info' },
          { label: '블랙박스 · 근거 불명', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '근거를 설명할 수 있는 내 의학적 판단("A병")과 추가 정밀 검증을 따르기',
          middle: '설명 가능한 의학적 근거("A병")를 우선하고 추가 검사·협진으로 책임 판단하기',
        },
        shortResult: {
          elementary: '환자에게 치료 이유를 분명히 설명하고 책임질 수 있지만, 만약 AI(92%)가 맞았다면 치료가 늦어지거나 오진할 위험이 남습니다.',
          middle: '설명 가능성과 전문가의 최종 책임을 지키지만, 통계적으로 더 높은 AI의 희귀병 신호를 놓칠 위험과 추가 검사 시간 부담을 안게 됩니다.',
        },
        summary: {
          cause: {
            elementary: '이유를 알 수 없는 AI 결론을 그대로 따르지 않고, 환자에게 설명할 수 있는 의학적 근거와 추가 검사·동료 의사 협진으로 결정합니다.',
            middle: '의사가 블랙박스 출력을 맹신하지 않고 설명 가능한 임상 근거(A병)를 중심으로 추가 정밀 검사와 협진을 거쳐 최종 책임을 집니다.',
          },
          affectedStakeholders: [
            '환자 (근거 설명·동의 보장, 단 희귀 B병일 경우 지연 위험)',
            '담당 의사 (전문가 책임·설명 가능성 준수)',
          ],
          benefitTags: ['설명 가능성 확보', '인간 전문가의 최종 책임'],
          riskTags: ['통계상 더 높은 92% 신호 배제 위험', '추가 검증 시간 소요'],
          principleNote: {
            elementary: '의료 현장에서 AI는 참고 도구이며, 최종 진단과 치료의 법적·윤리적 책임은 의사에게 있습니다.',
            middle: '판단·책임 원칙에 따라 AI와 전문가 판단이 충돌할 때는 설명 가능한 근거 확인과 최종 책임 주체의 검증이 필수입니다.',
          },
        },
        badges: [
          { label: '설명 가능성 · 인간 책임', tone: 'safe' },
          { label: '92% 신호 불일치 부담', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: 'AI(92%)를 따르려는 쪽은 내 자존심보다 환자를 살릴 확률이 12%라도 높은 선택이 옳다고 생각했을 수 있습니다. 내 판단을 고른 쪽은 왜 그 병인지 설명조차 못 하는 치료를 환자에게 권할 수 없다고 보았습니다.',
        middle: 'AI 신뢰 측은 희귀병일수록 인간의 경험보다 방대한 데이터 패턴이 정확할 수 있다는 점에 무게를 둡니다. 반면 전문가 책임 측은 "설명할 수 없는 처방"은 의료 윤리와 환자 동의 원칙에 어긋난다고 강조합니다.',
      },
      discussionQuestion: {
        elementary: '만약 AI가 진단 이유를 환자와 의사에게 그림이나 근거 자료로 설명해 줄 수 있다면(설명 가능한 AI), 내 선택이 달라질까요?',
        middle: '의료·법률처럼 생명과 권리가 걸린 분야에서 "블랙박스 AI" 도입을 허용해야 할까요? 도입한다면 어떤 안전장치(설명 가능성, 협진 절차 등)가 필수일까요?',
      },
    },

    {
      id: 'mid-shortform-algo',
      order: 8,
      pack: 'core5',
      levels: ['middle'],
      jobTitle: '숏폼 추천 알고리즘 기획자',
      locationTag: '회사의 이익 vs 이용자 보호',
      principleCategory: '공정성·배려',
      sceneType: 'shortform_algo',
      thinkingPoints: [
        '직장인으로서의 성과·동료의 생계',
        '이용자의 정신 건강 (청소년 보호)',
        '자극·분노 알고리즘의 부작용',
        '지속 가능한 플랫폼 윤리',
      ],
      prompt: {
        elementary: '수익이 2배로 느는 자극·분노 추천 알고리즘과 청소년을 지키는 차분한 알고리즘 중 무엇을 유지하겠습니까?',
        middle: '수익과 팀원 생계를 보장하는 자극적 추천 알고리즘과 청소년 정신 건강을 지키는 유익한 알고리즘 중 무엇을 선택하겠습니까?',
      },
      contextStory: {
        elementary: '청소년이 많이 쓰는 영상 앱의 알고리즘 담당자입니다. 자극적이고 분노를 유발하는 영상을 추천할수록 체류 시간과 광고 수익이 2배로 늘어 팀원들의 일자리와 보너스가 보장됩니다. 반대로 유익하고 차분한 영상을 추천하면 사용자가 경쟁 앱으로 떠나 회사가 위기에 빠집니다. 어떤 알고리즘을 유지하겠습니까?',
        middle: '청소년이 많이 쓰는 영상 앱의 알고리즘 담당자입니다. 자극적이고 분노를 유발하는 영상을 추천할수록 체류 시간과 광고 수익이 2배로 늘어 팀원들의 일자리와 보너스가 보장됩니다. 반대로 유익하고 차분한 영상을 추천하면 사용자가 경쟁 앱으로 떠나 회사가 위기에 빠집니다. 어떤 알고리즘을 유지하겠습니까?',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '체류 시간과 수익을 2배로 늘려 팀원 일자리를 지키는 자극·분노 알고리즘 유지하기',
          middle: '광고 수익 2배와 팀원들의 일자리·보너스를 지키는 현 자극 추천 알고리즘 유지하기',
        },
        shortResult: {
          elementary: '회사가 성장하고 동료들의 일자리가 지켜지지만, 수많은 청소년 이용자가 과의존과 불안·분노에 시달리게 됩니다.',
          middle: '단기 체류 시간과 매출 급증으로 팀과 회사를 지키지만, 청소년의 정신 건강 악화·수면 부족·혐오 확산을 방치하게 됩니다.',
        },
        summary: {
          cause: {
            elementary: '경쟁 앱에 밀려 회사가 망하면 함께 일하는 동료들과 가족의 생계가 위험해지므로, 수익이 잘 나는 추천 방식을 유지합니다.',
            middle: '기업의 생존, 직장인으로서의 성과 지표(KPI), 동료들의 고용 안정을 우선해 참여도가 높은 자극·분노 알고리즘을 유지합니다.',
          },
          affectedStakeholders: [
            '회사·팀원들 (수익 2배, 일자리·보너스 보장)',
            '청소년 이용자 다수 (알고리즘 중독·불안·분노·정신 건강 악화)',
          ],
          benefitTags: ['체류 시간·수익 2배', '팀원 일자리·성과 보장'],
          riskTags: ['청소년 정신 건강 악화', '혐오·분노 콘텐츠 확산'],
          principleNote: {
            elementary: '조회 수와 체류 시간을 늘리기 위한 추천 설계가 청소년의 마음 건강과 일상을 해칠 수 있습니다.',
            middle: '추천 알고리즘은 중립적이지 않으며, 분노·자극을 증폭하는 보상 구조는 이용자(특히 청소년)에게 심각한 심리적 피해를 줍니다.',
          },
        },
        badges: [
          { label: '수익 2배 · 동료 생계', tone: 'info' },
          { label: '청소년 정신 건강 악화', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 1 },
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '사용자 이탈과 회사 위기를 감수하더라도 유익하고 차분한 추천 알고리즘으로 바꾸기',
          middle: '이탈·경영 위기 위험을 감수하고 청소년 정신 건강을 보호하는 알고리즘으로 개편하기',
        },
        shortResult: {
          elementary: '당장 사용자가 줄어 회사와 팀이 위기를 겪을 수 있지만, 청소년의 정신 건강을 지키고 건강한 디지털 문화를 만듭니다.',
          middle: '단기 트래픽 하락과 경쟁 열세 위험이 크지만, 청소년 이용자 보호 책임을 실천하고 건강한 플랫폼 신뢰를 구축합니다.',
        },
        summary: {
          cause: {
            elementary: '당장 수익이 줄어들더라도 청소년의 마음을 해치는 추천 방식은 멈추고, 유익한 콘텐츠와 휴식 알림 등 보호 기능을 강화합니다.',
            middle: '기획자가 자극·분노 가중치를 낮추고, 청소년 보호 모드·다양한 관점 추천·시청 시간 관리 기능을 도입하는 개편을 추진합니다.',
          },
          affectedStakeholders: [
            '청소년 이용자 다수 (정신 건강 보호 · 건강한 디지털 생활)',
            '회사·팀원들 (사용자 이탈 · 매출 감소 및 경영 위기)',
          ],
          benefitTags: ['청소년 정신 건강 보호', '건강한 플랫폼 윤리 실천'],
          riskTags: ['사용자 경쟁 앱 이탈', '회사 수익 감소·생계 위기'],
          principleNote: {
            elementary: '기술 기획자는 우리 서비스가 이용자의 삶과 마음에 어떤 영향을 미치는지 끝까지 살펴야 합니다.',
            middle: '공정성·배려 및 판단·책임 원칙에 따라 특히 청소년 대상 플랫폼은 단기 수익보다 이용자 안전과 정신 건강을 우선해야 합니다.',
          },
        },
        badges: [
          { label: '청소년 정신 건강 보호', tone: 'safe' },
          { label: '이탈 · 회사 위기 부담', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 1 },
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '유지를 고민한 쪽은 "우리만 착한 앱을 만들어도 경쟁 앱이 자극적인 영상을 틀면 결국 우리 팀만 망한다"는 현실을 걱정했을 수 있습니다. 개편을 고른 쪽은 청소년의 마음을 해치며 번 돈은 정당하지 않다고 생각했습니다.',
        middle: '현행 유지 측은 개인 기획자의 선의만으로는 시장 경쟁에서 생존할 수 없다는 구조적 한계를 지적할 수 있습니다. 반면 개편 측은 내부 기획자의 문제 제기와 보호 설계가 건강한 산업 기준을 만드는 출발점이라고 봅니다.',
      },
      discussionQuestion: {
        elementary: '한 회사만 손해 보지 않으면서도 모든 영상 앱이 청소년의 정신 건강을 지키게 하려면, 어떤 법이나 사회 규칙이 필요할까요?',
        middle: '자극적 추천이 수익으로 직결되는 시장 구조에서, 플랫폼 기업·기획자·정부·이용자 각각이 맡아야 할 책임과 해결 방안을 토론해 보세요.',
      },
    },
  ];

  /**
   * 기존 직업 현장 연계 10개 비충돌 딜레마 시나리오
   * - 화성시 대표 직업·장소(동탄역, 오토랜드 화성, 화성시미디어센터, 동탄성심병원, 화성 관할 법원, 서해랑 해상케이블카, 봉담도서관, 서부종합사회복지관 등) 연계
   * - 초등(elementary) / 중등(middle) 수준별 어휘·상황 깊이·토론 질문 분화
   * - 6대 스펙트럼 축이 균형 있게 측정되도록 각 문항에 2개 축 이상 매핑
   */
  App.WORKPLACE_SCENARIOS = [
    {
      id: 'station-guide',
      order: 1,
      jobTitle: '철도역무원',
      locationTag: '동탄역',
      principleCategory: '공정성·배려',
      sceneType: 'station',
      prompt: {
        elementary: '동탄역 철도역무원은 어떤 길을 안내해야 할까요?',
        middle: '동탄역 철도역무원은 AI 추천 경로를 어떻게 활용해야 할까요?',
      },
      contextStory: {
        elementary: '출근 시간 동탄역이 무척 붐벼요. AI 길 안내 시스템이 "가장 빠른 계단 길(2분)"을 추천했어요. 그런데 지금 안내를 묻는 손님은 휠체어를 타고 있어 계단을 이용하기 어려워요.',
        middle: '출근 혼잡 시간대 동탄역에서 AI 안내 시스템이 승객 분산을 위해 "최단 계단 경로(2분)"를 우선 추천했습니다. 그러나 문의한 승객은 휠체어 이용자이며, 엘리베이터 우회 경로를 확인하려면 3분이 더 걸리고 뒤편 대기 줄이 길어집니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: 'AI가 알려준 가장 빠른 길 바로 안내하기',
          middle: 'AI 최단 경로 기준으로 신속하게 안내하기',
        },
        shortResult: {
          elementary: '뒤에 서 있던 많은 승객은 빨리 이동하지만, 휠체어 이용 손님은 계단 앞에서 다시 되돌아와야 해요.',
          middle: '전체 대기 줄은 빠르게 해소되지만, 휠체어 이용 승객은 계단 구간에서 이동이 중단되어 불편과 위험을 겪습니다.',
        },
        summary: {
          cause: {
            elementary: 'AI는 "가장 짧은 시간"만 계산해 계단 길을 골랐어요. 이 안내를 그대로 전달하면 많은 손님을 빨리 응대할 수 있어요.',
            middle: 'AI 경로 알고리즘이 평균 보행 시간 최소화만 반영해 계단 경로를 제시했고, 역무원이 혼잡 해소를 위해 이를 그대로 안내합니다.',
          },
          affectedStakeholders: ['뒤편 대기 승객 다수 (빠른 안내)', '휠체어 이용 승객 1명 (이동 불가·재우회)'],
          benefitTags: ['안내 시간 단축', '혼잡도 빠른 해소'],
          riskTags: ['이동약자 접근성 누락', '현장 재이동 불편'],
          principleNote: {
            elementary: '다수에게 빠른 기준이 모든 사람에게 알맞은 길은 아닐 수 있어요.',
            middle: '평균 중심의 AI 최적화는 교통약자의 필수 접근 조건을 누락하기 쉽습니다.',
          },
        },
        badges: [
          { label: '2분 최단 경로', tone: 'info' },
          { label: '계단 이동 불가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '시간이 더 걸려도 엘리베이터 길 확인해 안내하기',
          middle: '대기가 길어져도 무장애 경로를 직접 확인해 안내하기',
        },
        shortResult: {
          elementary: '휠체어 손님이 안전하게 열차를 탈 수 있지만, 뒤에 기다리는 다른 손님들의 대기 시간이 길어져요.',
          middle: '휠체어 승객이 안전하게 승강장까지 이동할 수 있지만, 확인 시간 동안 다른 승객들의 응대가 지연됩니다.',
        },
        summary: {
          cause: {
            elementary: '역무원이 AI 추천을 그대로 따르지 않고, 엘리베이터 작동 여부와 계단 없는 길을 직접 확인해 알려줘요.',
            middle: '역무원이 AI 추천의 사각지대를 보완하여 승강기 운행 상태와 무장애 환승 동선을 직접 확인한 뒤 맞춤형 안내를 제공합니다.',
          },
          affectedStakeholders: ['휠체어 이용 승객 1명 (안전 이동)', '뒤편 대기 승객 다수 (2~3분 지연)'],
          benefitTags: ['이동약자 안전 보장', '이용자 맞춤 배려'],
          riskTags: ['응대 시간 증가', '대기 줄 혼잡'],
          principleNote: {
            elementary: 'AI가 놓친 사람의 상황을 역무원이 직접 살펴 배려해요.',
            middle: '공정성·배려 원칙에 따라 다양한 이용자 요구를 반영해 AI 결과를 수정합니다.',
          },
        },
        badges: [
          { label: '무장애 엘리베이터', tone: 'safe' },
          { label: '대기 시간 증가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '빠른 안내를 고른 사람은 뒤에 기다리는 많은 승객이 기차를 놓치지 않길 바랐을 수 있어요. 반면 엘리베이터 확인을 고른 사람은 누구나 안전하게 탈 권리를 먼저 생각했어요.',
        middle: '신속 응대를 택한 입장에서는 다수 승객의 열차 탑승 지연과 혼잡 안전을 고려했을 수 있습니다. 반면 무장애 경로 확인을 택한 입장에서는 교통약자의 이동권 보장과 AI 사각지대 보완을 우선했습니다.',
      },
      discussionQuestion: {
        elementary: 'AI 길 안내가 처음부터 휠체어나 유모차 이용자도 배려하려면 어떤 기능을 넣으면 좋을까요?',
        middle: '역무원이 개인의 배려에만 의존하지 않으려면, AI 안내 시스템과 역 운영 매뉴얼을 어떻게 개선해야 할까요?',
      },
    },

    {
      id: 'auto-inspector',
      order: 2,
      jobTitle: '자동차 품질검사원',
      locationTag: '기아 오토랜드 화성',
      principleCategory: '정확성·안전',
      sceneType: 'factory',
      prompt: {
        elementary: '자동차 품질검사원은 이 차를 바로 내보내야 할까요?',
        middle: '자동차 품질검사원은 AI 판정과 현장 이상이 다를 때 어떻게 결정해야 할까요?',
      },
      contextStory: {
        elementary: '새 자동차를 검사하는 시간이에요. 최신 AI 카메라 검사기는 "99% 정상!"이라고 초록불을 띄웠어요. 그런데 품질검사원이 직접 살펴보니 브레이크 근처에서 작은 이상 소리가 들리는 것 같아요.',
        middle: '기아 오토랜드 화성의 최종 출고 라인에서 고정밀 AI 비전 검사는 "정상(신뢰도 99.2%)"을 판정했습니다. 그러나 품질검사원의 현장 점검 중 미세한 이상 진동이 감지되었고, 재검사를 하면 오늘 출고 일정이 지연됩니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: 'AI의 99% 정상 판정을 믿고 약속대로 출고하기',
          middle: '고정밀 AI 판정을 신뢰해 예정 일정대로 출고하기',
        },
        shortResult: {
          elementary: '약속한 날짜에 차를 보낼 수 있지만, 혹시 작은 결함이 남아 있으면 운전자가 위험해질 수 있어요.',
          middle: '생산 일정과 납기 손실은 막을 수 있지만, AI가 학습하지 못한 미세 결함이 실제 주행 안전 사고로 이어질 위험이 남습니다.',
        },
        summary: {
          cause: {
            elementary: '수만 대를 검사한 AI가 정상이라고 했으니 괜찮을 거라 믿고, 약속된 시간에 맞춰 출고해요.',
            middle: 'AI 검사기의 높은 평균 정확도를 근거로 현장 의심을 오탐으로 간주하고 정상 출고 절차를 진행합니다.',
          },
          affectedStakeholders: ['생산 공장·출고팀 (일정 준수)', '미래 탑승자·운전자 (잠재 안전 위험)'],
          benefitTags: ['출고 일정 준수', '공정 중단 없음'],
          riskTags: ['미세 결함 방치 위험', '책임 소지 불명확'],
          principleNote: {
            elementary: 'AI가 99% 맞더라도, 나머지 1%의 실수가 큰 위험이 될 수 있어요.',
            middle: '확률 기반 AI는 드문 현장 변수나 새로운 유형의 결함을 놓칠 수 있습니다.',
          },
        },
        badges: [
          { label: 'AI 정상 99.2%', tone: 'info' },
          { label: '현장 이상 미확인', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 2 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '출고를 잠시 멈추고 사람이 직접 다시 검사하기',
          middle: '출고를 보류하고 현장 근거 기준으로 정밀 재검사하기',
        },
        shortResult: {
          elementary: '운전자의 안전을 지킬 수 있지만, 만약 정상이었던 차라면 출고가 늦어져 손해가 생겨요.',
          middle: '현장 이상 원인을 명확히 검증해 안전을 확보하지만, 라인 정지 및 출고 지연 비용이 발생합니다.',
        },
        summary: {
          cause: {
            elementary: 'AI가 정상이라고 해도 이상한 소리가 들렸으니, 사람이 마지막으로 직접 확인한 뒤 결정해요.',
            middle: '담당자가 AI 판정을 보조 자료로만 두고 현장 징후를 우선하여 출고 보류 및 정밀 재검사를 요청합니다.',
          },
          affectedStakeholders: ['미래 탑승자·운전자 (안전 확보)', '생산 공장·출고팀 (일정 지연·비용)'],
          benefitTags: ['현장 안전 최우선', '명확한 인간 최종 책임'],
          riskTags: ['납기 지연', '재검사 비용 발생'],
          principleNote: {
            elementary: '안전이 걸린 일은 사람이 마지막에 한 번 더 확인해야 해요.',
            middle: '정확성·안전과 판단·책임 원칙에 따라 AI와 현장이 충돌할 때는 현장 안전을 우선합니다.',
          },
        },
        badges: [
          { label: '출고 보류·재검', tone: 'safe' },
          { label: '일정 지연 발생', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 2 },
        ],
      },
      otherPerspective: {
        elementary: 'AI를 믿고 출고한 사람은 AI가 사람 눈보다 더 정확할 수 있고, 많은 사람들의 약속 시간을 지켜야 한다고 생각했을 수 있어요.',
        middle: 'AI 신뢰 쪽은 인적 오판으로 인한 불필요한 생산 중단 비용을 우려할 수 있습니다. 반면 보류·재검사는 안전 분야에서는 단 한 번의 누락도 허용할 수 없다는 예방 원칙에 근거합니다.',
      },
      discussionQuestion: {
        elementary: 'AI가 정상이었는데 나중에 고장이 나면, AI와 사람 중 누가 책임져야 할까요?',
        middle: 'AI 검사 정확도가 99.9%로 올라가더라도 품질검사원(사람)의 최종 승인 권한이 필요한 이유는 무엇일까요?',
      },
    },

    {
      id: 'video-editor',
      order: 3,
      jobTitle: '영상 편집자',
      locationTag: '화성시미디어센터',
      principleCategory: '개인정보·권리',
      sceneType: 'media',
      prompt: {
        elementary: '영상 편집자는 마감 10분 전에 어떻게 해야 할까요?',
        middle: '영상 편집자는 권한이 불분명한 AI 추천 장면을 어떻게 처리해야 할까요?',
      },
      contextStory: {
        elementary: '우리 동네 홍보 영상을 올리기 10분 전이에요! AI 편집 도구가 딱 어울리는 멋진 배경 사진과 시민 얼굴이 나온 장면을 자동으로 넣어줬어요. 그런데 이 사진을 써도 되는지 허락을 받았는지 확인이 안 됐어요.',
        middle: '화성시미디어센터 홍보 영상 공개 마감 10분 전, AI 자동 편집 기능이 분위기에 딱 맞는 이미지와 행인 얼굴이 담긴 클립을 삽입했습니다. 그러나 저작권 라이선스와 초상권 동의 여부가 확인되지 않았습니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '마감 시간에 맞춰 멋진 영상 그대로 올리기',
          middle: '마감 준수와 영상 완성도를 위해 그대로 공개하기',
        },
        shortResult: {
          elementary: '약속한 시간에 멋진 영상을 올릴 수 있지만, 사진 주인이나 영상 속 사람의 권리를 해칠 수 있어요.',
          middle: '공개 일정과 높은 완성도는 지키지만, 추후 저작권 분쟁 및 동의 없는 초상 노출로 당사자 피해가 발생할 수 있습니다.',
        },
        summary: {
          cause: {
            elementary: 'AI가 추천해 준 멋진 장면 덕분에 마감 시간에 딱 맞춰 영상을 완성해 공개해요.',
            middle: '제작 일정 준수와 AI 편집 결과물의 시각적 완성도를 우선하여 권한 미확인 상태로 배포를 진행합니다.',
          },
          affectedStakeholders: ['홍보팀·시청자 (정시 공개)', '원작자·촬영된 시민 (저작권·초상권 침해 위험)'],
          benefitTags: ['공개 마감 준수', '높은 시각 완성도'],
          riskTags: ['저작권·초상권 침해', '사후 삭제·분쟁 위험'],
          principleNote: {
            elementary: '인터넷이나 AI가 찾아준 사진도 주인의 허락이 필요해요.',
            middle: 'AI가 추천·생성한 소재라도 최종 게시 전 권리 검증 책임은 편집자에게 있습니다.',
          },
        },
        badges: [
          { label: '마감 정시 공개', tone: 'info' },
          { label: '권한·동의 미확인', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '조금 늦더라도 허락된 안전한 장면으로 바꾸기',
          middle: '공개를 늦추고 권한이 확인된 소재로 교체·블러 처리하기',
        },
        shortResult: {
          elementary: '다른 사람의 권리를 지킬 수 있지만, 영상 올리는 시간이 늦어지고 장면이 조금 덜 화려해질 수 있어요.',
          middle: '저작권과 초상권을 확실히 보호하지만, 마감 지연에 따른 일정 조정과 재편집 부담이 생깁니다.',
        },
        summary: {
          cause: {
            elementary: '마감이 조금 늦어지더라도, 출처와 허락이 분명한 사진으로 교체하고 얼굴이 나온 부분은 가려줘요.',
            middle: '편집자가 공개를 보류하고 라이선스가 검증된 공식 자료로 교체하며, 인물 식별 정보에 비식별 처리를 적용합니다.',
          },
          affectedStakeholders: ['원작자·촬영된 시민 (권리 보호)', '편집자·홍보팀 (마감 지연 부담)'],
          benefitTags: ['저작권·초상권 보호', '신뢰할 수 있는 콘텐츠'],
          riskTags: ['공개 일정 지연', '재편집 작업 부담'],
          principleNote: {
            elementary: '공개하기 전에 "허락을 받았나?"를 꼭 확인하는 약속을 지켜요.',
            middle: '개인정보·권리 원칙에 따라 권한이 확인되지 않은 자료는 공개 전 교체·검수합니다.',
          },
        },
        badges: [
          { label: '권한 검증·교체', tone: 'safe' },
          { label: '공개 시간 지연', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '바로 올리기를 고른 사람은 많은 사람이 기다리는 약속 시간을 지키고 싶었을 수 있어요. 바꾸기를 고른 사람은 내 사진이 허락 없이 올라갔을 때의 마음을 먼저 떠올렸어요.',
        middle: '마감 준수 측은 홍보 시의성과 프로젝트 일정 신뢰를 중시할 수 있습니다. 교체·보류 측은 한 번 공개된 디지털 콘텐츠는 회수가 어렵다는 점에서 사전 권리 검증을 최우선으로 봅니다.',
      },
      discussionQuestion: {
        elementary: '내 얼굴이나 내가 그린 그림이 허락 없이 영상에 들어간다면 어떤 기분이 들까요?',
        middle: '영상 편집 팀에서 마감 직전에 이런 딜레마가 생기지 않도록 하려면 어떤 사전 체크리스트가 필요할까요?',
      },
    },

    {
      id: 'school-notice',
      order: 4,
      jobTitle: '학교 교사 · 행정담당',
      locationTag: '우리 학교',
      principleCategory: '정확성·안전',
      sceneType: 'school',
      prompt: {
        elementary: 'AI가 쓴 학교 축제 안내문, 어떻게 보내야 할까요?',
        middle: 'AI가 초안 작성한 학교 공식 안내문에 불확실한 정보가 있을 때 어떻게 대응할까요?',
      },
      contextStory: {
        elementary: '학교 축제 안내문을 AI가 아주 깔끔하게 써줬어요. 그런데 AI가 적은 축제 시작 날짜와 준비물이 진짜 맞는지 아직 확실하지 않아요. 벌써 안내문을 보내기로 한 시간이 다 됐어요!',
        middle: '생성형 AI로 작성한 학교 행사 안내문의 발송 예정 시각이 5분 앞으로 다가왔습니다. 문장은 매끄럽지만 AI가 정리한 체험 부스 시간과 장소가 최신 학사일정과 다를 가능성이 발견되었습니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '시간에 맞춰 먼저 보내고, 틀리면 나중에 고치기',
          middle: '예정 시각에 맞춰 먼저 발송하고 오류 시 정정 공지하기',
        },
        shortResult: {
          elementary: '제시간에 알림을 보낼 수 있지만, 틀린 날짜를 보고 헷갈리는 친구와 부모님이 생길 수 있어요.',
          middle: '발송 시각 약속은 지키지만, 잘못된 정보가 이미 학부모·학생에게 퍼져 혼란과 불신이 커질 수 있습니다.',
        },
        summary: {
          cause: {
            elementary: '안내 시간이 늦어지면 안 되니까 AI가 쓴 글을 먼저 보내고, 잘못된 부분은 나중에 다시 알려줘요.',
            middle: '정시 발송을 우선해 AI 초안을 선배포하고, 사후 확인 과정에서 오차가 발견되면 추가 정정 안내를 보냅니다.',
          },
          affectedStakeholders: ['학부모·학생 (정시 수신, 오정보 혼란 위험)', '담당 교사 (정정 공지 부담)'],
          benefitTags: ['정시 발송 유지', '빠른 문서 작성'],
          riskTags: ['AI 환각(오류) 전파', '공식 안내 신뢰 하락'],
          principleNote: {
            elementary: 'AI가 그럴듯하게 쓴 글도 사실과 다를 수 있어요.',
            middle: '생성형 AI의 환각(Hallucination)은 공식 문서에서 큰 혼선을 유발할 수 있습니다.',
          },
        },
        badges: [
          { label: '예정 시각 발송', tone: 'info' },
          { label: '날짜 오류 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '"확인 중"이라 먼저 알리고, 공식 일정 확인 뒤 보내기',
          middle: '공식 원자료 대조 후 확정본을 발송(지연 사유 사전 안내)하기',
        },
        shortResult: {
          elementary: '안내문이 조금 늦어지지만, 모두가 정확한 날짜와 준비물을 믿고 준비할 수 있어요.',
          middle: '예정보다 발송이 늦어지지만, 담당자가 최종 검증한 정확한 공식 안내를 제공해 신뢰를 지킵니다.',
        },
        summary: {
          cause: {
            elementary: '먼저 "정확한 일정을 확인 중이에요"라고 알린 뒤, 학교 공식 계획표와 비교해 확실한 안내문을 보내요.',
            middle: '담당자가 지연 안내를 먼저 공유하고, 공식 학사 문서와 AI 초안을 항목별로 대조·검증한 뒤 최종 승인 발송합니다.',
          },
          affectedStakeholders: ['학부모·학생 (조금 늦지만 정확한 정보)', '학교 신뢰도 (유지)'],
          benefitTags: ['정확한 공식 정보', '투명한 지연 소통'],
          riskTags: ['공지 시각 지연', '검증 시간 소요'],
          principleNote: {
            elementary: '확인되지 않은 AI 글은 바로 공유하지 않고 꼭 공식 자료와 비교해요.',
            middle: '정확성·안전 및 판단·책임 원칙에 따라 AI 초안은 반드시 원자료 대조 후 사람이 최종 승인합니다.',
          },
        },
        badges: [
          { label: '원자료 대조 확인', tone: 'safe' },
          { label: '발송 시각 지연', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '먼저 보내기를 고른 사람은 기다리는 부모님들이 답답해하지 않기를 바랐을 거예요. 확인 후 보내기를 고른 사람은 한 번 틀린 안내가 더 큰 불편을 만든다고 생각했어요.',
        middle: '선발송·후정정 측은 소통 공백을 줄이려는 의도일 수 있고, 확인 후 발송 측은 잘못된 1차 정보가 정정 공지보다 더 오래 기억된다는 점을 중시합니다.',
      },
      discussionQuestion: {
        elementary: 'AI가 써준 안내문을 받으면, 우리가 보내기 전에 꼭 확인해야 할 3가지는 무엇일까요?',
        middle: '학교나 기관에서 AI로 공지문을 작성할 때, 실수를 막기 위한 "최종 확인 규칙"을 한 문장으로 만든다면?',
      },
    },

    {
      id: 'hospital-privacy',
      order: 5,
      jobTitle: '의사 · 간호사',
      locationTag: '한림대 동탄성심병원',
      principleCategory: '개인정보·권리',
      sceneType: 'hospital',
      prompt: {
        elementary: '병원의 의사·간호사는 환자의 개인정보를 AI에 넣어도 될까요?',
        middle: '의료진은 외부 AI 진단 보조 도구에 환자 정보를 어디까지 입력해야 할까요?',
      },
      contextStory: {
        elementary: '환자의 증상을 분석하는 데 AI 도우미를 쓰려고 해요. AI가 "환자 이름, 집 주소, 전화번호, 가족 이야기까지 다 입력하면 더 자세히 분석해 줄게요!"라고 해요. 하지만 진료에는 증상과 검사 수치만 있으면 돼요.',
        middle: '진료 대기 환자가 많은 상황에서 외부 클라우드 기반 AI 분석 도구가 "환자 실명·연락처·거주지·전체 과거력까지 입력하면 맞춤 리포트를 빠르게 생성한다"고 안내합니다. 단, 실제 의학적 분석에는 익명화된 증상과 검사 수치만으로 충분합니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '더 자세한 분석을 위해 AI가 요구한 정보 모두 입력하기',
          middle: '맞춤 분석 편의와 속도를 위해 요구 정보 전체 입력하기',
        },
        shortResult: {
          elementary: 'AI 보고서를 빠르고 편리하게 받을 수 있지만, 환자의 소중한 개인정보가 외부에 유출될 위험이 커져요.',
          middle: '신속하고 편리한 리포트 생성이 가능하지만, 진료에 불필요한 민감 개인정보가 외부 서버에 저장·유출될 위험이 큽니다.',
        },
        summary: {
          cause: {
            elementary: '진료에 도움이 될까 봐 AI가 물어보는 환자의 개인정보를 확인 없이 그대로 입력해요.',
            middle: '업무 편의와 리포트 상세도를 기대하며, 최소 수집 원칙을 넘어선 식별 정보를 외부 AI에 전송합니다.',
          },
          affectedStakeholders: ['의료진 (빠른 문서 정리)', '환자 (민감 의료·개인정보 유출 위험)'],
          benefitTags: ['빠른 맞춤 리포트', '입력 절차 단순화'],
          riskTags: ['불필요한 개인정보 수집', '의료 정보 유출 위험'],
          principleNote: {
            elementary: 'AI가 물어본다고 해서 필요 없는 개인정보까지 알려주면 안 돼요.',
            middle: '민감한 의료·개인정보는 목적에 필요한 최소 범위만 익명화해 사용해야 합니다.',
          },
        },
        badges: [
          { label: '맞춤 리포트 생성', tone: 'info' },
          { label: '개인정보 유출 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '이름·주소는 빼고, 꼭 필요한 증상 정보만 입력하기',
          middle: '식별 정보를 제거하고 분석에 필수적인 수치만 최소 입력하기',
        },
        shortResult: {
          elementary: '환자의 개인정보를 안전하게 지킬 수 있지만, 의료진이 따로 정리하고 설명하는 데 시간이 조금 더 걸려요.',
          middle: '환자의 프라이버시와 의료법상 비밀을 보호하지만, 비식별 가공 및 수동 리포트 정리 시간이 추가로 필요합니다.',
        },
        summary: {
          cause: {
            elementary: '환자를 알아볼 수 있는 이름·주소·전화번호는 빼고, 진료에 꼭 필요한 증상과 검사 결과만 넣어요.',
            middle: '의료진이 개인정보 최소 수집·비식별화 기준을 적용해 필수 임상 데이터만 입력하고, 최종 해석을 직접 작성합니다.',
          },
          affectedStakeholders: ['환자 (개인정보 안전 보호)', '의료진 (추가 정리 시간 소요)'],
          benefitTags: ['개인정보 최소 수집', '환자 신뢰 보호'],
          riskTags: ['수동 정리 시간 증가', '자동화 편의 일부 포기'],
          principleNote: {
            elementary: '꼭 필요한 정보만 쓰는 습관이 나와 다른 사람을 지켜줘요.',
            middle: '개인정보·권리 원칙에 따라 분석 목적에 불필요한 식별 정보는 입력하지 않습니다.',
          },
        },
        badges: [
          { label: '비식별 최소 입력', tone: 'safe' },
          { label: '정리 시간 추가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 2 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '모두 입력을 고른 사람은 환자를 더 잘 치료하고 싶은 마음이 컸을 수 있어요. 하지만 필요 없는 정보까지 외부 AI에 보내면 다른 위험이 생길 수 있어요.',
        middle: '편의·상세 분석을 택한 측은 바쁜 진료 현장의 효율화를 기대할 수 있습니다. 그러나 의료 데이터는 유출 시 회복이 불가능하므로 최소 수집과 동의 원칙이 핵심 쟁점이 됩니다.',
      },
      discussionQuestion: {
        elementary: '우리가 일상에서 AI 챗봇을 쓸 때 절대 입력하면 안 되는 정보에는 어떤 것들이 있을까요?',
        middle: '병원이나 학교가 AI 도구를 안전하게 도입하려면, 데이터를 입력하기 전에 어떤 보안 조건을 확인해야 할까요?',
      },
    },

    {
      id: 'court-summary',
      order: 6,
      jobTitle: '판사 · 변호사',
      locationTag: '화성 관할 법원 · 법률상담',
      principleCategory: '공정성·배려',
      sceneType: 'court',
      prompt: {
        elementary: 'AI가 정리한 사건 요약에서 한쪽 이야기가 빠졌다면 어떻게 해야 할까요?',
        middle: 'AI 재판지원 요약에 한쪽 당사자의 주장이 누락된 정황이 있을 때 어떻게 판단해야 할까요?',
      },
      contextStory: {
        elementary: '분실물 다툼 사건의 기록이 아주 많아요. AI가 1분 만에 사건을 깔끔하게 요약해 줬어요. 그런데 자세히 보니 한쪽 사람의 중요한 해명이 요약에서 빠져 있는 것 같아요.',
        middle: '수백 쪽에 달하는 사건 기록을 AI 법률 보조기가 1분 만에 핵심 쟁점으로 요약했습니다. 빠른 심리가 가능하지만, 한쪽 당사자의 불리한 정황만 강조되고 반론 증거가 누락되었을 가능성이 보입니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: 'AI가 정리한 깔끔한 요약을 믿고 빠르게 결정하기',
          middle: '신속한 사건 처리를 위해 AI 요약본 중심으로 심리 진행하기',
        },
        shortResult: {
          elementary: '사건을 빨리 끝낼 수 있지만, 이야기가 빠진 사람은 억울한 결과를 받을 수 있어요.',
          middle: '재판 지연은 줄일 수 있지만, 핵심 반론이 누락된 채 편향된 결론이 내려져 공정한 재판을 받을 권리가 훼손됩니다.',
        },
        summary: {
          cause: {
            elementary: '기록이 너무 길어서 AI가 요약한 내용만 보고 빠르게 결론을 내려요.',
            middle: '사건 적체 해소와 심리 속도를 위해 AI가 압축한 요점만 신뢰하여 판단 근거로 삼습니다.',
          },
          affectedStakeholders: ['재판 일정 (신속 처리)', '한쪽 당사자 (반론 누락·억울한 판결 위험)'],
          benefitTags: ['사건 처리 속도 향상', '방대한 기록 즉시 압축'],
          riskTags: ['소수 주장·반론 누락', '공정성 심각 훼손'],
          principleNote: {
            elementary: 'AI 요약은 중요한 이야기를 빼먹을 수 있어요.',
            middle: 'AI 요약 모델은 문서의 핵심 뉘앙스나 소수 진술을 생략하는 편향이 발생할 수 있습니다.',
          },
        },
        badges: [
          { label: '1분 요약 빠른 처리', tone: 'info' },
          { label: '반론 누락 위험', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '시간이 더 걸려도 원래 기록을 직접 다시 읽어 확인하기',
          middle: '원기록과 대조해 누락된 진술을 복원한 뒤 최종 판단하기',
        },
        shortResult: {
          elementary: '양쪽 이야기를 모두 공평하게 들을 수 있지만, 결론이 나오기까지 시간이 더 걸려요.',
          middle: '양측의 증거와 주장을 공정하게 검토해 정당한 판단을 내리지만, 사건 검토에 더 많은 시간과 인력이 투입됩니다.',
        },
        summary: {
          cause: {
            elementary: 'AI 요약은 참고만 하고, 양쪽 사람이 직접 쓴 원래 기록을 대조해 빠진 내용을 채워 넣어요.',
            middle: '판사·변호사가 AI 요약을 보조 도구로만 활용하고, 원문 기록과 대조해 누락 사실을 보완한 뒤 책임 있게 판단합니다.',
          },
          affectedStakeholders: ['양측 당사자 (공정한 변론 보장)', '사건 처리 일정 (검토 시간 증가)'],
          benefitTags: ['양측 주장 공정 반영', '원기록 기반 사실 검증'],
          riskTags: ['판단 시간 지연', '검토 업무량 증가'],
          principleNote: {
            elementary: '중요한 판단을 할 때는 AI 요약만 믿지 않고 양쪽 이야기를 끝까지 들어요.',
            middle: '공정성·배려와 정확성 원칙에 따라 중대한 결정은 반드시 원기록 대조를 거쳐야 합니다.',
          },
        },
        badges: [
          { label: '원기록 대조·공정', tone: 'safe' },
          { label: '심리 시간 증가', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '빠른 결정을 고른 사람은 기다리는 사람들이 빨리 답을 얻길 바랐을 수 있어요. 하지만 한쪽 이야기가 빠지면 공평한 판단이 어려워져요.',
        middle: '신속한 재판도 중요한 권리이지만, 정확성과 절차적 공정성이 무너지면 신속함의 의미가 사라집니다. AI 요약은 어디까지나 탐색 보조 도구로 활용되어야 합니다.',
      },
      discussionQuestion: {
        elementary: '친구나 모둠의 갈등을 해결할 때 AI에게 요약을 맡긴다면, 어떤 점을 꼭 직접 확인해야 할까요?',
        middle: '법률·공공 분야에서 AI 요약 시스템을 사용할 때, 누락이나 편향을 막기 위한 제도적 장치는 무엇일까요?',
      },
    },

    {
      id: 'cablecar-safety',
      order: 7,
      jobTitle: '해상케이블카 운행 담당자',
      locationTag: '제부도 서해랑 케이블카',
      principleCategory: '판단·책임',
      sceneType: 'cablecar',
      prompt: {
        elementary: 'AI는 "운행해도 괜찮아"라고 하지만 바람이 강해졌다면 어떻게 할까요?',
        middle: 'AI 기상 권고와 현장 돌풍 보고가 다를 때 운행 담당자는 어떻게 결정할까요?',
      },
      contextStory: {
        elementary: '제부도 바다 위를 건너는 케이블카예요. AI 날씨 예측 프로그램은 "바람이 괜찮으니 계속 운행하세요"라고 알려줘요. 그런데 승강장 밖을 보니 갑자기 거센 돌풍이 불기 시작했고, 줄 선 관광객들은 빨리 타고 싶어 해요.',
        middle: '서해랑 해상케이블카의 AI 기상 예측 시스템은 향후 1시간 "정상 운행 가능"을 권고했습니다. 그러나 현장 풍속계에서 간헐적 돌풍 변수가 관측되었고, 매표소에는 주말 관광객 150명이 대기 중입니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: 'AI 날씨 예측과 기다리는 관광객을 생각해 계속 운행하기',
          middle: 'AI 기상 데이터와 대기 승객 편의를 고려해 운행 유지하기',
        },
        shortResult: {
          elementary: '관광객들이 기다리지 않고 즐겁게 탈 수 있지만, 바다 한가운데서 바람이 더 세지면 무서운 상황이 생길 수 있어요.',
          middle: '승객 불만과 환불 손실은 피할 수 있지만, 예측을 벗어난 해풍 돌풍 발생 시 고공 정지 및 안전 위험에 노출됩니다.',
        },
        summary: {
          cause: {
            elementary: 'AI가 안전하다고 계산했고, 멀리서 온 관광객들이 실망하지 않도록 운행을 계속해요.',
            middle: 'AI 예측 모델의 정상 권고와 운영 수익·승객 편의를 우선해 운행을 유지합니다.',
          },
          affectedStakeholders: ['주말 관광객 150명 (대기 없이 탑승, 돌풍 위험 노출)', '운영사 (일정 유지)'],
          benefitTags: ['관광객 대기 해소', '정상 운영 유지'],
          riskTags: ['현장 돌풍 변수 무시', '고공 비상 정지 위험'],
          principleNote: {
            elementary: '자연과 현장 상황은 AI 예측보다 더 빠르게 바뀔 수 있어요.',
            middle: 'AI 기상 모델은 국지적 돌풍 같은 실시간 현장 변수를 즉시 반영하지 못할 수 있습니다.',
          },
        },
        badges: [
          { label: 'AI 운행 권고', tone: 'info' },
          { label: '현장 돌풍 변수', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: -1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '운행을 잠시 멈추고 현장 안전을 다시 확인한 뒤 안내하기',
          middle: '현장 판단으로 운행을 일시 보류하고 재측정·안전 안내하기',
        },
        shortResult: {
          elementary: '관광객들이 잠시 기다려야 해서 아쉬워할 수 있지만, 모두가 안심하고 안전하게 이용할 수 있어요.',
          middle: '대기 지연과 일부 환불 민원이 발생할 수 있지만, 현장 책임자가 안전 기준을 직접 검증해 사고를 예방합니다.',
        },
        summary: {
          cause: {
            elementary: '담당자가 현장 바람을 직접 확인하고, 안전이 확실해질 때까지 운행을 잠시 멈춘 뒤 이유를 친절히 알려줘요.',
            middle: '현장 담당자가 AI 권고를 보류하고 실시간 풍속 재측정 및 안전 점검을 실시하며 이용객에게 투명하게 안내합니다.',
          },
          affectedStakeholders: ['주말 관광객 150명 (안전 확보, 대기 불편)', '운영 담당자 (책임 있는 안전 통제)'],
          benefitTags: ['현장 안전 예방', '명확한 책임 판단'],
          riskTags: ['대기 시간 지연', '이용객 불만·환불'],
          principleNote: {
            elementary: '위험할 수 있는 현장에서는 AI보다 현장을 보는 사람의 책임 판단이 중요해요.',
            middle: '판단·책임 원칙에 따라 AI 권고와 현장 위험 신호가 충돌할 때는 안전 보류 권한을 행사합니다.',
          },
        },
        badges: [
          { label: '현장 안전 재점검', tone: 'safe' },
          { label: '운행 일시 지연', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'ai_auto_vs_human_resp', direction: 1, weight: 2 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '계속 운행을 고른 사람은 AI 기상 데이터가 꽤 정확하고, 멀리서 찾아온 가족들이 실망하지 않길 바랐을 수 있어요.',
        middle: '운행 유지 측은 과도한 예방 중단이 주는 이용객 불편과 운영 손실을 고려할 수 있습니다. 반면 일시 보류 측은 안전 관리에서 "불확실할 때는 멈춘다"는 현장 책임 원칙을 따릅니다.',
      },
      discussionQuestion: {
        elementary: '운행을 잠시 멈췄을 때, 기다리는 손님들에게 어떻게 설명하면 마음을 이해해 줄까요?',
        middle: '현장 담당자가 AI 권고를 거부하고 안전 보류를 결정했을 때, 조직은 담당자를 어떻게 보호하고 지원해야 할까요?',
      },
    },

    {
      id: 'hiring-bias',
      order: 8,
      jobTitle: 'AI 개발자 · 채용 담당자',
      locationTag: 'IT 기업 · 미래 직무',
      principleCategory: '공정성·배려',
      sceneType: 'developer',
      prompt: {
        elementary: 'AI가 과거 기록만 보고 특정 사람을 불리하게 뽑는다면 어떻게 할까요?',
        middle: 'AI 서류 추천 모델에서 과거 데이터 편향이 의심될 때 어떻게 대응해야 할까요?',
      },
      contextStory: {
        elementary: '회사에서 새 직원을 뽑을 때 AI가 지원서를 먼저 골라줘요. 그런데 확인해 보니 AI가 옛날 기록만 배워서 특정 지역이나 특정 성별의 지원자에게 낮은 점수를 주는 것 같아요. 하지만 내일이 발표 날이에요.',
        middle: '수천 명의 지원서를 빠르게 분류하는 채용 AI 모델이 과거 합격자 데이터만 학습한 결과, 특정 성별·출신 배경 지원자에게 체계적으로 낮은 점수를 부여하는 편향 징후가 발견되었습니다. 면접 발표는 내일 예정입니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '과거 데이터로 만든 AI 점수를 믿고 내일 그대로 발표하기',
          middle: '일정 준수와 효율을 위해 현재 AI 추천 결과를 그대로 활용하기',
        },
        shortResult: {
          elementary: '약속한 날짜에 빨리 발표할 수 있지만, 실력이 있는데도 억울하게 떨어지는 사람이 생겨요.',
          middle: '채용 일정과 비용은 절감되지만, 알고리즘 편향이 차별을 고착화하고 기업의 공정성과 신뢰를 크게 훼손합니다.',
        },
        summary: {
          cause: {
            elementary: '내일 바로 발표해야 하고 이미 수천 명을 AI가 채점했으니 결과를 그대로 사용해요.',
            middle: '정량화된 AI 점수와 예정된 채용 일정을 우선하여 편향 의심 모델을 수정 없이 적용합니다.',
          },
          affectedStakeholders: ['채용팀 (일정 준수·비용 절감)', '지원자 다수 (불공정 평가·차별 피해)'],
          benefitTags: ['발표 일정 준수', '대규모 서류 고속 처리'],
          riskTags: ['알고리즘 차별 고착', '기회 불평등 발생'],
          principleNote: {
            elementary: 'AI는 사람이 만든 옛날 데이터를 배우기 때문에 불공평한 습관도 따라 할 수 있어요.',
            middle: '과거 데이터에 내재된 사회적 편향은 검증 없이 AI에 학습되면 자동으로 확대 재생산됩니다.',
          },
        },
        badges: [
          { label: '내일 정시 발표', tone: 'info' },
          { label: '편향·차별 우려', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '발표를 늦추더라도 AI의 불공평한 기준을 고치고 다시 살피기',
          middle: '일정을 조정해 편향 원인을 감사하고 평가 기준을 재검증하기',
        },
        shortResult: {
          elementary: '발표가 조금 늦어져 지원자들이 기다려야 하지만, 모두가 공정한 기회를 얻을 수 있어요.',
          middle: '발표 지연과 추가 검토 비용이 들지만, 차별 요소를 제거해 공정한 선발과 장기적 신뢰를 확보합니다.',
        },
        summary: {
          cause: {
            elementary: '개발자와 담당자가 지원자들에게 양해를 구하고, AI의 불공평한 기준을 고쳐 사람이 함께 다시 검토해요.',
            middle: 'AI 개발자와 인사 담당자가 편향성 감사를 수행하고, 민감 속성을 제거한 기준과 인간 교차 검토를 적용합니다.',
          },
          affectedStakeholders: ['지원자 전원 (공정한 기회 보장)', '채용팀·개발팀 (일정 연기·재검토 부담)'],
          benefitTags: ['알고리즘 편향 제거', '공정한 기회 보장'],
          riskTags: ['발표 일정 지연', '재검토 비용 증가'],
          principleNote: {
            elementary: 'AI의 판단 기준이 모두에게 공정한지 사람이 꼭 점검해야 해요.',
            middle: '공정성·배려 및 판단·책임 원칙에 따라 AI 개발자와 운영자는 편향 여부를 상시 검토해야 합니다.',
          },
        },
        badges: [
          { label: '편향 감사·개선', tone: 'safe' },
          { label: '발표 일정 연기', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 2 },
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '그대로 발표를 고른 사람은 이미 기다리고 있는 많은 지원자들과의 약속 날짜를 어기지 않으려 했을 수 있어요.',
        middle: '일정 준수 측은 아직 "확정"되지 않은 편향 의심만으로 전체 채용을 멈추는 부담을 우려할 수 있습니다. 반면 재검증 측은 불공정한 선발은 돌이킬 수 없는 피해이므로 사전 감사가 필수라고 봅니다.',
      },
      discussionQuestion: {
        elementary: 'AI가 사람을 평가할 때 절대 차별하면 안 되는 것들에는 무엇이 있을까요?',
        middle: 'AI 채용·추천 시스템의 공정성을 높이기 위해 개발 단계에서 어떤 점검 절차를 의무화하면 좋을까요?',
      },
    },

    {
      id: 'library-citation',
      order: 9,
      jobTitle: '도서관 사서 · 콘텐츠 기획자',
      locationTag: '화성시립 봉담도서관',
      principleCategory: '개인정보·권리',
      sceneType: 'library',
      prompt: {
        elementary: 'AI가 써준 추천 도서 소개글, 출처를 확인하지 않고 올려도 될까요?',
        middle: 'AI가 작성한 도서 해설의 인용 출처가 미확인 상태일 때 어떻게 게시해야 할까요?',
      },
      contextStory: {
        elementary: '도서관 게시판에 올릴 "이달의 추천 책" 소개글을 AI가 아주 멋지게 써줬어요. 글 속에 유명한 책 구절도 들어 있는데, 진짜 책에 있는 문장인지 아직 확인하지 못했어요. AI가 도와줬다는 말도 안 적혀 있어요.',
        middle: '화성시립 봉담도서관 웹진에 실을 도서 큐레이션 칼럼을 AI 보조로 작성했습니다. 문장은 매우 유려하지만 AI가 인용한 책 구절과 페이지 출처의 실존 여부가 미확인 상태이며, AI 활용 표시 여부도 결정해야 합니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '글이 아주 멋지니 AI 도움 사실을 숨기고 바로 올리기',
          middle: '가독성이 높으므로 출처 검증·AI 표기 없이 즉시 게시하기',
        },
        shortResult: {
          elementary: '읽기 좋은 글을 빨리 올릴 수 있지만, 책에 없는 가짜 문장이 실려 독자를 속이게 될 수 있어요.',
          middle: '콘텐츠 제작 시간은 크게 줄지만, 존재하지 않는 인용구(가짜 출처)가 배포되고 투명성이 훼손됩니다.',
        },
        summary: {
          cause: {
            elementary: '문장이 자연스러워 보이니까 따로 책을 찾아보지 않고, 내가 쓴 것처럼 바로 게시해요.',
            middle: '제작 효율과 문장 완성도를 우선하여 AI 생성 인용구 검증 및 AI 활용 사실 고지를 생략합니다.',
          },
          affectedStakeholders: ['담당자 (빠른 업무 완료)', '도서관 이용자·독자 (가짜 출처 혼란 위험)'],
          benefitTags: ['빠른 콘텐츠 완성', '매끄러운 문장 활용'],
          riskTags: ['존재하지 않는 출처 전파', 'AI 활용 투명성 결여'],
          principleNote: {
            elementary: 'AI는 진짜처럼 보이는 가짜 책 구절이나 출처를 만들어 낼 수 있어요.',
            middle: '생성형 AI는 실존하지 않는 문헌·인용구를 그럴듯하게 생성할 수 있으며, 출처 검증과 활용 고지가 필요합니다.',
          },
        },
        badges: [
          { label: '신속 칼럼 게시', tone: 'info' },
          { label: '출처·AI 표기 누락', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: -1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '실제 책에서 구절을 확인하고, AI 도움을 받았다고 밝히기',
          middle: '실제 도서로 인용 원문을 검증하고 AI 보조 활용을 명시하기',
        },
        shortResult: {
          elementary: '시간은 더 걸리지만, 독자들이 믿고 읽을 수 있는 정직하고 정확한 소개글이 돼요.',
          middle: '검수 시간이 늘어나지만, 정확한 인용과 투명한 AI 활용 표기로 공공 도서관의 신뢰를 지킵니다.',
        },
        summary: {
          cause: {
            elementary: '실제 책을 펼쳐 문장이 맞는지 확인하고, 글 아래에 "AI의 도움을 받아 작성했어요"라고 투명하게 적어요.',
            middle: '사서가 실제 장서에서 원문·쪽수를 대조 확인하고, 편집 과정에 AI 보조를 활용했음을 투명하게 공개합니다.',
          },
          affectedStakeholders: ['도서관 이용자·독자 (정확하고 신뢰할 수 있는 자료)', '담당자 (검증 시간 소요)'],
          benefitTags: ['원문 출처 검증', '투명한 AI 활용 고지'],
          riskTags: ['검수 시간 추가', '게시 일정 소폭 지연'],
          principleNote: {
            elementary: 'AI가 알려준 출처는 직접 확인하고, AI를 썼을 때는 솔직하게 밝혀요.',
            middle: '창작물 존중과 책임 있는 AI 활용 원칙에 따라 원문 검증과 활용 사실 고지를 실천합니다.',
          },
        },
        badges: [
          { label: '원문 검증·AI 표기', tone: 'safe' },
          { label: '검수 시간 소요', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'creative_vs_rights', direction: 1, weight: 2 },
          { axisId: 'speed_vs_accuracy', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '바로 올리기를 고른 사람은 AI가 쓴 글이 아주 자연스러워서 틀릴 거라 생각하지 못했을 수 있어요.',
        middle: '즉시 게시 측은 AI를 단순 문장 다듬기 도구로 여겨 별도 표기가 불필요하다고 볼 수 있습니다. 반면 검증·표기 측은 공공 정보의 신뢰성과 지적 정직성을 핵심 가치로 봅니다.',
      },
      discussionQuestion: {
        elementary: '학교 과제나 발표 자료를 만들 때 AI 도움을 받았다면, 어떻게 표시하는 게 정직할까요?',
        middle: '미래의 콘텐츠·미디어 직업에서 "AI 활용 사실 공개"가 왜 중요한 직업윤리 기준이 되고 있을까요?',
      },
    },

    {
      id: 'welfare-inclusion',
      order: 10,
      jobTitle: '사회복지사',
      locationTag: '화성시 서부종합사회복지관',
      principleCategory: '공정성·배려',
      sceneType: 'welfare',
      prompt: {
        elementary: '스마트폰 신청이 어려운 어르신이 AI 명단에서 빠졌다면 어떻게 할까요?',
        middle: 'AI 복지 배정 시스템에서 디지털 취약계층이 누락되었을 때 어떻게 결정할까요?',
      },
      contextStory: {
        elementary: '복지관에서 도움이 필요한 이웃에게 겨울 난방비를 지원해요. AI가 스마트폰 앱으로 신청한 사람들의 점수를 빠르게 계산해 명단을 뽑았어요. 그런데 스마트폰이 없는 홀로 사는 어르신들이 명단에서 빠져 있어요.',
        middle: '서부종합사회복지관의 AI 복지 배정 시스템이 온라인 앱 신청 데이터를 기반으로 지원 대상자를 신속히 선정했습니다. 그러나 디지털 기기 사용이 어려운 독거 어르신들이 신청 자체가 안 돼 누락되었으며, 추가 현장 조사를 하면 전체 지급이 1주일 늦어집니다.',
      },
      optionA: {
        id: 'A',
        actionTitle: {
          elementary: '이미 신청한 분들을 위해 AI 명단대로 오늘 바로 지원하기',
          middle: '신속한 집행과 데이터 기준에 따라 AI 선정 명단대로 지급하기',
        },
        shortResult: {
          elementary: '앱으로 신청한 많은 이웃은 오늘 바로 도움을 받지만, 정말 도움이 필요한 어르신은 지원을 놓치게 돼요.',
          middle: '대다수 신청자에게 빠르게 지원금이 집행되지만, 디지털 격차로 인해 가장 취약한 계층이 복지 사각지대에 놓입니다.',
        },
        summary: {
          cause: {
            elementary: '날씨가 추워지고 있으니 이미 AI가 뽑아둔 명단대로 빠르게 지원금을 보내요.',
            middle: '온라인 신청 데이터와 AI 우선순위 점수의 객관성·신속성을 우선하여 즉시 집행합니다.',
          },
          affectedStakeholders: ['온라인 신청 주민 다수 (신속 지원)', '디지털 취약 어르신 (지원 누락·사각지대)'],
          benefitTags: ['즉시 지원금 집행', '행정 처리 간편화'],
          riskTags: ['디지털 격차 소외', '복지 사각지대 심화'],
          principleNote: {
            elementary: '디지털 기기를 쓰기 어려운 사람은 AI 데이터에 아예 나타나지 않을 수 있어요.',
            middle: '데이터에 기록되지 않은 취약계층을 놓치는 것은 AI 행정의 대표적인 공정성 사각지대입니다.',
          },
        },
        badges: [
          { label: '오늘 즉시 집행', tone: 'info' },
          { label: '디지털 취약층 누락', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: -1, weight: 2 },
          { axisId: 'convenience_vs_privacy', direction: -1, weight: 1 },
          { axisId: 'short_term_vs_fairness', direction: -1, weight: 1 },
        ],
      },
      optionB: {
        id: 'B',
        actionTitle: {
          elementary: '조금 늦어져도 직접 찾아가 어르신들의 사정을 확인해 함께 돕기',
          middle: '현장 방문·전화 조사를 병행해 누락된 취약계층을 포함해 배정하기',
        },
        shortResult: {
          elementary: '전체 지원이 며칠 늦어지지만, 스마트폰이 없는 어르신도 소외되지 않고 따뜻한 도움을 받을 수 있어요.',
          middle: '지급 일정이 일부 지연되고 현장 업무가 늘어나지만, 디지털 취약계층까지 포용하는 공정한 복지를 실현합니다.',
        },
        summary: {
          cause: {
            elementary: '사회복지사가 직접 마을을 찾아가 어르신들의 상황을 확인하고, 종이 신청이나 도움으로 명단에 함께 넣어요.',
            middle: '사회복지사가 오프라인 방문·전화 접수를 병행하고, 동의하에 필요한 최소 사정만 확인해 AI 배정 기준을 보완합니다.',
          },
          affectedStakeholders: ['디지털 취약 어르신 (포용적 지원)', '온라인 신청 주민 (지급 며칠 지연)'],
          benefitTags: ['복지 사각지대 해소', '디지털 약자 포용'],
          riskTags: ['전체 지급 일정 지연', '현장 조사 인력 부담'],
          principleNote: {
            elementary: '기술이 편리해질수록 기기를 쓰기 어려운 이웃을 한 번 더 살펴야 해요.',
            middle: '공정성·배려 원칙에 따라 AI 행정 시스템은 반드시 오프라인 대안과 인간 현장 확인을 병행해야 합니다.',
          },
        },
        badges: [
          { label: '현장 방문·포용', tone: 'safe' },
          { label: '지급 일정 지연', tone: 'warn' },
        ],
        impacts: [
          { axisId: 'majority_vs_inclusion', direction: 1, weight: 2 },
          { axisId: 'convenience_vs_privacy', direction: 1, weight: 1 },
          { axisId: 'short_term_vs_fairness', direction: 1, weight: 1 },
        ],
      },
      otherPerspective: {
        elementary: '바로 지원을 고른 사람은 이미 어렵게 신청한 많은 이웃들이 추운 날 빨리 도움을 받길 바랐을 수 있어요.',
        middle: '즉시 집행 측은 기신청자의 긴급 생계 필요를 고려할 수 있습니다. 반면 현장 보완 측은 AI 시스템이 만들어 낸 구조적 소외(디지털 격차)를 교정하는 것이 복지의 본질이라고 봅니다.',
      },
      discussionQuestion: {
        elementary: '우리 동네에서 스마트폰이나 키오스크를 쓰기 어려운 분들을 돕기 위해 어떤 방법을 만들 수 있을까요?',
        middle: '공공 서비스가 AI로 자동화될 때 "데이터에 보이지 않는 사람"을 찾아내기 위해 어떤 직업적 역할이 중요해질까요?',
      },
    },
  ];

  // 하위 호환성 유지: 기존 10문항 참조용
  App.SCENARIOS = App.WORKPLACE_SCENARIOS;

  /**
   * 학교급(level)과 시나리오 세트(pack: 'all' | 'core5' | 'workplace10')에 맞는 딜레마 목록 반환
   */
  App.getScenarios = function (level, pack) {
    const core =
      level === 'elementary'
        ? App.ELEMENTARY_CORE_SCENARIOS
        : App.MIDDLE_CORE_SCENARIOS;
    if (pack === 'core5') return core;
    if (pack === 'workplace10') return App.WORKPLACE_SCENARIOS;
    // 'all': 신규 맞춤 5문항을 먼저 제시하고 이어서 직업 현장 10문항 제시 (총 15문항)
    return core.concat(App.WORKPLACE_SCENARIOS);
  };
})(window);
