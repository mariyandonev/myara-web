// Single source of truth for store URLs. Update here, propagates everywhere.
// TODO: replace with real App Store / Play Store URLs once published.

export const storeLinks = {
  appStore: "https://apps.apple.com/app/idTODO",
  playStore: "https://play.google.com/store/apps/details?id=com.myara.app",
  // TODO: replace with the real in-app premium deep link once available.
  // Falls back to App Store listing on web.
  premiumDeepLink: "https://apps.apple.com/app/idTODO",
} as const;
