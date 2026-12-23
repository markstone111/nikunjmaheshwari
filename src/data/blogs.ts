export type BlogCategory =
  | 'All'
  | 'AI & Agents'
  | 'Systems & Architecture'
  | 'Product Engineering';

export interface Blog {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: Exclude<BlogCategory, 'All'>;
  pills: string[];
  imageUrl: string;
  shadowColor: string;
  link: string;
  content: string;
}

export const blogsData: Blog[] = [
  {
    id: 'how-mcp-lazy-loading-works',
    title: 'How MCP Lazy-Loading Cuts Idle Tool Tokens by 85%',
    description:
      'Connecting 50+ MCP tools to an LLM triggers context exhaustion fast. Here is how two-phase compact indexing and dynamic schema injection solve token bloat.',
    date: 'AUG 12, 2026',
    readTime: '5 MIN READ',
    category: 'AI & Agents',
    pills: ['MCP', 'LLM Systems', 'Andromity'],
    imageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    shadowColor: 'bg-brutal-green',
    link: '/blogs/how-mcp-lazy-loading-works',
    content: `The Model Context Protocol (MCP) is a game-changer for connecting LLMs to external systems. However, as developers wire up more servers and tools, they hit a major bottleneck: **context exhaustion**.

Here is how **Andromity** solves this with **Smart Lazy-Loading**, supporting 50+ connected tools without flooding every prompt with unused JSON schemas.

## The Token Bloat Problem

Every tool schema in an MCP server carries:

- The tool's name
- A descriptive string explaining what the tool does
- A full JSON Schema defining input parameters, types, constraints, and field descriptions

Connect 5 database servers, 3 API clients, and a handful of filesystem tools, and your idle schema payload can easily exceed **15,000 tokens**—before the user even asks a question. Ingesting that on every turn burns token budget and degrades model reasoning.

## Andromity's Lazy-Loading Strategy

Instead of dumping every schema upfront, Andromity splits tool discovery into two phases:

\`\`\`text
[Startup: Quick Indexing]
  └─ Load tool NAMES & 1-sentence descriptions only.

[Prompt Loop: Semantic Matching]
  └─ Does prompt content require external help?
       ├── YES ──> Inject ONLY the specific tool's full JSON schema.
       └── NO  ──> Keep schema context empty.
\`\`\`

### Phase 1: Compact Indexing

On startup, Andromity connects to configured MCP servers, downloads tool metadata, and indexes only the **tool names** and **short summaries**. Heavy parameter schemas are kept out of the active prompt context.

### Phase 2: Intent Detection

During active chat turns, Andromity performs lightweight semantic matching against the user request. If a developer asks *"query active users in db"*, it identifies that \`sqlite-db/query_users\` is relevant.

### Phase 3: Dynamic Schema Injection

Only then is the full parameter schema for \`sqlite-db/query_users\` fetched and injected into the active LLM request payload, allowing the model to invoke the tool accurately on the very next step.

## Results

> Smart Lazy-Loading reduces idle prompt tokens by roughly 85%, letting you connect dozens of external APIs and databases without drowning the model in unused schema boilerplate.`,
  },
  {
    id: 'multi-agent-terminal-environment',
    title: 'Building a Multi-Agent Terminal: Planner → Coder → Tester → Reviewer',
    description:
      'Single-agent coding loops lose context across multi-file edits. Decoupling profiles raised multi-file refactor success rates from ~30% to over 82%.',
    date: 'AUG 15, 2026',
    readTime: '6 MIN READ',
    category: 'AI & Agents',
    pills: ['Multi-Agent', 'Terminal AI', 'Andromity'],
    imageUrl:
      'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=900&q=80',
    shadowColor: 'bg-brutal-pink',
    link: '/blogs/multi-agent-terminal-environment',
    content: `Building a terminal coding assistant requires far more than wrapping a chat completion endpoint. Standard single-agent loops tend to stall, drift out of context, or introduce subtle regressions across files.

Here is the engineering behind **Andromity's** collaborative multi-agent pipeline—moving from a single overloaded prompt to a stateful loop of planning, execution, testing, and auditing.

## Why Single-Agent Coding Loops Break

When a single LLM loop is asked to simultaneously:

1. Understand a 100-file repository,
2. Decide which modules need changes,
3. Generate exact file patches, and
4. Validate compiler and test output...

it suffers from **context overload**. It may write clean code in isolation while putting it in the wrong module or silently breaking callers it forgot earlier in the context window.

## Enter Specialized Agent Profiles

To fix this, we decoupled execution into four focused profiles:

\`\`\`text
+---------------+     +-------------+     +--------------+     +----------------+
| Planner Agent | --> | Coder Agent | --> | Tester Agent | --> | Reviewer Agent |
| (Research &   |     | (Fine-grain |     | (Executes    |     | (Final Audit   |
| Architecture) |     | File Edits) |     | Tests/Logs)  |     | & Git Diff)    |
+---------------+     +-------------+     +--------------+     +----------------+
\`\`\`

Each agent operates under strict tool permissions and role constraints so it stays razor-sharp on one job.

### 1. The Planning Stage (Planner)

The Planner gets broad read-only search access and is blocked from modifying code. Its sole output is a concrete \`implementation_plan.md\`. Restricting its action space forces pure architectural reasoning before a single line changes.

### 2. The Execution Stage (Coder)

Once the plan is approved, the Coder takes over with granular editing tools. Rather than inventing new detours mid-flight, it executes the exact steps defined in \`implementation_plan.md\`.

### 3. The Feedback Loop (Tester)

The Tester executes builds and test suites. Whenever a compiler error or failing assertion appears, the stack trace is routed straight back to the Coder until the build passes cleanly.

### 4. Final Verification (Reviewer)

Finally, the Reviewer inspects the complete git diff against the plan to catch duplicated logic, edge cases, or unintended regressions.

## Takeaway

> Orchestrating specialized agents in a stateful loop lifted multi-file refactor success rates from ~30% to over 82%—right inside the terminal.`,
  },
  {
    id: 'why-i-ripped-out-pinecone-for-direct-context-tars',
    title: 'Why I Ripped Out Pinecone for Direct Context Grounding in T.A.R.S',
    description:
      'Vector RAG is often overkill for <10k-token knowledge bases. How moving T.A.R.S to full-context Edge SSE streaming cut latency and killed 504 timeouts.',
    date: 'DEC 2026',
    readTime: '5 MIN READ',
    category: 'Systems & Architecture',
    pills: ['RAG vs Long-Context', 'Vercel Edge', 'SSE'],
    imageUrl: '/assets/project_thumbnail/portfolio.webp',
    shadowColor: 'bg-brutal-yellow',
    link: '/blogs/why-i-ripped-out-pinecone-for-direct-context-tars',
    content: `When I first wired up **T.A.R.S** and **C.A.S.E** on this portfolio, I built the textbook RAG pipeline: split \`nikunj.md\` by headings, generate embeddings, upsert chunks into **Pinecone**, and query top-k matches on every user message.

Then I actually measured it in production—and ripped Pinecone out completely.

## Where Small-Scale Vector RAG Hurts

For a million-document enterprise corpus, vector search is indispensable. For a **~1,500-token developer profile**, vector RAG introduced three unnecessary failure modes:

- **Retrieval Mismatch:** Asking *"What makes Nikunj different from other students?"* doesn't share exact keywords with a project entry like *CivicResolve*, so top-k chunking often missed his strongest evidence.
- **Cold-Start & Hop Latency:** Embedding the query + calling Pinecone over the network + sending chunks to an LLM added extra round-trips before a single token was even generated.
- **Index Drift:** Updating a new internship or project meant remembering to re-run a seeding script just to keep the vector DB in sync.

## The Fix: Direct Context Grounding + Streaming Fallback

Modern open-weights and hosted models ship with **256k to 1M token context windows**. Injecting the entire curated profile directly into the system prompt costs ~1,500 tokens—less than 1% of the window—with **100% recall** and zero retrieval hops.

To make it rock-solid on **Vercel Edge Functions** (which enforce a ~25s initial-response limit), I paired direct grounding with a streaming multi-provider chain:

\`\`\`text
POST /api/tars (stream: true)
  ├─ 1. Vercel KV Rate Limit (800ms timeout guard)
  ├─ 2. Direct Grounded System Prompt (TARS / CASE)
  └─ 3. First-Token-Budgeted Provider Chain:
       ├─ nvidia/nemotron-3.5-lightning:free  (TTFB ~1.3s)
       ├─ nvidia/nemotron-3.5-super-vl:free   (Backup)
       ├─ openrouter/free                     (Live Auto-Router)
       └─ google/gemma-4-26b-a4b-it:free      (Final Backup)
\`\`\`

As soon as the first content delta arrives (~1.3s–2s), Vercel Edge flushes HTTP 200 SSE headers and streams tokens straight into the console—completely eliminating 504 gateway timeouts.

## Lesson Learned

> Before spinning up a vector database, check your total corpus size. If your entire knowledge base fits comfortably under 5k–10k tokens, direct grounded context is faster, cheaper, and strictly more accurate.`,
  },
  {
    id: 'designing-pomniter-searchable-memories',
    title: 'Designing Pomniter: From Screenshots to Searchable Memories (Part 2)',
    description:
      'OCR alone forgets context. How Pomniter combines local multimodal embeddings, ChromaDB, and Ollama to search screenshots the way human memory works.',
    date: 'APR 2026',
    readTime: '5 MIN READ',
    category: 'Systems & Architecture',
    pills: ['Pomniter', 'Open Source', 'Local AI'],
    imageUrl: '/assets/project_thumbnail/pomniter.webp',
    shadowColor: 'bg-brutal-blue',
    link: '/blogs/designing-pomniter-searchable-memories',
    content: `One change since Part 1: the project formerly called Breadcrumb is now **Pomniter**—inspired by the Russian word *помнить (pomnit)*, meaning *"to remember."*

You can follow the live project direction at https://pomniter.nikunjmaheshwari.in/ and on GitHub at https://github.com/markstone111/pomniter-app.

## Why OCR Alone Isn't Enough

Consider a screenshot containing a single line:

\`\`\`text
mid = left + (right - left) / 2
\`\`\`

Traditional OCR extracts those characters. What it *misses* is the meaning:

- It is a programming concept
- It relates to Data Structures & Algorithms (Binary Search)
- It prevents integer overflow during index calculation
- It was probably saved for interview prep

If two months later you search *"that binary search overflow trick I saved before interviews"*, keyword search returns nothing. **Pomniter** has to understand what the screenshot represents, not just match literal pixels of text.

## The Local-First Retrieval Loop

Rather than shipping private screenshots—passwords, OTPs, university notices, lecture notes—to cloud servers, Pomniter keeps the entire pipeline **on-device**:

\`\`\`text
Flutter Background Capture
  └─> Universal Sentence Encoder + Local Ollama Embeddings
        └─> ChromaDB Vector Store + Cosine Deduplication
              └─> Hybrid Retrieval (Semantic + Exact Match)
\`\`\`

### What Version 1 Focuses On

It is tempting to build auto-reminders, flashcard generators, and chat agents all at once. Instead, Pomniter nails one core loop first:

1. **Capture:** Automatically detect and index new screenshots across Android, iOS, Windows, macOS, and Linux.
2. **Understand:** Extract semantic meaning alongside exact text tokens.
3. **Deduplicate:** Collapse near-identical accidental double-screenshots via cosine similarity.
4. **Retrieve:** Answer fuzzy human memory queries in natural language—100% offline and private.

> The whole point of Pomniter is to reduce the amount of remembering required from the user. Let the system do the recall work.`,
  },
  {
    id: 'problem-with-screenshots-memory',
    title: "The Problem with Screenshots Isn't Storage. It's Memory. (Part 1)",
    description:
      'We save hundreds of screenshots thinking our future selves will need them—then never find them again. Why screenshots should behave like a second brain.',
    date: 'MAR 2026',
    readTime: '4 MIN READ',
    category: 'Product Engineering',
    pills: ['Productivity', 'Second Brain', 'Pomniter'],
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    shadowColor: 'bg-brutal-purple',
    link: '/blogs/problem-with-screenshots-memory',
    content: `Every day, we take screenshots.

A coding trick we might need later. A recipe someone shared. A travel itinerary. A tweet with a sharp insight. An interview question. A reminder.

At that exact moment, every screenshot feels important. So we save it—and then almost never look at it again.

After a few months, our gallery holds hundreds or thousands of screenshots. We *know* the information is sitting somewhere on our phone, yet finding it often takes longer than searching the internet all over again.

## Why Existing Gallery Apps Fall Short

Most gallery apps already offer folders, albums, and basic OCR search. Useful—but they still force **you** to remember what you are looking for.

Suppose you saved a screenshot explaining a neat BFS traversal trick. Chances are you don't remember:

- Which month you saved it
- What filename the OS assigned it
- Whether the literal letters \`BFS\` even appear in the image
- Which album it landed in

You only remember the **idea**. Current search tools aren't built for memory.

## Screenshots Are Breadcrumbs

When I audited my own screenshot folder, I realized they weren't random images at all. They were things my past self intentionally flagged as worth keeping: programming notes, university notices, recipes, and reminders.

In other words, screenshots have quietly become everyone's **accidental personal knowledge base**—just one without an index.

## Searching by Memory

What if you could ask your screenshot library questions the way you think?

- *"Show me the screenshot where I saved the BFS trick."*
- *"Find that paneer recipe from a few months ago."*
- *"What screenshots do I have saved about operating systems?"*

That question sparked **Pomniter** (originally codenamed *Breadcrumb*): turning forgotten screenshots from dead storage into an intelligent, searchable second brain.`,
  },
  {
    id: 'should-i-bunk-zero-failure-math-engine',
    title: 'Should I Bunk? Designing a Zero-Failure Attendance Math Engine',
    description:
      'From a v1 Flask Logistic Regression predictor to v2: pure deterministic equations, 4 real college attendance states, and interactive Android Home Screen widgets.',
    date: 'OCT 2026',
    readTime: '6 MIN READ',
    category: 'Product Engineering',
    pills: ['React Native', 'Expo', 'Android Widgets'],
    imageUrl: '/assets/project_thumbnail/should-i-bunk.webp',
    shadowColor: 'bg-brutal-yellow',
    link: '/blogs/should-i-bunk-zero-failure-math-engine',
    content: `In most universities, maintaining **75%** or **80%** attendance is non-negotiable. Falling even 0.1% below the threshold can mean debarment from exams or lost internal marks.

Yet most attendance trackers fail students in real life: manual counters drift out of sync, they break when a subject has both a morning lecture and an afternoon lab on the same day, or they depend on sleep-prone free cloud servers.

**Should I Bunk?** started as an ML-backed app using a Python Flask Logistic Regression model (actively used by 100+ students at NEHU) and evolved in **v2** into an offline-first, deterministic attendance commander.

## The Zero-Failure Mathematical Engine

The core invariant of v2 is simple: **the app will never advise you to bunk if your safety margin is zero.**

Let:

- \`A\` = Weighted Attended Classes
- \`N\` = Weighted Total Classes Held
- \`T\` = Target Fraction (e.g., \`0.75\` for 75%)

### 1. Safe Bunk Buffer (B)

How many consecutive classes can you skip while keeping \`A / (N + B) >= T\`?

\`\`\`text
B = floor( (A - T * N) / T )
// If B <= 0 or current attendance < T, then B = 0
\`\`\`

### 2. Deficit Recovery Count (C)

If your attendance has already dipped below target (\`A / N < T\`), how many consecutive classes must you attend to climb back to \`T\`?

\`\`\`text
C = ceil( (T * N - A) / (1 - T) )
\`\`\`

## Modeling Real College Edge Cases

Real timetables aren't binary. Should I Bunk? supports four explicit states and weighted slots (lectures vs 2x-weight labs):

- **Present:** Full attendance credit added.
- **Absent:** Penalty registered against buffer.
- **Duty Leave / OD:** Approved college fest, sports, or official duty—credited without punishing stats.
- **Cancelled:** Professor absent or holiday—excluded cleanly from total held classes.

## Dual-Way Native Android Home Screen Widgets

To eliminate friction between classes, v2 includes native Android home screen widgets (\`ClassCommanderWidget\` 4x2 and \`QuickGlanceWidget\` 2x2) powered by a headless background task handler—allowing **1-tap Attended / Bunked / Cancelled marking** right from the home screen with instant app synchronization and smart local notifications.

Explore the open-source codebase on GitHub: https://github.com/markstone111/Should_I_Bunk`,
  },
  {
    id: 'offline-first-civic-ai-systems',
    title: 'Offline-First Civic AI: SMS Fallbacks & Fast Edge Triage',
    description:
      'Why heavy vision LLMs break in disaster zones—and how CivicResolve and KaSunwai pair offline queueing with Random Forest triage and Go/FastAPI routing.',
    date: 'NOV 2026',
    readTime: '5 MIN READ',
    category: 'Systems & Architecture',
    pills: ['CivicResolve', 'KaSunwai', 'Edge ML'],
    imageUrl: '/assets/project_thumbnail/civicresolve.webp',
    shadowColor: 'bg-brutal-green',
    link: '/blogs/offline-first-civic-ai-systems',
    content: `When building civic infrastructure apps like **CivicResolve** and **KaSunwai**, it is easy to assume stable 4G/5G connectivity and unlimited cloud LLM budgets.

In real-world disaster and low-connectivity regions across Northeast India, both assumptions fail immediately.

## Designing for Connectivity Dropouts

When roads flood or power fails, citizens need to report emergencies *when the network is at its worst*. In **CivicResolve**, we treated offline resilience as a first-class architectural constraint:

\`\`\`text
Citizen / Worker Client (React Native)
  ├─ Online  ──> Node.js API ──> Random Forest Severity ──> Firestore + FCM
  └─ Offline ──> Local Queue ──> Offline-to-SMS Fallback ──> Geo-Disaster Routing
\`\`\`

- **Local Queueing & Offline-to-SMS Fallback:** Critical reports never vanish behind a spinner; they queue locally and fall back to structured SMS dispatch when mobile data drops completely.
- **Role-Separated Flows:** Separate Citizen reporting, Field-Worker resolution, and Admin monitoring interfaces prevent noisy permissions and keep field apps lightweight.

## Why Random Forest Beat Heavy Vision LLMs for Triage

In **CivicResolve**, severity scoring runs on a **Random Forest** classifier over structured text and image features rather than routing every ticket through a large vision-language model.

Why?

1. **Predictable Latency:** Sub-second triage even when hundreds of reports arrive simultaneously during a storm.
2. **Zero Rate-Limit Surprises:** No upstream API throttling during peak civic emergencies.
3. **Deterministic Scoring:** Clear, reproducible priority tiers that municipal teams can audit—a key factor when **CivicResolve** was shortlisted for technical evaluation by the **Government of Meghalaya**.

Meanwhile, in **KaSunwai**, we paired **Go** (for high-concurrency multi-region routing and Supabase WebSockets/FCM) with **FastAPI + OCR + Gemini AI** for deeper agency classification when full connectivity is available.

## Takeaway

> Great AI engineering isn't about forcing the biggest model everywhere—it's knowing when a fast Random Forest + SMS queue outperforms a heavyweight LLM.`,
  },
];
