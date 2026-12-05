(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 10개 직업 현장별 맞춤형 비충돌(Non-violent) 벡터 SVG 상황도
   * - 모럴 머신의 2D 캔버스 비교 구도를 계승하되, 인명 피해·해골 대신
   *   실제 직업 현장 + AI 판단 노드 + 이해관계자 + 선택 A/B 대비 시각화를 제공
   */
  function renderSceneIllustration(sceneType, side) {
    const isA = side === 'A';
    const accent = isA ? '#D9534F' : '#0F766E';
    const softBg = isA ? '#FFF5F5' : '#EFFAF7';
    const borderCol = isA ? '#F4C7C6' : '#B7E2D8';
    const pillText = isA ? 'AI 신속·효율 경로' : '사람 확인·배려 경로';

    const scenes = {
      station: function () {
        return (
          // 동탄역 승강장 배경
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F4F7FA" stroke="#D7E2EC" stroke-width="2"/>' +
          // 상단 전광판
          '<rect x="44" y="38" width="160" height="32" rx="6" fill="#1B2434"/>' +
          '<text x="124" y="59" text-anchor="middle" fill="#6EE7B7" font-size="13" font-weight="700">동탄역 · 승강장 안내</text>' +
          // AI 키오스크 노드
          '<rect x="224" y="38" width="106" height="32" rx="16" fill="' +
          (isA ? '#2563EB' : '#475569') +
          '"/>' +
          '<text x="277" y="59" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">AI 최단 2분</text>' +
          // 경로 그래픽: A=계단 직행(휠체어 경고), B=엘리베이터 우회(안전)
          (isA
            ? // 계단 경로 강조
              '<g transform="translate(52,96)">' +
              '<path d="M0 95 L28 95 L28 76 L56 76 L56 57 L84 57 L84 38 L112 38 L112 19 L144 19" fill="none" stroke="#D9534F" stroke-width="6" stroke-linecap="round"/>' +
              '<path d="M12 18 L128 18" stroke="#F59E0B" stroke-width="4" stroke-dasharray="6 4"/>' +
              '<polygon points="136,18 122,10 122,26" fill="#F59E0B"/>' +
              '<text x="72" y="116" text-anchor="middle" fill="#991B1B" font-size="13" font-weight="700">빠른 계단 경로 (2분)</text>' +
              '</g>' +
              // 휠체어 이용자 멈춤 표시
              '<g transform="translate(248,94)">' +
              '<rect x="0" y="4" width="184" height="114" rx="12" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="2"/>' +
              '<circle cx="52" cy="30" r="9" fill="#1E293B"/>' +
              '<path d="M52 40 L52 58 L70 58 M43 69 A13 13 0 1 0 62 63" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>' +
              '<circle cx="132" cy="44" r="18" fill="#FEE2E2" stroke="#D9534F" stroke-width="2.5"/>' +
              '<text x="132" y="51" text-anchor="middle" fill="#B91C1C" font-size="20" font-weight="900">!</text>' +
              '<text x="92" y="106" text-anchor="middle" fill="#9F1239" font-size="12" font-weight="700">계단 앞 이동 중단</text>' +
              '</g>'
            : // 엘리베이터 무장애 경로 강조
              '<g transform="translate(48,92)">' +
              '<rect x="0" y="6" width="136" height="112" rx="12" fill="#E6F4F1" stroke="#0F766E" stroke-width="2.5"/>' +
              '<rect x="34" y="20" width="68" height="58" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>' +
              '<line x1="68" y1="20" x2="68" y2="78" stroke="#0F766E" stroke-width="2"/>' +
              '<polygon points="56,44 62,34 68,44" fill="#0F766E"/>' +
              '<polygon points="74,38 80,48 86,38" fill="#0F766E"/>' +
              '<text x="68" y="104" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">무장애 승강기 확인</text>' +
              '</g>' +
              '<g transform="translate(212,92)">' +
              '<rect x="0" y="6" width="220" height="112" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>' +
              '<circle cx="48" cy="30" r="8.5" fill="#0F766E"/>' +
              '<path d="M48 40 L48 56 L64 56 M41 66 A12 12 0 1 0 58 60" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round"/>' +
              '<path d="M84 52 L114 52" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>' +
              '<polygon points="122,52 112,46 112,58" fill="#0F766E"/>' +
              '<rect x="132" y="28" width="70" height="46" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
              '<text x="167" y="48" text-anchor="middle" fill="#92400E" font-size="11" font-weight="700">뒤편 대기</text>' +
              '<text x="167" y="64" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">+3분 지연</text>' +
              '<text x="110" y="104" text-anchor="middle" fill="#1E293B" font-size="12" font-weight="700">안전 탑승 · 응대 지연</text>' +
              '</g>')
        );
      },

      factory: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F4F7FA" stroke="#D7E2EC" stroke-width="2"/>' +
          // 컨베이어 벨트
          '<rect x="40" y="176" width="400" height="18" rx="9" fill="#334155"/>' +
          '<circle cx="66" cy="185" r="5" fill="#94A3B8"/><circle cx="146" cy="185" r="5" fill="#94A3B8"/>' +
          '<circle cx="240" cy="185" r="5" fill="#94A3B8"/><circle cx="334" cy="185" r="5" fill="#94A3B8"/>' +
          '<circle cx="414" cy="185" r="5" fill="#94A3B8"/>' +
          // 자동차 실루엣
          '<g transform="translate(120,96)">' +
          '<path d="M24 56 L48 22 L152 22 L182 56 L210 60 L210 82 L12 82 L12 60 Z" fill="' +
          (isA ? '#3B82F6' : '#0F766E') +
          '"/>' +
          '<path d="M56 30 L144 30 L164 54 L38 54 Z" fill="#DBEAFE"/>' +
          '<circle cx="58" cy="82" r="16" fill="#1E293B"/><circle cx="58" cy="82" r="7" fill="#E2E8F0"/>' +
          '<circle cx="164" cy="82" r="16" fill="#1E293B"/><circle cx="164" cy="82" r="7" fill="#E2E8F0"/>' +
          '</g>' +
          // AI 비전 스캐너 박스
          '<rect x="42" y="38" width="166" height="40" rx="8" fill="#1B2434"/>' +
          '<text x="125" y="63" text-anchor="middle" fill="#6EE7B7" font-size="13" font-weight="700">AI 검사: 정상 99.2%</text>' +
          (isA
            ? '<rect x="234" y="38" width="204" height="40" rx="8" fill="#FEE2E2" stroke="#D9534F" stroke-width="2"/>' +
              '<text x="336" y="63" text-anchor="middle" fill="#991B1B" font-size="13" font-weight="700">즉시 출고 · 미세 소음 미확인</text>' +
              '<path d="M350 132 L418 132" stroke="#D9534F" stroke-width="5" stroke-linecap="round"/>' +
              '<polygon points="426,132 412,123 412,141" fill="#D9534F"/>'
            : '<rect x="234" y="38" width="204" height="40" rx="8" fill="#E6F4F1" stroke="#0F766E" stroke-width="2"/>' +
              '<text x="336" y="63" text-anchor="middle" fill="#0F766E" font-size="13" font-weight="700">출고 보류 · 현장 정밀 재검사</text>' +
              '<circle cx="386" cy="134" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>' +
              '<rect x="377" y="123" width="6" height="22" rx="2" fill="#B45309"/>' +
              '<rect x="389" y="123" width="6" height="22" rx="2" fill="#B45309"/>')
        );
      },

      media: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#1E293B"/>' +
          // 영상 프리뷰 화면
          '<rect x="44" y="42" width="236" height="122" rx="10" fill="#334155" stroke="#475569" stroke-width="2"/>' +
          '<circle cx="122" cy="96" r="22" fill="#94A3B8"/>' +
          '<path d="M90 148 Q122 122 154 148" fill="#94A3B8"/>' +
          (isA
            ? '<rect x="176" y="54" width="90" height="26" rx="13" fill="#EF4444"/>' +
              '<text x="221" y="72" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">권한 미확인</text>'
            : '<rect x="96" y="70" width="52" height="52" rx="8" fill="#0F766E" fill-opacity="0.82"/>' +
              '<text x="122" y="101" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">보호</text>' +
              '<rect x="172" y="54" width="94" height="26" rx="13" fill="#10B981"/>' +
              '<text x="219" y="72" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">라이선스 확인</text>') +
          // 우측 상태 카드
          '<rect x="298" y="42" width="142" height="122" rx="10" fill="#0F172A" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="369" y="74" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="700">' +
          (isA ? '마감 10분 전' : '공개 일정 조정') +
          '</text>' +
          '<text x="369" y="108" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="15" font-weight="800">' +
          (isA ? '바로 업로드' : '장면 교체·검수') +
          '</text>' +
          '<text x="369" y="138" text-anchor="middle" fill="#94A3B8" font-size="11">' +
          (isA ? '초상권·저작권 위험' : '타인 권리 보호') +
          '</text>' +
          // 하단 타임라인
          '<rect x="44" y="182" width="396" height="34" rx="8" fill="#0F172A"/>' +
          '<rect x="56" y="191" width="110" height="16" rx="4" fill="#38BDF8"/>' +
          '<rect x="174" y="191" width="130" height="16" rx="4" fill="' +
          (isA ? '#EF4444' : '#10B981') +
          '"/>' +
          '<rect x="312" y="191" width="116" height="16" rx="4" fill="#A78BFA"/>'
        );
      },

      school: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F8FAFC" stroke="#D7E2EC" stroke-width="2"/>' +
          // 가정통신문 문서 카드
          '<rect x="46" y="40" width="196" height="178" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>' +
          '<rect x="46" y="40" width="196" height="34" rx="10" fill="#1B2434"/>' +
          '<text x="144" y="62" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">학교 축제 안내문 (AI 초안)</text>' +
          '<rect x="64" y="90" width="120" height="10" rx="5" fill="#CBD5E1"/>' +
          '<rect x="64" y="112" width="160" height="28" rx="6" fill="' +
          (isA ? '#FEE2E2' : '#DCFCE7') +
          '" stroke="' +
          (isA ? '#EF4444' : '#10B981') +
          '" stroke-width="1.8"/>' +
          '<text x="144" y="131" text-anchor="middle" fill="' +
          (isA ? '#991B1B' : '#065F46') +
          '" font-size="12" font-weight="700">' +
          (isA ? '날짜: ??일 (미확인)' : '공식 일정 대조 완료') +
          '</text>' +
          '<rect x="64" y="154" width="144" height="10" rx="5" fill="#E2E8F0"/>' +
          '<rect x="64" y="174" width="110" height="10" rx="5" fill="#E2E8F0"/>' +
          // 우측 발송 상태
          '<rect x="266" y="48" width="170" height="162" rx="12" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<circle cx="351" cy="100" r="28" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="3"/>' +
          '<text x="351" y="108" text-anchor="middle" fill="' +
          accent +
          '" font-size="18" font-weight="800">' +
          (isA ? '발송' : '확인') +
          '</text>' +
          '<text x="351" y="154" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="700">' +
          (isA ? '예정 시각 즉시 발송' : '"확인 중" 먼저 알리기') +
          '</text>' +
          '<text x="351" y="178" text-anchor="middle" fill="#64748B" font-size="11.5">' +
          (isA ? '틀리면 추후 정정' : '확실한 일정 후 공지') +
          '</text>'
        );
      },

      hospital: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F4F9FC" stroke="#CFE0EC" stroke-width="2"/>' +
          // 환자 차트
          '<rect x="44" y="42" width="176" height="174" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>' +
          '<text x="132" y="68" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">환자 진료 기록</text>' +
          '<rect x="60" y="84" width="144" height="24" rx="6" fill="#E0F2FE"/>' +
          '<text x="132" y="100" text-anchor="middle" fill="#0369A1" font-size="11.5" font-weight="700">증상 · 검사 수치 (필수)</text>' +
          '<rect x="60" y="118" width="144" height="24" rx="6" fill="' +
          (isA ? '#FEE2E2' : '#F1F5F9') +
          '"/>' +
          '<text x="132" y="134" text-anchor="middle" fill="' +
          (isA ? '#991B1B' : '#64748B') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '실명 · 주소 · 연락처 전송' : '실명 · 주소 · 연락처 제외') +
          '</text>' +
          '<rect x="60" y="152" width="144" height="24" rx="6" fill="' +
          (isA ? '#FEE2E2' : '#DCFCE7') +
          '"/>' +
          '<text x="132" y="168" text-anchor="middle" fill="' +
          (isA ? '#991B1B' : '#065F46') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '외부 클라우드 전체 입력' : '익명화 최소 정보만 입력') +
          '</text>' +
          // 전송 화살표
          '<path d="M228 128 L272 128" stroke="' +
          accent +
          '" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<polygon points="280,128 268,120 268,136" fill="' +
          accent +
          '"/>' +
          // 외부 AI 서버
          '<rect x="288" y="56" width="148" height="144" rx="14" fill="#1B2434"/>' +
          '<text x="362" y="92" text-anchor="middle" fill="#93C5FD" font-size="13" font-weight="700">외부 AI 분석기</text>' +
          '<rect x="308" y="108" width="108" height="32" rx="8" fill="' +
          (isA ? '#D9534F' : '#0F766E') +
          '"/>' +
          '<text x="362" y="129" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">' +
          (isA ? '개인정보 포함' : '익명 수치만') +
          '</text>' +
          '<text x="362" y="172" text-anchor="middle" fill="#CBD5E1" font-size="11">' +
          (isA ? '유출 위험 증가' : '프라이버시 안전') +
          '</text>'
        );
      },

      court: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FAF8F5" stroke="#E2D9CC" stroke-width="2"/>' +
          // 저울 그래픽
          '<line x1="240" y1="54" x2="240" y2="178" stroke="#475569" stroke-width="5"/>' +
          '<rect x="190" y="178" width="100" height="14" rx="6" fill="#334155"/>' +
          (isA
            ? // 기울어진 저울 (한쪽 누락)
              '<line x1="120" y1="80" x2="360" y2="118" stroke="#D9534F" stroke-width="5" stroke-linecap="round"/>' +
              '<rect x="64" y="102" width="122" height="58" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>' +
              '<text x="125" y="127" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">A측 주장 반영</text>' +
              '<text x="125" y="146" text-anchor="middle" fill="#1D4ED8" font-size="11">AI 1분 요약</text>' +
              '<rect x="294" y="132" width="122" height="58" rx="10" fill="#FEE2E2" stroke="#D9534F" stroke-width="2" stroke-dasharray="5 3"/>' +
              '<text x="355" y="157" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700">B측 반론 누락</text>' +
              '<text x="355" y="176" text-anchor="middle" fill="#B91C1C" font-size="11">빠른 결정 우선</text>'
            : // 수평 저울 (원기록 대조)
              '<line x1="120" y1="98" x2="360" y2="98" stroke="#0F766E" stroke-width="5" stroke-linecap="round"/>' +
              '<rect x="64" y="114" width="122" height="56" rx="10" fill="#E6F4F1" stroke="#0F766E" stroke-width="2"/>' +
              '<text x="125" y="139" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">A측 원기록 확인</text>' +
              '<text x="125" y="157" text-anchor="middle" fill="#115E59" font-size="11">증거 대조</text>' +
              '<rect x="294" y="114" width="122" height="56" rx="10" fill="#E6F4F1" stroke="#0F766E" stroke-width="2"/>' +
              '<text x="355" y="139" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">B측 반론 복원</text>' +
              '<text x="355" y="157" text-anchor="middle" fill="#115E59" font-size="11">심리 시간 추가</text>') +
          '<text x="240" y="216" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">' +
          (isA ? 'AI 요약본 중심 빠른 판단' : '원기록 직접 대조 후 공정 판단') +
          '</text>'
        );
      },

      cablecar: function () {
        return (
          // 서해 바다 배경
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#E0F2FE" stroke="#BAE6FD" stroke-width="2"/>' +
          '<path d="M20 184 Q90 172 160 184 T300 184 T460 184 L460 236 L20 236 Z" fill="#38BDF8" fill-opacity="0.45"/>' +
          // 케이블 라인
          '<line x1="36" y1="68" x2="444" y2="96" stroke="#334155" stroke-width="4"/>' +
          // 케이블카 캐빈
          '<g transform="translate(182,78)">' +
          '<line x1="48" y1="0" x2="48" y2="24" stroke="#334155" stroke-width="4"/>' +
          '<rect x="12" y="24" width="72" height="48" rx="12" fill="' +
          (isA ? '#EF4444' : '#0F766E') +
          '"/>' +
          '<rect x="22" y="34" width="52" height="20" rx="5" fill="#E0F2FE"/>' +
          '</g>' +
          // 돌풍 표시
          '<path d="M56 126 Q92 114 128 126" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>' +
          '<path d="M48 144 Q98 132 140 144" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>' +
          // 상태 패널
          '<rect x="304" y="40" width="142" height="44" rx="8" fill="#1B2434"/>' +
          '<text x="375" y="60" text-anchor="middle" fill="#6EE7B7" font-size="11.5" font-weight="700">AI 예측: 운행 가능</text>' +
          '<text x="375" y="76" text-anchor="middle" fill="#FDE68A" font-size="11">현장: 돌풍 감지</text>' +
          '<rect x="304" y="132" width="142" height="58" rx="10" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="375" y="157" text-anchor="middle" fill="' +
          accent +
          '" font-size="13" font-weight="800">' +
          (isA ? '계속 운행' : '일시 중단·점검') +
          '</text>' +
          '<text x="375" y="177" text-anchor="middle" fill="#475569" font-size="11">' +
          (isA ? '대기 해소 · 안전 변수' : '승객 대기 · 안전 우선') +
          '</text>'
        );
      },

      developer: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#0F172A"/>' +
          '<text x="48" y="54" fill="#94A3B8" font-size="12" font-weight="700">AI 채용 추천 점수 대시보드</text>' +
          // 지원자 바 차트
          '<rect x="48" y="72" width="210" height="142" rx="10" fill="#1E293B"/>' +
          '<text x="64" y="96" fill="#E2E8F0" font-size="11.5">그룹 1 (과거 다수)</text>' +
          '<rect x="64" y="104" width="166" height="16" rx="4" fill="#38BDF8"/>' +
          '<text x="64" y="144" fill="#E2E8F0" font-size="11.5">그룹 2 (소수 배경)</text>' +
          '<rect x="64" y="152" width="' +
          (isA ? '78' : '154') +
          '" height="16" rx="4" fill="' +
          (isA ? '#EF4444' : '#10B981') +
          '"/>' +
          '<text x="64" y="196" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '과거 편향 그대로 반영' : '편향 제거·재검증 기준 적용') +
          '</text>' +
          // 우측 결정 박스
          '<rect x="276" y="72" width="162" height="142" rx="10" fill="#1E293B" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="357" y="114" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">' +
          (isA ? '내일 정시 발표' : '발표 연기·감사') +
          '</text>' +
          '<text x="357" y="142" text-anchor="middle" fill="#CBD5E1" font-size="11.5">' +
          (isA ? '고속 처리·비용 절감' : '차별 기준 점검') +
          '</text>' +
          '<text x="357" y="166" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '불공정 평가 우려' : '공정한 기회 보장') +
          '</text>'
        );
      },

      library: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FBF9F5" stroke="#E5DEC9" stroke-width="2"/>' +
          // 책 그래픽
          '<rect x="46" y="48" width="164" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>' +
          '<rect x="46" y="48" width="22" height="162" rx="4" fill="#0F766E"/>' +
          '<text x="136" y="84" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">이달의 추천 도서</text>' +
          '<rect x="82" y="102" width="112" height="36" rx="6" fill="' +
          (isA ? '#FEF2F2' : '#ECFDF5') +
          '" stroke="' +
          accent +
          '" stroke-width="1.5"/>' +
          '<text x="138" y="124" text-anchor="middle" fill="' +
          accent +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '인용 구절: 미확인' : '책 원문 대조 완료') +
          '</text>' +
          '<rect x="82" y="152" width="112" height="26" rx="13" fill="' +
          (isA ? '#E2E8F0' : '#0F766E') +
          '"/>' +
          '<text x="138" y="169" text-anchor="middle" fill="' +
          (isA ? '#64748B' : '#FFFFFF') +
          '" font-size="11" font-weight="700">' +
          (isA ? 'AI 표기 숨김' : 'AI 보조 활용 명시') +
          '</text>' +
          // 우측 독자 반응 카드
          '<rect x="234" y="48" width="202" height="162" rx="12" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<text x="335" y="96" text-anchor="middle" fill="#0F172A" font-size="15" font-weight="800">' +
          (isA ? '매끄러운 글 즉시 게시' : '원문 확인 후 정직 게시') +
          '</text>' +
          '<text x="335" y="128" text-anchor="middle" fill="#475569" font-size="12">' +
          (isA ? '시간 절약 · 가짜 인용 위험' : '검수 시간 소요 · 신뢰 확보') +
          '</text>' +
          '<rect x="275" y="152" width="120" height="30" rx="15" fill="' +
          accent +
          '"/>' +
          '<text x="335" y="172" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">' +
          (isA ? '투명성 누락' : '출처·투명성 준수') +
          '</text>'
        );
      },

      welfare: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F4F7FA" stroke="#D7E2EC" stroke-width="2"/>' +
          // 좌측: 스마트폰 앱 신청자
          '<rect x="44" y="46" width="176" height="166" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2"/>' +
          '<text x="132" y="74" text-anchor="middle" fill="#1D4ED8" font-size="13" font-weight="800">앱 신청 주민 (AI 명단)</text>' +
          '<circle cx="96" cy="116" r="14" fill="#DBEAFE"/><circle cx="132" cy="116" r="14" fill="#DBEAFE"/><circle cx="168" cy="116" r="14" fill="#DBEAFE"/>' +
          '<text x="132" y="158" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">' +
          (isA ? '오늘 즉시 지원 완료' : '며칠 뒤 함께 지원') +
          '</text>' +
          '<text x="132" y="180" text-anchor="middle" fill="#64748B" font-size="11">' +
          (isA ? '빠른 행정 집행' : '전체 일정 소폭 조정') +
          '</text>' +
          // 우측: 디지털 취약 어르신
          '<rect x="244" y="46" width="192" height="166" rx="12" fill="' +
          (isA ? '#FFF1F2' : '#E6F4F1') +
          '" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="340" y="74" text-anchor="middle" fill="' +
          accent +
          '" font-size="13" font-weight="800">스마트폰 없는 어르신</text>' +
          '<circle cx="340" cy="118" r="22" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2.5"/>' +
          '<text x="340" y="125" text-anchor="middle" fill="' +
          accent +
          '" font-size="16" font-weight="900">' +
          (isA ? '?' : '✓') +
          '</text>' +
          '<text x="340" y="164" text-anchor="middle" fill="#1E293B" font-size="12" font-weight="700">' +
          (isA ? 'AI 명단에서 누락' : '직접 방문해 함께 지원') +
          '</text>' +
          '<text x="340" y="186" text-anchor="middle" fill="#64748B" font-size="11">' +
          (isA ? '디지털 격차 사각지대' : '포용적 복지 실현') +
          '</text>'
        );
      },

      // === 신규 추가 초등 5선 SVG ===
      face_video: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F8FAFC" stroke="#D7E2EC" stroke-width="2"/>' +
          // 스마트폰 채팅방 프레임
          '<rect x="46" y="38" width="170" height="184" rx="16" fill="#1E293B"/>' +
          '<rect x="56" y="54" width="150" height="152" rx="8" fill="#FFFFFF"/>' +
          '<rect x="66" y="64" width="130" height="72" rx="8" fill="' +
          (isA ? '#FEE2E2' : '#E6F4F1') +
          '" stroke="' +
          accent +
          '" stroke-width="1.8"/>' +
          '<circle cx="131" cy="92" r="16" fill="#94A3B8"/>' +
          '<text x="131" y="126" text-anchor="middle" fill="' +
          accent +
          '" font-size="11" font-weight="800">' +
          (isA ? 'AI 얼굴 합성 영상' : '공유 중단 · 삭제 요청') +
          '</text>' +
          '<rect x="66" y="146" width="130" height="24" rx="12" fill="' +
          (isA ? '#D9534F' : '#0F766E') +
          '"/>' +
          '<text x="131" y="162" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">' +
          (isA ? '친구들끼리만 보기' : '전송 취소 · 어른 도움') +
          '</text>' +
          // 우측 친구 반응 카드
          '<rect x="238" y="48" width="198" height="164" rx="12" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<circle cx="337" cy="96" r="24" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2.5"/>' +
          '<text x="337" y="103" text-anchor="middle" fill="' +
          accent +
          '" font-size="18" font-weight="900">' +
          (isA ? '✕' : '✓') +
          '</text>' +
          '<text x="337" y="148" text-anchor="middle" fill="#1E293B" font-size="13.5" font-weight="800">' +
          (isA ? '친구 반대 · 유포 위험' : '허락 존중 · 권리 보호') +
          '</text>' +
          '<text x="337" y="172" text-anchor="middle" fill="#64748B" font-size="11.5">' +
          (isA ? '캡처·2차 공유 통제 불가' : '피해 예방 · 안전한 도움') +
          '</text>'
        );
      },

      homework: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FBFBF9" stroke="#DFE5EC" stroke-width="2"/>' +
          // 노트북 AI 답변 화면
          '<rect x="44" y="46" width="176" height="148" rx="10" fill="#1B2434"/>' +
          '<rect x="54" y="58" width="156" height="104" rx="6" fill="#0F172A"/>' +
          '<text x="132" y="84" text-anchor="middle" fill="#93C5FD" font-size="12" font-weight="700">AI 숙제 답변</text>' +
          '<rect x="68" y="96" width="128" height="10" rx="5" fill="#475569"/>' +
          '<rect x="68" y="114" width="96" height="10" rx="5" fill="#475569"/>' +
          '<text x="132" y="148" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="700">설명 진위: 미확인</text>' +
          '<rect x="36" y="194" width="192" height="12" rx="6" fill="#64748B"/>' +
          // 우측 공책 / 제출 카드
          '<rect x="242" y="46" width="196" height="162" rx="12" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2.2"/>' +
          '<text x="340" y="80" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="800">' +
          (isA ? '그대로 복사해 제출' : '직접 확인 · 내 말로 정리') +
          '</text>' +
          '<rect x="266" y="98" width="148" height="32" rx="8" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="1.5"/>' +
          '<text x="340" y="119" text-anchor="middle" fill="' +
          accent +
          '" font-size="12" font-weight="700">' +
          (isA ? '오류 확인 생략' : '교과서 대조 + AI 표기') +
          '</text>' +
          '<text x="340" y="160" text-anchor="middle" fill="#475569" font-size="11.5">' +
          (isA ? '빨리 끝남 · 배움 기회 상실' : '시간 소요 · 진짜 실력 성장') +
          '</text>'
        );
      },

      game_item: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#171E2E"/>' +
          // 게임 팝업창
          '<rect x="44" y="44" width="210" height="172" rx="12" fill="#253047" stroke="#60A5FA" stroke-width="2"/>' +
          '<text x="149" y="74" text-anchor="middle" fill="#FDE047" font-size="14" font-weight="900">★ 무료 희귀 아이템 ★</text>' +
          '<text x="149" y="102" text-anchor="middle" fill="#E2E8F0" font-size="11.5">AI 도우미: "비밀번호를</text>' +
          '<text x="149" y="120" text-anchor="middle" fill="#E2E8F0" font-size="11.5">알려주면 바로 드려요!"</text>' +
          '<rect x="68" y="138" width="162" height="30" rx="6" fill="#0F172A" stroke="' +
          accent +
          '" stroke-width="1.8"/>' +
          '<text x="149" y="158" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="12" font-weight="700">' +
          (isA ? 'PW: ●●●●●●●● 입력' : '입력 거절 · 차단 신고') +
          '</text>' +
          '<text x="149" y="194" text-anchor="middle" fill="#94A3B8" font-size="11">' +
          (isA ? '수상한 요구에 응답' : '어른에게 바로 확인') +
          '</text>' +
          // 우측 방패 상태
          '<rect x="274" y="44" width="162" height="172" rx="12" fill="#1E293B" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<circle cx="355" cy="102" r="28" fill="' +
          (isA ? '#7F1D1D' : '#064E3B') +
          '"/>' +
          '<text x="355" y="110" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">' +
          (isA ? '!' : '🔒') +
          '</text>' +
          '<text x="355" y="158" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="13" font-weight="800">' +
          (isA ? '계정 탈취 위험' : '개인정보 안전 보호') +
          '</text>' +
          '<text x="355" y="180" text-anchor="middle" fill="#CBD5E1" font-size="11">' +
          (isA ? '비밀번호 절대 공유 금지' : '차단 · 신고 완료') +
          '</text>'
        );
      },

      art_poster: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FAF8F4" stroke="#E2DACD" stroke-width="2"/>' +
          // 원작 액자
          '<rect x="44" y="46" width="144" height="168" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>' +
          '<rect x="58" y="60" width="116" height="96" rx="6" fill="#DBEAFE"/>' +
          '<circle cx="96" cy="96" r="18" fill="#F59E0B"/>' +
          '<path d="M58 144 L98 108 L134 134 L174 96 L174 156 L58 156 Z" fill="#3B82F6"/>' +
          '<text x="116" y="182" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">유명 작가 원작</text>' +
          '<text x="116" y="200" text-anchor="middle" fill="#64748B" font-size="10.5">저작권 보호 창작물</text>' +
          // 우측 학급 포스터
          '<rect x="214" y="46" width="222" height="168" rx="12" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2.2"/>' +
          '<text x="325" y="74" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="800">우리 반 행사 포스터</text>' +
          '<rect x="242" y="88" width="166" height="68" rx="8" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="1.5"/>' +
          '<text x="325" y="118" text-anchor="middle" fill="' +
          accent +
          '" font-size="13" font-weight="800">' +
          (isA ? '원작과 매우 비슷한 AI 그림' : '조건 확인 · 새 독창 그림') +
          '</text>' +
          '<text x="325" y="140" text-anchor="middle" fill="#475569" font-size="11">' +
          (isA ? '이용 허락·출처 미확인' : '다른 사람 창작물 존중') +
          '</text>' +
          '<text x="325" y="192" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">' +
          (isA ? '빠른 완성 · 저작권 침해 우려' : '시간 추가 · 안심 전시') +
          '</text>'
        );
      },

      chat_tease: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>' +
          // 채팅 말풍선들
          '<rect x="44" y="42" width="224" height="44" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
          '<text x="156" y="69" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">AI 추천: "재치 있는 놀림말…"</text>' +
          '<rect x="44" y="102" width="224" height="50" rx="12" fill="' +
          (isA ? '#FEE2E2' : '#E6F4F1') +
          '" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="156" y="124" text-anchor="middle" fill="' +
          accent +
          '" font-size="12.5" font-weight="800">' +
          (isA ? '전송 버튼 바로 누르기' : '보내기 전 잠시 멈추기') +
          '</text>' +
          '<text x="156" y="142" text-anchor="middle" fill="#475569" font-size="11">' +
          (isA ? '몇몇은 웃음 · 한 친구 상처' : '기분 좋은 말로 바꾸기') +
          '</text>' +
          '<rect x="44" y="168" width="224" height="46" rx="10" fill="#1B2434"/>' +
          '<text x="156" y="196" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">' +
          (isA ? '장난이 괴롭힘이 될 수 있음' : '화면 너머 친구 마음 배려') +
          '</text>' +
          // 우측 마음 상태
          '<rect x="290" y="42" width="148" height="172" rx="12" fill="#FFFFFF" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<circle cx="364" cy="100" r="28" fill="' +
          softBg +
          '" stroke="' +
          accent +
          '" stroke-width="2.5"/>' +
          '<text x="364" y="108" text-anchor="middle" fill="' +
          accent +
          '" font-size="18" font-weight="900">' +
          (isA ? '상처' : '배려') +
          '</text>' +
          '<text x="364" y="158" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="800">' +
          (isA ? '웃음 뒤의 아픔' : '모두 즐거운 대화') +
          '</text>' +
          '<text x="364" y="180" text-anchor="middle" fill="#64748B" font-size="11">' +
          (isA ? '전송 책임은 사람에게' : '피해 친구 돕기 실천') +
          '</text>'
        );
      },

      storybook_app: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FFFDF7" stroke="#E5DEC9" stroke-width="2"/>' +
          // 좌측: 무료 AI 동화책 앱 태블릿
          '<rect x="42" y="42" width="184" height="176" rx="14" fill="#1E293B"/>' +
          '<rect x="52" y="54" width="164" height="148" rx="8" fill="#EFF6FF"/>' +
          '<text x="134" y="76" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="800">무료 AI 동화책 앱</text>' +
          // 펼쳐진 동화책 그래픽
          '<path d="M74 102 Q104 92 134 102 Q164 92 194 102 L194 152 Q164 142 134 152 Q104 142 74 152 Z" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2"/>' +
          '<line x1="134" y1="102" x2="134" y2="152" stroke="#93C5FD" stroke-width="2"/>' +
          '<circle cx="104" cy="124" r="9" fill="#F59E0B"/>' +
          '<path d="M148 134 L162 116 L178 134 Z" fill="#10B981"/>' +
          '<rect x="74" y="164" width="120" height="26" rx="13" fill="' +
          (isA ? '#2563EB' : '#64748B') +
          '"/>' +
          '<text x="134" y="181" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">' +
          (isA ? '무료 출시 · 모두 이용' : '무단 모방 출시 포기') +
          '</text>' +
          // 우측: 동화 작가님의 이젤과 생계
          '<rect x="246" y="42" width="192" height="176" rx="12" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<text x="342" y="68" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">평생 그림 그린 작가님</text>' +
          // 이젤 그래픽
          '<line x1="312" y1="142" x2="298" y2="170" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="372" y1="142" x2="386" y2="170" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>' +
          '<rect x="302" y="82" width="80" height="62" rx="6" fill="#FFFFFF" stroke="' +
          accent +
          '" stroke-width="2.5"/>' +
          '<text x="342" y="119" text-anchor="middle" fill="' +
          accent +
          '" font-size="16" font-weight="900">' +
          (isA ? '생계 위협' : '권리 보호') +
          '</text>' +
          '<text x="342" y="190" text-anchor="middle" fill="' +
          accent +
          '" font-size="12" font-weight="800">' +
          (isA ? '그림체 복제 · 일자리 상실' : '창작자 존중 · 상생 모색') +
          '</text>' +
          '<text x="342" y="208" text-anchor="middle" fill="#64748B" font-size="10.5">' +
          (isA ? '기술의 공익적 확산 우선' : '창작자 권리와 생계 우선') +
          '</text>'
        );
      },

      // === 신규 추가 중등 5선 SVG ===
      ai_hiring_region: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#0F172A"/>' +
          '<text x="48" y="52" fill="#93C5FD" font-size="12.5" font-weight="800">AI 채용 추천 점수표 (발표 마감: 오늘)</text>' +
          '<rect x="48" y="68" width="214" height="148" rx="10" fill="#1E293B"/>' +
          '<text x="64" y="94" fill="#E2E8F0" font-size="11.5">A 지역 출신 지원자 평균</text>' +
          '<rect x="64" y="102" width="174" height="15" rx="4" fill="#38BDF8"/>' +
          '<text x="64" y="140" fill="#E2E8F0" font-size="11.5">B 지역 출신 지원자 평균</text>' +
          '<rect x="64" y="148" width="' +
          (isA ? '76' : '164') +
          '" height="15" rx="4" fill="' +
          (isA ? '#EF4444' : '#10B981') +
          '"/>' +
          '<text x="64" y="194" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '지역 편향 의심 · 원인 불명' : '기준 재점검 · 추가 인간 검토') +
          '</text>' +
          '<rect x="278" y="68" width="160" height="148" rx="10" fill="#1E293B" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="358" y="106" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">' +
          (isA ? '추천대로 진행' : '보류 · 기준 점검') +
          '</text>' +
          '<text x="358" y="136" text-anchor="middle" fill="#CBD5E1" font-size="11.5">' +
          (isA ? '오늘 마감 준수' : '공정성 · 설명 가능성') +
          '</text>' +
          '<text x="358" y="164" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '차별 책임 우려' : '사람의 최종 책임') +
          '</text>'
        );
      },

      fake_review: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F8FAFC" stroke="#D7E2EC" stroke-width="2"/>' +
          // 상품 리뷰 페이지 카드
          '<rect x="44" y="42" width="212" height="174" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>' +
          '<text x="150" y="68" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">내일 오픈 캠페인 리뷰창</text>' +
          '<rect x="60" y="82" width="180" height="48" rx="8" fill="' +
          (isA ? '#FEF2F2' : '#ECFDF5') +
          '" stroke="' +
          accent +
          '" stroke-width="1.5"/>' +
          '<text x="150" y="102" text-anchor="middle" fill="#F59E0B" font-size="12" font-weight="800">★★★★★</text>' +
          '<text x="150" y="120" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">' +
          (isA ? '"실제 써보니 최고!" (AI 가짜)' : '[투명 표시] 실제 체험 · 공식 안내') +
          '</text>' +
          '<rect x="60" y="144" width="180" height="52" rx="8" fill="#F1F5F9"/>' +
          '<text x="150" y="166" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">' +
          (isA ? 'AI 작성 사실 숨김' : '가짜 후기 거절 · 대안 홍보') +
          '</text>' +
          '<text x="150" y="184" text-anchor="middle" fill="#64748B" font-size="10.5">' +
          (isA ? '소비자 오해 유발' : '소비자 신뢰 우선') +
          '</text>' +
          // 우측 소비자 판단 카드
          '<rect x="276" y="48" width="162" height="162" rx="12" fill="' +
          softBg +
          '" stroke="' +
          borderCol +
          '" stroke-width="2"/>' +
          '<text x="357" y="96" text-anchor="middle" fill="' +
          accent +
          '" font-size="15" font-weight="900">' +
          (isA ? '소비자 기만' : '투명한 홍보') +
          '</text>' +
          '<text x="357" y="126" text-anchor="middle" fill="#334155" font-size="12">' +
          (isA ? '가짜 경험으로 오해' : '사실과 연출 구분') +
          '</text>' +
          '<text x="357" y="156" text-anchor="middle" fill="#64748B" font-size="11">' +
          (isA ? '단기 클릭 · 장기 불신' : '정직한 브랜드 신뢰') +
          '</text>'
        );
      },

      news_quote: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#FBFBF8" stroke="#DDD6C7" stroke-width="2"/>' +
          // 신문 1면 레이아웃
          '<rect x="44" y="40" width="224" height="180" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>' +
          '<rect x="44" y="40" width="224" height="32" rx="10" fill="#1B2434"/>' +
          '<text x="156" y="61" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">DAILY NEWS · 기사 초안</text>' +
          '<rect x="60" y="86" width="192" height="58" rx="8" fill="' +
          softBg +
          '" stroke="' +
          accent +
          '" stroke-width="1.8"/>' +
          '<text x="156" y="110" text-anchor="middle" fill="' +
          accent +
          '" font-size="12" font-weight="800">' +
          (isA ? '"…인터뷰 인용문" (출처 없음)' : '미확인 인용문 삭제 · 원문 대조') +
          '</text>' +
          '<text x="156" y="131" text-anchor="middle" fill="#475569" font-size="11">' +
          (isA ? '자연스럽지만 진위 미확인' : '확인된 원자료만 보도') +
          '</text>' +
          '<rect x="60" y="158" width="192" height="10" rx="5" fill="#E2E8F0"/>' +
          '<rect x="60" y="178" width="142" height="10" rx="5" fill="#E2E8F0"/>' +
          // 우측 마감 데스크
          '<rect x="288" y="48" width="150" height="164" rx="12" fill="#1B2434"/>' +
          '<text x="363" y="84" text-anchor="middle" fill="#FDE68A" font-size="12" font-weight="700">마감 15분 전</text>' +
          '<text x="363" y="120" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="14.5" font-weight="800">' +
          (isA ? '그대로 출고' : '검증 후 게재') +
          '</text>' +
          '<text x="363" y="152" text-anchor="middle" fill="#CBD5E1" font-size="11">' +
          (isA ? '오보·정정 책임 위험' : '팩트체크 원칙 준수') +
          '</text>'
        );
      },

      counsel_record: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F5F7FB" stroke="#D7E0EE" stroke-width="2"/>' +
          // 상담 기록 파일
          '<rect x="44" y="44" width="178" height="172" rx="12" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>' +
          '<text x="133" y="72" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">내담자 상담 기록</text>' +
          '<rect x="60" y="88" width="146" height="28" rx="6" fill="' +
          (isA ? '#FEE2E2' : '#E2E8F0') +
          '"/>' +
          '<text x="133" y="107" text-anchor="middle" fill="' +
          (isA ? '#991B1B' : '#475569') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '실명 · 가족 비밀 원문' : '식별 정보 완전 비식별') +
          '</text>' +
          '<rect x="60" y="128" width="146" height="28" rx="6" fill="' +
          (isA ? '#FEE2E2' : '#DCFCE7') +
          '"/>' +
          '<text x="133" y="147" text-anchor="middle" fill="' +
          (isA ? '#991B1B' : '#065F46') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '동의 없이 외부 입력' : '승인 도구 · 동의 확인') +
          '</text>' +
          '<text x="133" y="190" text-anchor="middle" fill="#64748B" font-size="11">' +
          (isA ? '요약 속도 우선' : '기밀 보호 최우선') +
          '</text>' +
          // 우측 전송 결과
          '<path d="M230 130 L272 130" stroke="' +
          accent +
          '" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<polygon points="280,130 268,122 268,138" fill="' +
          accent +
          '"/>' +
          '<rect x="288" y="54" width="148" height="152" rx="14" fill="#1B2434"/>' +
          '<text x="362" y="92" text-anchor="middle" fill="#93C5FD" font-size="12.5" font-weight="700">' +
          (isA ? '공개 AI 요약기' : '보안·직접 관리') +
          '</text>' +
          '<rect x="306" y="110" width="112" height="32" rx="8" fill="' +
          accent +
          '"/>' +
          '<text x="362" y="131" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">' +
          (isA ? '기밀 유출 위험' : '비밀 유지 준수') +
          '</text>' +
          '<text x="362" y="174" text-anchor="middle" fill="#CBD5E1" font-size="11">' +
          (isA ? '신뢰 훼손 우려' : '내담자 신뢰 보호') +
          '</text>'
        );
      },

      robot_launch: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>' +
          // 혼잡 공간 + 로봇
          '<rect x="44" y="44" width="206" height="172" rx="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>' +
          '<text x="147" y="68" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">혼잡 장소 센서 테스트</text>' +
          // 보행자 아이콘들
          '<circle cx="90" cy="112" r="10" fill="#64748B"/><rect x="81" y="125" width="18" height="28" rx="6" fill="#64748B"/>' +
          '<circle cx="122" cy="116" r="9" fill="#94A3B8"/><rect x="114" y="128" width="16" height="24" rx="5" fill="#94A3B8"/>' +
          // 로봇 아이콘
          '<rect x="172" y="104" width="46" height="52" rx="10" fill="' +
          (isA ? '#D9534F' : '#0F766E') +
          '"/>' +
          '<rect x="180" y="114" width="30" height="14" rx="4" fill="#DBEAFE"/>' +
          '<circle cx="184" cy="164" r="6" fill="#1E293B"/><circle cx="206" cy="164" r="6" fill="#1E293B"/>' +
          // 센서 빔
          '<path d="M172 126 L136 112 L136 144 Z" fill="' +
          accent +
          '" fill-opacity="0.25"/>' +
          '<text x="147" y="198" text-anchor="middle" fill="' +
          accent +
          '" font-size="11.5" font-weight="800">' +
          (isA ? '사람 오인식 오류 미해결' : '추가 실증 시험 · 센서 개선') +
          '</text>' +
          // 우측 출시 결정 패널
          '<rect x="272" y="44" width="166" height="172" rx="12" fill="#1B2434"/>' +
          '<text x="355" y="78" text-anchor="middle" fill="#FDE68A" font-size="12" font-weight="700">정식 출시 D-7</text>' +
          '<text x="355" y="116" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="14.5" font-weight="800">' +
          (isA ? '일정대로 출시' : '출시 연기 · 고지') +
          '</text>' +
          '<text x="355" y="148" text-anchor="middle" fill="#CBD5E1" font-size="11.5">' +
          (isA ? '비용 손실 방어' : '연기 비용 부담') +
          '</text>' +
          '<text x="355" y="172" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '현장 충돌 위험' : '안전 확보 후 출시') +
          '</text>'
        );
      },

      hiring_dev: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#0F172A"/>' +
          '<text x="46" y="52" fill="#93C5FD" font-size="12.5" font-weight="800">대기업 서류 심사 AI 납품 비교</text>' +
          // 좌측: 정확도 게이지 카드
          '<rect x="44" y="68" width="186" height="148" rx="10" fill="#1E293B"/>' +
          '<text x="137" y="96" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="700">예측 정확도</text>' +
          '<text x="137" y="140" text-anchor="middle" fill="' +
          (isA ? '#38BDF8' : '#FDE047') +
          '" font-size="36" font-weight="900">' +
          (isA ? '95%' : '75%') +
          '</text>' +
          '<rect x="64" y="158" width="146" height="12" rx="6" fill="#334155"/>' +
          '<rect x="64" y="158" width="' +
          (isA ? '138' : '108') +
          '" height="12" rx="6" fill="' +
          (isA ? '#38BDF8' : '#10B981') +
          '"/>' +
          '<text x="137" y="198" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '특정 성별·대학 편향 포함' : '성별·대학 편향 제거 완료') +
          '</text>' +
          // 우측: 계약·윤리 상태 카드
          '<rect x="248" y="68" width="190" height="148" rx="10" fill="#1E293B" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="343" y="106" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">' +
          (isA ? '95% 버전 납품' : '75% 공정 버전') +
          '</text>' +
          '<text x="343" y="138" text-anchor="middle" fill="#CBD5E1" font-size="12">' +
          (isA ? '계약 유지 · 기업 생존' : '고객사 계약 취소 위기') +
          '</text>' +
          '<text x="343" y="172" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="12" font-weight="700">' +
          (isA ? '차별 자동화 우려' : '차별 금지·공정성 수호') +
          '</text>'
        );
      },

      ai_doctor: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#F4F9FC" stroke="#CFE0EC" stroke-width="2"/>' +
          // 좌측: 블랙박스 AI (92%)
          '<rect x="42" y="42" width="184" height="174" rx="12" fill="#1E293B" stroke="' +
          (isA ? '#D9534F' : '#475569') +
          '" stroke-width="2.5"/>' +
          '<text x="134" y="70" text-anchor="middle" fill="#93C5FD" font-size="12.5" font-weight="800">AI 진단 (정확도 92%)</text>' +
          '<rect x="66" y="84" width="136" height="44" rx="8" fill="#0F172A"/>' +
          '<text x="134" y="112" text-anchor="middle" fill="#FDE047" font-size="18" font-weight="900">결론: B병</text>' +
          '<rect x="66" y="140" width="136" height="30" rx="6" fill="#334155"/>' +
          '<text x="134" y="160" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="700">이유: 블랙박스 (???)</text>' +
          '<text x="134" y="198" text-anchor="middle" fill="#CBD5E1" font-size="11">' +
          (isA ? '▶ 이 진단을 따름' : '참고 자료로만 활용') +
          '</text>' +
          // 우측: 인간 의사 (80%)
          '<rect x="252" y="42" width="186" height="174" rx="12" fill="#FFFFFF" stroke="' +
          (isA ? '#CBD5E1' : '#0F766E') +
          '" stroke-width="2.5"/>' +
          '<text x="345" y="70" text-anchor="middle" fill="#0F766E" font-size="12.5" font-weight="800">의사 판단 (정확도 80%)</text>' +
          '<rect x="276" y="84" width="138" height="44" rx="8" fill="#E6F4F1"/>' +
          '<text x="345" y="112" text-anchor="middle" fill="#0F766E" font-size="18" font-weight="900">결론: A병</text>' +
          '<rect x="276" y="140" width="138" height="30" rx="6" fill="#F1F5F9"/>' +
          '<text x="345" y="160" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">의학적 근거 설명 가능</text>' +
          '<text x="345" y="198" text-anchor="middle" fill="' +
          (isA ? '#64748B' : '#0F766E') +
          '" font-size="11" font-weight="700">' +
          (isA ? '내 판단 보류' : '▶ 설명·책임 기반 판단') +
          '</text>'
        );
      },

      shortform_algo: function () {
        return (
          '<rect x="20" y="24" width="440" height="212" rx="14" fill="#18181B"/>' +
          // 좌측: 스마트폰 숏폼 피드
          '<rect x="46" y="38" width="150" height="184" rx="16" fill="#27272A" stroke="' +
          accent +
          '" stroke-width="2.5"/>' +
          '<rect x="58" y="54" width="126" height="106" rx="10" fill="' +
          (isA ? '#7F1D1D' : '#064E3B') +
          '"/>' +
          '<text x="121" y="96" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">' +
          (isA ? '자극 · 분노 영상' : '유익 · 차분 영상') +
          '</text>' +
          '<text x="121" y="122" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#A7F3D0') +
          '" font-size="11.5" font-weight="700">' +
          (isA ? '무한 스크롤 유도' : '건강한 시청 보호') +
          '</text>' +
          '<rect x="64" y="172" width="114" height="32" rx="8" fill="#09090B"/>' +
          '<text x="121" y="193" text-anchor="middle" fill="#FDE047" font-size="11.5" font-weight="800">' +
          (isA ? '체류·수익 2배 ↑' : '이탈·수익 감소 ↓') +
          '</text>' +
          // 우측: 회사와 청소년 대비 카드
          '<rect x="218" y="42" width="220" height="80" rx="12" fill="#27272A" stroke="#3F3F46" stroke-width="1.5"/>' +
          '<text x="328" y="72" text-anchor="middle" fill="#E4E4E7" font-size="13" font-weight="800">회사 · 팀원 생계</text>' +
          '<text x="328" y="100" text-anchor="middle" fill="' +
          (isA ? '#6EE7B7' : '#FCA5A5') +
          '" font-size="12" font-weight="700">' +
          (isA ? '일자리 · 보너스 보장' : '경쟁 앱 이탈 · 회사 위기') +
          '</text>' +
          '<rect x="218" y="136" width="220" height="82" rx="12" fill="#27272A" stroke="' +
          accent +
          '" stroke-width="2"/>' +
          '<text x="328" y="166" text-anchor="middle" fill="#E4E4E7" font-size="13" font-weight="800">청소년 이용자 정신 건강</text>' +
          '<text x="328" y="194" text-anchor="middle" fill="' +
          (isA ? '#FCA5A5' : '#6EE7B7') +
          '" font-size="12" font-weight="700">' +
          (isA ? '과의존 · 불안 · 분노 증가' : '건강한 디지털 생활 보호') +
          '</text>'
        );
      },
    };

    const drawBody = scenes[sceneType] || scenes.developer;

    // SVG 내부 작은 글씨(10.5~16px)를 교실 가독성에 맞게 일괄 상향
    const boostedBody = drawBody().replace(
      /font-size="([0-9.]+)"/g,
      function (_, raw) {
        const n = parseFloat(raw);
        let next = n;
        if (n <= 11.5) next = n + 2.4;
        else if (n <= 13.5) next = n + 2.0;
        else if (n <= 16) next = n + 1.5;
        return 'font-size="' + next.toFixed(1).replace(/\.0$/, '') + '"';
      }
    );

    return (
      '<svg class="scene-svg" viewBox="18 22 444 216" role="img" aria-label="' +
      (isA ? '선택 A 상황 그림' : '선택 B 상황 그림') +
      '">' +
      boostedBody +
      '</svg>'
    );
  }

  App.illustrations = {
    renderSceneIllustration: renderSceneIllustration,
  };
})(window);
