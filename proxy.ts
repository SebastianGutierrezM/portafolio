import { NextResponse, type NextRequest } from "next/server";

// "/" → "/es" or "/en" from the browser's preferred language (Spanish by default).
export function proxy(request: NextRequest) {
  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => part.trim().slice(0, 2).toLowerCase());
  const lang = accepted.find((code) => code === "es" || code === "en") ?? "es";
  return NextResponse.redirect(new URL(`/${lang}`, request.url));
}

export const config = { matcher: "/" };
