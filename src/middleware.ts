import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ALLOWED_CANONICAL_HOST = 'locagestion.site';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Règle d'or Android App Links : Ne JAMAIS rediriger .well-known (doit renvoyer HTTP 200 direct)
  if (pathname.startsWith('/.well-known/')) {
    return NextResponse.next();
  }

  // Redirection canonique stricte (liste blanche anti-Open Redirect par en-tête Host)
  const rawHost = (request.headers.get('host') || '').split(':')[0].trim().toLowerCase();
  if (rawHost === `www.${ALLOWED_CANONICAL_HOST}`) {
    const search = request.nextUrl.search || '';
    return NextResponse.redirect(`https://${ALLOWED_CANONICAL_HOST}${pathname}${search}`, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
