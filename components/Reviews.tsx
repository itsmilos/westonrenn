"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Plus } from "lucide-react";

const reviews = [
  { id: 1, image: "/review1.webp", featured: true },
  { id: 2, image: "/review2.webp" },
  { id: 3, image: "/review3.webp" },
  { id: 4, image: "/review4.webp" },
  { id: 5, image: "/review5.webp" },
];

export default function Reviews() {
  const [activeReview, setActiveReview] = useState<number | null>(null);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#eeeae2] text-[#0b0b0a]"
    >
    
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-180px] top-[10%] h-[500px] w-[500px] rounded-full bg-[#a89577]/[0.10] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36">

     
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#a89577]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#81796d]">
                Reader&apos;s voices
              </span>
            </div>

            <h2 className="max-w-xl font-serif text-[44px] leading-[0.94] tracking-[-0.045em] sm:text-[56px] lg:text-[70px]">
              They read
              <br />
              <span className="text-[#a89577]">between</span>
              <br />
              the lines.
            </h2>
          </div>

          <div className="max-w-lg lg:pb-2">
            <p className="text-[14px] leading-[1.9] text-[#625e57] sm:text-[15px]">
              Reality Before the Script was written to leave a question behind
              long after the final page.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a89577]" />

              <span className="text-[9px] uppercase tracking-[0.25em] text-[#817b72]">
                Real words. Real readers.
              </span>
            </div>
          </div>
        </div>

       
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="border-y border-[#0b0b0a]/10 py-10 sm:py-14 lg:py-16"
        >
          <div className="mb-9 flex items-center justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#91897d]">
                The reader&apos;s perspective
              </p>

              <h3 className="mt-2 font-serif text-2xl tracking-tight text-[#24221d] sm:text-3xl">
                In their own words.
              </h3>
            </div>

            <span className="font-serif text-sm text-[#a89577]">
              01 — 05
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">

      
            <motion.button
              type="button"
              onClick={() => setActiveReview(1)}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden border border-[#a89577]/25 bg-white/60 p-3 text-left md:col-span-7"
            >
              <div className="relative overflow-hidden bg-[#e5e0d6]">
                <Image
                  src={reviews[0].image}
                  alt="Reader review 1"
                  width={1200}
                  height={900}
                  className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                  priority
                />

                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.03]" />
              </div>

              <div className="flex items-center justify-between px-2 pb-1 pt-4">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#81796d]">
                  Reader impression
                </span>

                <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#a89577]">
                  View review
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </motion.button>

  
            <div className="grid grid-cols-2 gap-4 md:col-span-5 md:gap-5">
              {reviews.slice(1).map((review, index) => (
                <motion.button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveReview(review.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col overflow-hidden border border-[#a89577]/20 bg-white/60 p-2 text-left sm:p-3"
                >
                  <div className="relative w-full overflow-hidden bg-[#e5e0d6]">
                    <Image
                      src={review.image}
                      alt={`Reader review ${review.id}`}
                      width={800}
                      height={900}
                      className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.03]" />
                  </div>

                  <div className="flex items-center justify-between px-1 pt-3">
                    <span className="font-serif text-sm text-[#a89577]">
                      0{review.id}
                    </span>

                    <Plus
                      size={14}
                      strokeWidth={1}
                      className="text-[#a89577] transition-transform duration-300 group-hover:rotate-90"
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>


        <div className="flex flex-col gap-6 pt-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[8px] uppercase tracking-[0.35em] text-[#91897d]">
              After the final page
            </p>

            <p className="max-w-xl font-serif text-[24px] leading-[1.2] text-[#24221d] sm:text-[29px]">
              Some books end when you close them.
              <br />
              <span className="text-[#a89577]">
                This one might not.
              </span>
            </p>
          </div>

          <motion.div
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0b0b0a]/15 text-[#a89577]"
          >
            <ArrowUpRight size={17} strokeWidth={1} />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeReview !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReview(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0b0a]/90 p-5 backdrop-blur-md sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-4xl items-center justify-center"
            >
              <Image
                src={reviews[activeReview - 1].image}
                alt={`Reader review ${activeReview}`}
                width={1400}
                height={1400}
                className="max-h-[85vh] w-auto max-w-full object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setActiveReview(null)}
                aria-label="Close review"
                className="absolute -right-2 -top-12 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:-right-12 sm:top-0"
              >
                <X size={18} />
              </button>

              <span className="absolute -bottom-9 left-0 text-[9px] uppercase tracking-[0.3em] text-white/50">
                Reader review — 0{activeReview} / 05
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
