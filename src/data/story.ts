/**
 * 메인 스토리텔링 장치의 내용 (2026-10-16 "더맨리 영상처럼" — 애플 제품 페이지식 스크롤 연출).
 *
 * 사진 · 영상 자리는 image / video 에 공개 경로(public/ 아래)나 업로드 주소를 넣으면 바로 바뀐다.
 * 비어 있으면 자리표시(그라데이션 + 무엇을 찍어 넣을지 한 줄)가 보인다. TODO(고객확인) 촬영본
 */

/** 1 · 스크롤 필름 — 화면은 붙잡혀 있고 스크롤하면 영상이 앞뒤로 재생된다. 문장은 구간마다 바뀐다. */
export const FILM = {
  /**
   * 스크롤로 넘기는 사진 묶음(2026-10-16 — 영상을 스크롤로 되감으면 끊겨서 사진 묶음으로 바꿨다). 비우면(null) 자리표시.
   * 영상에서 뽑는 법(1초에 12장, 가로 1280, WebP):
   *   ffmpeg -i 원본.mp4 -vf "fps=12,scale=1280:-2" -c:v libwebp -quality 62 public/brand/film/f%03d.webp
   * 장 수(count)는 뽑힌 파일 수와 같아야 한다. 10초 영상이면 120장 · 약 3MB.
   * 2026-10-16 지금 것은 화면 맞춤용 AI 생성 영상(Gemini, 오른쪽 아래 표시) — 오픈 전 실제 촬영본으로 바꾼다. TODO(고객확인)
   */
  sequence: { base: "/brand/film/f", pad: 3, ext: ".webp", count: 120 } as {
    base: string;
    pad: number;
    ext: string;
    count: number;
  } | null,
  /** 첫 장 — 사진 묶음이 오기 전 무대에 먼저 보인다 */
  poster: "/brand/film/f001.webp" as string | null,
  /** 움직임 줄임 설정일 때 히어로 뒤에 보이는 정지 사진 — 영상의 마지막 장면(완성된 재킷) */
  still: "/brand/film-tailor-poster.jpg" as string | null,
  shotHint: "패턴을 그리는 손에서 완성된 재킷까지 이어지는 영상 10초",
  // 영상의 세 구간과 맞춘다: 패턴 그리기 → 선이 재킷으로 지어짐 → 마네킹 위 완성
  frames: [
    {
      eyebrow: "THE PATTERN",
      title: "선 하나에서 시작합니다",
      body: "스물네 곳의 치수로 당신만의 패턴을 종이 위에 그립니다.",
    },
    {
      eyebrow: "THE MAKING",
      title: "몸에 맞춰 지어 갑니다",
      body: "재단하고, 입혀 보고, 맞지 않는 곳을 고치며 한 벌이 됩니다.",
    },
    {
      eyebrow: "THE SUIT",
      title: "당신의 이름이 붙은 한 벌",
      body: "같은 옷이 세상에 하나뿐입니다. 치수는 기록으로 남습니다.",
    },
  ],
};

/** 2 · 하이라이트 — 가로로 넘기는 카드. 점을 누르거나 밀어서 넘긴다. 자동으로 넘어가고, 일시정지할 수 있다. */
export interface Highlight {
  title: string;
  body: string;
  image: string | null;
  shotHint: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    title: "스물네 곳을 잽니다",
    body: "어깨 기울기 · 등의 둥글기처럼 숫자 밖의 것도 기록합니다.",
    image: null,
    shotHint: "줄자로 어깨를 재는 손 클로즈업",
  },
  {
    title: "원단은 손으로 고릅니다",
    body: "이탈리아 · 영국 밀의 원단 견본을 직접 만져 봅니다.",
    image: null,
    shotHint: "원단 견본 책을 넘기는 장면",
  },
  {
    title: "가봉에서 한 번 더",
    body: "입어 보고, 서고 앉으며 맞지 않는 곳을 표시합니다.",
    image: null,
    shotHint: "가봉 중 초크로 표시하는 장면",
  },
  {
    title: "단추 하나까지 고릅니다",
    body: "라펠 · 벤트 · 단추 · 안감 — 한 벌의 모든 선택을 함께 합니다.",
    image: null,
    shotHint: "단추 · 안감 견본 클로즈업",
  },
  {
    title: "다음 한 벌은 더 쉽게",
    body: "치수와 선택이 기록으로 남아 두 번째는 상담 한 번이면 됩니다.",
    image: null,
    shotHint: "완성된 수트를 건네는 장면",
  },
];

/**
 * 3 · 가까이 보기 — 왼쪽 목록을 고르면 오른쪽 큰 사진이 바뀐다 (애플 "Take a closer look").
 * 2026-10-16 사진은 화면 맞춤용 AI 생성(Gemini, 오른쪽 아래 표시) — 오픈 전 실제 촬영본으로 바꾼다. TODO(고객확인)
 */
export interface CloserItem {
  key: string;
  label: string;
  body: string;
  image: string | null;
  shotHint: string;
}

export const CLOSER: CloserItem[] = [
  {
    key: "lapel",
    label: "라펠",
    body: "노치 · 피크 · 숄. 얼굴형과 입을 자리에 맞춰 폭과 모양을 고릅니다.",
    image: "/brand/closer/lapel.webp",
    shotHint: "라펠 클로즈업",
  },
  {
    key: "shoulder",
    label: "어깨",
    body: "패드의 두께와 어깨선의 각도를 체형에 맞춰 정합니다.",
    image: "/brand/closer/shoulder.webp",
    shotHint: "어깨선 측면 클로즈업",
  },
  {
    key: "buttons",
    label: "단추",
    body: "뿔 · 자개 · 메탈. 소매 단추는 실제로 열리는 리얼 버튼홀로 만들 수 있습니다.",
    image: "/brand/closer/buttons.webp",
    shotHint: "소매 단추 클로즈업",
  },
  {
    key: "lining",
    label: "안감",
    body: "계절과 취향에 따라 전체 · 반 안감, 색과 무늬를 고릅니다.",
    image: "/brand/closer/lining.webp",
    shotHint: "재킷 안감이 보이게 연 장면",
  },
  {
    key: "fabric",
    label: "원단",
    body: "울 · 플란넬 · 리넨. 무게와 짜임으로 계절과 자리를 맞춥니다.",
    image: "/brand/closer/fabric.webp",
    shotHint: "원단 짜임 매크로",
  },
];

/** 관리자가 넣은 메인 사진 · 영상(레오네 서버 V57). null 인 칸은 아래 기본값을 그린다 */
export interface HomeMedia {
  /** 올린 파일, 또는 유튜브 · 비메오 · mp4/webm 주소 */
  heroVideo: string | null;
  heroImage: string | null;
  /** 휴대폰(세로 화면)용 첫 화면 — 둘 다 null 이면 세로 화면도 위의 것을 그린다 */
  heroVideoMobile: string | null;
  heroImageMobile: string | null;
  bodiesImage: string | null;
  suitsImage: string | null;
  /** 체형 사진 위 빨간 화살표 — 기본 사진에 맞춘 자리라, 사진을 바꾸면 끌 수 있다 */
  bodyArrows: boolean;
  shopImage: string | null;
}

/**
 * 메인 — 2026-11-02 디자이너 시안(뎁스 얇은 더맨리).
 *
 *   히어로       풀스크린 영상 하나(영상 삽입 예정) + 아래 가운데 스크롤 안내
 *   체형 → 맞춤  화면이 붙잡힌 채 스크롤하면 네 장면이 차례로 바뀐다(BodyStory):
 *                ① Various Body Types — 세 체형(상의 탈의)  ② 같은 사진 위에 빨간 화살표(어깨 · 허리 · 배)
 *                ③ Custom Fit — 같은 세 사람이 맞춤 수트를 입은 사진  ④ 사진이 어두워지며 설명 글
 *
 * 사진 · 영상은 public/ 아래 경로나 업로드 주소를 넣으면 바로 바뀐다. 비어 있으면(null) 자리표시가 보인다.
 * TODO(고객확인) 영상 · 사진 두 장(세 사람이 한 장에 나란히, 가로 사진) · 설명 글
 */
export const MAIN_HERO = {
  /** 히어로 영상(mp4). 소리 없이 반복 재생 */
  video: null as string | null,
  /** 영상이 뜨기 전 · 움직임 줄임 설정일 때 보이는 정지 사진 */
  poster: null as string | null,
};

/*
 * 사진 — 2026-11-09 고객 원본(「더맨리 메인 이미지」 10614 × 5970, 배경 #090909). 2560 × 1440 webp 로 줄여 public/brand/body 에 둔다.
 *   suits.webp   세 사람 정장 합본 그대로
 *   bodies.webp  같은 배경색 위에 좌측 · 중앙 · 우측 맨몸 레이어를 얹었다(중앙 맨몸 2026-11-18 수령).
 *                레이어가 합본과 같은 자리라 바뀔 때 사람이 튀지 않는다
 * 2026-11-18 "사람이 너무 작다" — 두 장 모두 같은 자리(x 850~9650 · y 870~5140)로 잘라 2560 × 1242 로 내보낸다(BodyStory).
 */
export const BODY_STORY = {
  /** ①② 세 체형 — 마른 체형 · 운동 체형(가운데) · 넉넉한 체형 을 한 장에 */
  bodies: { image: "/brand/body/bodies.webp" as string | null, alt: "흰 티셔츠 차림의 마른 체형 남성과 배가 나온 체형 남성 사이에, 운동으로 어깨와 가슴이 커진 남성이 상의를 벗고 서 있다" },
  /** ③④ 같은 세 사람이 맞춤 수트를 입은 사진 */
  suits: { image: "/brand/body/suits.webp" as string | null, alt: "마른 체형, 운동으로 상체가 커진 체형, 배가 나온 체형의 세 남성이 각자의 체형에 맞춘 수트를 입고 서 있다" },
  /** 가운데 인물 사진이 없으면 true — ①② 장면의 가운데 화살표를 숨긴다 */
  centerBodyPending: false,
  bodiesTitle: "Various Body Types",
  fitTitle: "Custom Fit",
  /** ④ 설명 글 — 2026-11-30 고객 문구 */
  fitBody:
    "더맨리 테일러샵은 운동형 체형부터 일반 체형, 특수 체형에 이르기까지 다양한 신체적 특성을 고려한 최적의 테일러링을 제공합니다. " +
    "체형별 특성과 구조적 차이를 면밀히 분석하고, 개인의 니즈와 스타일을 반영하여 체형의 장점은 극대화하고 단점은 보완합니다. " +
    "이를 통해 고객 한 사람 한 사람에게 가장 이상적인 실루엣과 완성도 높은 맞춤 스타일 솔루션을 제안합니다.",
};

/**
 * 메인 셋째 화면 — 제작 순서 · 기간. 가운데 제목 → 세로로 이어진 단계(점선 · 마지막은 화살표) → 설명 두 줄 → «예약하기».
 * 2026-11-30 고객 시안: 세 단계로 바뀌고 단계마다 설명, 단계 사이 점선 옆에 걸리는 기간(gap)이 붙었다.
 */
export const PROCESS_PROMO = {
  title: "더맨리 맞춤 수트 제작 순서 및 소요 기간",
  steps: [
    { name: "상담 및 채촌, 원단 선택", note: "개인에 맞는 사이즈 체크와 수트 원단 선택 과정입니다." as string | null, gap: "14~18일 소요" as string | null },
    { name: "가봉 제품 피팅, 상세 점검", note: "가봉제품 피팅과 상세 점검 그리고 셔츠, 구두 옵션 선택 과정입니다.", gap: "14~18일 소요" as string | null },
    { name: "완성 제품 피팅 및 픽업", note: null, gap: null as string | null }, // 2026-12-11 고객: 설명 삭제
  ],
  body: "이 단계에 따라 맞춤 수트를 제작해 드립니다.",
  /** 둘째 줄 — 앞 · 굵게 · 뒤 */
  period: { before: "따라서 제작 기간은 ", strong: "3~4주 가량 소요", after: "됩니다." },
};

/** 메인 넷째 화면 — 오프라인 매장(레오네페리토 구성 그대로, 검정 바탕). TODO(고객확인) 매장 사진 */
export const SHOP_PHOTO = {
  image: null as string | null,
  alt: "",
};
