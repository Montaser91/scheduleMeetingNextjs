// middleware.js
import { NextResponse } from 'next/server';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export async function middleware(request) {
  const { isAuthenticated, getLoginUrl } = getKindeServerSession();
  const isAuth = await isAuthenticated();

  const { pathname } = request.nextUrl;

  const protectedPaths = /^\/dashboard(\/.*)?$/;
  const createPaths = /^\/create-meeting(-form)?$/;

  if (protectedPaths.test(pathname) || createPaths.test(pathname)) {
    if (!isAuth) {
      const loginUrl = new URL(getLoginUrl(), request.url);
      loginUrl.searchParams.set('post_login_redirect_url', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/create-meeting', '/create-meeting-form'],
};