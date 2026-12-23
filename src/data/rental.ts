/**
 * 렌탈 페이지 내용 — 2026-11-19 시안(Suit Rental), 2026-11-30 · 12-11 고객 수정(12-11: 1 · 3번 문구, 5번 반납 설명 삭제).
 */

/** 2. 더맨리의 렌탈 수트 순서 — 시안의 다섯 단계 */
const RENTAL_STEPS: { title: string; body: string | null }[] = [
  { title: "방문 예약 확인 및 신청", body: "일정을 확인하고, 반드시 네이버로 방문 예약을 해주세요." },
  {
    title: "매장 방문후, 사이즈 체크 및\n수트 상태 체크",
    body: "매장에 방문해서 채촌 및 수트 상태를 확인하는 단계입니다. 매장에서 렌탈 제품 종류 변경도 가능합니다.",
  },
  { title: "제품 수령", body: "매장에서 픽업하거나 택배, 퀵 등 제품 수령을 해주시면 됩니다." },
  { title: "착용", body: null },
  { title: "반납", body: null },
];

/** 렌탈 페이지의 글. **별표** 로 감싼 곳은 굵게, 괄호로 시작하는 줄은 흐리게 나온다(components/rental/RentalGuide) */
export interface RentalGuide {
  notices: string[];
  steps: { title: string; body: string | null }[];
  bookingNote: string | null;
}

/** 빌드 때 그리는 기본값 — 2026-12-22 부터 레오네 관리자 › THE MANLY › 렌탈 안내 에서 고친다(처음 값은 서버 V56 과 같다) */
export const RENTAL_GUIDE: RentalGuide = {
  notices: [
    "**렌탈 제품 픽업 최소 5일 이전에 반드시 매장에 방문**하셔서, 채촌 후 렌탈 제품의 기장 수정과 렌탈 제품 확인을 진행하세요.",
    "**렌탈 제품 픽업 및 반납 방식**은 3가지입니다.\n매장 방문 픽업 / 택배 수령 및 택배 반납 / 퀵 수령 및 퀵 반납",
    "**렌탈 제품은 픽업일 익일까지 진행**되며, **1일 연장시 1만원 추가비용**이 발생합니다.\n(EX : 토요일 픽업 ~ 일요일 반납 → 추가 비용 없음 / 토요일 픽업 ~ 월요일 반납 → 추가비용 1만원 발생)",
    "이 점 참고하여 렌탈 일정을 확정하시길 권장드립니다.",
  ],
  steps: RENTAL_STEPS,
  bookingNote: "반드시 수트 픽업일이 아닌, 매장 방문 날짜를 선택해서 예약해주세요.",
};

/** 상의 · 하의 사이즈 전부 — 수트마다 있는 것이 달라 관리자가 고른다(2026-12-23). 여기 순서대로 보인다 */
export const RENTAL_SIZES = ["S", "M", "L", "XL", "2XL", "3XL"] as const;
export type RentalSize = (typeof RENTAL_SIZES)[number];
export type RentalPiece = "TOP" | "BOTTOM";
export const PIECE_LABEL: Record<RentalPiece, string> = { TOP: "상의", BOTTOM: "하의" };

/** 대여 불가 기간 — 그 수트의 그 조각 · 사이즈가 나가 있는 날(시작 · 끝 포함, "2026-12-23") */
export interface RentalBlock {
  piece: RentalPiece;
  size: RentalSize;
  from: string;
  to: string;
}

export interface RentalItem {
  key: string;
  /** 사진 — public/brand/rental/ 아래 경로나 업로드 주소. 없으면 «사진 준비 중» */
  image: string | null;
  /** 제품명 — 달력 아래 «(제품명) 상의 S 사이즈는 …» 에 쓴다. 없으면 «N번 수트» */
  name: string | null;
  blocks: RentalBlock[];
  /** 이 수트에 있는 사이즈. 빈 목록이면 그 조각은 빌려주지 않는다 */
  sizes: Record<RentalPiece, RentalSize[]>;
  /** 수트를 누르면 나오는 상세 — 구성제품 · 제품 설명 · 상세 사진(누르면 크게). 없으면 그 칸을 그리지 않는다 */
  composition: string | null;
  description: string | null;
  photos: string[];
}

/**
 * 3. 수트 선택 옵션 — 시안은 여덟 칸(두 줄 넷).
 * 빌드 때 그리는 기본값(빈 여덟 칸). 2026-12-11 부터 사진 · 제품명 · 대여 불가 날짜는 레오네 관리자 › 더맨리 › 렌탈 수트 에서
 * 고치고, 손님 화면이 브라우저에서 읽어 바꿔 그린다(lib/leoneContent) — 서버가 안 될 때만 이 내용이 남는다.
 */
export const RENTAL_ITEMS: RentalItem[] = Array.from({ length: 8 }, (_, i) => ({
  key: String(i + 1),
  image: null,
  name: null,
  blocks: [],
  sizes: { TOP: [...RENTAL_SIZES], BOTTOM: [...RENTAL_SIZES] },
  composition: null,
  description: null,
  photos: [],
}));
