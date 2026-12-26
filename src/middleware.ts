import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale, retiredLocales, singleLocalePages, isBlogPath, type Locale } from '@/i18n/config';

// Mihai's personal page (Romanian, not a WebbingHUB company page): served as is, no locale prefix
const UNPREFIXED_PAGES = new Set(['/mihai-travel']);

// Let a page through, telling it which path was requested. The 404 page reads this
// header on the server, so its HTML shows the real address and language (crawlers
// and AI agents read that HTML, not what the browser fixes up afterwards).
function passThrough(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-pathname', request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Let Next.js internals, API routes, and static files pass through
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('/favicon') ||
    /\.(.*)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Pages that live outside the locale system, at their own address
  if (UNPREFIXED_PAGES.has(pathname.replace(/\/+$/, ''))) return passThrough(request);

  const [, first = '', ...rest] = pathname.split('/');
  const restPath = rest.length ? `/${rest.join('/')}` : '';
  const hasLocale = (locales as readonly string[]).includes(first);
  const isRetired = (retiredLocales as readonly string[]).includes(first);

  // Spanish exists only for the blog. Other /es URLs redirect like a retired locale.
  if (first === 'es') {
    if (isBlogPath(restPath)) return passThrough(request);
    const target = singleLocalePages[restPath] ?? defaultLocale;
    const url = request.nextUrl.clone();
    url.pathname = `/${target}${restPath}`;
    return NextResponse.redirect(url, 308);
  }

  // Path without any locale prefix ("" for home)
  const path = hasLocale || isRetired ? restPath : pathname === '/' ? '' : pathname;

  // Where this page lives: its only language, else the requested one, else default
  const target: Locale = singleLocalePages[path] ?? (hasLocale ? (first as Locale) : defaultLocale);

  if (hasLocale && first === target) return passThrough(request);

  // Missing, retired or wrong locale → permanent redirect
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${path}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
