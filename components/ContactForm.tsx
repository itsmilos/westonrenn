"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again."
      );
    }
  }

  const inputClass =
    "w-full border-b border-white/[0.12] bg-transparent px-0 py-4 text-[13px] text-[#eeeae2] outline-none transition-colors duration-300 placeholder:text-[#625e57] focus:border-[#a89577]";

  const labelClass =
    "mb-1 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#8c857a]";

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="flex min-h-[390px] flex-col items-center justify-center text-center"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#a89577]/30 text-[#a89577]">
            <Check size={23} strokeWidth={1.5} />
          </div>

          <span className="mt-8 text-[10px] uppercase tracking-[0.28em] text-[#a89577]">
            Message sent
          </span>

          <h3 className="mt-4 font-serif text-4xl tracking-[-0.025em] text-[#eeeae2]">
            Thank you.
          </h3>

          <p className="mt-5 max-w-sm text-sm leading-7 text-[#858078]">
            Your message has been sent successfully. We appreciate you
            reaching out.
          </p>

          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="group mt-9 flex items-center gap-2 border-b border-[#a89577]/40 pb-2 text-[10px] uppercase tracking-[0.2em] text-[#c2b39a] transition-colors hover:text-[#eeeae2]"
          >
            Send another message
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <div>
            <label htmlFor="name" className={labelClass}>
              Your name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              maxLength={100}
              autoComplete="name"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              maxLength={254}
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="subject" className={labelClass}>
              Subject
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="What can we help you with?"
              maxLength={200}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Your message
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Write your message here..."
              rows={5}
              maxLength={5000}
              required
              className={`${inputClass} min-h-[130px] resize-y leading-7`}
            />
          </div>

          <AnimatePresence>
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-start gap-3 border border-red-400/20 bg-red-400/[0.04] p-4 text-xs leading-6 text-red-300"
                role="alert"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={status === "sending"}
            className="group flex w-full items-center justify-center gap-3 bg-[#a89577] px-7 py-[18px] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0b0b0a] transition-all duration-300 hover:bg-[#c0ad8d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <LoaderCircle size={15} className="animate-spin" />
                Sending message
              </>
            ) : (
              <>
                Send message
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>

          <p className="text-center text-[10px] leading-6 text-[#625e57]">
            Your information will only be used to respond to your inquiry.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}