"use client";
import Link from "next/link";
import { FiArrowUp } from "react-icons/fi";
import { useCurrentYear } from "../lib/use-current-date";
import { navHref, navItems } from "./Navbar";
export default function Footer() {
  const year = useCurrentYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link href="/" className="brand">
            Darsh Patel
          </Link>
          <p>
            © <span className="copyright-year">{year ?? "—"}</span> Darsh Patel
            All Rights Reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link key={item} href={navHref(item)}>
              {item}
            </Link>
          ))}
        </nav>
        <button
          className="back-to-top"
          aria-label="Scroll to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <FiArrowUp />
        </button>
      </div>
    </footer>
  );
}
