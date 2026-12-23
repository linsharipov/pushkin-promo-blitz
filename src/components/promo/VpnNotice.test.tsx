import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VpnNotice } from "./VpnNotice";
import { isVpnNoticeDismissed, rememberVpnNoticeDismissal, VPN_NOTICE_SESSION_KEY } from "./VpnNotice.storage";

describe("VPN notice session behaviour", () => {
  it("does not render during SSR", () => {
    expect(renderToString(<VpnNotice />)).toBe("");
  });

  it("allows the notice in a new session", () => {
    expect(isVpnNoticeDismissed(() => ({ getItem: () => null }))).toBe(false);
  });

  it("remembers closing for the current session", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value); },
    };
    rememberVpnNoticeDismissal(() => storage);
    expect(values.get(VPN_NOTICE_SESSION_KEY)).toBe("1");
    expect(isVpnNoticeDismissed(() => storage)).toBe(true);
  });

  it("still allows showing when storage access throws", () => {
    expect(isVpnNoticeDismissed(() => { throw new Error("Blocked"); })).toBe(false);
  });

  it("does not prevent closing when writing storage throws", () => {
    expect(() => rememberVpnNoticeDismissal(() => ({
      setItem: () => { throw new Error("Blocked"); },
    }))).not.toThrow();
  });
});