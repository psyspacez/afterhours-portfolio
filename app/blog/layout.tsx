import Link from "next/link";
import type { ReactNode } from "react";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#blog-main">Skip to content</a>
      <header className="journal-nav gutter" id="top">
        <Link className="text-link journal-brand" href="/">AFTERHOURS.</Link>
        <nav className="nav-links" aria-label="Blog navigation">
          <Link className="text-link" href="/blog">Blog</Link>
          <Link className="text-link" href="/#apply">Apply to join</Link>
        </nav>
      </header>
      {children}
      <footer className="journal-footer gutter">
        <Link className="text-link" href="/">AFTERHOURS.</Link>
        <a className="text-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
