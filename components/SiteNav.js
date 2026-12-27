"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "À propos" }
];

export default function SiteNav() {
  const pathname = usePathname();
  const activeSection = pathname?.startsWith("/posts/") ? "/articles" : pathname;

  return (
    <nav className="site-nav" aria-label="Menu principal">
      <div className="wrap">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={activeSection === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
