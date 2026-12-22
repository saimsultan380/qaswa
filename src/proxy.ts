import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match root and internationalized pathnames; exclude Next internals & static assets
  matcher: ["/", "/(en|ar)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
