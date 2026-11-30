import React, { useState } from 'react';
import { ArrowUpRight, Github, FolderGit2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold">
                SELECTED ENGINEERING WORK
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mt-2">
                Featured Projects
              </h2>
            </div>
            <p className="font-mono text-xs opacity-70 max-w-md">
              Click any project card to inspect system architecture, authentication flows, and
              implementation details.
            </p>
          </div>
        </RevealOnScroll>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={idx * 100}>
              <article
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer h-full p-6 sm:p-8 border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#13151B] hover:border-[#FF4D1C] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-[6px_6px_0px_0px_rgba(17,17,17,0.05)] hover:shadow-[8px_8px_0px_0px_rgba(255,77,28,0.22)]"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 bg-[#FF4D1C]/10 text-[#FF4D1C] font-semibold">
                        {project.categoryLabel}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-black/15 dark:border-white/15">
                        {project.status}
                      </span>
                    </div>

                    <span className="w-9 h-9 flex items-center justify-center border border-black/15 dark:border-white/15 group-hover:bg-[#FF4D1C] group-hover:border-[#FF4D1C] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display font-bold text-2xl tracking-tight group-hover:text-[#FF4D1C] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs opacity-65 mt-1 mb-4">{project.subtitle}</p>
                  <p className="text-sm leading-relaxed opacity-85 mb-6">{project.summary}</p>
                </div>

                {/* Bottom Tech Tags & Action */}
                <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 font-mono text-[11px] bg-black/[0.04] dark:bg-white/[0.05]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[#FF4D1C] font-semibold">
                      <FolderGit2 className="w-3.5 h-3.5" /> Inspect Architecture
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 opacity-70 hover:opacity-100 hover:text-[#FF4D1C]"
                    >
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
