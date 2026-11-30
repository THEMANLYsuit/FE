import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties } from "react";
import { DropSection } from "@/components/home/Snap";
import { NAVER_BOOKING } from "@/data/business";
import { PROCESS_PROMO } from "@/data/story";
import { dropAt } from "@/lib/drop";

/**
 * 메인 셋째 화면 — 제작 순서 · 기간 (2026-11-06 확정 시안).
 * 가운데 제목 → 세로로 이어진 단계(사이는 점선 · 점선 오른쪽에 걸리는 기간, 마지막 앞은 화살표) → 설명 두 줄 → «예약하기».
 * 2026-11-30 고객 시안: 세 단계 · 단계마다 설명 · 단계 사이 기간. «예약하기» 는 네이버 상담 예약(사이트 예약은 쓰지 않는다).
 *
 * 2026-11-06 "순서가 마우스 휠 내리면서 또르륵 떨어지는 인터렉션": 휠로 이 화면에 붙으면 단계가 위에서부터 하나씩 떨어지고,
 * 떨어진 단계 아래로 점선이 그어진 뒤 다음 단계가 떨어진다(.drop · .drop-line, globals.css). 다시 들어오면 또 떨어진다.
 * 움직임 줄임 설정이면 처음부터 다 보인다.
 *
 * 버튼은 골드 알약(#E0C486) — 매장 화면의 «지도보기» 와 같은 색. 짙은 글자라 대비 10:1 이상.
 */
export const GOLD_PILL =
  "group ease-fluid inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#E0C486] px-7 text-sm leading-none text-[#1A1A1A] transition-[filter,transform] duration-300 hover:brightness-105 active:scale-[0.98]";

/** 단계 하나가 차지하는 떨어지는 순서 칸 — 단계 · 점선 · (쉼). 점선이 다 그어질 즈음 다음 단계가 떨어진다 */
const STEP_SLOTS = 3;

/**
 * 화면 높이에 맞춰 줄어드는 간격 — 2026-11-30 "화면 확대 100% 기준으로 짤린다"(노트북, 창 높이 약 665px).
 * --k 는 창 높이 620px 이하에서 0px, 1000px 이상에서 1px. 간격마다 calc(가장 좁을 때 + 늘어나는 폭 * var(--k)) 로
 * 낮은 창에서는 촘촘하게(내용 약 600px), 높은 창에서는 예전 시안 간격 그대로(약 930px) 한 화면에 들어간다.
 */
const FIT = { "--k": "clamp(0px, calc((100dvh - 620px) / 380), 1px)" } as CSSProperties;

export function ProcessPromo() {
  const p = PROCESS_PROMO;
  const last = p.steps.length - 1;
  const after = 1 + last * STEP_SLOTS + 2; // 마지막 단계 다음
  return (
    <DropSection label="제작 순서와 기간" className="flex items-center bg-black">
      <div
        style={FIT}
        className="mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 pt-[calc(72px_+_24*var(--k))] pb-[calc(32px_+_64*var(--k))] text-center md:py-[calc(24px_+_40*var(--k))]"
      >
        <h2 style={dropAt(0)} className="drop text-primary text-xl font-semibold leading-snug break-keep md:text-[28px]">
          {p.title}
        </h2>

        <ol aria-label="제작 순서" className="mt-[calc(24px_+_24*var(--k))] flex w-full flex-col items-center md:mt-[calc(24px_+_56*var(--k))]">
          {p.steps.map((s, k) => (
            <li key={s.name} className="relative flex w-full flex-col items-center">
              <span
                style={dropAt(1 + k * STEP_SLOTS)}
                className="drop relative z-10 flex h-10 min-w-48 items-center justify-center rounded-full bg-[#38342A] px-8 text-[15px] font-semibold whitespace-nowrap text-[#F2EFE8] md:text-base"
              >
                {k > 0 && <span className="sr-only">다음, </span>}
                {s.name}
              </span>
              {s.note && (
                <p style={dropAt(1 + k * STEP_SLOTS)} className="drop relative z-10 mt-2.5 text-xs text-[#D6D3CC] break-keep">
                  {s.note}
                </p>
              )}
              {/* 다음 단계까지 — 설명 아래에서 다음 단계 위까지 점선, 점선 오른쪽에 걸리는 기간. 마지막 앞은 화살표 */}
              {k < last && (
                <span className="relative mt-[calc(8px_+_4*var(--k))] block h-[calc(40px_+_40*var(--k))] w-full md:h-[calc(48px_+_48*var(--k))]">
                  <span
                    aria-hidden="true"
                    style={dropAt(2 + k * STEP_SLOTS)}
                    className="drop-line pointer-events-none absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l border-dotted border-white/40"
                  >
                    {k === last - 1 && (
                      <svg viewBox="0 0 10 8" className="absolute -bottom-1 left-1/2 h-2 w-2.5 -translate-x-1/2 fill-white/45">
                        <path d="M0 0h10L5 8z" />
                      </svg>
                    )}
                  </span>
                  {s.gap && (
                    <span style={dropAt(2 + k * STEP_SLOTS)} className="drop absolute top-1/2 left-1/2 ml-3 -translate-y-1/2 text-[11px] whitespace-nowrap text-[#A9A49B] md:text-xs">
                      {s.gap}
                    </span>
                  )}
                </span>
              )}
              {k < last && <span aria-hidden="true" className={`block ${k === last - 1 ? "h-3" : "h-1"}`} />}
            </li>
          ))}
        </ol>

        <div className="text-primary mt-[calc(24px_+_32*var(--k))] flex flex-col gap-[calc(8px_+_4*var(--k))] text-[15px] leading-relaxed break-keep md:mt-[calc(32px_+_64*var(--k))] md:gap-[calc(8px_+_8*var(--k))] md:text-[17px]">
          <p style={dropAt(after)} className="drop">{p.body}</p>
          <p style={dropAt(after + 1)} className="drop">
            {p.period.before}
            <b className="font-bold">{p.period.strong}</b>
            {p.period.after}
          </p>
        </div>

        <div style={dropAt(after + 2)} className="drop mt-[calc(20px_+_12*var(--k))] md:mt-[calc(20px_+_20*var(--k))]">
          {/* 시안의 큰 알약 — GOLD_PILL 과 색 · 움직임은 같고 크기만 크다(클래스를 덧붙이면 h-11 · h-12 가 부딪혀 따로 적는다) */}
          <a
            href={NAVER_BOOKING.consultation}
            target="_blank"
            rel="noopener noreferrer"
            className="group ease-fluid inline-flex h-12 min-w-[13.5rem] items-center justify-center gap-3 rounded-full bg-[#E0C486] px-8 text-base font-semibold leading-none text-[#1A1A1A] transition-[filter,transform] duration-300 hover:brightness-105 active:scale-[0.98] "
          >
            예약하기
            <ArrowRight size={20} weight="regular" aria-hidden="true" className="ease-fluid transition-transform duration-300 group-hover:translate-x-0.5" />
            <span className="sr-only">(네이버 예약, 새 창)</span>
          </a>
        </div>
      </div>
    </DropSection>
  );
}
