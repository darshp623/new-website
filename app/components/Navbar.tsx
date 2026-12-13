"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
export const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];
export const navHref = (item: string) =>
  item === "Home" ? "/" : `/${item.toLowerCase()}`;
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          Darsh Patel
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navItems.map((item) => (
            <Link
              key={item}
              href={navHref(item)}
              aria-current={pathname === navHref(item) ? "page" : undefined}
            >
              {item}
            </Link>
          ))}
        </nav>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-resume"
        >
          Résumé <FiArrowUpRight />
        </a>
        <button
          ref={trigger}
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navItems.map((item, index) => (
            <Link
              key={item}
              href={navHref(item)}
              aria-current={pathname === navHref(item) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>0{index}</span>
              {item}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
