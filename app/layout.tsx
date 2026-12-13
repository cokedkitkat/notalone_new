import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/newsreader/index.css";
import "./globals.css";
import CompanionProvider from "./components/companion/CompanionProvider";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { SITE_URL } from "./lib/site";

const title = "NOT ALONE: someone to talk to at 2 a.m.";
const description =
  "Six AI companions to talk to, play chess with, and unwind with. An early preview of NOT ALONE.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["AI companion", "chat", "chess", "tic tac toe", "community"],
  openGraph: { title, description, type: "website", url: SITE_URL, siteName: "NOT ALONE" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f4f5fa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <CompanionProvider>
          <Navbar />
          <div id="main" className="flex-1">
            {children}
          </div>
          <Footer />
        </CompanionProvider>
      </body>
    </html>
  );
}
