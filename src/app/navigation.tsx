"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { vastShadow } from "./fonts";
import ThemeToggle from "./theme-toggle";
import Image from "next/image";
import LogoGatoBeyDev from "../../public/assets/images/logo-gatobeydev.png";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/contact", "Contact"],
  ["/mission", "Mission"],
] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900"
    >
      {/* Barra principal */}
      <div className="flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="shrink-0"
          aria-label="TocheDev - Inicio"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <Image
            className="rounded-xl"
            src={LogoGatoBeyDev}
            alt="Logo TocheDev"
            width={120}
            height={120}
            priority
          />
        </Link>

        {/* NAVEGACIÓN DESKTOP */}
        <div className="hidden items-center gap-x-8 gap-y-3 md:flex">
          {links.map(([href, label]) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  text-lg
                  transition-colors
                  hover:text-gray-600
                  dark:text-slate-100
                  dark:hover:text-amber-300
                  ${vastShadow.className}
                  ${
                    isActive
                      ? "border-b-2 border-amber-500 pb-1 text-amber-600 dark:text-amber-400"
                      : "text-gray-800"
                  }
                `}
              >
                {label}
              </Link>
            );
          })}

          <ThemeToggle />
        </div>

        {/* BOTÓN MENÚ MOBILE */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center text-gray-800 md:hidden dark:text-slate-100"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <span className="text-3xl leading-none">×</span>
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-7 bg-current" />
              <span className="block h-0.5 w-7 bg-current" />
              <span className="block h-0.5 w-7 bg-current" />
            </span>
          )}
        </button>
      </div>

      {/* MENÚ MOBILE */}
      {isOpen && (
        <div className="border-t border-gray-300 px-6 pb-5 md:hidden dark:border-slate-800">
          <div className="flex flex-col items-start gap-4 pt-4">

            {links.map(([href, label]) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    text-lg
                    transition-colors
                    hover:text-gray-600
                    dark:text-slate-100
                    dark:hover:text-amber-300
                    ${vastShadow.className}
                    ${
                      isActive
                        ? "border-b-2 border-amber-500 pb-1 text-amber-600 dark:text-amber-400"
                        : "text-gray-800"
                    }
                  `}
                >
                  {label}
                </Link>
              );
            })}

            <ThemeToggle />

          </div>
        </div>
      )}
    </nav>
  );
}


