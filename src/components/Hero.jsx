import React, { useState } from "react";
import { ArrowDownRight, MapPin, Terminal, Check, Copy } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

const CODE_TABS = {
  "profile.json": `{
  "developer": "Manoj Kumar",
  "qualification": "BCA Graduate (2023-2026)",
  "currentRole": "MERN Stack Trainee @ Apnitor Solutions",
  "coreStack": ["MongoDB", "Express.js", "React.js", "Node.js"],
  "authSecurity": ["JWT", "bcrypt", "Form Validation"],
  "location": "Kharar, Mohali, Punjab",
  "status": "READY_TO_BUILD"
}`,
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState("profile.json");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 border-b border-black/10 dark:border-white/10 overflow-hidden"
    >
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Status Strip */}
        <RevealOnScroll>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D1C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF4D1C]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs opacity-70">
              <MapPin className="w-3.5 h-3.5 text-[#FF4D1C]" />
              <span>Mohali, Punjab, India</span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <RevealOnScroll delay={80}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold mb-3">
                FULL-STACK WEB DEVELOPER
              </p>
              <h1 className="font-display font-bold text-5xl sm:text-6xl xl:text-7xl tracking-tight leading-[1.02]">
                MANOJ <br />
                <span className="inline-block border-b-4 border-[#FF4D1C] pb-1">
                  KUMAR.
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
              <p className="text-lg sm:text-xl leading-relaxed opacity-85 max-w-2xl font-normal">
                {PROFILE.summary}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={240}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF4D1C] text-white font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#e03e12] transition-colors"
                >
                  Inspect Projects <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-black/20 dark:border-white/20 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D1C] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF4D1C]" /> Copied{" "}
                      {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> {PROFILE.email}
                    </>
                  )}
                </button>
              </div>
            </RevealOnScroll>

            {/* Key Highlights Strip (No numbered prefixes) */}

          </div>

          {/* Right Column: Interactive Developer Spec Console */}
          <div className="lg:col-span-5">
            <RevealOnScroll delay={200}>
              <div className="border border-black/15 dark:border-white/15 bg-white dark:bg-[#13151B] shadow-[8px_8px_0px_0px_rgba(17,17,17,0.08)] dark:shadow-[8px_8px_0px_0px_rgba(255,77,28,0.18)]">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03]">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-[#FF4D1C]" />
                    <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                      stack-inspector
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-black/20 dark:bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-black/20 dark:bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D1C]" />
                  </div>
                </div>

                {/* File Switcher Tabs */}
                <div className="flex border-b border-black/10 dark:border-white/10">
                  {Object.keys(CODE_TABS).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 font-mono text-xs border-r border-black/10 dark:border-white/10 transition-colors ${
                        activeTab === tab
                          ? "bg-[#FF4D1C] text-white font-semibold"
                          : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Code Body */}
                <pre className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-[#111111] dark:text-gray-200">
                  <code>{CODE_TABS[activeTab]}</code>
                </pre>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Continuous Tech Marquee */}
      <div className="mt-16 pt-4 pb-4 border-y border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] overflow-hidden">
        <div className="animate-marquee font-mono text-xs uppercase tracking-[0.2em] opacity-75">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 pr-8">
              <span>REACT.JS</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>NODE.JS</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>EXPRESS.JS</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>MONGODB & MONGOOSE</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>TAILWIND CSS</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>JWT & BCRYPT AUTH</span>
              <span className="text-[#FF4D1C]">✦</span>
              <span>REST APIS & CRUD</span>
              <span className="text-[#FF4D1C]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
