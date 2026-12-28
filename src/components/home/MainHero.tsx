"use client";

import { CaretDown } from "@phosphor-icons/react/dist/ssr";

import { MAIN_HERO } from "@/data/story";
import { useLoadedHome } from "@/lib/liveDoc";
import { usePortrait, useReducedMotion } from "@/lib/useScroll";
import { videoSource, type VideoSource } from "@/lib/videoSource";

/**
 * 메인 첫 화면 — 풀스크린 영상 하나(2026-11-02 디자이너 시안 "영상 삽입 예정") + 아래 가운데 스크롤 안내.
 * 영상 · 사진은 레오네 관리자 › THE MANLY › 메인 사진 · 영상 에서 넣는다(2026-12-23). 파일이나 유튜브 · 비메오 주소.
 * 세로 화면에는 휴대폰용(2026-12-28)을 그린다 — 휴대폰용 영상 · 사진이 둘 다 비어 있으면 PC 용 그대로.
 * 영상은 소리 없이 반복. 움직임 줄임 설정이면 틀지 않고 사진만. 아직 못 읽었으면 검은 바탕, 읽었는데 둘 다 없으면 자리표시.
 */
export function MainHero() {
  const reduced = useReducedMotion();
  const portrait = usePortrait();
  const home = useLoadedHome();
  const pcPoster = home?.heroImage ?? MAIN_HERO.poster;
  const mobile = portrait && !!(home?.heroVideoMobile || home?.heroImageMobile);
  // 휴대폰용이 사진뿐이면 사진만 — PC 용 가로 영상을 그 위에 덮지 않는다
  const url = mobile ? home.heroVideoMobile : (home?.heroVideo ?? MAIN_HERO.video);
  const poster = mobile ? (home.heroImageMobile ?? pcPoster) : pcPoster;
  const video = url ? videoSource(url) : null;
  return (
    <section aria-label="THE MANLY" className="relative flex h-[100dvh] snap-start items-center justify-center overflow-hidden bg-black">
      <h1 className="sr-only">THE MANLY 맞춤정장</h1>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {video && <HeroVideo key={url} video={video} poster={poster} still={reduced} />}
      {/* 밝은 영상 위에서도 흰 메뉴 버튼 · SCROLL 이 읽히게 위아래만 옅게 어둡힌다 */}
      {(video || poster) && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_22%,rgba(0,0,0,0)_74%,rgba(0,0,0,0.55)_100%)]" />
      )}
      {home && !video && !poster && <p className="text-primary text-xl font-medium md:text-2xl">영상 삽입 예정</p>}

      <a href="#body-story" className="text-secondary hover:text-primary ease-fluid absolute bottom-8 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center gap-1 transition-colors duration-300">
        <span className="tracking-label text-2xs">SCROLL</span>
        <CaretDown size={16} weight="light" aria-hidden="true" className={reduced ? "" : "animate-bounce"} />
      </a>
    </section>
  );
}

function HeroVideo({ video, poster, still }: { video: VideoSource; poster: string | null; still: boolean }) {
  if (video.kind === "file") {
    // 움직임 줄임이면 사진, 사진도 없으면 멈춘 첫 장면
    if (still && poster) return null;
    return (
      <video src={video.src} poster={poster ?? undefined} autoPlay={!still} muted loop playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
    );
  }
  if (still) return null;
  const src =
    video.kind === "youtube"
      ? // 쿠키를 덜 남기는 주소. loop 는 playlist 에 자기 자신을 넣어야 돈다
        `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&loop=1&playlist=${video.id}&controls=0&playsinline=1&rel=0&disablekb=1`
      : `https://player.vimeo.com/video/${video.id}?background=1&dnt=1${video.hash ? `&h=${video.hash}` : ""}`;
  // 재생기는 16:9 로만 그린다 — 화면을 덮는 가장 작은 16:9 로 키워 가운데 두고 남는 곳은 자른다(object-cover 와 같다)
  return (
    <iframe
      src={src}
      title="THE MANLY 영상"
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      className="pointer-events-none absolute top-1/2 left-1/2 h-[max(100dvh,56.25vw)] w-[max(100vw,177.78dvh)] max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
    />
  );
}
