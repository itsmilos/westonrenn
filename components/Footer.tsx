
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MoveUp,
  X,
  Shield,
  FileText,
} from "lucide-react";

const footerLinks = [
  { label: "The Book", href: "/#truth" },
  { label: "Chapters", href: "/#chapters" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About Weston", href: "/#about" },
];

type LegalModalType = "privacy" | "terms" | null;

function LegalModal({
  type,
  onClose,
}: {
  type: Exclude<LegalModalType, null>;
  onClose: () => void;
}) {
  const isPrivacy = type === "privacy";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm sm:px-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="relative flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#a89577]/20 bg-[#0e0e0c] shadow-2xl"
      >
        {/* Background texture */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(168,149,119,0.09),transparent_70%)]" />

          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(238,234,226,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(238,234,226,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />
        </div>

        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-white/[0.08] px-6 py-6 sm:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#a89577]/20 text-[#a89577]">
              {isPrivacy ? (
                <Shield size={16} strokeWidth={1.3} />
              ) : (
                <FileText size={16} strokeWidth={1.3} />
              )}
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#a89577]">
                Weston Renn
              </p>

              <h2
                id="legal-modal-title"
                className="mt-1 font-serif text-xl text-[#eeeae2] sm:text-2xl"
              >
                {isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center border border-white/[0.08] text-[#858078] transition-colors hover:border-[#a89577]/40 hover:text-[#a89577]"
          >
            <X size={17} strokeWidth={1.4} />
          </button>
        </div>

        {/* Content */}
        <div className="relative overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <div className="mb-8">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#68645d]">
              Last updated: December 25, 2026
            </p>

            <p className="mt-5 text-sm leading-7 text-[#858078]">
              {isPrivacy
                ? "Your privacy matters. This policy explains what information may be collected when you visit the Weston Renn website, how it is used, and how it is handled."
                : "By accessing this website or purchasing a product, you agree to the following terms and conditions. Please read them carefully before using the website."}
            </p>
          </div>

          {isPrivacy ? (
            <div className="space-y-8">
              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  01. Information We Collect
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  When you contact us through the website, we may collect
                  information you voluntarily provide, including your name,
                  email address, subject, and message.
                </p>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  When you purchase a product, payment and transaction
                  information may be collected and processed by the
                  third-party checkout provider. We do not directly collect
                  or store your full payment card details through this
                  website.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  02. How We Use Your Information
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Information submitted through our contact form is used to
                  respond to inquiries, provide customer support, and address
                  questions related to purchases or products.
                </p>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  We do not use contact form information for unrelated
                  marketing communications.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  03. Third-Party Services
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  We use third-party services to support website operations,
                  email delivery, and payment processing. These providers may
                  process relevant information according to their own
                  privacy policies and terms.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  04. Data Retention
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Personal information is retained only for as long as
                  reasonably necessary to respond to inquiries, provide
                  support, maintain relevant transaction records, and meet
                  applicable legal obligations.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  05. Your Rights
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Depending on your location and applicable privacy laws, you
                  may have rights to request access to, correction of, or
                  deletion of your personal information.
                </p>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  For privacy-related questions or requests, contact us at:
                </p>

                <a
                  href="mailto:support@westonrenn.com"
                  className="mt-3 inline-block text-[13px] text-[#a89577] transition-colors hover:text-[#c8b89a]"
                >
                  support@westonrenn.com
                </a>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  06. Policy Updates
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  This Privacy Policy may be updated periodically to reflect
                  changes in our practices or applicable requirements. Any
                  updates will be published on this page.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-8">
              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  01. Acceptance of Terms
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  By accessing or using this website, you agree to comply
                  with these Terms & Conditions. If you do not agree with
                  these terms, please discontinue use of the website.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  02. Products & Purchases
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  This website offers access to digital products and editions
                  of Reality Before The Script. Product descriptions,
                  available editions, and prices are presented on the
                  relevant product and checkout pages.
                </p>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Purchases are processed through a third-party checkout
                  provider. Payment methods, transaction processing, and
                  applicable purchase conditions are subject to the
                  provider's terms.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  03. Digital Products & Usage
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Purchased digital products are intended for personal use
                  unless otherwise expressly stated. You may not reproduce,
                  redistribute, resell, publicly share, or commercially
                  exploit purchased materials without prior written
                  permission.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  04. Intellectual Property
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  All original content on this website, including written
                  materials, book content, branding, graphics, and design
                  elements, is protected by applicable intellectual property
                  laws.
                </p>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  No ownership rights are transferred through the purchase
                  of a digital product.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  05. Refunds & Cancellations
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  Refund requests and purchase-related issues should be
                  submitted through our support contact. Refund eligibility
                  is subject to the applicable purchase terms, checkout
                  provider policies, and mandatory consumer protection laws.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  06. Website Availability
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  We aim to keep the website accessible and functioning
                  properly, but we do not guarantee uninterrupted
                  availability. Features and content may be modified or
                  temporarily unavailable.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  07. Limitation of Liability
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  To the extent permitted by applicable law, we are not
                  responsible for indirect or consequential losses arising
                  from the use of this website or temporary service
                  interruptions. Nothing in these terms excludes rights or
                  liabilities that cannot legally be excluded.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  08. Changes to These Terms
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  These terms may be updated from time to time. The latest
                  version will always be published on this website.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-xl text-[#eeeae2]">
                  09. Contact
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#858078]">
                  If you have questions about these terms, please contact:
                </p>

                <a
                  href="mailto:support@westonrenn.com"
                  className="mt-3 inline-block text-[13px] text-[#a89577] transition-colors hover:text-[#c8b89a]"
                >
                  support@westonrenn.com
                </a>
              </section>
            </div>
          )}
        </div>


        <div className="relative flex items-center justify-between border-t border-white/[0.08] px-6 py-5 sm:px-10">
          <span className="text-[8px] uppercase tracking-[0.25em] text-[#57544f]">
            Weston Renn
          </span>

          <button
            type="button"
            onClick={onClose}
            className="text-[9px] uppercase tracking-[0.22em] text-[#a89577] transition-colors hover:text-[#eeeae2]"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Footer() {
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!activeModal) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModal]);

  return (
    <footer className="relative overflow-hidden bg-[#0b0b0a] text-[#eeeae2]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-250px] h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-[#a89577]/[0.035] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="grid gap-14 border-b border-white/[0.08] py-16 sm:py-20 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr] lg:gap-12 lg:py-24">
  
          <div>
            <div className="mb-6">
              <p className="font-serif text-[30px] tracking-[-0.04em]">
                Weston Renn
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.35em] text-[#706c65]">
                Author · Reality Before The Script
              </p>
            </div>

            <p className="max-w-sm text-[13px] leading-[1.85] text-[#77736b]">
              A book about perception, influence, belief, consciousness, and
              the invisible structures shaping the reality we experience.
            </p>
          </div>

          <div>
            <p className="mb-6 text-[8px] uppercase tracking-[0.35em] text-[#a89577]">
              Explore
            </p>

            <nav className="flex flex-col gap-4">
              {footerLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-2 text-[12px] text-[#858078] transition-colors hover:text-[#eeeae2]"
                >
                  <span>{link.label}</span>

                  <ArrowUpRight
                    size={11}
                    strokeWidth={1}
                    className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                </motion.a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-6 text-[8px] uppercase tracking-[0.35em] text-[#a89577]">
              Support
            </p>

            <p className="mb-5 max-w-[190px] text-[12px] leading-[1.8] text-[#77736b]">
              Questions about your purchase or need assistance?
            </p>

            <motion.a
              href="/contact"
              whileHover={{ x: 4 }}
              className="group inline-flex items-center gap-2 text-[12px] text-[#d8d1c4] transition-colors hover:text-[#a89577]"
            >
              <Mail size={13} strokeWidth={1.2} />

              Contact Support

              <ArrowUpRight
                size={11}
                strokeWidth={1}
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </motion.a>

            <a
              href="mailto:support@westonrenn.com"
              className="mt-4 block text-[10px] text-[#68645d] transition-colors hover:text-[#a89577]"
            >
              support@westonrenn.com
            </a>
          </div>

          <div>
            <p className="mb-6 text-[8px] uppercase tracking-[0.35em] text-[#a89577]">
              The Book
            </p>

            <p className="font-serif text-[21px] leading-[1.1] text-[#d8d1c4]">
              Reality
              <br />
              Before The Script
            </p>

            <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-[#68645d]">
              Weston Renn
            </p>

            <a
              href="/#truth"
              className="mt-7 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.28em] text-[#a89577] transition-colors hover:text-[#c8b89a]"
            >
              Get the book
              <ArrowUpRight size={12} strokeWidth={1.2} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:gap-2">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <span className="text-[8px] uppercase tracking-[0.28em] text-[#57544f]">
                © {new Date().getFullYear()} Weston Renn
              </span>

              <span className="hidden h-3 w-px bg-white/[0.08] sm:block" />

              <span className="text-[8px] uppercase tracking-[0.28em] text-[#57544f]">
                All rights reserved
              </span>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActiveModal("privacy")}
                className="text-[8px] uppercase tracking-[0.2em] text-[#68645d] transition-colors hover:text-[#a89577]"
              >
                Privacy Policy
              </button>

              <span className="h-3 w-px bg-white/[0.08]" />

              <button
                type="button"
                onClick={() => setActiveModal("terms")}
                className="text-[8px] uppercase tracking-[0.2em] text-[#68645d] transition-colors hover:text-[#a89577]"
              >
                Terms & Conditions
              </button>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 self-start text-[8px] uppercase tracking-[0.3em] text-[#68645d] transition-colors hover:text-[#a89577] sm:self-auto"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center border border-white/[0.08] transition-colors group-hover:border-[#a89577]/40">
              <MoveUp
                size={12}
                strokeWidth={1}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </span>
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[-30px] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[100px] leading-none tracking-[-0.08em] text-white/[0.018] sm:text-[180px] lg:text-[260px]">
        REALITY
      </div>

      <AnimatePresence>
        {activeModal && (
          <LegalModal
            key={activeModal}
            type={activeModal}
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>
    </footer>
  );
}
