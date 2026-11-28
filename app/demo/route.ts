import { NextResponse } from "next/server";

// Presenter shortcut: /demo?user=1&mode=vulnerable&to=/orders/2
// Sets the login + mode cookies, then jumps to the page. Handy for quick links.
export function GET(request: Request) {
  const url = new URL(request.url);
  const user = url.searchParams.get("user") ?? "1";
  const mode = url.searchParams.get("mode") ?? "vulnerable";
  const to = url.searchParams.get("to") ?? "/orders";

  const res = NextResponse.redirect(new URL(to, url.origin));
  res.cookies.set("userId", user, { path: "/" });
  res.cookies.set("mode", mode, { path: "/" });
  return res;
}
