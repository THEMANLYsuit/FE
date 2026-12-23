"use client";

import { useSyncExternalStore } from "react";

import { fetchHomeMedia, fetchRentalGuide, fetchShopInfo } from "@/lib/leoneContent";

/**
 * 레오네 서버에서 읽는 문서를 화면 여러 곳이 같이 쓴다 — 한 번만 읽고, 오기 전(정적 HTML 포함)에는 null.
 * 매장 정보처럼 푸터 · 매장 화면 · 버튼이 함께 보는 것에 쓴다. null 이면 부르는 쪽이 data/ 의 기본값을 그린다.
 */
function liveDoc<T>(load: () => Promise<T | null>) {
  let value: T | null = null;
  let started = false;
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    if (!started) {
      started = true;
      load().then((loaded) => {
        if (!loaded) return;
        value = loaded;
        listeners.forEach((l) => l());
      });
    }
    return () => {
      listeners.delete(listener);
    };
  };
  return function useLiveDoc(): T | null {
    return useSyncExternalStore(
      subscribe,
      () => value,
      () => null,
    );
  };
}

export const useLoadedHome = liveDoc(fetchHomeMedia);
export const useLoadedShop = liveDoc(fetchShopInfo);
export const useLoadedGuide = liveDoc(fetchRentalGuide);
