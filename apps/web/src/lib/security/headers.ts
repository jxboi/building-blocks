export function createNonce() {
  return Buffer.from(crypto.randomUUID()).toString("base64");
}

export function createContentSecurityPolicy(nonce: string, isDevelopment: boolean) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    // Styles deliberately use 'unsafe-inline' rather than the nonce. A nonce can
    // only authorise a <style> element — it can never authorise a `style="…"`
    // attribute, and adding a nonce to style-src makes the browser *ignore*
    // 'unsafe-inline' entirely. Server-rendered style attributes (progress
    // indicators, chart geometry, Radix positioning) were being silently
    // refused, so proportional bars rendered full-width regardless of value.
    // The nonce stays on script-src, where it does the security work.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self' http://localhost:* ws://localhost:*",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "worker-src 'self' blob:",
    "upgrade-insecure-requests",
  ].join("; ");
}

export const securityHeaders = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "X-Frame-Options": "DENY",
} as const;
