import Image from "next/image";
import Link from "next/link";
import LogoGatoMission from "../../../public/assets/images/logo-mission.png";
import { rye, vastShadow } from "../fonts";

export default function MissionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white px-6 py-16 dark:from-slate-950 dark:to-slate-900">

      <div className="mx-auto max-w-7xl">

        {/* MAIN SECTION */}
        <section className="grid items-center text-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

          {/* LEFT - MISSION */}
          <div>

            <p
              className={`mb-5 text-sm uppercase tracking-[0.3em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
            >
              The Gatobey Dev mission
            </p>

            <h1
              className={`max-w-3xl text-5xl leading-[1.05] text-gray-900 sm:text-6xl lg:text-7xl dark:text-white ${rye.className}`}
            >
              Make the web
              <br />
              work for
              <br />
              <span className="text-amber-700 dark:text-amber-400">
                your business.
              </span>
            </h1>

            <p
              className={`mt-8 max-w-2xl text-xl leading-relaxed text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
            >
              My mission is simple: help businesses turn their ideas into
              websites that look professional, communicate clearly and make
              them easier to discover online.
            </p>

            <p
              className={`mt-5 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
            >
              A website should not be created just because every business
              “needs one”. It should have a purpose. It should tell people
              who you are, what you offer and why they should pay attention.
            </p>


            {/* MISSION PRINCIPLES */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md dark:border-slate-800 dark:bg-slate-900">
                <span
                  className={`text-2xl text-amber-700 dark:text-amber-400 ${rye.className}`}
                >
                  01
                </span>

                <h2
                  className={`mt-3 text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Clarity
                </h2>

                <p
                  className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Make your business easy to understand.
                </p>
              </div>


              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md dark:border-slate-800 dark:bg-slate-900">
                <span
                  className={`text-2xl text-amber-700 dark:text-amber-400 ${rye.className}`}
                >
                  02
                </span>

                <h2
                  className={`mt-3 text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Presence
                </h2>

                <p
                  className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Give your business a place to stand online.
                </p>
              </div>


              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md dark:border-slate-800 dark:bg-slate-900">
                <span
                  className={`text-2xl text-amber-700 dark:text-amber-400 ${rye.className}`}
                >
                  03
                </span>

                <h2
                  className={`mt-3 text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Impact
                </h2>

                <p
                  className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Create something people remember.
                </p>
              </div>

            </div>


            {/* CTA */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/contact"
                className={`rounded-full bg-gray-900 px-8 py-4 text-center text-lg text-white shadow-lg transition-all hover:scale-105 hover:bg-gray-700 dark:bg-amber-400 dark:text-gray-900 dark:hover:bg-amber-300 ${vastShadow.className}`}
              >
                Start your website →
              </Link>

            </div>

          </div>


          {/* RIGHT - IMAGE */}
          <div className="relative flex justify-center lg:justify-end">

            {/* Decorative circle */}
            <div className="absolute right-0 top-8 h-[380px] w-[380px] rounded-full bg-amber-100 sm:h-[480px] sm:w-[480px] dark:bg-slate-800" />

            {/* Rotated frame */}
            <div className="absolute -right-3 top-0 h-full w-[85%] rotate-3 rounded-[3rem] border-2 border-gray-300 dark:border-slate-700" />

            {/* Main image */}
            <div className="relative z-10 overflow-hidden rounded-[3rem] bg-white p-6 shadow-2xl dark:bg-slate-900">

              <Image
                src={LogoGatoMission}
                alt="TocheDev"
                width={500}
                height={500}
                priority
                className="h-auto w-[290px] object-contain sm:w-[400px] lg:w-[460px]"
              />

            </div>


            {/* Floating mission card */}
            <div className="absolute -bottom-7 left-2 z-20 max-w-[230px] rounded-2xl bg-gray-900 px-6 py-5 shadow-2xl dark:bg-slate-800">

              <p
                className={`text-sm text-gray-300 ${vastShadow.className}`}
              >
                Our philosophy
              </p>

              <p
                className={`mt-1 text-xl leading-tight text-white ${rye.className}`}
              >
                Small business.
                <br />
                Big presence.
              </p>

            </div>

          </div>

        </section>


        {/* BIG STATEMENT */}
        <section className="mt-10 border-y border-gray-200 py-16 text-center dark:border-slate-800">

          <p
            className={`mx-auto max-w-4xl text-4xl leading-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white ${rye.className}`}
          >
            We don&apos;t just build pages.
            <br />

            <span className="text-amber-700 dark:text-amber-400">
              We build your digital presence.
            </span>
          </p>

          <p
            className={`mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
          >
            Because your business deserves more than a link.
            It deserves a place people remember.
          </p>

        </section>

      </div>
    </div>
  );
}