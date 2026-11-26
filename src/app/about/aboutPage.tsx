import Image from "next/image";
import Link from "next/link";
import LogoGatoAbout from "../../../public/assets/images/logo-gato-about.png";
import { rye, vastShadow } from "../fonts";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white px-6 py-16 dark:from-slate-950 dark:to-slate-900">

      <div className="mx-auto max-w-6xl">

        {/* MAIN PRESENTATION */}
        <section className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* IMAGE - LEFT */}
          <div className="relative flex justify-center lg:justify-start">

            {/* Decorative shape */}
            <div className="absolute -left-4 -top-4 h-full w-full max-w-[440px] rounded-[3rem] border-2 border-amber-200 dark:border-slate-700" />

            <div className="relative">

              {/* Image background */}
              <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[3rem] bg-gray-200 dark:bg-slate-800" />

              <div className="relative overflow-hidden rounded-[3rem] bg-white p-5 shadow-2xl dark:bg-slate-900">

                <Image
                  src={LogoGatoAbout}
                  alt="TocheDev"
                  width={450}
                  height={450}
                  priority
                  className="h-auto w-[280px] object-contain sm:w-[360px] lg:w-[430px]"
                />

              </div>

              {/* Floating label */}
              <div className="absolute -bottom-7 -left-5 rounded-2xl bg-gray-900 px-6 py-4 shadow-xl dark:bg-slate-800">

                <p
                  className={`text-sm text-gray-300 ${vastShadow.className}`}
                >
                  Building ideas
                </p>

                <p
                  className={`text-xl text-white ${rye.className}`}
                >
                  For the web.
                </p>

              </div>

            </div>

          </div>


          {/* INFORMATION - RIGHT */}
          <div className="text-center lg:text-left">

            <p
              className={`mb-5 text-sm uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
            >
              About Gatobey Dev
            </p>

            <h1
              className={`text-5xl leading-tight text-gray-900 sm:text-6xl dark:text-white ${rye.className}`}
            >
              Your idea.
              <br />
              Your business.
              <br />
              Your website.
            </h1>

            <p
              className={`mt-7 text-xl leading-relaxed text-gray-700 dark:text-slate-300 ${vastShadow.className}`}
            >
              I create websites for businesses and people who want to
              establish a stronger presence online.
            </p>

            <p
              className={`mt-5 text-base leading-relaxed text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
            >
              The goal is simple: take your idea and turn it into a website
              that looks professional, communicates what you offer and gives
              your business a place to be found online.
            </p>


            {/* DIVIDER */}
            <div className="my-8 h-px w-full bg-gray-200 dark:bg-slate-800" />


            {/* VALUES */}
            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">

              <div>
                <p
                  className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Simple
                </p>

                <p
                  className={`mt-1 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Clear and easy to use.
                </p>
              </div>

              <div>
                <p
                  className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Personal
                </p>

                <p
                  className={`mt-1 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Built around your business.
                </p>
              </div>

              <div>
                <p
                  className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Memorable
                </p>

                <p
                  className={`mt-1 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Designed to stand out.
                </p>
              </div>

            </div>


            {/* CTA */}
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">

              <Link
                href="/contact"
                className={`rounded-full bg-gray-900 px-8 py-4 text-lg text-white shadow-lg transition-all hover:scale-105 hover:bg-gray-700 dark:bg-amber-400 dark:text-gray-900 dark:hover:bg-amber-300 ${vastShadow.className}`}
              >
                Let&apos;s build something →
              </Link>

              <p
                className={`text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
              >
                Have an idea? Let&apos;s talk.
              </p>

            </div>

          </div>

        </section>


        {/* BOTTOM STATEMENT */}
        <section className="mt-2 border-t border-gray-200 pt-12 text-center dark:border-slate-800">

          <p
            className={`mx-auto max-w-3xl text-3xl leading-relaxed text-gray-900 sm:text-4xl dark:text-white ${rye.className}`}
          >
            A website should not just exist.
            <br />
            <span className="text-amber-700 dark:text-amber-400">
              It should make your business stand out.
            </span>
          </p>

        </section>

      </div>
    </div>
  );
}