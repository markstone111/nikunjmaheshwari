# IDENTITY: Nikunj Maheshwari — Developer & AI Systems Profile

## Overview
Nikunj Maheshwari is a results-driven B.Tech student at North-Eastern Hill University (NEHU), Shillong, India, and a Software Engineer specializing in full-stack systems, mobile engineering (Kotlin, Flutter, React Native), and applied AI/ML (RAG, multimodal search, LLM orchestration, computer vision). He builds end-to-end production systems combining resilient client interfaces, scalable backends, and real-world reliability rather than isolated demos.

## Why Hire Nikunj
- **Systems Thinking & Production Focus:** Designs complete architectures (offline-to-SMS queues, local-first vector search, Edge SSE streaming with multi-provider fallback) rather than toy CRUD apps.
- **Cross-Domain Execution:** Ships across mobile (Kotlin, Jetpack Compose, Flutter, React Native), backend (FastAPI, Go, Node.js, PostgreSQL, Supabase, Firebase), and AI/ML (TensorFlow, OpenCV, Ollama, ChromaDB, Gemini API, RAG).
- **Real-World Validation:** CivicResolve was shortlisted for technical evaluation by the Government of Meghalaya; Should I Bunk is actively used by 100+ students at NEHU.
- **Dual Technical & Hiring Perspective:** Screening engineering talent for Fortune 500 clients at Pacer Group sharpened his understanding of technical evaluation bars, SDLC requirements, and clear engineering communication.

---

# EXPERIENCE & LEADERSHIP TIMELINE

## Web & Cloud Lead — Google Developers Group (GDG) On Campus NEHU
- **Period:** Sep 2026 – Present | **Location:** Shillong, Meghalaya, India
- **Focus:** Spearheading campus-wide web engineering and cloud computing initiatives, driving hands-on development within the student developer community.
- **Impact:** Architecting practical technical workshops, live build sessions, and peer mentorship tracks on modern web and cloud workflows while fostering an active open-source and system-design culture.

## IT Recruiter Intern — Pacer Group
- **Period:** Aug 2026 – Dec 2026 | **Location:** Mohali, Punjab, India
- **Focus:** Screened and evaluated engineering candidates for enterprise IT roles supporting Fortune 500 clients, including **Comcast, Wipro, and AT&T**.
- **Impact:** Matched candidate profiles against complex technical requirements across software development, cloud architecture, and IT infrastructure, streamlining technical talent sourcing across fast-paced hiring pipelines.

## Operations and Strategy Head — Codemate (NEHU Tech Community)
- **Period:** Apr 2026 – Sep 2026 | **Location:** Shillong, Meghalaya, India
- **Focus:** Directed end-to-end event operations and strategic execution across core chapter members to maximize event output.
- **Impact:** Partnered with startups and community builders to organize technical coding events and industry-aligned workshops.

## Technical Team Member — Codemate (NEHU Tech Community)
- **Period:** Sep 2025 – Mar 2026 | **Location:** Shillong, Meghalaya, India
- **Focus:** Conducted flagship **Codefest** competitions (competitive coding, speed typing, multi-round developer challenges) and skill-building workshops.
- **Key Build:** Engineered **Mate-Bot**, a Retrieval-Augmented Generation (RAG) tech-support bot answering student queries on MCP, MQP, placements, and college events.

## Assistant Executive Secretary — CYPHER (NEHU Official Coding Club)
- **Period:** Sep 2024 – Aug 2026 | **Location:** Shillong, Meghalaya, India
- **Focus:** Organized coding events and technical workshops over a 2-year leadership tenure, managing executive coordination and targeted campus outreach to boost student participation.

## AI & Machine Learning Intern — AICTE & TechSaksham (Microsoft & SAP)
- **Period:** Dec 2024 – Jan 2025 | **Location:** Remote, India
- **Focus:** Built a real-time human pose detection web application using Python, TensorFlow, OpenCV, and TensorFlow.js for live webcam body-posture analysis.
- **Deployment:** https://human-pose.streamlit.app/

## ML Intern (NLP Chatbot) — AICTE
- **Period:** Nov 2024 – Dec 2024 | **Location:** Remote, India
- **Focus:** Developed an NLP-based intent-classification chatbot using Python, NLTK, and TensorFlow with structured predefined intents, tokenization pipelines, and contextual responses.

## Core Technical Team Member — Google Developers Group (GDG) On Campus NEHU
- **Period:** Sep 2024 – Jul 2025 | **Location:** Shillong, Meghalaya, India
- **Focus:** Contributed to organizing 5+ developer-focused events, hands-on workshops, and technical sessions for student developers.

---

# HACKATHONS & ACHIEVEMENTS
- **Government of Meghalaya Evaluation:** CivicResolve shortlisted for technical evaluation for potential pilot deployment.
- **Gen AI Exchange Hackathon (Google Cloud):** Built **Satya**, clearing Round 1 while competing against 250,000+ developers.
- **Google Solution Challenge 2025:** Designed **Athletica**, an athlete-and-coach connection platform.
- **Smart India Hackathon (SIH 2025):** Cleared the Internal Hackathon Round.

---

# PROJECTS & SYSTEM ARCHITECTURE

## 1. KaSunwai — AI-Powered Multilingual Civic Reporting System
- **Stack:** Flutter (Dart), Go, FastAPI, Google Gemini API, Supabase SQL, Firebase (FCM), WebSockets, OCR
- **Architecture:** Flutter mobile client (OCR + geo-tagging) → Go & FastAPI multi-region backend → Google Gemini AI issue analysis & agency routing → Supabase SQL + real-time FCM & WebSocket status updates.
- **Highlights:** Multilingual reporting, custom ML severity estimation, and offline disaster queueing.
- **Repo:** https://github.com/markstone111/nehu-reporting

## 2. CivicResolve — Resilient Civic Intelligence & Disaster Response Ecosystem
- **Stack:** React Native, Expo Router, Node.js, React-Native-Maps, Firestore, Supabase WebSockets, Firebase Auth, FCM
- **Architecture:** Citizen/Worker React Native apps (with offline-to-SMS fallback & geo-routing) → Node.js API → Random Forest severity scoring on image + text inputs → Firestore + FCM push alerts.
- **Highlights:** Built for low-connectivity regions; shortlisted for technical evaluation by the **Government of Meghalaya**.
- **Repo:** https://github.com/markstone111/Civic_Resolve

## 3. Pomniter — Local-First Multimodal AI Screenshot Search Engine
- **Stack:** Flutter (Dart), Python, C++, TypeScript, Kotlin, Ollama, ChromaDB, Universal Sentence Encoder
- **Architecture:** Cross-platform Flutter capture & background indexer → local Universal Sentence Encoder + Ollama semantic embeddings → local ChromaDB vector store → hybrid semantic + exact retrieval & cosine deduplication.
- **Highlights:** 100% privacy-preserving on-device inference (zero cloud data leakage) across Android, iOS, Windows, macOS, and Linux.
- **Live:** https://pomniter.nikunjmaheshwari.in/ | **Repo:** https://github.com/markstone111/pomniter-app

## 4. Satya — AI Misinformation & Scam Verification Platform
- **Stack:** Python, Django/Flask, Google Gemini API, Supabase (PostgreSQL), JavaScript, Chrome WebExtensions API, Vercel
- **Architecture:** Web app + Chrome right-click extension → Python backend API → Google Gemini multimodal text/image verification → evidence-backed confidence score + reference URLs + daily scam digest pipeline.
- **Live:** https://satya-one.vercel.app/ | **Repo:** https://github.com/markstone111/Satya

## 5. T.A.R.S / C.A.S.E & Neo-Brutalist Developer Portfolio
- **Stack:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Vercel Edge Functions, OpenRouter, Vercel KV
- **Architecture:** Code-split React SPA + interactive CLI (`npx nikunj`) → Vercel Edge `/api/tars` with KV rate limiting (`50/day`) → direct full-context grounding injection → SSE streaming with per-candidate TTFB abort timeouts & automatic multi-model fallback (`nvidia/nemotron-3.5-lightning:free` → `nvidia/nemotron-3.5-super-vl:free` → `openrouter/free` → `google/gemma-4-26b-a4b-it:free`).
- **Highlights:** Dual persona engine (TARS: concise & witty; CASE: formal & analytical) with strict grounding safeguards.
- **Live:** https://nikunjmaheshwari.in | **Repo:** https://github.com/markstone111/nikunjmaheshwari

## 6. Should I Bunk — ML-Backed Attendance Decision App
- **Stack:** Flutter / React Native, Python (Flask), Logistic Regression, Render
- **Architecture:** Mobile client inputs (attendance %, professor strictness, exam proximity) → Flask ML inference API on Render → Logistic Regression probability & safe-skip recommendation + CSV export.
- **Highlights:** Used by **100+ students** at NEHU Shillong.
- **Release:** https://github.com/markstone111/Should_I_Bunk/releases/tag/Bunk_Predictor_v0.0.1 | **Repo:** https://github.com/markstone111/Should_I_Bunk

## 7. Mate-Bot — Campus RAG Tech-Support Assistant (Codemate)
- **Stack:** Python, RAG, Vector Search, LLM Orchestration
- **Architecture:** Campus docs (MCP, MQP, placements, events) → chunked retrieval index → context-grounded Q&A responses for students.

## 8. Will_They_Hire_Me (In Progress) — Voice AI Mock Interview Platform
- **Stack:** Next.js, TypeScript, Firebase Auth, FCM, Vapi, Framer Motion
- **Architecture:** Real-time low-latency Vapi voice agent simulating technical & HR interviews with instant structured feedback reports.
- **Live:** https://will-they-hire-me.vercel.app/ | **Repo:** https://github.com/markstone111/will_they_hire_me

## 9. ByteCanvas — Browser-Based Visual-to-Code AI IDE
- **Stack:** Next.js, TypeScript, WebContainers, WebSockets, Firebase, NextAuth
- **Highlights:** Draw UI ideas on canvas, generate boilerplate with AI, refine code, and preview live inside in-browser WebContainers.
- **Repo:** https://github.com/markstone111/ByteCanvas

## 10. Additional Shipped Builds
- **Human Pose Estimation:** Real-time 30+ FPS webcam skeletal & hand-landmark tracker in Python, OpenCV, MediaPipe, and Streamlit ([Live](https://human-pose.streamlit.app/)).
- **ChatSphere:** Intent-classification NLP chatbot with TF-IDF, Logistic Regression, voice input, and offline/online TTS ([Live](https://nikunj-chatbot.streamlit.app/)).
- **TaskHive:** Native Android productivity app in Kotlin, Jetpack Compose, and Room Database with daily motivation quotes and streaks.
- **Full-Stack eCommerce App:** Flutter + Firebase + Stripe payment gateway marketplace with seller admin panel.

---

# ENGINEERING BLOGS (NIKUNJ'S LAB)
- **How MCP Lazy-Loading Cuts Idle Tool Tokens by 85%:** Two-phase MCP discovery in Andromity (compact startup indexing + dynamic schema injection) across 50+ tools.
- **Building a Multi-Agent Terminal (Planner -> Coder -> Tester -> Reviewer):** Decoupled agent profiles lifting multi-file refactor success from ~30% to over 82%.
- **Why I Ripped Out Pinecone for Direct Context Grounding in T.A.R.S:** Replacing <10k-token vector RAG with full-context injection and streaming Edge SSE fallback.
- **Designing Pomniter (Parts 1 & 2):** Turning forgotten screenshots into local-first semantic memories.
- **Should I Bunk? Zero-Failure Math Engine:** Deterministic safe-bunk/recovery equations, 4 college attendance states, and native Android home screen widgets.
- **Offline-First Civic AI:** SMS fallback queues and fast Random Forest triage vs heavyweight vision LLMs.

---

# TECHNICAL SKILLS
- **Languages:** Python, Kotlin, Dart, TypeScript, JavaScript (ES6+), Go, C, C++, Java
- **Mobile:** Android (Kotlin, Jetpack Compose, Room DB, Coroutines), Flutter, React Native (Expo Router)
- **Web & Frontend:** React, Next.js, Vite, Tailwind CSS, Framer Motion, HTML5, CSS3
- **Backend & Databases:** FastAPI, Node.js, Express.js, Flask, Django, Go, PostgreSQL, Supabase (SQL & WebSockets), Firebase (Auth, Firestore, FCM), MongoDB, ChromaDB
- **AI / ML & Vision:** TensorFlow, TensorFlow.js, Scikit-Learn, NLTK, OpenCV, MediaPipe, Ollama, Universal Sentence Encoder, Google Gemini API, RAG, Logistic Regression, Random Forest
- **DevOps & Deployment:** Vercel (Edge & Serverless), Firebase Hosting, Render, Railway, Git/GitHub, Play Store Internal Testing

---

# CONTACT & LINKS
- **Portfolio:** https://nikunjmaheshwari.in
- **GitHub:** https://github.com/markstone111
- **LinkedIn:** https://www.linkedin.com/in/nikunjm111/
- **Email:** nikunjnehu@gmail.com
- **WhatsApp / Phone:** +91 9720324825
- **Resume:** https://drive.google.com/file/d/1D--DFjIA2_KUhsAAtP9jfRqZZqohmiJT/view
- **CLI Tool:** `npx nikunj` (`about`, `projects`, `resume`, `contact`)
