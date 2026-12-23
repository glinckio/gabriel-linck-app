import { NextResponse, type NextRequest } from "next/server";
import { matchLocale } from "@/i18n/config";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${matchLocale(request.headers.get("accept-language"))}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: "/" };
