import React, { useState } from 'react';
import { Layers, Server, ShieldCheck, ArrowRight } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const PIPELINE_STEPS = [
  {
    id: 'client',
    label: 'React Client',
    tech: 'React + Tailwind + React Router + Axios',
    detail: 'Captures validated form input, manages Context/Hooks state, and attaches Bearer JWT headers.',
  },
  {
    id: 'api',
    label: 'Express REST API',
    tech: 'Node.js + Express + JWT Middleware',
    detail: 'Verifies token signatures, validates payloads, and routes CRUD requests cleanly.',
  },
  {
    id: 'db',
    label: 'MongoDB Persistence',
    tech: 'MongoDB + Mongoose + bcrypt',
    detail: 'Enforces schema rules, hashes sensitive credentials with bcrypt, and returns structured JSON.',
  },
];

export default function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeStep, setActiveStep] = useState(0);

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((group) => group.category === selectedCategory);

  return (
    <section id="skills" className="py-20 md:py-28 border-b border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold">
                TECHNICAL CAPABILITIES
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mt-2">
                Full-Stack Architecture
              </h2>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {['All', ...SKILLS_DATA.map((s) => s.category)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider border transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#111111] dark:bg-white text-[#F7F6F2] dark:text-[#0C0D10] border-transparent font-semibold'
                      : 'border-black/15 dark:border-white/15 hover:border-[#FF4D1C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {filteredSkills.map((group, idx) => (
            <RevealOnScroll key={group.category} delay={idx * 100}>
              <div className="h-full p-6 sm:p-8 border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#13151B] hover:border-[#FF4D1C] transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs opacity-60 mb-4">
                    <span>{group.tag}</span>
                    {idx === 0 && <Layers className="w-4 h-4 text-[#FF4D1C]" />}
                    {idx === 1 && <Server className="w-4 h-4 text-[#FF4D1C]" />}
                    {idx === 2 && <ShieldCheck className="w-4 h-4 text-[#FF4D1C]" />}
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-2">{group.category}</h3>
                  <p className="text-sm opacity-75 mb-6 leading-relaxed">{group.description}</p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-black/10 dark:border-white/10">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between py-1.5 px-2.5 bg-black/[0.03] dark:bg-white/[0.03] font-mono text-xs"
                    >
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 border border-black/15 dark:border-white/15 opacity-75">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Interactive MERN Request Lifecycle Visualizer */}
        <RevealOnScroll delay={150}>
          <div className="p-6 sm:p-8 border border-black/15 dark:border-white/15 bg-white dark:bg-[#13151B]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D1C] font-semibold">
                INTERACTIVE WORKFLOW // HOW I CONNECT FRONTEND TO DATABASE
              </span>
              <span className="font-mono text-[11px] opacity-60">Click a stage to inspect</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PIPELINE_STEPS.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`text-left p-5 border transition-all ${
                    activeStep === index
                      ? 'border-[#FF4D1C] bg-[#FF4D1C]/[0.06]'
                      : 'border-black/10 dark:border-white/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold mb-1">
                    <span>{step.label}</span>
                    {index < 2 && <ArrowRight className="w-3.5 h-3.5 hidden md:block opacity-50" />}
                  </div>
                  <div className="font-mono text-[11px] text-[#FF4D1C] mb-2">{step.tech}</div>
                  <p className="text-xs leading-relaxed opacity-85">{step.detail}</p>
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
