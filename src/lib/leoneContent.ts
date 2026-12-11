import type { FaqGroup } from "@/data/faq";
import { RENTAL_SIZES, type RentalBlock, type RentalItem } from "@/data/rental";

/**
 * 렌탈 수트 · 자주 묻는 질문을 레오네 서버에서 읽는다 (2026-12-11 고객 요청 «관리자 페이지»).
 *
 * 더맨리 서버는 아직 띄우지 않아서, 운영 중인 레오네 서버가 두 문서를 맡고 레오네 관리자 › 더맨리 에서 고친다
 * (레오네 서버 V55 · GET /api/themanly/rental · /api/themanly/faq — 로그인 없이, 어느 도메인에서나).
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
    };
    return {
      key: String(i + 1),
      name: typeof it.name === "string" && it.name.trim() ? it.name : null,
      image:
        typeof it.image === "string" && it.image ? absolute(it.image) : null,
      blocks: Array.isArray(it.blocks) ? it.blocks.filter(isBlock) : [],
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
