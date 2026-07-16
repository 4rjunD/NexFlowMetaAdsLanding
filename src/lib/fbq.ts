/** Thin, typed wrapper around the Meta Pixel global (window.fbq). */
type Fbq = (...args: unknown[]) => void;

function getFbq(): Fbq | undefined {
  if (typeof window === "undefined") return undefined;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  return typeof fbq === "function" ? fbq : undefined;
}

export function fbqTrack(event: string, params?: Record<string, unknown>): void {
  getFbq()?.("track", event, params);
}

export function fbqTrackCustom(
  event: string,
  params?: Record<string, unknown>,
): void {
  getFbq()?.("trackCustom", event, params);
}
