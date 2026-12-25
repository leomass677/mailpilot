"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import logo from "@/public/logo.png";
import { nav } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-10 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src={logo}
            alt="MailPilot home"
            priority
            sizes="160px"
            className="h-auto w-36"
          />
        </Link>
        <button
          className="grid size-11 place-items-center lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="menu"
          aria-label="Main"
          className={`${open ? "flex animate-rise" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 border-b border-line bg-white p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0`}
        >
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
              className="py-3 text-sm font-medium hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline underline-offset-8"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/how-it-works"
            onClick={() => setOpen(false)}
            className={buttonVariants()}
          >
            Explore the workflow
          </Link>
        </nav>
      </div>
    </header>
  );
}
