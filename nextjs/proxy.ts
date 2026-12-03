import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Lindungi route /posts/* agar tamu tanpa cookie diarahkan ke /login
  if (pathname.startsWith('/posts') && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Arahkan pengguna yang sudah punya cookie keluar dari halaman guest-only
  if ((pathname === '/login' || pathname === '/register') && token) {
    return NextResponse.redirect(new URL('/posts', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/posts/:path*', '/login', '/register'],
};