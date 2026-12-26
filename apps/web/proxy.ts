import { type NextRequest, NextResponse } from 'next/server';

/**
 * Strict security headers. CSP uses a per-request nonce. Next.js reads it from the
 * CSP on the *request* and puts it on every script tag, which only works for pages
 * rendered per request: the root layout calls connection() for that reason. A page
 * served from the build has no nonce, and the browser then blocks all its scripts.
 *
 * If you find yourself adding `'unsafe-inline'`, stop. Inline scripts ride the
 * nonce, inline styles ride the `style-src 'unsafe-inline'` allow we keep for
 * Tailwind's CSS-in-JS atoms (Tailwind ships pre-compiled CSS, but a few
 * Framer-Motion + animated SVGs use inline styles).
 *
 * /book embeds a Cal.com scheduling widget. Its frame-src applies to every page,
 * because the policy of the first page a visitor opens stays in force while they
 * click through the site: scoped to /book, the calendar stays empty for anyone who
 * arrives there from another page.
 */
export function proxy(request: NextRequest) {
  const nonce = crypto.randomUUID().replace(/-/g, '');
  const isDev = process.env.NODE_ENV !== 'production';

  const csp = [
    `default-src 'self'`,
    // strict-dynamic lets our own scripts load the Cal.com embed script on /book.
    `script-src 'self' 'nonce-${nonce}' ${isDev ? "'unsafe-eval'" : ''} 'strict-dynamic'`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data:`,
    `connect-src 'self' ${isDev ? 'ws: http://localhost:* http://127.0.0.1:*' : 'https:'}`,
    `frame-src https://app.cal.com https://cal.com`,
    `frame-ancestors 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `object-src 'none'`,
    `upgrade-insecure-requests`,
  ].join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()',
  );
  if (!isDev) {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload',
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - public assets
     */
    '/((?!_next/static|_next/image|favicon.ico|brand/|robots.txt|sitemap.xml).*)',
  ],
};
