"use client";

import { Plus } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

import type { FaqGroup } from "@/data/faq";
import { fetchFaqGroups } from "@/lib/leoneContent";

/**
 * 상담 & 문의 페이지의 자주 묻는 질문 — 질문을 누르면 답이 펼쳐진다(한 번에 하나, details name="faq").
 *
 * 빌드 때는 data/faq 의 기본값으로 그려 두고(검색엔진 · 느린 망), 브라우저가 레오네 서버에서 읽어 오면 바꿔 그린다
 * (2026-12-11 — 레오네 관리자 › 더맨리 › 자주 묻는 질문). 서버가 안 되면 기본값 그대로.
 */
export function FaqList({ initial }: { initial: FaqGroup[] }) {
  const [groups, setGroups] = useState(initial);

  useEffect(() => {
    let alive = true;
    fetchFaqGroups().then((loaded) => {
      if (alive && loaded) setGroups(loaded);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      {groups.map((group, gi) => (
        <section
          key={`${gi}-${group.title}`}
          aria-labelledby={`faq-${gi}`}
          className="mt-16 md:mt-20"
        >
          <h2
            id={`faq-${gi}`}
            className="text-primary text-lg font-bold md:text-xl"
          >
            {gi + 1}. {group.title}
          </h2>
          <div className="mt-5 flex flex-col gap-3 break-keep">
            {group.items.map((item, ii) => (
              <details
                key={`${ii}-${item.q}`}
                name="faq"
                className="group ease-fluid rounded-[22px] border border-[#46413b] bg-gradient-to-b from-[#24221f] to-[#1a1816] transition-colors duration-300 open:border-[#5b5853] open:from-[#2a2724] open:to-[#1d1b18]"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 px-4 py-2.5 md:px-5 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="font-display text-primary text-lg leading-none font-semibold"
                  >
                    Q
                  </span>
                  <span className="text-primary flex-1 text-sm font-medium">
                    {item.q}
                  </span>
                  <Plus
                    size={14}
                    weight="bold"
                    aria-hidden="true"
                    className="ease-fluid text-muted shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="text-accent px-4 pt-1 pb-5 whitespace-pre-line pl-[2.6rem] text-[13px] leading-relaxed md:px-5 md:pl-[2.85rem]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
