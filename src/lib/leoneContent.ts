import { SHOP_INFO, type ShopInfo } from "@/data/business";
import type { FaqGroup } from "@/data/faq";
import type { HomeMedia } from "@/data/story";
import { RENTAL_SIZES, type RentalBlock, type RentalGuide, type RentalItem, type RentalSize } from "@/data/rental";

/**
 * 렌탈 수트 · 자주 묻는 질문 · 매장 정보 · 렌탈 안내 · 메인 사진과 영상을 레오네 서버에서 읽는다 (2026-12-11 고객 요청 «관리자 페이지»).
 *
 * 더맨리 서버는 아직 띄우지 않아서, 운영 중인 레오네 서버가 문서들을 맡고 레오네 관리자 › 더맨리 에서 고친다
 * (레오네 서버 V55 · V56 · V57 · GET /api/themanly/rental · faq · shop · guide · home — 로그인 없이, 어느 도메인에서나).
 * 화면은 빌드 때 data/ 의 내용으로 먼저 그려지고, 브라우저가 읽어 오면 바꿔 그린다.
 * 서버가 안 되거나 모양이 이상하면 null — 화면은 data/ 그대로 둔다.
 */
export const LEONE_API = (
  process.env.NEXT_PUBLIC_LEONE_API ?? "https://api.leoneferito.kr"
)
  .trim()
  .replace(/\/+$/, "");

async function getJson(path: string): Promise<unknown> {
  if (!LEONE_API) return null;
  try {
    const res = await fetch(`${LEONE_API}${path}`, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isBlock = (b: unknown): b is RentalBlock => {
  const x = b as RentalBlock;
  return (
    !!x &&
    (x.piece === "TOP" || x.piece === "BOTTOM") &&
    (RENTAL_SIZES as readonly string[]).includes(x.size) &&
    DATE.test(x.from) &&
    DATE.test(x.to)
  );
};

/** 업로드 주소가 /media/… 처럼 서버 기준이면 서버 주소를 붙인다(운영은 이미 https://… 로 온다) */
const absolute = (url: string | null) =>
  url && url.startsWith("/") ? `${LEONE_API}${url}` : url;

/** 이 수트에 있는 사이즈 — 칸이 아예 없으면(서버가 예전 판) 전부 있는 것으로 본다 */
const sizesOf = (raw: unknown): RentalSize[] =>
  RENTAL_SIZES.filter((s) => !Array.isArray(raw) || raw.includes(s));

const text = (v: unknown) =>
  typeof v === "string" && v.trim() ? v.trim() : null;

export async function fetchRentalItems(): Promise<RentalItem[] | null> {
  const doc = (await getJson("/api/themanly/rental")) as {
    items?: unknown;
  } | null;
  if (!doc || !Array.isArray(doc.items)) return null;
  return doc.items.map((raw, i) => {
    const it = (raw ?? {}) as {
      name?: unknown;
      image?: unknown;
      blocks?: unknown;
      topSizes?: unknown;
      bottomSizes?: unknown;
      composition?: unknown;
      description?: unknown;
      photos?: unknown;
    };
    return {
      key: String(i + 1),
      name: typeof it.name === "string" && it.name.trim() ? it.name : null,
      image:
        typeof it.image === "string" && it.image ? absolute(it.image) : null,
      blocks: Array.isArray(it.blocks) ? it.blocks.filter(isBlock) : [],
      sizes: { TOP: sizesOf(it.topSizes), BOTTOM: sizesOf(it.bottomSizes) },
      composition: text(it.composition),
      description: text(it.description),
      photos: Array.isArray(it.photos)
        ? it.photos.flatMap((p) => absolute(text(p)) ?? [])
        : [],
    };
  });
}

export async function fetchFaqGroups(): Promise<FaqGroup[] | null> {
  const doc = (await getJson("/api/themanly/faq")) as {
    groups?: unknown;
  } | null;
  if (!doc || !Array.isArray(doc.groups)) return null;
  const groups = doc.groups
    .map((raw) => {
      const g = (raw ?? {}) as { title?: unknown; items?: unknown };
      const items = Array.isArray(g.items)
        ? g.items.filter(
            (x): x is { q: string; a: string } =>
              !!x && typeof x.q === "string" && typeof x.a === "string",
          )
        : [];
      return { title: typeof g.title === "string" ? g.title : "", items };
    })
    .filter((g) => g.title && g.items.length > 0);
  return groups;
}

/** 매장 정보 — 빠지거나 이상한 칸은 기본값(data/business). 브레이크 타임만 없을 수 있다 */
export async function fetchShopInfo(): Promise<ShopInfo | null> {
  const doc = (await getJson("/api/themanly/shop")) as {
    shop?: unknown;
  } | null;
  if (!doc?.shop || typeof doc.shop !== "object") return null;
  const raw = doc.shop as Record<string, unknown>;
  const info: ShopInfo = { ...SHOP_INFO, breakTime: text(raw.breakTime) };
  for (const key of Object.keys(SHOP_INFO) as (keyof ShopInfo)[]) {
    if (key === "breakTime") continue;
    const value = text(raw[key]);
    if (!value) continue;
    if (key.endsWith("Url") && !value.startsWith("https://")) continue;
    info[key] = value;
  }
  return info;
}

export async function fetchRentalGuide(): Promise<RentalGuide | null> {
  const doc = (await getJson("/api/themanly/guide")) as {
    guide?: unknown;
  } | null;
  const raw = (doc?.guide ?? {}) as {
    notices?: unknown;
    steps?: unknown;
    bookingNote?: unknown;
  };
  if (!Array.isArray(raw.notices) || !Array.isArray(raw.steps)) return null;
  return {
    notices: raw.notices.map(text).filter((n) => n !== null),
    steps: raw.steps.flatMap((s: { title?: unknown; body?: unknown } | null) => {
      const title = text(s?.title);
      return title ? [{ title, body: text(s?.body) }] : [];
    }),
    bookingNote: text(raw.bookingNote),
  };
}

/** 메인 사진 · 영상 — 빈 칸은 null(화면이 data/story 의 기본 사진을 그린다) */
export async function fetchHomeMedia(): Promise<HomeMedia | null> {
  const doc = (await getJson("/api/themanly/home")) as {
    home?: unknown;
  } | null;
  if (!doc?.home || typeof doc.home !== "object") return null;
  const raw = doc.home as Record<string, unknown>;
  const url = (key: string) => {
    const value = absolute(text(raw[key]));
    return value?.startsWith("https://") || value?.startsWith(`${LEONE_API}/`) ? value : null;
  };
  return {
    heroVideo: url("heroVideo"),
    heroImage: url("heroImage"),
    heroVideoMobile: url("heroVideoMobile"),
    heroImageMobile: url("heroImageMobile"),
    bodiesImage: url("bodiesImage"),
    suitsImage: url("suitsImage"),
    bodyArrows: raw.bodyArrows !== false,
    shopImage: url("shopImage"),
  };
}
