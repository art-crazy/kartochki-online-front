import Script from "next/script";

export function YandexAds() {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      <Script
        id="yandex-ads-context"
        src="https://yandex.ru/ads/system/context.js"
        strategy="afterInteractive"
      />
      <Script
        id="yandex-ads-autoplacement"
        data-page-id="20570829"
        src="https://yandex.ru/ads/system/ap-loader.js"
        strategy="afterInteractive"
      />
    </>
  );
}
