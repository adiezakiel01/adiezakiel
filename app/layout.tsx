import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adi Ezakiel | Full-Stack & AI Engineer",
  description:
    "Full-Stack & AI Engineer based in Singapore. Building AI-powered web applications with FastAPI, Next.js, and local LLMs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){document.documentElement.classList.remove('dark')}})()" }} />
      </head>
      <body
        className={`${inter.className} bg-canvas text-ink-100 antialiased}`}
      >
        <Navbar />
        {children}
        <footer className="py-8 px-6 border-t border-hairline text-center">
          <p className="text-muted text-xs">
            © 2026 Adi Ezakiel · Built with Next.js 14, TypeScript & Tailwind
            CSS
          </p>
        </footer>
      </body>
    </html>
  );
}
