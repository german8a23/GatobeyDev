import Image from "next/image";
import LogoContact from "../../../public/assets/images/logo-gato-contacto.png"
import LogoWatsApp from "../../../public/assets/images/whatsapp.png"
import { rye, vastShadow } from "../fonts";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-slate-950 dark:to-slate-900">

      {/* HERO */}
      <section className="mx-auto flex min-h-[calc(100vh-200px)] max-w-7xl items-center px-6 py-16">

        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT SIDE */}
          <div className="text-center lg:text-left">

            <p
              className={`mb-5 text-sm uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400 ${vastShadow.className}`}
            >
              Let&apos;s work together
            </p>

            <h1
              className={`text-5xl leading-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-white ${rye.className}`}
            >
              Your business
              <br />
              needs a website.
            </h1>

            <p
              className={`mt-7 max-w-xl text-lg leading-relaxed text-gray-600 sm:text-xl lg:text-2xl dark:text-slate-300 ${vastShadow.className}`}
            >
              I create simple, modern websites designed to make your
              business stand out online.
            </p>

            <p
              className={`mt-5 max-w-lg text-base text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
            >
              Tell me about your business, your idea, or simply what you
              need. We&apos;ll figure out the rest together.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <a
                href="https://wa.me/584120763054?text=Hola%20Gatobey%20Dev,%20estoy%20interesado%20en%20sus%20servicios%20de%20desarrollo%20web."
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-3 rounded-md bg-green-600 px-7 py-4 text-lg text-white shadow-lg transition-all hover:scale-105 hover:bg-green-700 ${vastShadow.className}`}
              >
                <Image
                  src={LogoWatsApp}
                  alt="WhatsApp"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                  priority
                />

                <span>
                  Talk to me on WhatsApp
                </span>
              </a>

              <a


                href="https://mail.google.com/mail/?view=cm&fs=1&to=gatobeydev@gmail.com&Gatobey%20Dev&body=Hello%20Gatobey%20Dev,%0A%0AName:%0AEmail:%0ACompany%20or%20Business:%0A%0AI%20am%20interested%20in%20your%20web%20development%20services.%0A%0AMy%20project%20details:%0A"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-3 rounded-md border-2 border-gray-300 bg-white px-7 py-4 text-lg text-gray-800 shadow-sm transition-all hover:border-gray-500 hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800 ${vastShadow.className}`}
              >
                <span>✉</span>
                <span>Send me an email</span>
              </a>

            </div>

            <p
              className={`mt-5 text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
            >
              No complicated process. Just start with a message.
            </p>

          </div>


          {/* RIGHT SIDE - IMAGE */}
          <div className="relative flex justify-center lg:justify-end">

            <div className="relative">

              {/* Decorative background */}
              <div className="absolute -inset-4 rounded-[3rem] bg-amber-100 rotate-3 dark:bg-slate-800" />

              {/* Image container */}
              <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-200 shadow-2xl dark:bg-slate-800">

                <Image
                  src={LogoContact}
                  alt="Web designer"
                  width={600}
                  height={700}
                  className="h-auto w-[320px] object-cover sm:w-[400px] lg:w-[480px]"
                  priority
                />

              </div>

              {/* Small floating message */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white px-5 py-4 shadow-xl dark:bg-slate-900">

                <p
                  className={`text-sm text-gray-500 dark:text-slate-400 ${vastShadow.className}`}
                >
                  Ready to build?
                </p>

                <p
                  className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
                >
                  Let&apos;s talk.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* BOTTOM MESSAGE */}
      <section className="border-t border-gray-200 bg-gray-100 dark:border-slate-800 dark:bg-slate-950">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="grid gap-8 text-center sm:grid-cols-3">

            <div>
              <p
                className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
              >
                Tell me your idea
              </p>

              <p
                className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
              >
                Tell me what your business needs.
              </p>
            </div>

            <div>
              <p
                className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
              >
                We discuss the project
              </p>

              <p
                className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
              >
                We define the website you need.
              </p>
            </div>

            <div>
              <p
                className={`text-lg text-gray-900 dark:text-white ${rye.className}`}
              >
                Get online
              </p>

              <p
                className={`mt-2 text-sm text-gray-600 dark:text-slate-400 ${vastShadow.className}`}
              >
                Turn your idea into a real website.
              </p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}