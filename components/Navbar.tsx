
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { label: "HOME / DEMOS", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "VIDEOS", href: "/videos" },
  { label: "BOOK VAULT", href: "/book-vault" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="main-navigation" aria-label="Main navigation">
      {navigationLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.label}
            href={link.href}
            className={`nav-button ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
