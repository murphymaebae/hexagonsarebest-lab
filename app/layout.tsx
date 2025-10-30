import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "hexagonsarebest — lab",
  description: "interactive playground for demos and tiny architectures.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white/60 backdrop-blur border-b border-line">
          <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 120 120" aria-hidden="true">
                <path d="M60 14 94 34v40L60 94 26 74V34z" fill="none" stroke="#111" strokeWidth="8"/>
              </svg>
              <strong>lab.hexagonsarebest.io</strong>
            </a>
            <nav className="text-muted flex gap-4">
              <a href="/playground">playground</a>
              <a href="/demos/ports-and-adapters">ports & adapters</a>
              <a href="/status">status</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
        <footer className="max-w-5xl mx-auto p-6 text-muted border-t border-line">
          © {new Date().getFullYear()} Murphy‑Mae • <span className="pill">experiments</span>
        </footer>
      </body>
    </html>
  );
}
