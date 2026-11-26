import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { geistMono, geistSans, rye, vastShadow } from "./fonts";
import Navigation from "./navigation";
import ThemeScript from "./theme-script";
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";
import IconLinkedin from "../../public/assets/images/icon-linkedin.png"
import IconInstagram from "../../public/assets/images/icon-instagram.png"
import IconTiktok from "../../public/assets/images/icon-tiktok.png"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: { default: "Gatobey Dev", template: "%s " },
  description: "Your business deserves a great website",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>


      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex min-h-screen flex-col">



          <Navigation />

          {children}

          {/* <footer className="mt-auto w-full bg-gray-300 py-4 dark:bg-slate-950"><div className="mx-auto max-w-7xl text-center text-gray-700 dark:text-slate-300"><p className="text-sm">Copyright © 2026 Gatobey Dev | Powered by GatobeyDev.com</p></div></footer> */}


          <footer className="mt-auto w-full border-t border-gray-200 bg-gray-100 dark:border-slate-800 dark:bg-slate-950">

            <div className="mx-auto max-w-7xl px-6 py-12">

              {/* MAIN FOOTER */}
              <div className="grid gap-10 md:grid-cols-3">

                {/* BRAND */}
                <div className="text-center md:text-left">

                  <h2
                    className={`text-3xl text-gray-900 dark:text-white ${vastShadow.className}`}
                  >
                    Gatobey Dev
                  </h2>

                  <p
                    className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
                  >
                    Websites & Digital Solutions for Small Businesses
                  </p>

                  <p
                    className={`mt-5 max-w-sm text-sm leading-relaxed text-gray-500 dark:text-slate-500 ${vastShadow.className}`}
                  >
                    Modern websites and software solutions built to turn ideas
                    into meaningful digital experiences.
                  </p>

                </div>


                {/* QUICK LINKS */}
                <div className="text-center md:text-left">

                  <h3
                    className={`text-sm font-semibold uppercase tracking-[0.2em] text-gray-900 dark:text-white ${vastShadow.className}`}
                  >
                    Explore
                  </h3>

                  <div className="mt-5 flex flex-col gap-3">

                    <a
                      href="/"
                      className={`text-sm text-gray-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 ${vastShadow.className}`}
                    >
                      Home
                    </a>

                    <a
                      href="/about"
                      className={`text-sm text-gray-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 ${vastShadow.className}`}
                    >
                      About
                    </a>

                    <a
                      href="/services"
                      className={`text-sm text-gray-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 ${vastShadow.className}`}
                    >
                      Services
                    </a>

                    <a
                      href="/contact"
                      className={`text-sm text-gray-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 ${vastShadow.className}`}
                    >
                      Contact
                    </a>

                  </div>

                </div>


                {/* SOCIAL */}
                <div className="text-center md:text-left">

                  <h3
                    className={`text-sm font-semibold uppercase tracking-[0.2em] text-gray-900 dark:text-white ${vastShadow.className}`}
                  >
                    Connect
                  </h3>

                  <p
                    className={`mt-5 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                  >
                    Follow Gatobey Dev online.
                  </p>
                  <p
                    className={`mt-5 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                  >
                    gatobeydev@gmail.com
                  </p>


                  <div className="mt-5 flex justify-center gap-3 md:justify-start">

                    {/* LinkedIn */}
                    <a
                      href="https://www.linkedin.com/in/gatobey-dev-802208451/"
                      aria-label="Gatobey Dev on LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center"
                    >
                      {/* <Linkedin size={20} strokeWidth={1.8} /> */}

                      <Image
                        src={IconLinkedin}
                        alt="Linkedin"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                        priority
                      />
                    </a>

                  </div>

                </div>

              </div>


              {/* DIVIDER */}
              <div className="my-10 h-px bg-gray-200 dark:bg-slate-800" />


              {/* BOTTOM */}
              <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

                <p
                  className={`text-xs text-gray-500 dark:text-slate-500 ${vastShadow.className}`}
                >
                  © 2026 Gatobey Dev. All rights reserved.
                </p>

                <p
                  className={`text-xs text-gray-500 dark:text-slate-500 ${vastShadow.className}`}
                >
                  Websites & Digital Solutions for Small Businesses
                </p>

              </div>

            </div>

          </footer>



        </div>
      </body>


    </html>

  );
}