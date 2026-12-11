const KEY = "hk_session_hint";

export function hasSessionHint(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(KEY) === "1";
}

export function setSessionHint(): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, "1");
}

export function clearSessionHint(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}
