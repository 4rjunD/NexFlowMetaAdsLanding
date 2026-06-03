/** Thin, typed wrapper around the Meta Pixel global (window.fbq). */
type Fbq = (...args: unknown[]) => void;

export function fbqTrack(event: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") {
    fbq("track", event, params);
  }
}
