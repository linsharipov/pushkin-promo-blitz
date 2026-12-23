export const VPN_NOTICE_SESSION_KEY = "pushkin-vpn-notice-dismissed";

export function isVpnNoticeDismissed(storage: () => Pick<Storage, "getItem">): boolean {
  try {
    return storage().getItem(VPN_NOTICE_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function rememberVpnNoticeDismissal(storage: () => Pick<Storage, "setItem">): void {
  try {
    storage().setItem(VPN_NOTICE_SESSION_KEY, "1");
  } catch {
    // Closing remains available when browser storage is blocked.
  }
}