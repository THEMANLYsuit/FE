"use client";

import type { CSSProperties, ReactNode } from "react";

import { LegalDocument } from "@/components/legal/LegalDocument";
import { SHOP_INFO, type ShopInfo } from "@/data/business";
import { cookiesOf, privacyOf, termsOf } from "@/data/legal";
import type { BusinessInfo } from "@/lib/business";
import { useLoadedShop } from "@/lib/liveDoc";

/**
 * 매장 · 사업자 정보가 나오는 조각들 (2026-12-22).
 * 레오네 관리자 › THE MANLY › 매장 · 사업자 정보 에서 고친 값을 읽어 그리고, 오기 전이나 서버가 안 될 때는
 * data/business 의 기본값(사업자 정보는 빌드 때 받은 값)을 그린다.
 */
function useShop(business?: BusinessInfo): ShopInfo {
  const loaded = useLoadedShop();
  return loaded ?? { ...SHOP_INFO, ...business };
}

type LinkKey = "mapUrl" | "bookingConsultationUrl" | "bookingRentalUrl" | "kakaoChatUrl" | "kakaoFriendUrl";

/** 관리자가 고칠 수 있는 주소로 가는 새 창 링크 */
export function ShopLink({ to, className, style, children }: { to: LinkKey; className?: string; style?: CSSProperties; children: ReactNode }) {
  const shop = useShop();
  return (
    <a href={shop[to]} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children}
    </a>
  );
}

/** 메인 매장 화면의 주소 */
export function ShopAddress({ business }: { business: BusinessInfo }) {
  return <>{useShop(business).address}</>;
}

/** 메인 매장 화면의 운영시간 줄들 */
export function ShopHours() {
  const shop = useShop();
  return (
    <>
      <span>운영일 : {shop.openDays}</span>
      <span>휴무일 : {shop.closedDays}</span>
      <span>{shop.weekdayHours}</span>
      <span>{shop.weekendHours}</span>
      {shop.breakTime && <span>{shop.breakTime}</span>}
    </>
  );
}

/** 한 줄 — «평일 … · 주말 … · 목 · 금 휴무» (푸터 · 예약 안내) */
export function ShopHoursLine() {
  const shop = useShop();
  return <>{[shop.weekdayHours, shop.weekendHours, shop.closedDays].join(" · ")}</>;
}

/** 푸터 사업자 정보 — 전자상거래법 제10조 표기 */
export function BusinessRows({ business }: { business: BusinessInfo }) {
  const shop = useShop(business);
  const rows: [string, string][] = [
    ["상호", shop.companyName],
    ["대표자", shop.representative],
    ["사업자등록번호", shop.registrationNumber],
    ["통신판매업 신고번호", shop.mailOrderNumber],
    ["사업장 주소", shop.address],
    ["대표 전화", shop.phone],
    ["이메일", shop.email],
    ["개인정보 보호책임자", shop.privacyOfficer],
    ["호스팅 서비스 제공자", shop.hosting],
  ];
  return (
    <dl className="mt-6 grid gap-x-12 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(([label, value]) => (
        <div key={label} className="text-2xs flex gap-2.5">
          <dt className="text-muted w-32 shrink-0">{label}</dt>
          <dd className="text-secondary min-w-0 break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const LEGAL = { terms: termsOf, privacy: privacyOf, cookies: cookiesOf } as const;

/** 약관 · 방침 — 상호 · 보호책임자 · 연락처가 푸터와 늘 같게 */
export function ShopLegalDocument({ kind, business }: { kind: keyof typeof LEGAL; business: BusinessInfo }) {
  return <LegalDocument doc={LEGAL[kind]({ ...business, ...useShop(business) })} />;
}
