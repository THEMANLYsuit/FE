import Link from "next/link";

import { BusinessRows, ShopHoursLine } from "@/components/shop/ShopInfo";
import { getBusiness } from "@/lib/business";

/**
 * 전역 푸터. 사업자 정보와 약관 링크는 전자상거래법 제10조의 표기 의무다.
 * 2026-11-30 고객 요청: 둘러보기 링크 줄(FABRICS · PROCESS · BOOKING …)을 뺐다.
 * 사업자 정보 · 운영시간은 레오네 관리자 › THE MANLY › 매장 · 사업자 정보 에서 고친다(components/shop/ShopInfo).
 */
export async function Footer() {
  const BUSINESS = await getBusiness();
  return (
    <footer className="bg-band border-subtle mt-auto border-t">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-15 md:py-28">
        {/* 고객 가로형 로고(흰색) — 바탕이 어둡다 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo/lockup-white.webp" alt="THE MANLY" width={960} height={193} loading="lazy" className="h-auto w-[200px] md:w-[240px]" />
        <p className="text-secondary mt-4 max-w-md text-sm">{BUSINESS.brandKo} · 수원 영통 매장 · <ShopHoursLine /></p>

        <div className="border-subtle mt-10 border-t pt-6">
          <nav aria-label="약관 및 정책" className="flex flex-wrap gap-x-7">
            <Link href="/terms/" className="text-secondary hover:text-primary ease-fluid inline-flex min-h-11 items-center text-xs transition-colors duration-300">
              이용약관
            </Link>
            <Link href="/privacy/" className="text-primary hover:text-accent ease-fluid inline-flex min-h-11 items-center text-xs font-semibold transition-colors duration-300">
              개인정보처리방침
            </Link>
            <Link href="/cookies/" className="text-secondary hover:text-primary ease-fluid inline-flex min-h-11 items-center text-xs transition-colors duration-300">
              쿠키 정책
            </Link>
          </nav>
          <BusinessRows business={BUSINESS} />
        </div>
        <p className="text-muted tracking-label text-2xs mt-12">© {new Date().getFullYear()} THE MANLY</p>
      </div>
    </footer>
  );
}
