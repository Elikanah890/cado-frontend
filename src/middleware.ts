import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';

  if (host.startsWith('www.')) {
    const targetHost = host.replace(/^www\./, '');
    const target = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      `https://${targetHost}`
    );
    return NextResponse.redirect(target, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|logo.png|manifest.json).*)'],
};
