/**
 * إعدادات موقع تحميل تطبيق القرآن الكريم
 * عدّل هذه القيم بسهولة لربط ملفات APK و iOS وتحديث رقم الإصدار والحجم.
 */
window.QURAN_APP_CONFIG = {
  appName: "القرآن الكريم",
  appSubtitle: "بالرسم العثماني والتجويد",
  webAppUrl: "https://ryudet1.github.io/quran/",
  version: "1.0.0",
  lastUpdated: "2026",

  android: {
    enabled: true,
    // ضع ملف app-release.apk داخل مجلد downloads أو ضع رابط تحميل مباشر (مثل GitHub Releases)
    url: "downloads/app-release.apk",
    fileName: "app-release.apk",
    size: "593 KB",
    minOs: "Android 6.0+",
    label: "تحميل للأندرويد (APK)",
  },

  ios: {
    enabled: true,
    // الخيارات المتاحة لـ mode:
    // "ipa"      -> تحميل مباشر لملف iOS (.ipa) من مجلد downloads
    // "appstore" -> رابط متجر App Store أو TestFlight
    // "ota"      -> رابط تثبيت لاسلكي (itms-services://?action=download-manifest&url=...)
    // "pwa"      -> توجيه مباشر للتثبيت عبر متصفح Safari
    mode: "ipa",
    // ضع ملف app-release.ipa داخل مجلد downloads أو ضع رابط App Store / TestFlight هنا
    url: "downloads/app-release.ipa",
    fileName: "app-release.ipa",
    size: "قريباً / ضع ملف IPA",
    minOs: "iOS 14.0+",
    label: "تحميل للآيفون (iOS)",
    pwaUrl: "https://ryudet1.github.io/quran/",
  },
};
