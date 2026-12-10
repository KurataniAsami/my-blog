
import { decrypt } from "./utils/iwt";
import { NextRequest, NextResponse } from "next/server";

// ログインしてない時に管理ページにアクセスしたらログインページへ遷移させる
export async function proxy(request: NextRequest) {
  const cookie = request.cookies.get('session');
  const session = await decrypt(cookie?.value);

  if (request.nextUrl.pathname.startsWith('/admin') && !session?.userId) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// proxyを起動しない
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};