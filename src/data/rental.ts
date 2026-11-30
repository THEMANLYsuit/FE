/**
 * 렌탈 페이지 내용 — 2026-11-19 시안(Suit Rental), 2026-11-30 고객 수정.
 */

/** 2. 더맨리의 렌탈 수트 순서 — 시안의 다섯 단계 */
export const RENTAL_STEPS: { title: string; body: string | null }[] = [
  { title: "방문 예약 확인 및 신청", body: "이 페이지에서 일정을 확인하고, 반드시 네이버로 방문 예약을 해주세요." },
  {
    title: "매장 방문후, 사이즈 체크 및\n수트 상태 체크",
    body: "매장에 방문해서 채촌 및 수트 상태를 확인하는 단계입니다. 매장에서 렌탈 제품 종류 변경도 가능합니다.",
  },
  { title: "제품 수령", body: "매장에서 픽업하거나 택배, 퀵 등 편한 방식으로 제품 수령이 가능합니다." },
  { title: "착용", body: null },
  { title: "반납", body: "매장 직접 반납 / 택배 / 퀵 등 편한 방식으로 반납 가능합니다." },
];

/** 상의 · 하의 사이즈 — 모든 렌탈 수트가 같다(2026-11-30 시안) */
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
}

/**
 * 3. 수트 선택 옵션 — 시안은 여덟 칸(두 줄 넷).
 * TODO(고객확인 · 관리자) 2026-11-30 고객 요청: 사진 교체와 대여 불가 날짜를 관리자 화면에서 직접 고치고 싶다 —
 * 더맨리 서버(BE)를 띄우면 관리자 › 렌탈로 옮긴다. 그때까지는 이 파일을 고친다.
 */
export const RENTAL_ITEMS: RentalItem[] = Array.from({ length: 8 }, (_, i) => ({
  key: String(i + 1),
  image: null,
  name: null,
  blocks: [],
}));
