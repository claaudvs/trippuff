import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopBar } from "../components/ui/atoms/TopBar";
import { BottomBar } from "../components/ui/atoms/BottomBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trippuff",
  description: "Tu compañero de viaje para gestionar gastos",
};

// Inline script runs before React hydration to avoid flash of wrong theme.
// Reads localStorage → falls back to system preference.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme:dark)').matches){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Must run before paint to prevent FOUC */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <TopBar />
        {/* pt: top-3(12) + h-18(72) + gap = ~24  |  pb: bottom-3(12) + h-20(80) + gap = ~24 */}
        <main className="flex-1 pt-24 sm:pt-24 pb-24">
          {children}
        </main>
        <BottomBar />
      </body>
    </html>
  );
}
