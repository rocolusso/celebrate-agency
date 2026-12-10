import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Geo-blocking: visitors from the countries below get 403.
 * Vercel puts the visitor's ISO 3166-1 alpha-2 country code into the
 * `x-vercel-ip-country` header (it overwrites any value sent by the client).
 * Locally and on other hosts the header is absent, so nothing is blocked there.
 */
const BLOCKED_COUNTRIES = new Set(['RU', 'IR']);

const BLOCKED_MESSAGE = 'You cannot visit the site from your country';

export function proxy(request: NextRequest) {
  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase();

  if (country && BLOCKED_COUNTRIES.has(country)) {
    return new NextResponse(BLOCKED_MESSAGE, {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  // Everything except Next.js build assets and the favicon.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
