"use client";

import { Fragment } from "react";

import { RENTAL_GUIDE } from "@/data/rental";
import { useLoadedGuide } from "@/lib/liveDoc";

/**
 * 렌탈 페이지의 글 — 안내 문단 · 렌탈 순서 · 예약 버튼 위 한 줄 (2026-12-22).
 * 레오네 관리자 › THE MANLY › 렌탈 안내 에서 고친다. 오기 전이나 서버가 안 될 때는 data/rental 의 RENTAL_GUIDE.
 */
const useGuide = () => useLoadedGuide() ?? RENTAL_GUIDE;

/** **굵게** 만 푼다 — 나머지는 글자 그대로 */
function Line({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <b key={i} className="text-primary font-bold">
        {part}
      </b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function RentalNotices() {
  return useGuide().notices.map((notice, i) => (
    <p key={i}>
      {notice.split("\n").map((line, j) => (
        <Fragment key={j}>
          {j > 0 && <br />}
          {/* 괄호로 시작하는 줄은 보기(예시)라 흐리게 */}
          {line.startsWith("(") ? (
            <span className="text-muted">
              <Line text={line} />
            </span>
          ) : (
            <Line text={line} />
          )}
        </Fragment>
      ))}
    </p>
  ));
}

export function RentalSteps() {
  return (
    <ol className="mt-8 flex flex-col items-center">
      {useGuide().steps.map((step, i) => (
        <li key={i} className="flex flex-col items-center text-center">
          {i > 0 && <span aria-hidden="true" className="h-6 w-px bg-[#5b5853]" />}
          <span className="rounded-full bg-[#3b342a] px-6 py-2 text-[13px] leading-snug font-bold whitespace-pre-line text-[#efe3c8]">
            {step.title}
          </span>
          {step.body && <p className="text-muted mt-2 max-w-[330px] text-xs leading-relaxed break-keep whitespace-pre-line">{step.body}</p>}
        </li>
      ))}
    </ol>
  );
}

export function RentalBookingNote() {
  const { bookingNote } = useGuide();
  return bookingNote ? <p className="text-secondary text-sm">{bookingNote}</p> : null;
}
