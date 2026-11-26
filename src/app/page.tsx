
import Image from "next/image";
import Link from "next/link";
import LogoGatoPresentacion from "../../public/assets/images/logo-gato-presentacion.png";
import { rye as RyeStyle, vastShadow } from "./fonts";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">

      {/* HERO */}
      <section className="px-6 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center text-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

            {/* LEFT SIDE */}
            <div>

              {/* INTRO */}
              <div className="mb-10">
                <p
                  className={`mb-4 text-sm uppercase tracking-[0.3em] text-amber-600 ${vastShadow.className}`}
                >
                  Gatobey Dev - Web Design & Development for Small Businesses
                  {/* Where technology meets design. */}
                </p>
                <p
                  className={`mb-4 text-sm uppercase tracking-[0.3em] text-gray-900 ${vastShadow.className}`}
                >
                  We create digital experiences where code, design, and artificial intelligence work together to transform ideas into reality.
                </p>

                <h1
                  className={`max-w-2xl text-5xl leading-[1.05] text-gray-900 sm:text-6xl lg:text-7xl ${RyeStyle.className}`}
                >
                  Your business
                  <br />
                  deserves a
                  <br />
                  <span className="text-amber-500">
                    great website.
                  </span>
                </h1>

                <p
                  className={`mt-7 max-w-xl text-lg leading-relaxed text-gray-600 sm:text-xl ${vastShadow.className}`}
                >
                  Simple, modern and professional websites created
                  for small businesses, entrepreneurs and people
                  who want to build a strong online presence.
                </p>
              </div>

              {/* BUTTONS */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  href="/contact"
                  className={`rounded-full bg-gray-900 px-8 py-4 text-center text-lg text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 ${RyeStyle.className}`}
                >
                  Start Your Website →
                </Link>

                <Link
                  href="/services"
                  className={`rounded-full border-2 border-gray-900 bg-white px-8 py-4 text-center text-lg text-gray-900 transition-all duration-300 hover:bg-amber-400 ${RyeStyle.className}`}
                >
                  View Services
                </Link>

              </div>

            </div>


            {/* RIGHT SIDE — CAT + CARDS */}
            <div className="relative min-h-[250px]">
              {/* CAT */}
              <div className="absolute right-0 top-1/2 z-10 -translate-y-1/2">

                <div className="relative overflow-hidden border-4 bg-amber-400 p-5 shadow-[12px_12px_0px_#111827] sm:p-7">

                  <div className="rounded-[2.5rem] bg-white p-5 sm:p-7">

                    <Image
                      src={LogoGatoPresentacion}
                      alt="TocheDev cat"
                      width={520}
                      height={520}
                      priority
                      className="h-auto w-[250px] object-contain sm:w-[330px] lg:w-[390px]"
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* SERVICES SECTION */}
      <section className="bg-gray-900 px-6 py-16 md:py-24">

        <div className="mx-auto max-w-6xl">

          <h2
            className={`text-center text-4xl text-white md:text-5xl ${RyeStyle.className}`}
          >
            What can I build for you?
          </h2>

          <p
            className={`mx-auto mt-5 max-w-2xl text-center text-gray-300 ${vastShadow.className}`}
          >
            From simple business websites to focused landing pages,
            each project is designed around what your business needs.
          </p>


          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">

            {/* SERVICE 1 */}
            <div className="rounded-2xl border-2 border-amber-400 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <p className={`mb-4 text-4xl ${RyeStyle.className}`}>
                🏪
              </p>

              <h3
                className={`mb-3 text-2xl font-bold text-gray-900 ${RyeStyle.className}`}
              >
                Business Website
              </h3>

              <p
                className={`leading-relaxed text-gray-700 ${vastShadow.className}`}
              >
                A website to show who you are, what you do,
                your services, products and contact information.
              </p>

            </div>


            {/* SERVICE 2 */}
            <div className="rounded-2xl border-2 border-amber-400 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <p className={`mb-4 text-4xl ${RyeStyle.className}`}>
                📋
              </p>

              <h3
                className={`mb-3 text-2xl font-bold text-gray-900 ${RyeStyle.className}`}
              >
                Landing Page
              </h3>

              <p
                className={`leading-relaxed text-gray-700 ${vastShadow.className}`}
              >
                A page focused on presenting a product,
                service, business or promotion in a clear
                and attractive way.
              </p>

            </div>


            {/* SERVICE 3 */}
            <div className="rounded-2xl border-2 border-amber-400 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <p className={`mb-4 text-4xl ${RyeStyle.className}`}>
                📱
              </p>

              <h3
                className={`mb-3 text-2xl font-bold text-gray-900 ${RyeStyle.className}`}
              >
                Responsive Design
              </h3>

              <p
                className={`leading-relaxed text-gray-700 ${vastShadow.className}`}
              >
                An experience adapted so your website looks
                great on computers, tablets and phones.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* PROCESS SECTION */}
      <section className="bg-white px-6 py-16 md:py-24">

        <div className="mx-auto max-w-6xl">

          <h2
            className={`mb-16 text-center text-4xl font-black text-gray-900 md:text-5xl ${RyeStyle.className}`}
          >
            How it works
          </h2>


          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {/* STEP 1 */}
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-amber-400">

                <span className={`text-2xl ${RyeStyle.className}`}>
                  1
                </span>

              </div>

              <h3
                className={`mb-3 text-2xl font-bold ${RyeStyle.className}`}
              >
                Let&apos;s Talk
              </h3>

              <p
                className={`text-gray-600 ${vastShadow.className}`}
              >
                Tell me what you need and what you want to
                achieve with your website.
              </p>

            </div>


            {/* STEP 2 */}
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-amber-400">

                <span className={`text-2xl ${RyeStyle.className}`}>
                  2
                </span>

              </div>

              <h3
                className={`mb-3 text-2xl font-bold ${RyeStyle.className}`}
              >
                We Design
              </h3>

              <p
                className={`text-gray-600 ${vastShadow.className}`}
              >
                I prepare the structure and design of the
                website according to your business and content.
              </p>

            </div>


            {/* STEP 3 */}
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-amber-400">

                <span className={`text-2xl ${RyeStyle.className}`}>
                  3
                </span>

              </div>

              <h3
                className={`mb-3 text-2xl font-bold ${RyeStyle.className}`}
              >
                Go Online
              </h3>

              <p
                className={`text-gray-600 ${vastShadow.className}`}
              >
                Once finished, you will have your website
                ready to share with your customers.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-amber-300 to-amber-400 px-6 py-16 md:py-24">

        <div className="mx-auto max-w-4xl text-center">

          <h2
            className={`mb-6 text-4xl font-black text-gray-900 md:text-5xl ${RyeStyle.className}`}
          >
            Have a business?
          </h2>

          <p
            className={`mb-8 text-xl text-gray-800 ${vastShadow.className}`}
          >
            Let&apos;s create a simple, professional website
            designed to help your customers find you online.
          </p>

          <Link
            href="/contact"
            className={`inline-block rounded-lg border-3 border-gray-900 bg-gray-900 px-10 py-4 text-lg font-bold text-amber-300 transition-all duration-300 hover:scale-110 hover:shadow-2xl ${RyeStyle.className}`}
          >
            Let&apos;s Talk About Your Website
          </Link>

        </div>

      </section>

    </div>
  );
}
