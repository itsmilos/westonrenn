
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Support",
  description:
    "Get in touch with Weston Renn's support team for questions about your order, the book, or digital access.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#0b0b0a] text-[#eeeae2]">

      
      <div className="pointer-events-none absolute inset-0 -z-10">

       
        <div className="absolute -top-60 left-[15%] h-[700px] w-[900px] rounded-full bg-[radial-gradient(ellipse,rgba(168,149,119,0.11)_0%,rgba(168,149,119,0.035)_42%,transparent_72%)]" />

       
        <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(238,234,226,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(238,234,226,0.55)_1px,transparent_1px)] [background-size:72px_72px]" />

       
        <div
          className="absolute inset-0 opacity-[0.12] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.32'/%3E%3C/svg%3E\")",
          }}
        />

       
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.38)_100%)]" />

      </div>

      <div className="mx-auto max-w-7xl px-6 pb-28 pt-28 sm:px-10 sm:pt-36 lg:px-16">

       
        <header className="max-w-3xl">

          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-9 bg-[#a89577]/60" />

            <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#a89577]">
              Weston Renn · Support
            </span>
          </div>

          <h1 className="font-serif text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.045em]">
            We're Here
            <br />
            <span className="italic text-[#a89577]">to Help.</span>
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-7 text-[#858078] sm:text-base sm:leading-8">
            Have a question about your order, the book, or your access?
            Send us a message and we'll be glad to help.
          </p>

        </header>

       
        <div className="mt-20 grid gap-16 border-t border-white/[0.09] pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">

          
          <aside className="flex flex-col justify-between">

            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#a89577]">
                Get in touch
              </span>

              <h2 className="mt-6 max-w-sm font-serif text-4xl leading-[1.12] tracking-[-0.03em] text-[#eeeae2] sm:text-5xl">
                Every question deserves an answer.
              </h2>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#858078]">
                Whether you need help with a purchase, have a question about
                an edition, or simply want to reach out, we're listening.
              </p>
            </div>

            <div className="mt-16 border-t border-white/[0.09] pt-8">

              <span className="text-[10px] uppercase tracking-[0.24em] text-[#77736b]">
                Prefer email?
              </span>

              <a
                href="mailto:support@westonrenn.com"
                className="group mt-5 flex w-fit items-center gap-3 text-sm text-[#c9c0b2] transition-colors duration-300 hover:text-[#a89577]"
              >
                <Mail size={16} strokeWidth={1.5} />

                support@westonrenn.com

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>

          </aside>

        
          <div className="relative">

            <div className="border border-white/[0.09] bg-[#10100e]/75 p-7 backdrop-blur-sm sm:p-10 lg:p-12">

              <div className="mb-10">
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#a89577]">
                  Contact form
                </span>

                <h3 className="mt-4 font-serif text-3xl tracking-[-0.025em] text-[#eeeae2]">
                  Send a message.
                </h3>
              </div>

              <ContactForm />

            </div>

          </div>

        </div>

        
        <div className="mt-24 flex items-center justify-between border-t border-white/[0.07] pt-6">

          <span className="text-[9px] uppercase tracking-[0.24em] text-[#625e57]">
            Weston Renn
          </span>

          <span className="text-[9px] uppercase tracking-[0.24em] text-[#625e57]">
            Reality Before The Script
          </span>

        </div>

      </div>
    </main>
  );
}
