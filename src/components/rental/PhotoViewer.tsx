"use client";

import { CaretLeft, CaretRight, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * 렌탈 수트 상세 사진을 화면 가득 — 2026-12-23 고객 시안(노란 칸).
 *
 * 헤더(엠블럼 · 햄버거)와 오른쪽 아래 «?» 는 시안처럼 위에 그대로 보인다(z 55 이상). X 는 그 아래 오른쪽.
 * 닫기: X · Esc · 사진 밖. 넘기기: 양옆 화살표 · 방향키 · 폰은 옆으로 밀기. 끝에서 처음으로 이어진다.
 * 닫으면 눌렀던 사진으로 초점이 돌아간다. 열려 있는 동안 뒤의 본문은 inert — Tab 이 들어가지 않는다.
 *
 * 부르는 자리가 sticky 칸 안이라 그 자리에 그리면 옆 칸에 가린다 — body 에 붙인다.
 */
export function PhotoViewer({ photos, index, name, onIndex, onClose }: {
  photos: string[];
  index: number;
  name: string;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const many = photos.length > 1;
  const go = (step: number) => many && onIndex((index + step + photos.length) % photos.length);

  // 키보드는 그때그때의 사진 번호로 움직여야 해서 그릴 때마다 다시 단다
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const root = document.documentElement;
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    const before = document.activeElement as HTMLElement | null;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    behind.forEach((el) => el && (el.inert = true));
    closeRef.current?.focus();
    return () => {
      root.style.overflow = overflow;
      behind.forEach((el) => el && (el.inert = false));
      before?.focus({ preventScroll: true });
    };
  }, []);

  const arrow =
    "text-primary hover:text-accent absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 transition-colors md:static md:translate-y-0 md:bg-transparent";
  return createPortal(
    <div
      role="dialog"
      aria-label={`${name} 사진 크게 보기`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => {
        touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        const from = touchX.current;
        touchX.current = null;
        if (from === null) return;
        const moved = e.changedTouches[0].clientX - from;
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
      }}
      className="bg-page fixed inset-0 z-[50] flex items-center justify-center px-3 pt-28 pb-20 md:gap-8 md:px-10 md:pt-24 md:pb-6"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="닫기"
        className="text-primary hover:text-accent absolute top-16 right-3 z-10 flex h-12 w-12 items-center justify-center transition-colors md:top-22 md:right-8"
      >
        <X size={24} weight="light" aria-hidden="true" />
      </button>

      {many && (
        <button type="button" onClick={() => go(-1)} aria-label="이전 사진" className={`${arrow} left-3`}>
          <CaretLeft size={24} weight="light" aria-hidden="true" />
        </button>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={index}
        src={photos[index]}
        alt={`${name} 사진 ${index + 1}`}
        className="max-h-full min-h-0 max-w-full min-w-0 object-contain"
      />
      {many && (
        <button type="button" onClick={() => go(1)} aria-label="다음 사진" className={`${arrow} right-3`}>
          <CaretRight size={24} weight="light" aria-hidden="true" />
        </button>
      )}
      {many && (
        <p aria-live="polite" className="sr-only">
          {photos.length}장 가운데 {index + 1}번째
        </p>
      )}
    </div>,
    document.body,
  );
}
