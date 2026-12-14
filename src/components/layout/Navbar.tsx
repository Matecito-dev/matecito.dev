"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Mate } from "@/components/Mate";

const links = [
  ["/", "Inicio"],
  ["/proyectos", "Proyectos"],
  ["/studio", "Studio"],
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header
      className="topbar"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <Mate small />
          matecito<span>.dev</span>
        </Link>
        <nav id="nav" aria-label="Principal" className={open ? "expanded" : ""}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contacto"
          className="pill dark"
          onClick={() => setOpen(false)}
        >
          Hablemos <ArrowUpRight />
        </Link>
        <button
          className="toggle"
          aria-controls="nav"
          aria-expanded={open}
          aria-label="Menú"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
