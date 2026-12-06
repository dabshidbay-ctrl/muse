import { useEffect, useState } from "react";
import { Linking, Platform, Text, View } from "react-native";
import { Touchable } from "@/components/ui";

/**
 * The Android app file, hosted as a GitHub release asset so the download
 * link never expires the way a file-share link does. This is the verified
 * ReState 1.0.5 release APK (com.restate.app, versionCode 6, 37 MB),
 * published at https://github.com/dabshidbay-ctrl/muse/releases/tag/v1.0.5
 */
export const APK_URL =
  "https://github.com/dabshidbay-ctrl/muse/releases/download/v1.0.5/ReState-1.0.5.apk";
export const APK_FILE_NAME = "ReState-1.0.5.apk";
export const APK_VERSION = "1.0.5";

/** True for an Android user-agent string (phone, tablet or emulator). */
export function isAndroidUserAgent(userAgent: string): boolean {
  return /Android/i.test(userAgent);
}

/**
 * Android-only, and web-only: the button lives on the website, so on the
 * native app itself (Platform.OS === "android") it must never show — the
 * user already has the app there. On web, Platform.OS is "web" on every
 * device, so the phone is detected from the browser's user agent instead.
 * Checked after mount so server/static rendering never flashes the button
 * on a desktop.
 */
export function useIsAndroidWeb(): boolean {
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    const nav =
      typeof navigator !== "undefined" ? (navigator as Navigator) : null;
    const ua = nav?.userAgent ?? "";
    // userAgentData.platform is "Android" on newer Chrome; the UA string
    // covers older browsers.
    const platform = (
      nav as Navigator & { userAgentData?: { platform?: string } }
    )?.userAgentData?.platform;
    setIsAndroid(isAndroidUserAgent(ua) || platform === "Android");
  }, []);

  return isAndroid;
}

/**
 * One-tap download of the Android app. Android itself still shows its own
 * Install confirmation after the file downloads (and "allow install from
 * this browser" the very first time) — no website can skip that step, so
 * the caption under the button says so instead of promising a silent
 * install.
 */
export default function AndroidInstallButton() {
  const isAndroid = useIsAndroidWeb();

  if (!isAndroid) return null;

  const download = () => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      const a = document.createElement("a");
      a.href = APK_URL;
      a.download = APK_FILE_NAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    void Linking.openURL(APK_URL);
  };

  return (
    <View className="mt-sm">
      <Touchable
        onPress={download}
        accessibilityLabel="Install the ReState app"
        accessibilityHint="Downloads the Android app file"
        accessibilityRole="button"
        style={{ minHeight: 52 }}
        className="items-center justify-center rounded-full bg-primary-300"
      >
        <Text className="text-body font-rubik-bold text-white">
          ↓ Install the app
        </Text>
      </Touchable>
      <Text className="text-caption font-rubik text-black-200 text-center mt-2xs">
        ReState {APK_VERSION} for Android • 37 MB — after it downloads, tap
        the file, then tap Install.
      </Text>
    </View>
  );
}
