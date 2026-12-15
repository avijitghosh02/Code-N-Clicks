import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { approvedPaths } from "@/lib/approved-routes.generated";

const technicalFilePattern = /\.(?:avif|css|eot|gif|ico|jpe?g|js|map|mjs|otf|pdf|png|svg|ttf|webmanifest|webp|woff2?)$/i;

function isTechnicalPath(pathname: string) {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    pathname === "/favicon.png" ||
    pathname === "/manifest.json" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    technicalFilePattern.test(pathname)
  );
}

export default withAuth(
  function middleware(req) {
    const { pathname, protocol } = req.nextUrl;

    if (pathname === "/contact" && protocol === "http:") {
      const httpsUrl = req.nextUrl.clone();
      httpsUrl.protocol = "https:";
      return NextResponse.redirect(httpsUrl, 301);
    }

    if (pathname === "/locations" || pathname.startsWith("/locations/")) {
      return new NextResponse("410 Gone", { status: 410 });
    }

    if (isTechnicalPath(pathname) || approvedPaths.has(pathname)) {
      return NextResponse.next();
    }

    return new NextResponse("410 Gone", { status: 410 });
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        const path = req.nextUrl.pathname;
        if (path.startsWith("/admin") && !path.startsWith("/admin/login") && !path.startsWith("/admin/register")) {
          return token !== null;
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/:path*"],
};
