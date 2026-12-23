"use client";

import { SHOP_PHOTO } from "@/data/story";
import { useLoadedHome } from "@/lib/liveDoc";

/** 메인 매장 화면의 사진 — 레오네 관리자 › THE MANLY › 메인 사진 · 영상. 없으면 뒤의 짙은 바탕만 보인다 */
export function ShopPhoto() {
  const loaded = useLoadedHome()?.shopImage;
  const src = loaded ?? SHOP_PHOTO.image;
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={loaded ? "더맨리 매장" : SHOP_PHOTO.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
  );
}
