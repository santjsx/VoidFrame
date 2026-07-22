"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);
  const isReduced = useReducedMotion();
  const cta = pageContent.cta;

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useGSAP(
    () => {
      if (isReduced) return;

      // Pin briefly on entry (Peak-End rule weight)
      const pinTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=40%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      });

      // Stagger animate form elements in on enter
      gsap.fromTo(
        [".cta-header", ".cta-input-group", ".cta-submit-btn"],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );

      return () => {
        pinTrigger.kill();
      };
    },
    { scope: containerRef, dependencies: [isReduced] }
  );

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReduced) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isReduced || !submitBtnRef.current) return;
    const btn = submitBtnRef.current;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.22,
      y: y * 0.22,
      scale: 1.01,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonMouseLeave = () => {
    if (isReduced || !submitBtnRef.current) return;
    gsap.to(submitBtnRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.4)",
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit form.");
      }

      setStatus("success");
      formRef.current?.reset();
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="scroll-section relative flex w-full flex-col justify-center bg-gradient-to-t from-ink-950 to-violet-950/20 px-6 py-24 sm:px-12 md:px-24"
    >
      <div className="mx-auto w-full max-w-4xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left Column: text content */}
          <div className="cta-header flex flex-col justify-center">
            <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
              {cta.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-fog-100 sm:text-5xl">
              {cta.headline}
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed text-slate-400">
              {cta.body}
            </p>
          </div>

          {/* Right Column: Interactive Form */}
          <div
            onMouseMove={handleCardMouseMove}
            className="glow-border spotlight-card rounded-2xl p-6 sm:p-8 bg-ink-950/40"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-signal-teal" />
                <h3 className="mt-6 font-display text-2xl font-bold text-fog-100">Message Received</h3>
                <p className="mt-4 font-body text-sm text-slate-400 max-w-xs leading-relaxed">
                  Thanks for reaching out. We've received your inquiry and will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-sans text-xs font-semibold text-signal-teal border border-signal-teal/30 rounded-full px-5 py-2.5 hover:bg-signal-teal/10 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="cta-input-group flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    className="w-full rounded-lg border border-slate-400/10 bg-ink-950/50 px-4 py-3 font-body text-sm text-fog-100 placeholder-slate-400/30 outline-none transition-all duration-300 focus:border-signal-teal/50 focus:bg-ink-950"
                    placeholder="Jane Doe"
                  />
                </div>

                {/* Email */}
                <div className="cta-input-group flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="w-full rounded-lg border border-slate-400/10 bg-ink-950/50 px-4 py-3 font-body text-sm text-fog-100 placeholder-slate-400/30 outline-none transition-all duration-300 focus:border-signal-teal/50 focus:bg-ink-950"
                    placeholder="jane@example.com"
                  />
                </div>

                {/* Message */}
                <div className="cta-input-group flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={4}
                    className="w-full rounded-lg border border-slate-400/10 bg-ink-950/50 px-4 py-3 font-body text-sm text-fog-100 placeholder-slate-400/30 outline-none transition-all duration-300 focus:border-signal-teal/50 focus:bg-ink-950 resize-none"
                    placeholder="Briefly describe your project, timeline, or design goals..."
                  />
                </div>

                {/* Error Banner */}
                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-xs text-red-400">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  ref={submitBtnRef}
                  type="submit"
                  disabled={status === "loading"}
                  onMouseMove={handleButtonMouseMove}
                  onMouseLeave={handleButtonMouseLeave}
                  className="cta-submit-btn group w-full flex items-center justify-center gap-2 rounded-lg bg-ember-gold px-6 py-4 font-sans text-sm font-bold text-ink-950 shadow-[0_0_20px_rgba(232,184,109,0.2)] transition-all duration-300 hover:bg-[#F3C683] hover:shadow-[0_0_30px_rgba(232,184,109,0.4)] disabled:opacity-50 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      {cta.submitButtonText}
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
