/**
 * 관리자가 넣은 영상 주소를 어떻게 틀지 정한다 — 올린 파일 · mp4/webm 주소는 <video>, 유튜브 · 비메오는 재생기(iframe).
 * 레오네 관리자(FE/src/lib/videoSource.ts)와 같은 규칙이다. 틀 수 없는 주소면 null.
 */
export type VideoSource =
  | { kind: "file"; src: string }
  | { kind: "youtube"; id: string }
  | { kind: "vimeo"; id: string; hash: string | null };

export function videoSource(url: string): VideoSource | null {
  if (url.startsWith("/media/")) return { kind: "file", src: url };
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.hostname !== "localhost") return null; // localhost 는 개발용 서버
  const host = u.hostname.replace(/^(www|m|player)\./, "");
  const parts = u.pathname.split("/").filter(Boolean);

  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    const id =
      host === "youtu.be"
        ? parts[0]
        : (u.searchParams.get("v") ?? (["embed", "shorts", "live"].includes(parts[0]) ? parts[1] : undefined));
    return id && /^[\w-]{11}$/.test(id) ? { kind: "youtube", id } : null;
  }
  if (host === "vimeo.com") {
    const at = parts.findIndex((p) => /^\d+$/.test(p));
    if (at < 0) return null;
    // 일부 공개 영상은 주소 끝(또는 h=)에 열쇠가 붙는다
    const hash = u.searchParams.get("h") ?? parts[at + 1] ?? "";
    return { kind: "vimeo", id: parts[at], hash: /^[0-9a-f]+$/i.test(hash) ? hash : null };
  }
  return /\.(mp4|webm)$/i.test(u.pathname) ? { kind: "file", src: url } : null;
}
