/**
 * CQ (Creativity Quotient) Test — Data Layer
 * 하니스 엔지니어링: 데이터와 로직을 UI로부터 완전히 분리
 */

const CQ_DATA = {
  meta: {
    id: "cq-test",
    title: "CQ 창의성 지수 테스트",
    subtitle: "당신의 숨겨진 창의력을 깨워보세요",
    totalQuestions: 12,
    estimatedMinutes: 5,
    version: "1.0.0"
  },

  /**
   * 문항 구조
   * type: "choice" | "rank" | "scenario" | "word" | "visual"
   * dimension: 어떤 창의성 차원을 측정하는지
   *   - divergent: 발산적 사고 (여러 아이디어 생성)
   *   - lateral:   수평적 사고 (관점 전환)
   *   - remote:    원격 연상 (멀리 떨어진 개념 연결)
   *   - adaptive:  적응적 창의성 (문제 해결)
   *   - expressive:표현적 창의성 (자기 표현)
   */
  questions: [
    // ── ROUND 1: 워밍업 (발산적 사고) ──────────────────────────────
    {
      id: "q1",
      round: 1,
      dimension: "divergent",
      type: "choice",
      title: "지금 당장 종이 클립이 10개 있습니다.",
      subtitle: "이걸로 가장 흥미로운 활용 방법은?",
      emoji: "📎",
      options: [
        { id: "a", text: "이어 붙여서 목걸이 만들기", score: 2 },
        { id: "b", text: "전선 임시 수리에 쓰기", score: 3 },
        { id: "c", text: "미니 조각품 설치작품 만들기", score: 5 },
        { id: "d", text: "문을 잠그는 열쇠 대용으로 구부리기", score: 4 }
      ]
    },
    {
      id: "q2",
      round: 1,
      dimension: "remote",
      type: "choice",
      title: "\"구름\"과 가장 어울리지 않을 것 같은 단어는?",
      subtitle: "가장 멀리 떨어진 연결이 오히려 창의적입니다",
      emoji: "☁️",
      options: [
        { id: "a", text: "비", score: 1 },
        { id: "b", text: "공장", score: 4 },
        { id: "c", text: "하늘", score: 1 },
        { id: "d", text: "배터리", score: 5 }
      ]
    },
    {
      id: "q3",
      round: 1,
      dimension: "lateral",
      type: "scenario",
      title: "어떤 도시에서 건물 엘리베이터가 너무 느리다는 민원이 쏟아졌습니다.",
      subtitle: "엔지니어 없이 이 문제를 가장 영리하게 해결하는 방법은?",
      emoji: "🛗",
      options: [
        { id: "a", text: "엘리베이터 모터를 교체한다", score: 1 },
        { id: "b", text: "엘리베이터 내부에 거울을 설치한다", score: 5 },
        { id: "c", text: "층별 운행 분리를 도입한다", score: 3 },
        { id: "d", text: "계단 이용 캠페인을 한다", score: 2 }
      ]
    },

    // ── ROUND 2: 연상 & 관점 전환 ──────────────────────────────────
    {
      id: "q4",
      round: 2,
      dimension: "remote",
      type: "choice",
      title: "세 단어의 공통된 연결고리를 찾으세요.",
      subtitle: "\"시간\" + \"동물\" + \"우주\" — 이 셋을 하나로 묶는 단어는?",
      emoji: "🔗",
      options: [
        { id: "a", text: "과학", score: 2 },
        { id: "b", text: "진화", score: 5 },
        { id: "c", text: "크기", score: 3 },
        { id: "d", text: "영원", score: 4 }
      ]
    },
    {
      id: "q5",
      round: 2,
      dimension: "lateral",
      type: "scenario",
      title: "불이 꺼진 방 안에 촛불이 있습니다.",
      subtitle: "성냥은 하나뿐입니다. 난로, 가스레인지, 촛불 중 무엇을 먼저 켜야 할까요?",
      emoji: "🕯️",
      options: [
        { id: "a", text: "촛불을 먼저 켠다", score: 3 },
        { id: "b", text: "난로를 먼저 켠다", score: 2 },
        { id: "c", text: "성냥을 먼저 켠다", score: 5 },
        { id: "d", text: "가스레인지를 먼저 켠다", score: 2 }
      ]
    },
    {
      id: "q6",
      round: 2,
      dimension: "divergent",
      type: "choice",
      title: "당신이 도서관 관장이 되었습니다.",
      subtitle: "책을 전혀 안 읽는 청소년들을 끌어들이는 가장 혁신적인 방법은?",
      emoji: "📚",
      options: [
        { id: "a", text: "인기 유튜버와 콜라보 북클럽 운영", score: 4 },
        { id: "b", text: "게임처럼 독서 포인트 시스템 도입", score: 3 },
        { id: "c", text: "도서관 일부를 방탈출 게임 공간으로 개조", score: 5 },
        { id: "d", text: "무료 와이파이와 좌석 예약 앱 제공", score: 2 }
      ]
    },

    // ── ROUND 3: 깊은 창의성 (적응 & 표현) ────────────────────────
    {
      id: "q7",
      round: 3,
      dimension: "adaptive",
      type: "scenario",
      title: "당신 회사가 갑자기 경쟁사에 주요 제품을 베낍니다.",
      subtitle: "위기를 기회로 바꾸는 가장 창의적인 반응은?",
      emoji: "⚡",
      options: [
        { id: "a", text: "법적 대응을 즉각 시작한다", score: 1 },
        { id: "b", text: "\"원조입니다\" 마케팅으로 역이용한다", score: 5 },
        { id: "c", text: "더 빠르게 다음 버전을 출시한다", score: 4 },
        { id: "d", text: "가격을 낮춰 점유율을 지킨다", score: 2 }
      ]
    },
    {
      id: "q8",
      round: 3,
      dimension: "expressive",
      type: "choice",
      title: "당신이 느끼는 '월요일 아침'을 색깔로 표현하면?",
      subtitle: "정답은 없습니다 — 가장 솔직한 직관을 고르세요",
      emoji: "🎨",
      options: [
        { id: "a", text: "회색 (무겁고 흐릿한 느낌)", score: 2 },
        { id: "b", text: "짙은 남색 (아직 깨지 않은 밤)", score: 4 },
        { id: "c", text: "탁한 노랑 (억지로 켜진 형광등)", score: 5 },
        { id: "d", text: "선명한 파랑 (오히려 신선한 시작)", score: 3 }
      ]
    },
    {
      id: "q9",
      round: 3,
      dimension: "remote",
      type: "choice",
      title: "빙산과 아이스크림의 공통점을 최대한 많이 찾는다면?",
      subtitle: "가장 많이 연결한 사람이 창의적입니다. 몇 가지가 떠올랐나요?",
      emoji: "🧊",
      options: [
        { id: "a", text: "1~2가지 (색깔이 비슷하다, 차갑다)", score: 1 },
        { id: "b", text: "3~4가지 (+녹는다, 물이 된다)", score: 3 },
        { id: "c", text: "5~7가지 (+보이지 않는 부분이 크다, 형태가 변한다)", score: 4 },
        { id: "d", text: "8가지 이상 (게다가 여름과 어울린다, 보는 각도마다 달라보인다...)", score: 5 }
      ]
    },

    // ── ROUND 4: 파이널 챌린지 ──────────────────────────────────────
    {
      id: "q10",
      round: 4,
      dimension: "adaptive",
      type: "scenario",
      title: "섬에 혼자 남겨졌는데 스마트폰 배터리가 5%입니다.",
      subtitle: "구조 신호를 보내는 가장 창의적인 방법은?",
      emoji: "🏝️",
      options: [
        { id: "a", text: "SNS에 위치 정보 올리기", score: 2 },
        { id: "b", text: "배터리를 아끼며 SOS 문자 보내기", score: 3 },
        { id: "c", text: "카메라 플래시로 모스 신호 보내기", score: 5 },
        { id: "d", text: "지도 앱으로 탈출 경로 찾기", score: 4 }
      ]
    },
    {
      id: "q11",
      round: 4,
      dimension: "lateral",
      type: "choice",
      title: "\"실패\"를 다르게 정의한다면?",
      subtitle: "이 중에서 가장 창의적이고 유용한 재정의는 무엇일까요?",
      emoji: "🔄",
      options: [
        { id: "a", text: "아직 완성되지 않은 성공", score: 3 },
        { id: "b", text: "다음에 무엇을 하지 말아야 할지 알려주는 지도", score: 5 },
        { id: "c", text: "배움의 기회", score: 2 },
        { id: "d", text: "한계를 발견한 순간", score: 4 }
      ]
    },
    {
      id: "q12",
      round: 4,
      dimension: "expressive",
      type: "choice",
      title: "당신이 책을 쓴다면 어떤 첫 문장으로 시작하고 싶나요?",
      subtitle: "가장 강렬하고 독특한 오프닝을 고르세요",
      emoji: "✍️",
      options: [
        { id: "a", text: "\"이 이야기는 끝에서부터 시작된다.\"", score: 4 },
        { id: "b", text: "\"나는 태어나기 전의 일을 기억한다.\"", score: 5 },
        { id: "c", text: "\"그날 날씨는 모든 것을 예고하고 있었다.\"", score: 2 },
        { id: "d", text: "\"세상에는 두 종류의 사람이 있다.\"", score: 3 }
      ]
    }
  ],

  /**
   * 점수 → 창의성 유형 매핑
   * 총 최대 점수: 60 (12문항 × 5점)
   * 최소 점수: 12
   */
  resultTypes: [
    {
      id: "spark",
      minScore: 12,
      maxScore: 24,
      label: "잠재된 불꽃 ✦",
      tagline: "창의력이 깊이 잠들어 있어요",
      description: "당신의 창의성은 아직 깨어나는 중입니다. 하지만 숨겨진 불꽃은 분명히 있어요. 익숙한 것에서 벗어나 새로운 경험에 노출될수록, 당신의 창의력은 폭발적으로 피어납니다.",
      color: "#B4B2A9",
      accent: "#5F5E5A",
      badge: "⟡",
      tipTitle: "이런 활동을 추천해요",
      tips: ["매일 하나씩 전혀 다른 길로 출퇴근하기", "백색소음 대신 낯선 나라의 라디오 틀어놓기", "익숙한 물건을 10가지 다른 용도로 써보기"]
    },
    {
      id: "explorer",
      minScore: 25,
      maxScore: 36,
      label: "호기심 탐험가 ◈",
      tagline: "관찰하고 연결하는 능력이 뛰어나요",
      description: "당신은 세상을 넓게 보고 다양한 가능성을 탐색합니다. 아이디어들을 연결하는 능력이 있고, 조금만 더 도전적인 선택을 한다면 진정한 혁신가가 될 수 있어요.",
      color: "#5DCAA5",
      accent: "#0F6E56",
      badge: "◈",
      tipTitle: "다음 레벨로 가는 팁",
      tips: ["'그래서 어쩌라고?'를 다섯 번 반복해서 아이디어 깊이 파기", "전혀 다른 분야의 책 3권 동시에 읽기", "주변 사람에게 엉뚱한 질문을 하루 1번씩 던지기"]
    },
    {
      id: "connector",
      minScore: 37,
      maxScore: 48,
      label: "연결의 마법사 ✶",
      tagline: "남들이 못 보는 패턴을 발견해요",
      description: "당신은 전혀 관계없어 보이는 것들 사이에서 연결고리를 찾아냅니다. 이 능력은 혁신과 창의적 문제해결의 핵심이에요. 아이디어를 행동으로 옮기는 힘만 더해지면 최고입니다.",
      color: "#7F77DD",
      accent: "#3C3489",
      badge: "✶",
      tipTitle: "당신의 강점을 더 키우려면",
      tips: ["매주 하나의 미친 아이디어를 종이에 끝까지 전개해보기", "서로 다른 두 산업의 전문가와 대화하기", "창의성 일기: 자기 전 오늘 본 것 3개를 연결하기"]
    },
    {
      id: "visionary",
      minScore: 49,
      maxScore: 60,
      label: "비전너리 ★",
      tagline: "세상을 다르게 보는 특별한 렌즈를 가졌어요",
      description: "당신의 창의성은 타고난 수준입니다. 남들이 문제로 보는 것에서 기회를, 평범한 것에서 비범함을 발견합니다. 당신 같은 사람이 세상을 바꿉니다. 지금 당장 그 아이디어를 꺼내세요.",
      color: "#EF9F27",
      accent: "#854F0B",
      badge: "★",
      tipTitle: "당신만을 위한 도전",
      tips: ["지금 머릿속에 있는 아이디어를 내일 당장 실행에 옮기기", "당신의 창의적 방법론을 주변에 가르쳐주기", "30일 창의 챌린지: 매일 새로운 것을 하나 만들기"]
    }
  ],

  /**
   * 차원별 분석 레이블
   */
  dimensionLabels: {
    divergent:  { label: "발산적 사고", icon: "🌱", desc: "하나의 문제에서 여러 아이디어를 생성하는 능력" },
    lateral:    { label: "수평적 사고", icon: "↗️", desc: "관점을 바꾸어 예상 밖의 해법을 찾는 능력" },
    remote:     { label: "원격 연상력", icon: "🔗", desc: "멀리 떨어진 개념들을 연결하는 능력" },
    adaptive:   { label: "적응적 창의성", icon: "⚡", desc: "위기나 제약 속에서 창의적 해법을 찾는 능력" },
    expressive: { label: "표현적 창의성", icon: "🎨", desc: "자신만의 방식으로 세상을 해석하고 표현하는 능력" }
  }
};

// CommonJS & ESM 호환 export
if (typeof module !== "undefined") module.exports = { CQ_DATA };
