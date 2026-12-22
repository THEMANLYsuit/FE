import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RentalBookButton, RentalCalendar } from "@/components/rental/RentalCalendar";
import { RentalBookingNote, RentalNotices, RentalSteps } from "@/components/rental/RentalGuide";
import { RentalOptions } from "@/components/rental/RentalOptions";

export const metadata: Metadata = { title: "수트 렌탈", robots: { index: false, follow: false } };

/**
 * 수트 렌탈 — 2026-11-19 시안(Suit Rental).
 *   1. 수트 렌탈 안내   2. 렌탈 순서(왼쪽) · 일정 달력(오른쪽)   3. 수트 선택 옵션(사진 · 사이즈 · 대여 달력)   «예약하기» → 네이버 예약
 * 2026-11-30 고객 수정: 2 · 3 순서를 바꾸고, 수트 선택 옵션에 사이즈 고르기와 따라다니는 대여 달력을 붙였다(RentalOptions).
 *
 * 예약은 네이버 예약으로 받는다(고객 결정) — 사이트의 렌탈 신청 서버(V15)는 쓰지 않고 남겨 둔다.
 * 달력은 일정을 가늠해 보는 도구다(lib/rentalSchedule).
 * 안내 글 · 순서 · 예약 안내 한 줄은 관리자가 고친다(components/rental/RentalGuide).
 */
export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 pt-16 md:pt-20">
        <div className="mx-auto max-w-[1100px] px-5 pb-20 md:px-10 md:pb-28">
          {/* 제목 — 엠블럼 + Suit Rental */}
          <header className="flex items-center justify-center gap-5 py-16 md:gap-8 md:py-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo/emblem-gold.webp" alt="" width={240} height={250} className="h-16 w-auto md:h-24" />
            <h1 className="font-display text-accent text-4xl font-medium md:text-6xl">Suit Rental</h1>
          </header>

          {/* 1. 안내 */}
          <section aria-labelledby="rental-guide" className="md:px-4">
            <h2 id="rental-guide" className="text-primary text-xl font-bold md:text-2xl">
              1. 수트 렌탈 안내
            </h2>
            <div className="text-secondary mt-6 flex flex-col gap-5 text-[15px] leading-relaxed md:text-base">
              <RentalNotices />
            </div>
          </section>

          {/* 2. 렌탈 순서 · 일정 확인 */}
          <section aria-labelledby="rental-steps" className="mt-20 md:mt-24 md:px-4">
            <h2 id="rental-steps" className="text-primary text-xl font-bold md:text-2xl">
              2. 렌탈 순서 및 일정 확인
            </h2>
            <div className="mt-8 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-0">
              {/* 왼쪽 — 순서 */}
              <div className="md:border-r md:border-dashed md:border-[#46413b] md:pr-12">
                <h3 className="text-primary text-sm font-bold">더맨리의 렌탈 수트 순서</h3>
                <RentalSteps />
              </div>

              {/* 오른쪽 — 달력 */}
              <div className="md:pl-12">
                <h3 className="text-primary text-sm font-bold">수트가 필요한 날짜를 선택하고, 일정을 확인해 보세요.</h3>
                <div className="mt-6">
                  <RentalCalendar />
                </div>
              </div>
            </div>
          </section>

          {/* 3. 수트 선택 옵션 — 사진 · 사이즈 · 따라다니는 대여 달력 */}
          <section aria-labelledby="rental-options" className="mt-20 md:mt-24 md:px-4">
            <h2 id="rental-options" className="text-primary text-xl font-bold md:text-2xl">
              3. 수트 선택 옵션
            </h2>
            <RentalOptions />
          </section>

          {/* 예약 — 네이버 예약 */}
          <div className="mt-16 flex flex-col items-center gap-5 text-center md:mt-20">
            <RentalBookingNote />
            <RentalBookButton />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
