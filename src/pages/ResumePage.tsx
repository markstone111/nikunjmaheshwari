import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
  Check,
  Copy,
  Bot,
  ArrowLeft,
} from 'lucide-react';
import { experiencesData } from '../data/experience';
import { projectsData } from '../data/projects';
import { certificationsData } from '../data/certifications';

const DRIVE_RESUME_URL =
  'https://drive.google.com/file/d/1D--DFjIA2_KUhsAAtP9jfRqZZqohmiJT/view';

const RESUME_PROJECT_IDS = [
  'kasunwai',
  'civic-resolve',
  'pomniter',
  'satya',
  'portfolio-website',
  'should-i-bunk',
];

const SKILL_GROUPS = [
  { label: 'Languages', items: 'Python, Kotlin, Dart, TypeScript, JavaScript (ES6+), Go, C, C++, Java' },
  { label: 'Mobile', items: 'Android (Jetpack Compose, Room DB, Coroutines), Flutter, React Native (Expo Router)' },
  { label: 'Web & UI', items: 'React, Next.js, Vite, Tailwind CSS, Framer Motion, HTML5, CSS3' },
  {
    label: 'Backend & DBs',
    items: 'FastAPI, Node.js, Express.js, Flask, Django, PostgreSQL, Supabase (SQL/WebSockets), Firebase, MongoDB, ChromaDB',
  },
  {
    label: 'AI / ML & Vision',
    items: 'TensorFlow, TensorFlow.js, Scikit-Learn, NLTK, OpenCV, MediaPipe, Ollama, USE, Gemini API, RAG',
  },
  {
    label: 'Infra & Tools',
    items: 'Vercel (Edge & Serverless), Firebase Hosting, Render, Railway, Git/GitHub, Play Store Testing',
  },
];

const ACHIEVEMENTS = [
  'CivicResolve shortlisted for technical evaluation by the Government of Meghalaya for potential pilot deployment.',
  'Cleared Round 1 of the Google Cloud Gen AI Exchange Hackathon (built Satya; 250k+ developers competing).',
  'Competed in Google Solution Challenge 2025 with Athletica (athlete & coach networking platform).',
  'Cleared Internal Hackathon Round for Smart India Hackathon (SIH 2025).',
];

export default function ResumePage() {
  const [compact, setCompact] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedExperiences = compact ? experiencesData.slice(0, 5) : experiencesData;
  const selectedProjects = RESUME_PROJECT_IDS.map((id) =>
    projectsData.find((p) => p.id === id)
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, compact ? 4 : 6);

  const selectedCerts = compact ? certificationsData.slice(0, 4) : certificationsData;

  const copyEmail = () => {
    navigator.clipboard.writeText('nikunjnehu@gmail.com');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section className="resume-page min-h-screen bg-brutal-bg dark:bg-tars-board pt-24 pb-20 px-4 sm:px-8 print:bg-white print:p-0 print:min-h-0">
      <div className="max-w-4xl mx-auto space-y-6 print:max-w-none print:space-y-0">
        {/* Screen-Only Action Toolbar */}
        <div className="no-print border-4 border-black bg-white dark:bg-tars-dark p-4 shadow-brutal flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black bg-gray-100 dark:bg-tars-gray text-black dark:text-white font-mono text-xs font-bold uppercase hover:bg-brutal-yellow hover:text-black transition-colors"
            >
              <ArrowLeft size={13} />
              Home
            </Link>

            <div className="flex border-2 border-black p-0.5 bg-gray-100 dark:bg-tars-board">
              <button
                type="button"
                onClick={() => setCompact(true)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition-colors cursor-pointer ${
                  compact
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                Compact (1-Page)
              </button>
              <button
                type="button"
                onClick={() => setCompact(false)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition-colors cursor-pointer ${
                  !compact
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                Full Dossier
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black bg-white text-black font-mono text-xs font-bold uppercase shadow-brutal-sm hover:bg-brutal-pink transition-colors cursor-pointer"
            >
              {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </button>
            <a
              href={DRIVE_RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black bg-brutal-yellow text-black font-mono text-xs font-bold uppercase shadow-brutal-sm hover:bg-white transition-colors"
            >
              <ExternalLink size={13} />
              Drive PDF
            </a>
            <Link
              to="/tars"
              state={{
                query: 'Pitch Nikunj for an AI / Full-Stack Software Engineer role in 30 seconds.',
                mode: 'TARS',
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black bg-brutal-blue text-black font-mono text-xs font-bold uppercase shadow-brutal-sm hover:bg-white transition-colors"
            >
              <Bot size={13} />
              T.A.R.S Pitch
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 border-2 border-black bg-brutal-green text-black font-mono text-xs font-black uppercase shadow-brutal-sm hover:bg-black hover:text-brutal-green transition-colors cursor-pointer"
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Printable ATS-Friendly Sheet */}
        <article className="resume-sheet bg-white text-black border-4 border-black shadow-brutal-lg p-6 sm:p-10 print:border-0 print:shadow-none print:p-0 font-sans">
          {/* Header */}
          <header className="border-b-4 border-black pb-4 mb-5 print:border-b-2 print:pb-2.5 print:mb-3">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none print:text-[24px]">
                  Nikunj Maheshwari
                </h1>
                <p className="text-sm sm:text-base font-bold text-gray-800 mt-1 print:text-[11px]">
                  Software Engineer — Full-Stack, Mobile (Kotlin / Flutter / RN) &amp; Applied AI Systems
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-700 print:text-[10px]">
                <MapPin size={12} className="shrink-0" />
                Shillong, Meghalaya, India
              </div>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[11px] sm:text-xs font-mono font-semibold text-gray-800 print:mt-1.5 print:text-[9.5px] print:gap-x-3">
              <a href="mailto:nikunjnehu@gmail.com" className="inline-flex items-center gap-1 hover:underline">
                <Mail size={11} /> nikunjnehu@gmail.com
              </a>
              <a href="tel:+919720324825" className="inline-flex items-center gap-1 hover:underline">
                <Phone size={11} /> +91 9720324825
              </a>
              <a
                href="https://nikunjmaheshwari.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Globe size={11} /> nikunjmaheshwari.in
              </a>
              <a
                href="https://github.com/markstone111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Github size={11} /> github.com/markstone111
              </a>
              <a
                href="https://www.linkedin.com/in/nikunjm111/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Linkedin size={11} /> linkedin.com/in/nikunjm111
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-5 print:mb-3 resume-block">
            <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2 print:text-[10px] print:mb-1">
              Summary
            </h2>
            <p className="text-xs sm:text-[13px] leading-relaxed text-gray-900 print:text-[9.8px] print:leading-snug">
              Execution-driven B.Tech student at North-Eastern Hill University (NEHU) building production full-stack, mobile, and applied AI systems—offline-to-SMS civic triage, local-first multimodal vector search, and streaming Edge AI gateways with multi-provider fallback. Experienced in technical evaluation and campus developer leadership.
            </p>
          </section>

          {/* Experience */}
          <section className="mb-5 print:mb-3">
            <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2.5 print:text-[10px] print:mb-1.5">
              Experience &amp; Leadership
            </h2>
            <div className="space-y-3 print:space-y-2">
              {selectedExperiences.map((exp) => (
                <div key={exp.id} className="resume-block">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-xs sm:text-[13.5px] font-black text-black print:text-[10.2px]">
                      {exp.role}{' '}
                      <span className="font-bold text-gray-700">| {exp.organization}</span>
                    </div>
                    <div className="font-mono text-[10.5px] sm:text-[11px] font-bold text-gray-700 print:text-[9px]">
                      {exp.period}
                    </div>
                  </div>
                  <div className="text-[10.5px] font-mono text-gray-600 mb-1 print:text-[8.5px] print:mb-0.5">
                    {exp.location}
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11.5px] sm:text-[12px] text-gray-900 leading-snug print:text-[9.3px] print:leading-tight">
                    {(compact ? exp.responsibilities.slice(0, 2) : exp.responsibilities).map(
                      (resp, idx) => (
                        <li key={idx}>{resp}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Flagship Projects */}
          <section className="mb-5 print:mb-3">
            <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2.5 print:text-[10px] print:mb-1.5">
              Selected Projects
            </h2>
            <div className="space-y-2.5 print:space-y-1.5">
              {selectedProjects.map((project) => (
                <div key={project.id} className="resume-block">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-xs sm:text-[13px] font-black text-black print:text-[10px]">
                      {project.name}{' '}
                      <span className="font-mono text-[10px] font-semibold text-gray-600 print:text-[8.5px]">
                        ({project.techStack.slice(0, 4).join(', ')})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold print:text-[8.5px]">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-gray-800"
                        >
                          Code
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-gray-800"
                        >
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-[11.5px] sm:text-[12px] text-gray-900 leading-snug print:text-[9.2px] print:leading-tight">
                    {project.architecture?.summary ?? project.description}
                    {project.architecture?.impact ? ` — ${project.architecture.impact}.` : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mb-5 print:mb-3 resume-block">
            <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2 print:text-[10px] print:mb-1">
              Technical Skills
            </h2>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-[11.5px] sm:text-[12px] print:grid-cols-2 print:text-[9.2px] print:gap-y-0.5">
              {SKILL_GROUPS.map((group) => (
                <p key={group.label} className="leading-snug print:leading-tight">
                  <strong className="font-black">{group.label}:</strong> {group.items}
                </p>
              ))}
            </div>
          </section>

          {/* Education & Achievements Row */}
          <div className="grid md:grid-cols-2 gap-5 print:grid-cols-2 print:gap-4">
            <section className="resume-block">
              <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2 print:text-[10px] print:mb-1">
                Education
              </h2>
              <div className="text-xs sm:text-[13px] font-black print:text-[9.8px]">
                Bachelor of Technology (B.Tech)
              </div>
              <div className="text-[11.5px] font-semibold text-gray-800 print:text-[9.2px]">
                North-Eastern Hill University (NEHU), Shillong
              </div>
              <div className="text-[10.5px] font-mono text-gray-600 print:text-[8.5px]">
                Shillong, Meghalaya, India
              </div>
            </section>

            <section className="resume-block">
              <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2 print:text-[10px] print:mb-1">
                Achievements &amp; Hackathons
              </h2>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] sm:text-[11.5px] text-gray-900 leading-snug print:text-[8.9px] print:leading-tight">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Certifications */}
          <section className="mt-5 pt-3 border-t border-gray-300 print:mt-2.5 print:pt-2 resume-block">
            <h2 className="text-xs font-mono font-black uppercase tracking-widest border-b-2 border-black pb-0.5 mb-2 print:text-[10px] print:mb-1">
              Certifications
            </h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] sm:text-[11.5px] text-gray-900 print:text-[8.8px]">
              {selectedCerts.map((cert) => (
                <span key={cert.id}>
                  <strong>{cert.name}</strong> ({cert.issuer}, {cert.date})
                </span>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
