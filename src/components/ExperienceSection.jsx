import React from 'react';
import { Briefcase, GraduationCap, MapPin, Globe } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA, PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <RevealOnScroll>
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold">
              BACKGROUND & CREDENTIALS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mt-2">
              Training & Education
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Training Experience */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest opacity-70 mb-4">
                <Briefcase className="w-4 h-4 text-[#FF4D1C]" />
                <span>Practical Training Experience</span>
              </div>

              {EXPERIENCE_DATA.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#13151B] relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 bg-[#FF4D1C] text-white font-mono text-[11px] font-semibold uppercase tracking-wider">
                      {exp.period}
                    </span>
                    <span className="font-mono text-xs opacity-65">{exp.type}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs opacity-75 mt-1 mb-5">
                    <span className="font-semibold">{exp.organization}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF4D1C]" /> {exp.location}
                    </span>
                  </div>

                  <ul className="space-y-3 border-t border-black/10 dark:border-white/10 pt-5">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C] shrink-0 mt-2" />
                        <span className="opacity-90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </RevealOnScroll>
          </div>

          {/* Right: Academic Education & Languages */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll delay={120}>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest opacity-70 mb-4">
                <GraduationCap className="w-4 h-4 text-[#FF4D1C]" />
                <span>Academic Qualifications</span>
              </div>

              <div className="space-y-4">
                {EDUCATION_DATA.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#13151B]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-[#FF4D1C] font-semibold">
                        {edu.period}
                      </span>
                      <span className="font-mono text-[11px] opacity-65">{edu.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl">{edu.degree}</h3>
                    <p className="font-mono text-xs opacity-80 mt-1 mb-2">{edu.institution}</p>
                    <p className="text-sm opacity-75 leading-relaxed">{edu.detail}</p>
                  </div>
                ))}

                {/* Languages Bar */}
                <div className="p-5 border border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                    <Globe className="w-4 h-4 text-[#FF4D1C]" />
                    <span>Languages</span>
                  </div>
                  <div className="flex gap-2">
                    {PROFILE.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1 font-mono text-xs border border-black/15 dark:border-white/15"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
