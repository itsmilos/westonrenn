
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const links = [
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
];

const bookUrl = "/products/reality-before-the-script";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="relative z-50 bg-[#0b0b0a] px-6 md:px-10 lg:px-16">
      <header className="flex h-24 items-center justify-between">


        <Link href="/" className="group relative z-[60]" onClick={closeMenu}>
          <div className="font-serif text-xl tracking-[0.25em] text-[#eeeae2] transition group-hover:text-white">
            Weston Renn
          </div>

          <div className="mt-1 text-[9px] tracking-[0.42em] text-[#a89577]">
            READ BEFORE THE SCRIPT
          </div>
        </Link>

       
        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.25em] text-white/35 transition hover:text-[#eeeae2]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

      
        <Link
          href={bookUrl}
          className="hidden rounded-full border border-[#c8b89a]/15 bg-white/[0.035] px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-[#eeeae2] backdrop-blur-md transition duration-300 hover:border-[#c8b89a]/40 hover:bg-[#c8b89a]/[0.07] md:block"
        >
          Get The Book
        </Link>

       
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="group relative z-[60] flex h-11 w-11 items-center justify-center border border-[#a89577]/20 bg-[#a89577]/[0.035] transition duration-300 hover:border-[#a89577]/50 hover:bg-[#a89577]/[0.08] md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
                className="text-[#a89577]"
              >
                <X size={20} strokeWidth={1.3} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex w-[18px] flex-col items-end gap-[6px]"
              >
                <span className="h-px w-full bg-[#a89577] transition-all duration-300 group-hover:w-3" />
                <span className="h-px w-3 bg-[#a89577] transition-all duration-300 group-hover:w-full" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </header>

     
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: "-2%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-2%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-y-auto bg-[#0b0b0a] px-8 pb-10 pt-32 sm:px-14"
          >
            
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute -right-40 top-0 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(168,149,119,0.12),transparent_70%)]" />

              <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(238,234,226,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(238,234,226,0.55)_1px,transparent_1px)] [background-size:72px_72px]" />

              <div
                className="absolute inset-0 opacity-[0.12] mix-blend-soft-light"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.32'/%3E%3C/svg%3E\")",
                }}
              />
            </div>

            
            <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-8 flex items-center gap-4"
              >
                <span className="h-px w-8 bg-[#a89577]/60" />

                <span className="text-[10px] uppercase tracking-[0.3em] text-[#a89577]">
                  Navigation
                </span>
              </motion.div>

              <nav className="flex flex-col">
                {links.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + index * 0.09,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="group flex items-center justify-between border-b border-white/[0.09] py-7 sm:py-9"
                    >
                      <span className="font-serif text-4xl tracking-[-0.035em] text-[#eeeae2] transition-colors duration-300 group-hover:text-[#a89577] sm:text-6xl">
                        {link.label}
                      </span>

                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.2}
                        className="text-[#a89577]/60 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a89577]"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="mt-12"
              >
                <Link
                  href={bookUrl}
                  onClick={closeMenu}
                  className="group flex w-full max-w-md items-center justify-between border border-[#a89577]/30 bg-[#a89577]/[0.06] px-7 py-6 text-[10px] uppercase tracking-[0.24em] text-[#eeeae2] transition duration-300 hover:border-[#a89577]/60 hover:bg-[#a89577]/[0.11]"
                >
                  Get The Book

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.3}
                    className="text-[#a89577] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

            
              <div className="mt-auto flex flex-col gap-3 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.28em] text-[#625e57]">
                    Weston Renn
                  </span>

                  <p className="mt-2 font-serif text-sm italic text-[#a89577]/70">
                    Reality Before The Script
                  </p>
                </div>

                <span className="text-[9px] uppercase tracking-[0.22em] text-[#625e57]">
                  © {new Date().getFullYear()} Weston Renn
                </span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
