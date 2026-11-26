import Image from "next/image";
import Link from "next/link";

import LogoGatoServices from "../../../public/assets/images/logo-gato-servicios.png.jpg";

import { rye, vastShadow } from "../fonts";

import { Code2, MonitorSmartphone } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white px-6 py-16 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT */}
          <div className="text-center lg:text-left">

            <p
              className={`mb-5 text-sm uppercase tracking-[0.3em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
            >
              Web design & development
            </p>

            <h1
              className={`text-5xl leading-[1.05] text-gray-900 sm:text-6xl lg:text-7xl dark:text-white ${rye.className}`}
            >
              A website
              <br />
              for your
              <br />
              <div className="mt-2">
                <span className="text-amber-700 dark:text-amber-400">
                  business.
                </span>
              </div>
            </h1>

            <p
              className={`mx-auto mt-7 max-w-xl text-xl leading-relaxed text-gray-600 lg:mx-0 dark:text-slate-300 ${vastShadow.className}`}
            >
              Professional websites designed to give your business
              a strong presence online.
            </p>

            <p
              className={`mx-auto mt-4 max-w-lg text-base leading-relaxed text-gray-500 lg:mx-0 dark:text-slate-400 ${vastShadow.className}`}
            >
              I create digital solutions tailored to your business,
              from modern websites to custom software.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                href="/contact"
                className={`rounded-full bg-gray-900 px-8 py-4 text-center text-lg text-white shadow-lg transition-all hover:scale-105 hover:bg-gray-700 dark:bg-amber-400 dark:text-gray-900 dark:hover:bg-amber-300 ${vastShadow.className}`}
              >
                Start your project →
              </Link>

            </div>
          </div>


          {/* RIGHT - IMAGE */}
          <div className="relative flex justify-center lg:justify-end">

            {/* Decorative shape */}
            <div className="absolute -right-3 top-5 h-[320px] w-[320px] rounded-full bg-amber-100 sm:h-[440px] sm:w-[440px] dark:bg-slate-800" />

            <div className="absolute right-4 top-0 h-[90%] w-[85%] rotate-3 rounded-[3rem] border-2 border-gray-300 dark:border-slate-700" />

            {/* Image */}
            <div className="relative z-10 overflow-hidden rounded-[3rem] bg-white p-6 shadow-2xl dark:bg-slate-900">

              <Image
                src={LogoGatoServices}
                alt="TocheDev"
                width={500}
                height={500}
                priority
                className="h-auto w-[280px] object-contain sm:w-[400px] lg:w-[460px]"
              />

            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 left-2 z-20 rounded-2xl bg-gray-900 px-6 py-4 shadow-2xl dark:bg-slate-800">

              <p
                className={`text-sm text-gray-300 ${vastShadow.className}`}
              >
                Your business
              </p>

              <p
                className={`text-xl text-white ${rye.className}`}
              >
                deserves to stand out.
              </p>

            </div>

          </div>

        </section>


        {/* =====================================================
            SERVICES
        ===================================================== */}

        <section className="mt-28">

          <div className="mx-auto max-w-3xl text-center">

            <p
              className={`text-sm uppercase tracking-[0.3em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
            >
              What I offer
            </p>

            <h2
              className={`mt-4 text-4xl text-gray-900 sm:text-5xl dark:text-white ${rye.className}`}
            >
              Digital solutions.
              <br />
              Built for your needs.
            </h2>

            <p
              className={`mt-5 text-lg leading-relaxed text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
            >
              I build websites and software designed to turn ideas
              into useful, professional digital products.
            </p>

          </div>


          {/* SERVICE CARDS */}

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* =================================================
      SERVICE 01: WEB DEVELOPMENT (WORDPRESS FOCUS)
  ================================================= */}
            <div className="group rounded-[2rem] border border-gray-200 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">

              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-900 text-white transition-colors group-hover:bg-amber-400 group-hover:text-gray-900 dark:bg-slate-800 dark:group-hover:bg-amber-400">
                <MonitorSmartphone
                  size={32}
                  strokeWidth={1.8}
                />
              </div>

              <p
                className={`mt-7 text-sm uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
              >
                Service 01
              </p>

              <h3
                className={`mt-3 text-3xl text-gray-900 dark:text-white ${rye.className}`}
              >
                Web Development
              </h3>

              <p
                className={`mt-4 text-base leading-relaxed text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
              >
                Fast, professional websites built with WordPress. Perfect for companies and businesses that need a solid digital presence with easy content management.
              </p>

              <div className="mt-7 space-y-3 border-t border-gray-200 pt-6 dark:border-slate-800">

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ website development
                </p>
                <p className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Responsive websites
                </p>

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Modern and clean interfaces
                </p>

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Mobile and tablet friendly
                </p>

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Contact and business sections
                </p>

              </div>

            </div>


            {/* =================================================
      SERVICE 02: SOFTWARE DEVELOPMENT (CUSTOM CODE FOCUS)
  ================================================= */}
            <div className="group rounded-[2rem] border border-gray-200 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">

              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-900 text-white transition-colors group-hover:bg-amber-400 group-hover:text-gray-900 dark:bg-slate-800 dark:group-hover:bg-amber-400">
                <Code2
                  size={32}
                  strokeWidth={1.8}
                />
              </div>

              <p
                className={`mt-7 text-sm uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
              >
                Service 02
              </p>

              <h3
                className={`mt-3 text-3xl text-gray-900 dark:text-white ${rye.className}`}
              >
                Software Development
              </h3>

              <p
                className={`mt-4 text-base leading-relaxed text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
              >
                Custom-developed web platforms. Designed to deliver high performance, maximum security, and scalability.
              </p>

              <div className="mt-7 space-y-3 border-t border-gray-200 pt-6 dark:border-slate-800">

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Custom software solutions
                </p>

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Web platforms development
                </p>

                <p className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}>
                  ✓ Modern and fully responsive designs
                </p>

                <p
                  className={`text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
                >
                  ✓ Solutions built around your project
                </p>

              </div>

            </div>

          </div>



          {/* SERVICES CTA */}
          <div className="mt-10 text-center">

            <p
              className={`mx-auto max-w-2xl text-base text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
            >
              Have a specific idea or project in mind?
              Let&apos;s talk about what you need.
            </p>

            <Link
              href="/contact"
              className={`mt-6 inline-block rounded-full bg-gray-900 px-8 py-4 text-lg text-white shadow-lg transition-all hover:scale-105 hover:bg-gray-700 dark:bg-amber-400 dark:text-gray-900 dark:hover:bg-amber-300 ${vastShadow.className}`}
            >
              Discuss your project →
            </Link>

          </div>

        </section>


        {/* =====================================================
            WHAT'S INCLUDED
        ===================================================== */}

        <section className="mt-20 rounded-[2rem] border border-gray-200 bg-gray-100 p-8 sm:p-12 dark:border-slate-800 dark:bg-slate-900">

          <div className="grid items-center gap-10 md:grid-cols-2">

            <div>

              <p
                className={`text-sm uppercase tracking-[0.3em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
              >
                Every website
              </p>

              <h2
                className={`mt-4 text-4xl text-gray-900 sm:text-5xl dark:text-white ${rye.className}`}
              >
                Built to look good everywhere.
              </h2>

            </div>


            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-950">

                <p className={vastShadow.className}>
                  ✓ Mobile responsive
                </p>

              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-950">

                <p className={vastShadow.className}>
                  ✓ Tablet responsive
                </p>

              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-950">

                <p className={vastShadow.className}>
                  ✓ Modern design
                </p>

              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-950">

                <p className={vastShadow.className}>
                  ✓ Contact options
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FINAL CTA
        ===================================================== */}

        <section className="mt-20 overflow-hidden rounded-[2.5rem] bg-gray-900 px-6 py-16 text-center shadow-2xl dark:bg-slate-800">

          <p
            className={`text-sm uppercase tracking-[0.3em] text-amber-400 ${vastShadow.className}`}
          >
            Your next step
          </p>

          <h2
            className={`mx-auto mt-4 max-w-3xl text-4xl text-white sm:text-5xl lg:text-6xl ${rye.className}`}
          >
            Your business is ready for the web.
          </h2>

          <p
            className={`mx-auto mt-6 max-w-xl text-lg text-gray-300 ${vastShadow.className}`}
          >
            Tell me what you have in mind and let&apos;s turn your idea
            into a real website.
          </p>

          <Link
            href="/contact"
            className={`mt-9 inline-block rounded-full bg-amber-400 px-9 py-4 text-lg text-gray-900 shadow-lg transition-all hover:scale-105 hover:bg-amber-300 ${vastShadow.className}`}
          >
            Start your project →
          </Link>

        </section>

      </div>
    </div>
  );
}