"use client";

import { ArrowCounterClockwise, CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

import { CalendarShell, GOTHIC, MONTHS_AHEAD, MONTHS_EN, WEEK_HEAD, useToday } from "@/components/rental/RentalCalendar";
import { PIECE_LABEL, RENTAL_ITEMS, RENTAL_SIZES, type RentalBlock, type RentalItem, type RentalPiece, type RentalSize } from "@/data/rental";
import { fetchRentalItems } from "@/lib/leoneContent";
import { longDate, monthWeeks } from "@/lib/rentalSchedule";

/**
 * 3. 수트 선택 옵션 — 2026-11-30 고객 시안.
 *
 *   왼쪽  수트 사진 두 줄 격자. 마우스를 올리면 사진이 어두워지며 상의 · 하의 사이즈(S ~ 3XL)가 보이고, 누르면 고른다
 *         (고른 사이즈는 흰 글자, 같은 줄 나머지는 회색). 폰은 마우스가 없어 사이즈 줄이 늘 보인다.
 *   오른쪽 달력이 스크롤을 따라다니며(sticky) 고른 수트 · 사이즈가 대여 불가한 날을 회색으로 칠하고, 아래에 기간을 글로 적는다.
 *         «선택 초기화» 도 같이 따라다닌다.
 *
 * 한 번에 한 수트만 고른다 — 다른 수트의 사이즈를 누르면 그 수트로 바뀐다.
 * 수트 사진 · 이름 · 대여 불가 날짜는 레오네 관리자 › 더맨리 › 렌탈 수트 에서 고친 것을 들어올 때 읽어 온다(lib/leoneContent).
 * 읽어 오는 동안은 빈 칸(«사진 준비 중» 을 띄우지 않는다), 서버가 안 되면 data/rental 의 기본값.
 */

interface Selection {
  key: string;
  TOP: RentalSize | null;
  BOTTOM: RentalSize | null;
}

const PIECES: RentalPiece[] = ["TOP", "BOTTOM"];

const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const itemName = (item: RentalItem) => item.name ?? `${Number(item.key)}번 수트`;

/** "12월 23일 ~ 30일" · 달이 다르면 "12월 28일 ~ 1월 3일" */
function rangeText(b: RentalBlock) {
  const f = parse(b.from);
  const t = parse(b.to);
  const head = `${f.getMonth() + 1}월 ${f.getDate()}일`;
  const tail = f.getMonth() === t.getMonth() && f.getFullYear() === t.getFullYear() ? `${t.getDate()}일` : `${t.getMonth() + 1}월 ${t.getDate()}일`;
  return `${head} ~ ${tail}`;
}

/** 고른 조각 · 사이즈에 걸리는 대여 불가 기간 */
function activeBlocks(items: RentalItem[], pick: Selection | null): { item: RentalItem; blocks: RentalBlock[] } | null {
  if (!pick) return null;
  const item = items.find((i) => i.key === pick.key);
  if (!item) return null;
  return { item, blocks: item.blocks.filter((b) => pick[b.piece] === b.size) };
}

export function RentalOptions() {
  const [pick, setPick] = useState<Selection | null>(null);
  /** null = 읽어 오는 중 */
  const [items, setItems] = useState<RentalItem[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetchRentalItems().then((loaded) => alive && setItems(loaded ?? RENTAL_ITEMS));
    return () => {
      alive = false;
    };
  }, []);
  const shown = items ?? RENTAL_ITEMS;

  function choose(key: string, piece: RentalPiece, size: RentalSize) {
    setPick((p) => {
      const base: Selection = p && p.key === key ? p : { key, TOP: null, BOTTOM: null };
      const next = { ...base, [piece]: base[piece] === size ? null : size };
      return next.TOP || next.BOTTOM ? next : null;
    });
  }

  const active = activeBlocks(shown, pick);
  // 고른 것이 바뀌면 달력을 그 첫 대여 불가 달로 다시 연다(key 로 새로 만든다)
  const calendarKey = pick ? `${pick.key}-${pick.TOP}-${pick.BOTTOM}` : "none";

  return (
    <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-10">
      <ul className="grid grid-cols-2 gap-3 md:gap-4">
        {shown.map((item) => (
          <SuitCard key={item.key} item={item} loading={items === null} pick={pick?.key === item.key ? pick : null} onChoose={choose} />
        ))}
      </ul>

      <div className="md:sticky md:top-24 md:self-start">
        <AvailabilityCalendar key={calendarKey} blocks={active?.blocks ?? []} />
        <div aria-live="polite" style={GOTHIC} className="text-secondary mt-4 min-h-[3rem] text-[13px] leading-relaxed break-keep">
          {!active ? (
            <p>수트 사진에 마우스를 올려 상의 · 하의 사이즈를 눌러 보세요. 대여할 수 없는 날짜가 달력에 회색으로 표시됩니다.</p>
          ) : active.blocks.length === 0 ? (
            <p>
              {itemName(active.item)} {PIECES.filter((pc) => pick?.[pc]).map((pc) => `${PIECE_LABEL[pc]} ${pick?.[pc]}`).join(" · ")} 사이즈는 지금 대여할 수 없는
              날짜가 없습니다.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {active.blocks.map((b) => (
                <li key={`${b.piece}-${b.size}-${b.from}`}>
                  ({itemName(active.item)}) {PIECE_LABEL[b.piece]} {b.size} 사이즈는 {rangeText(b)} 까지 대여 불가능합니다.
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="button"
          onClick={() => setPick(null)}
          disabled={!pick}
          className="text-muted hover:text-accent mt-3 inline-flex min-h-11 items-center gap-1.5 text-xs underline-offset-4 hover:underline disabled:opacity-40 disabled:hover:no-underline"
        >
          <ArrowCounterClockwise size={13} aria-hidden="true" />
          선택 초기화
        </button>
      </div>
    </div>
  );
}

function SuitCard({ item, loading, pick, onChoose }: { item: RentalItem; loading: boolean; pick: Selection | null; onChoose: (key: string, piece: RentalPiece, size: RentalSize) => void }) {
  const name = itemName(item);
  const chosen = !!pick;
  return (
    <li className="group/card min-w-0">
      <div className="bg-surface relative aspect-[3/4] overflow-hidden">
        {item.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={item.image} alt={item.name ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : loading ? (
          <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-[radial-gradient(ellipse_at_center,#3a1414_0%,#1f0a0a_70%)]" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,#5a1a1a_0%,#2a0d0d_70%)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo/emblem-gold.webp" alt="" className="h-12 w-auto opacity-60" />
            <span className="text-muted text-xs">사진 준비 중</span>
          </div>
        )}

        {/* 마우스를 올리거나(키보드로 들어오거나) 고르면 사진이 어두워지며 사이즈 줄이 보인다. 폰(마우스 없음)은 늘 보인다 */}
        <div
          className={`ease-fluid absolute inset-0 flex flex-col justify-end bg-black/55 p-2.5 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-within/card:opacity-100 md:p-3 [@media(hover:none)]:bg-gradient-to-t [@media(hover:none)]:from-black/80 [@media(hover:none)]:via-black/20 [@media(hover:none)]:to-transparent [@media(hover:none)]:opacity-100 ${
            chosen ? "opacity-100" : "opacity-0"
          }`}
        >
          {PIECES.map((piece) => {
            const sel = pick?.[piece] ?? null;
            return (
              <div key={piece} role="group" aria-label={`${name} ${PIECE_LABEL[piece]} 사이즈`} style={GOTHIC} className="flex items-center">
                <span className="text-primary w-8 shrink-0 text-[11px] font-bold md:w-9 md:text-xs">{PIECE_LABEL[piece]}</span>
                <div className="grid flex-1 grid-cols-6">
                  {RENTAL_SIZES.map((size) => {
                    const on = sel === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={on}
                        onClick={() => onChoose(item.key, piece, size)}
                        className={`flex min-h-9 items-center justify-center text-[11px] font-bold tabular-nums transition-colors md:text-xs ${
                          on ? "text-white" : sel ? "text-[#7c7771] hover:text-white/80" : "text-white hover:text-[#d9c08f]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {item.name && <p className="text-primary mt-3 text-sm font-medium">{item.name}</p>}
    </li>
  );
}

/** 대여 달력 — 지난날과 고른 사이즈가 나가 있는 날은 회색. 고를 수는 없다(보는 용도) */
function AvailabilityCalendar({ blocks }: { blocks: RentalBlock[] }) {
  const today = useToday();
  const ranges = blocks.map((b) => ({ from: parse(b.from).getTime(), to: parse(b.to).getTime() }));
  // 처음 보는 달 — 앞으로의 대여 불가 기간이 있으면 그 첫 달, 없으면 이번 달
  const firstAhead = today ? ranges.filter((r) => r.to >= today.getTime()).sort((a, b) => a.from - b.from)[0] : undefined;
  const startShift =
    today && firstAhead
      ? Math.min(MONTHS_AHEAD, Math.max(0, (new Date(firstAhead.from).getFullYear() - today.getFullYear()) * 12 + new Date(firstAhead.from).getMonth() - today.getMonth()))
      : 0;
  const [shift, setShift] = useState(startShift);

  if (!today) {
    return (
      <CalendarShell aria-busy="true">
        <div className="h-[340px]" />
      </CalendarShell>
    );
  }

  const view = new Date(today.getFullYear(), today.getMonth() + shift, 1);
  const weeks = monthWeeks(view.getFullYear(), view.getMonth());
  const blocked = (d: Date) => ranges.some((r) => d.getTime() >= r.from && d.getTime() <= r.to);

  return (
    <CalendarShell>
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => setShift((s) => s - 1)}
          disabled={shift <= 0}
          aria-label="이전 달"
          className="text-primary hover:text-accent flex h-11 w-11 items-center justify-center rounded-full transition-colors disabled:opacity-25"
        >
          <CaretLeft size={16} weight="bold" aria-hidden="true" />
        </button>
        <p className="font-display text-primary text-lg md:text-xl" aria-live="polite">
          {MONTHS_EN[view.getMonth()]} {view.getFullYear()}
        </p>
        <button
          type="button"
          onClick={() => setShift((s) => s + 1)}
          disabled={shift >= MONTHS_AHEAD}
          aria-label="다음 달"
          className="text-primary hover:text-accent flex h-11 w-11 items-center justify-center rounded-full transition-colors disabled:opacity-25"
        >
          <CaretRight size={16} weight="bold" aria-hidden="true" />
        </button>
      </div>
      <div role="grid" aria-label={`${view.getFullYear()}년 ${view.getMonth() + 1}월 대여 가능 날짜`} className="mt-2">
        <div role="row" className="grid grid-cols-7">
          {WEEK_HEAD.map((d, i) => (
            <span key={i} role="columnheader" className="text-primary py-1.5 text-center text-xs font-medium">
              {d}
            </span>
          ))}
        </div>
        {weeks.map((week, w) => (
          <div key={w} role="row" className="grid grid-cols-7">
            {week.map((day, i) => {
              if (!day) return <span key={i} role="gridcell" className="h-10" />;
              const past = day.getTime() < today.getTime();
              const off = !past && blocked(day);
              return (
                <span
                  key={i}
                  role="gridcell"
                  aria-label={`${longDate(day)}, ${past ? "지난 날" : off ? "대여 불가" : "대여 가능"}`}
                  className={`flex h-10 items-center justify-center text-[13px] tabular-nums ${past || off ? "text-[#6f6a64]" : "text-primary"}`}
                >
                  {day.getDate()}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </CalendarShell>
  );
}
