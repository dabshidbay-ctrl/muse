/**
 * Tests for the Android install button's detection.
 *
 * The button must show only on Android phones visiting the website:
 * an Android user agent shows it, iPhone/desktop user agents do not.
 * The native app itself is covered by Platform.OS !== "web" in the hook,
 * not by the user-agent string.
 */
import { APK_URL, isAndroidUserAgent } from "@/components/AndroidInstallButton";

describe("isAndroidUserAgent", () => {
  it("returns true for an Android phone user agent", () => {
    expect(
      isAndroidUserAgent(
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36"
      )
    ).toBe(true);
  });

  it("returns false for an iPhone user agent", () => {
    expect(
      isAndroidUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
      )
    ).toBe(false);
  });

  it("returns false for a desktop user agent", () => {
    expect(
      isAndroidUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
      )
    ).toBe(false);
  });

  it("returns false for an empty user agent", () => {
    expect(isAndroidUserAgent("")).toBe(false);
  });
});

describe("APK_URL", () => {
  it("points at the permanent GitHub release download", () => {
    expect(APK_URL).toBe(
      "https://github.com/dabshidbay-ctrl/muse/releases/download/v1.0.5/ReState-1.0.5.apk"
    );
  });
});
