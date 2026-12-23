import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Terminal, Copy, Check } from 'lucide-react';

const allSkills = [
  { name: 'C', logo: '/logos/c.svg' },
  { name: 'C++', logo: '/logos/cplusplus.svg' },
  { name: 'Python', logo: '/logos/python.svg' },
  { name: 'Java', logo: '/logos/java.svg' },
  { name: 'Kotlin', logo: '/logos/kotlin.svg' },
  { name: 'Dart', logo: '/logos/dart.svg' },
  { name: 'HTML5', logo: '/logos/html5.svg' },
  { name: 'CSS', logo: '/logos/css.svg' },
  { name: 'JavaScript', logo: '/logos/javascript.svg' },
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'React Router', logo: '/logos/reactrouter.svg' },
  { name: 'Next.js', logo: '/logos/nextdotjs.svg' },
  { name: 'Node.js', logo: '/logos/nodedotjs.svg' },
  { name: 'Express.js', logo: '/logos/express.svg' },
  { name: 'Flutter', logo: '/logos/flutter.svg' },
  { name: 'Jetpack Compose', logo: '/logos/jetpackcompose.svg' },
  { name: 'Android', logo: '/logos/android.svg' },
  { name: 'MongoDB', logo: '/logos/mongodb.svg' },
  { name: 'Firebase', logo: '/logos/firebase.svg' },
  { name: 'GitHub', logo: '/logos/github.svg' },
  { name: 'OpenCV', logo: '/logos/opencv.svg' },
  { name: 'Mediapipe', logo: '/logos/mediapipe.svg' },
  { name: 'Streamlit', logo: '/logos/streamlit.svg' },
  { name: 'DSA', logo: '/logos/leetcode.svg' },
];

const recruiterPrompts: Array<{ label: string; query: string; mode: 'TARS' | 'CASE' }> = [
  {
    label: '30s AI / Full-Stack Pitch',
    query: 'Pitch Nikunj for an AI / Full-Stack Software Engineer role in 30 seconds.',
    mode: 'TARS',
  },
  {
    label: 'CivicResolve Offline + ML',
    query: "How did Nikunj build CivicResolve's offline-to-SMS queue and Random Forest severity scoring?",
    mode: 'CASE',
  },
  {
    label: 'Pomniter & SATYA Trade-Offs',
    query: 'Compare the system architecture and engineering trade-offs behind Pomniter and SATYA.',
    mode: 'CASE',
  },
];

const tarsQuestions = [
  'Why should I hire Nikunj?',
  'Break down his GDG & Codemate leadership',
  'Tell me about Mate-Bot (RAG) & KaSunwai',
  'How does T.A.R.S itself stream under the hood?',
  'What did he screen for at Pacer Group?',
  'What makes his engineering approach different?',
];

const cliCommands = [
  'npx nikunj about',
  'npx nikunj projects',
  'npx nikunj contact',
  'npx nikunj resume',
];

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => {
      setCopiedCmd(null);
    }, 2000);
  };

  return (
    <section id="about" className="py-20 bg-brutal-bg dark:bg-tars-board font-sans overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto flex flex-col gap-8"
        >
          {/* Header */}
          <h2 className="text-4xl md:text-5xl font-black text-center mb-8 text-black dark:text-white uppercase tracking-tighter drop-shadow-[4px_4px_0_rgba(74,222,128,1)]">
            Foundation Blocks
          </h2>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Left: Core Module */}
            <motion.div
              whileHover={{ translateY: -5 }}
              className="md:w-1/3 flex border-4 border-black bg-brutal-yellow shadow-brutal p-6 flex-col items-center justify-between gap-5"
            >
              <div className="w-full flex justify-between uppercase font-black text-xs md:text-sm tracking-widest border-b-4 border-black pb-2 text-black">
                <span>Core Module</span>
                <span>UID: 001</span>
              </div>
              <img
                src="/hero_section_pic_2_copy.webp"
                alt="Nikunj Maheshwari"
                loading="lazy"
                className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] hover:scale-105 transition-transform shrink-0"
              />

              {/* Summon in Terminal Box */}
              <div className="w-full bg-black text-white p-4 border-3 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] flex flex-col gap-2.5">
                <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-brutal-green" />
                    <span className="font-black text-[11px] uppercase tracking-wider text-brutal-green font-mono">
                      Terminal CLI
                    </span>
                  </div>
                  {copiedCmd && (
                    <span className="text-[10px] font-mono bg-brutal-green text-black px-1.5 py-0.5 font-black uppercase">
                      COPIED!
                    </span>
                  )}
                </div>

                <p className="font-bold text-xs text-gray-300">
                  You can summon me in your terminal:
                </p>

                <div className="flex flex-col gap-1.5 w-full">
                  {cliCommands.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => copyToClipboard(cmd)}
                      className="group flex items-center justify-between bg-[#141414] hover:bg-[#202020] border border-gray-700 hover:border-brutal-green px-2.5 py-1.5 transition-all text-left w-full cursor-pointer rounded-none"
                      title={`Click to copy: ${cmd}`}
                    >
                      <span className="text-[11px] sm:text-xs font-mono text-gray-200 group-hover:text-brutal-green transition-colors truncate font-semibold">
                        $ {cmd}
                      </span>
                      <span className="p-0.5 text-gray-400 group-hover:text-brutal-green transition-colors shrink-0 ml-1.5">
                        {copiedCmd === cmd ? (
                          <Check className="w-3.5 h-3.5 text-brutal-green" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Primary Structure + Input/Output */}
            <div className="md:w-2/3 flex flex-col gap-8 flex-grow">
              {/* Top: Bio */}
              <motion.div
                whileHover={{ translateY: -5 }}
                className="flex-1 border-4 border-black bg-white dark:bg-tars-dark shadow-brutal p-6 md:p-8 flex flex-col gap-4"
              >
                <div className="w-full flex justify-between uppercase font-black text-xs md:text-sm tracking-widest border-b-2 border-dashed border-gray-400 dark:border-gray-600 pb-2 text-gray-500">
                  <span>Primary Structure</span>
                  <span>STATUS: ACTIVE</span>
                </div>
                <p className="text-black dark:text-white font-bold text-lg md:text-xl leading-relaxed mt-2">
                  I am an execution-driven B.Tech student prioritizing full-stack web applications, AI integration, and cross-platform mobile development. Beyond writing code, I focus on logical system architecture, rapid prototyping, and delivering highly scalable, user-centric products. I thrive under pressure and am actively seeking internship challenges to push the boundaries of modern technology.
                </p>
              </motion.div>

              {/* Bottom: Skills */}
              <motion.div
                whileHover={{ translateY: -5 }}
                className="border-4 border-black bg-white dark:bg-tars-dark shadow-brutal p-6 md:p-8 flex flex-col gap-4"
              >
                <div className="w-full flex justify-between uppercase font-black text-xs md:text-sm tracking-widest border-b-2 border-dashed border-gray-400 dark:border-gray-600 pb-2 text-gray-500">
                  <span>Input &amp; Output</span>
                  <span>LANGUAGES / TOOLS</span>
                </div>
                <div className="flex flex-wrap gap-4 pt-4">
                  {allSkills.map((s) => (
                    <div
                      key={s.name}
                      title={s.name}
                      className="flex items-center justify-center p-3 border-2 border-black bg-gray-100 dark:bg-gray-800 shadow-[2px_2px_0_rgba(0,0,0,1)] hover:bg-brutal-green transition-colors cursor-pointer hover:-translate-y-1"
                    >
                      <img src={s.logo} alt={s.name} loading="lazy" className="w-8 h-8" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sub-System Support: Recruiter Mode + Auto-Scrolling TARS Prompts */}
          <motion.div
            whileHover={{ translateY: -3 }}
            className="w-full border-4 border-black bg-brutal-green p-6 shadow-brutal flex flex-col gap-5 overflow-hidden relative"
          >
            <div className="w-full flex flex-wrap justify-between items-center gap-2 uppercase font-black text-xs md:text-sm tracking-widest border-b-4 border-black pb-2 text-black">
              <span>Sub-System Support // Recruiter Mode</span>
              <span>CLICK TO QUERY T.A.R.S OR C.A.S.E</span>
            </div>

            {/* Static High-Signal Recruiter Quick Prompts */}
            <div className="grid sm:grid-cols-3 gap-3">
              {recruiterPrompts.map((item) => (
                <Link
                  key={item.label}
                  to="/tars"
                  state={{ query: item.query, mode: item.mode }}
                  className="group flex flex-col justify-between p-3.5 bg-black text-white border-2 border-black shadow-[4px_4px_0_rgba(255,255,255,0.6)] hover:bg-brutal-yellow hover:text-black hover:-translate-y-0.5 transition-all"
                >
                  <span className="font-mono text-[10px] font-black uppercase tracking-widest text-brutal-green group-hover:text-black">
                    {item.mode} MODE // PITCH
                  </span>
                  <span className="font-black text-sm md:text-base tracking-tight mt-1">
                    {item.label} →
                  </span>
                </Link>
              ))}
            </div>

            {/* Auto-scrolling Marquee Container */}
            <div className="flex relative overflow-hidden py-2 w-full group">
              <motion.div
                className="flex whitespace-nowrap gap-6 pl-6"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ ease: 'linear', duration: 30, repeat: Infinity }}
              >
                {[...tarsQuestions, ...tarsQuestions, ...tarsQuestions, ...tarsQuestions].map((q, i) => (
                  <Link
                    key={i}
                    to="/tars"
                    state={{ query: q, mode: 'TARS' }}
                    className="inline-block bg-white dark:bg-gray-800 border-2 border-black px-5 py-2.5 font-black text-sm md:text-base tracking-tighter text-black dark:text-white hover:bg-brutal-pink hover:text-black transition-colors shadow-[4px_4px_0_rgba(0,0,0,1)] whitespace-nowrap"
                  >
                    {q}
                  </Link>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
