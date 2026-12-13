/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Download,
  Mail,
} from 'lucide-react';
import {
  PROFILE_DATA,
  SKILL_CATEGORIES,
  PROJECTS_DATA,
  EXPERIENCES_LIST,
  EDUCATION_DATA,
  CERTIFICATIONS_DATA,
  LEADERSHIP_DATA,
  ProjectItem,
} from './data/portfolioData';
import {
  ProjectInteractiveModal,
  ResumePreviewModal,
  ContactModal,
} from './components/InteractiveModals';
import { RESUME_PDF_BASE64 } from './data/resumePdfBase64';

type PageTab = 'home' | 'experience' | 'projects' | 'education';

const NAV_TABS: { id: PageTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education & Certifications' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageTab>('home');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);

  const handleDownloadResumePdf = async () => {
    let blob: Blob;
    try {
      const response = await fetch(PROFILE_DATA.resumePdfUrl);
      if (!response.ok) throw new Error('Failed to fetch resume PDF');
      blob = await response.blob();
    } catch {
      const binaryString = window.atob(RESUME_PDF_BASE64);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      blob = new Blob([bytes], { type: 'application/pdf' });
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prerna_Pandey_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col justify-between selection:bg-[#111111] selection:text-white">
      {/* NAVIGATION (HEADER) — Minimal Logo + Sliding Active Tab Indicator */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-6 px-6 py-5">
          {/* Logo (Left) */}
          <motion.button
            onClick={() => setActivePage('home')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-2xl font-display font-black tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {PROFILE_DATA.brandLogo}
          </motion.button>

          {/* Nav Links with Sliding Active Underline Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="flex flex-wrap items-center gap-6 md:gap-8 text-sm font-medium"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActivePage(tab.id)}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#111111] font-bold'
                      : 'text-zinc-500 hover:text-[#111111]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#111111] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT AREA WITH SMOOTH PAGE TRANSITIONS */}
      <main className="flex-1 max-w-[1160px] w-full mx-auto px-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* HOME PAGE: Staggered Hero Text Reveal + Lift Button Micro-Interactions */}
          {activePage === 'home' && (
            <motion.section
              key="home"
              id="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="py-16 md:py-24 flex flex-col items-center text-center"
            >
              {/* Intro Text Reveal */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="text-base md:text-lg font-normal text-zinc-700 mb-5 tracking-tight"
              >
                <span aria-hidden="true" className="mr-1.5 inline-block">
                  👋
                </span>
                {PROFILE_DATA.introGreeting}
              </motion.p>

              {/* Giant Hero Headline: Staggered Word-by-Word Upward Reveal */}
              <h1
                aria-label="DATA ANALYST"
                className="font-display font-black uppercase tracking-normal text-[#111111] leading-[0.95] text-[clamp(3rem,9.5vw,8rem)] select-none flex flex-wrap items-center justify-center gap-x-[0.28em] overflow-hidden py-1"
              >
                {['DATA', 'ANALYST'].map((word, wordIdx) => (
                  <span key={word} className="inline-block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12 + wordIdx * 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* About Me Summary Reveal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 max-w-2xl"
              >
                <p className="text-base md:text-lg text-[#111111] leading-relaxed font-normal">
                  {PROFILE_DATA.aboutMeSummary}
                </p>
              </motion.div>

              {/* Bottom Action Buttons with Staggered Reveal + Lift & Arrow-Slide Micro-Interactions */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 flex flex-wrap items-center justify-center gap-3.5"
              >
                <motion.button
                  onClick={handleDownloadResumePdf}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="group px-7 py-3.5 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-sm flex items-center gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_14px_28px_rgba(0,0,0,0.2)] transition-shadow whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Download Resume</span>
                </motion.button>

                <motion.a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="group px-6 py-3.5 rounded-full border border-zinc-300 hover:border-[#111111] bg-white text-[#111111] font-semibold text-sm hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                <motion.a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="group px-6 py-3.5 rounded-full border border-zinc-300 hover:border-[#111111] bg-white text-[#111111] font-semibold text-sm hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                <motion.button
                  onClick={() => setIsContactModalOpen(true)}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="group px-6 py-3.5 rounded-full border border-zinc-300 hover:border-[#111111] bg-white text-[#111111] font-semibold text-sm hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Email</span>
                </motion.button>
              </motion.div>
            </motion.section>
          )}

          {/* EXPERIENCE PAGE */}
          {activePage === 'experience' && (
            <motion.section
              key="experience"
              id="experience"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="py-16 md:py-24 max-w-3xl mx-auto w-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="mb-10"
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-[#111111]">
                  Experience
                </h2>
              </motion.div>

              <div className="space-y-8">
                {EXPERIENCES_LIST.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                      transition: { type: 'spring', stiffness: 380, damping: 24 },
                    }}
                    className="bg-white border border-zinc-200/90 hover:border-zinc-400 rounded-2xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.15)] transition-shadow duration-300"
                  >
                    {/* Company & Role Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-6 border-b border-zinc-200">
                      <div>
                        <h3 className="text-xl md:text-2xl font-display font-bold text-[#111111]">
                          {exp.role}
                        </h3>
                        <p className="text-base font-semibold text-zinc-800 mt-1">
                          {exp.company}
                        </p>
                      </div>
                      <div className="sm:text-right text-sm text-zinc-600 shrink-0">
                        <div className="font-semibold text-[#111111]">{exp.duration}</div>
                        <div className="mt-0.5 text-zinc-500">{exp.location}</div>
                      </div>
                    </div>

                    {/* Key Contributions (Standard Vertical Bullet List) */}
                    <ul className="mt-6 space-y-4 list-disc list-outside pl-5 text-base md:text-lg text-[#111111] leading-relaxed">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="pl-1">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* PROJECTS PAGE */}
          {activePage === 'projects' && (
            <motion.section
              key="projects"
              id="projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="py-16 md:py-24 max-w-4xl mx-auto w-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="mb-10"
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-[#111111]">
                  Projects
                </h2>
              </motion.div>

              <div className="space-y-8">
                {PROJECTS_DATA.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                      transition: { type: 'spring', stiffness: 380, damping: 24 },
                    }}
                    className="bg-white border border-gray-200 hover:border-zinc-400 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-[0_12px_36px_rgba(0,0,0,0.05)] hover:shadow-[0_28px_65px_rgba(0,0,0,0.14)] transition-shadow duration-300"
                  >
                    <div>
                      {/* 1. Number & Category Header */}
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-100">
                        <span className="font-mono-tabular font-bold text-lg text-black">
                          {project.index}
                        </span>
                        <span className="text-xs font-mono-tabular font-medium text-zinc-500">
                          {project.category}
                        </span>
                      </div>

                      {/* 2. Project Title */}
                      <h3 className="mt-4 text-xl md:text-2xl font-display font-bold text-black leading-snug">
                        {project.title}
                      </h3>

                      {/* 3. Tech Stack Tags */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-zinc-100 border border-gray-200 text-xs font-medium text-black whitespace-nowrap shrink-0"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* 4. Detailed Bullet Points */}
                      <ul className="mt-6 space-y-3 list-disc list-outside pl-5 text-sm md:text-base text-[#111111] leading-relaxed">
                        {project.detailedBullets.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="pl-1">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 5. Action Buttons with Lift & Arrow-Slide Micro-Interactions */}
                    <div className="mt-8 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-3">
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2.5, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                        className="group px-5 py-2.5 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs hover:shadow-md transition-all whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.a>

                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2.5, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="group px-5 py-2.5 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs hover:shadow-md transition-all whitespace-nowrap shrink-0"
                        >
                          <span>{project.liveLabel || 'Live Demo'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          )}

          {/* EDUCATION & CERTIFICATIONS PAGE */}
          {activePage === 'education' && (
            <motion.section
              key="education"
              id="education"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="py-16 md:py-24 max-w-4xl mx-auto w-full space-y-20"
            >
              {/* SECTION 1: EDUCATION (Top of Page) */}
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-[#111111]">
                    Education
                  </h2>
                </div>

                <div className="space-y-5">
                  {EDUCATION_DATA.map((edu, idx) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.05 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                        transition: { type: 'spring', stiffness: 380, damping: 24 },
                      }}
                      className="w-full bg-white border border-gray-200 hover:border-zinc-400 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.12)] transition-shadow duration-300"
                    >
                      <div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-[#111111]">
                          {edu.institution}
                        </h3>
                        <p className="text-sm md:text-base font-medium text-zinc-800 mt-1">
                          {edu.degree}
                        </p>
                        <p className="text-xs md:text-sm text-zinc-500 mt-1.5 font-mono-tabular">
                          {edu.period} | {edu.location}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <span className="inline-block px-4 py-2 rounded-full bg-[#F5E6D3] border border-[#E6D2B5] text-xs md:text-sm font-mono-tabular font-bold text-[#111111]">
                          {edu.scoreLabel}: {edu.scoreValue}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SECTION 2: TECHNICAL SKILLS OVERVIEW (Middle of Page) */}
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-[#111111]">
                    Technical Skills Overview
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {SKILL_CATEGORIES.map((category, idx) => (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.1 + idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                        transition: { type: 'spring', stiffness: 380, damping: 24 },
                      }}
                      className="bg-white border border-gray-200 hover:border-zinc-400 rounded-2xl p-6 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.12)] transition-shadow duration-300"
                    >
                      <div>
                        <h3 className="text-base font-display font-bold text-[#111111] mb-3">
                          {category.title}
                        </h3>
                        <p className="text-sm text-zinc-700 leading-relaxed">
                          {category.skills.join(' • ')}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: CERTIFICATIONS */}
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-[#111111]">
                    Certifications
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {CERTIFICATIONS_DATA.map((cert, idx) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.15 + idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                        transition: { type: 'spring', stiffness: 380, damping: 24 },
                      }}
                      className="bg-white text-[#111111] border border-gray-200 hover:border-zinc-400 rounded-2xl p-6 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.12)] transition-shadow duration-300"
                    >
                      <p className="text-sm md:text-base font-bold text-[#111111] leading-snug">
                        {cert.title}{' '}
                        <span className="font-normal text-zinc-600">— {cert.issuer}</span>
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: LEADERSHIP & POSITIONS OF RESPONSIBILITY (Bottom of Page) */}
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-[#111111]">
                    Leadership & Positions of Responsibility
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {LEADERSHIP_DATA.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.2 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                        transition: { type: 'spring', stiffness: 380, damping: 24 },
                      }}
                      className="bg-white border border-gray-200 hover:border-zinc-400 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.12)] transition-shadow duration-300"
                    >
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-gray-100">
                          <span className="text-xs font-mono-tabular font-semibold text-zinc-600">
                            {item.organization}
                          </span>
                          <span className="text-xs font-mono-tabular font-bold text-[#111111] shrink-0">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg md:text-xl font-display font-bold text-[#111111] leading-snug">
                          {item.role}
                        </h3>

                        <p className="mt-3 text-sm md:text-base text-zinc-700 leading-relaxed">
                          {item.highlight}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} Prerna Pandey.</span>
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="hover:text-[#111111] font-medium transition-colors cursor-pointer"
          >
            {PROFILE_DATA.email}
          </button>
        </div>
      </footer>

      {/* Modals */}
      <ProjectInteractiveModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />
      <ResumePreviewModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
