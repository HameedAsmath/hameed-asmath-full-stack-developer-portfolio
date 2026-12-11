{
/* ------------------------------------------------------------------
   Content. Edit links and text here. A link with an empty href shows
   as plain text until you add the URL (for example the Play Store).
------------------------------------------------------------------- */
const COLORS = { ui: "var(--ui)", api: "var(--api)", data: "var(--data)", ai: "var(--ai)", infra: "var(--infra)", edu: "var(--edu)", work: "var(--work)", proj: "var(--proj)", root: "var(--root)" };
const KIND_NAME = { ui: "UI", api: "API", data: "Data", ai: "AI", infra: "Infra", edu: "Education", work: "Work", proj: "Project", root: "Trace" };

/* Career: months on a real time axis. */
const CAREER = {
  from: "2019-08", to: "2027-01",
  ticks: ["2020", "2021", "2022", "2023", "2024", "2025", "2026"],
  spans: [
    { label: "hameed.career()", sub: "2019 to now", kind: "root", s: "2019-08", e: "2027-01", d: 0,
      what: "Mechatronics graduate, then nearly four years shipping full stack and AI features in production, with side projects that each took one hard problem apart.",
      why: "Click any span to see what happened in it." },
    { label: "B.E. Mechatronics Engineering", sub: "Chennai Institute of Technology", kind: "edu", s: "2019-08", e: "2023-03", d: 1, dates: "Aug 2019 to Mar 2023",
      what: "CGPA 8.76, First Class with Distinction. ₹4,00,000 merit scholarship and a place in the top 50 of the Anna University rank list.",
      why: "Mechatronics taught me to see any machine as sensors, controllers and feedback, which is still how I read software." },
    { label: "ParkEasy", sub: "MERN side project", kind: "proj", s: "2023-04", e: "2023-10", d: 1, dates: "2023",
      what: "A parking booking app on React, Express, MongoDB and Stripe, with JWT login and admin-only routes.",
      why: "Auth, payments and roles in one app, end to end. Traced in full further down." },
    { label: "Full Stack Developer (MERN)", sub: "SurveySparrow", kind: "work", s: "2023-05", e: "2025-06", d: 1, dates: "May 2023 to Jun 2025",
      what: "Built Infer AI, the LLM features inside the ThriveSparrow HR platform, and owned MERN features end to end. Cut DOM render overhead by 85% on large lists with virtualisation, and added XSS sanitisation, API validation and i18n.",
      why: "On my own initiative, I built an n8n workflow that compared Slack messages with leave records and emailed people who had not applied for leave." },
    { label: "AI Full Stack Developer", sub: "Spark18", kind: "work", s: "2025-07", e: "2027-01", d: 1, dates: "Jul 2025 to now",
      what: "Features across MERN, Next.js and Python. Real-time voice AI with WebRTC, speech-to-text and text-to-speech; an AI interviewer; an enterprise RAG platform on LangChain, LangGraph and Qdrant.",
      why: "Observability first with Pydantic Logfire, then lower inference cost through better prompting, response caching and async processing." },
    { label: "Perpetual futures exchange", sub: "side project", kind: "proj", s: "2026-05", e: "2026-10", d: 1, dates: "May to Sep 2026",
      what: "An exchange built from scratch: in-memory matching, funding, liquidations and a live trading screen.",
      why: "Traced in full further down." },
    { label: "Voice AI interviewer", sub: "side project", kind: "proj", s: "2026-08", e: "2026-09", d: 1, dates: "Aug 2026",
      what: "Live voice interviews over WebRTC, with questions from the candidate's own GitHub.",
      why: "Traced in full further down." },
    { label: "Screenshot search app", sub: "Google Play, early access", kind: "proj", s: "2026-09", e: "2027-01", d: 1, dates: "Sep 2026 to now",
      what: "Finds screenshots by meaning with CLIP running entirely on the phone.",
      why: "Traced in full further down." },
    { label: "Agentic AI app builder", sub: "side project", kind: "proj", s: "2026-11", e: "2027-01", d: 1, dates: "Nov 2026 to now",
      what: "Prompt to a published full-stack app, with agent memory and sandboxed builds.",
      why: "Traced in full further down." },
  ],
};

/* Projects: schematic traces, 0 to 100 = order and overlap of steps. */
const PROJECTS = [
  {
    id: "app-builder", title: "Agentic AI app builder",
    tag: "Describe an app in a sentence. An agent builds a full Next.js and Supabase app, runs it in a sandbox, shows a live preview and publishes it to Vercel.",
    links: [["Live demo", "https://ai-app-builder-phi-taupe.vercel.app/login"], ["Code on GitHub", "https://github.com/HameedAsmath/AI-App-Builder"]],
    traceTitle: "Trace: one prompt to a published app",
    spans: [
      { label: "prompt → published app", sub: "Next.js", layer: "ui", s: 0, e: 100, d: 0, what: "The whole run, from the user's sentence to a live URL.", why: "Every step below is saved as an event, so the browser can rebuild this view after a refresh." },
      { label: "POST /runs", sub: "FastAPI", layer: "api", s: 0, e: 5, d: 1, what: "The API records the run and returns at once.", why: "Agent runs take minutes, far too long to hold inside one web request." },
      { label: "enqueue run", sub: "Postgres queue", layer: "data", s: 4, e: 9, d: 1, what: "The run waits in a Postgres-backed queue.", why: "One database for state and queue means fewer moving parts to fail." },
      { label: "claim run", sub: "FOR UPDATE SKIP LOCKED", layer: "data", s: 9, e: 13, d: 1, what: "A worker locks the next run so no other worker takes it.", why: "If a worker dies, its runs are marked failed with a reason instead of hanging." },
      { label: "load memory", sub: "LangMem, notes, summary", layer: "ai", s: 13, e: 21, d: 1, what: "User preferences from Postgres, project notes from git, and a rolling summary of older turns.", why: "Three layers so the agent remembers the user without resending the whole history." },
      { label: "plan and write code", sub: "Deep Agent + Claude", layer: "ai", s: 21, e: 68, d: 1, what: "A LangGraph Deep Agent plans the app and writes it file by file.", why: "Typed tools and a filesystem keep long tasks on track." },
      { label: "run in sandbox", sub: "E2B", layer: "infra", s: 30, e: 76, d: 2, what: "Code runs in an isolated per-project sandbox.", why: "Generated code is untrusted. Secrets and OAuth tokens stay on the worker, outside the sandbox." },
      { label: "stream events", sub: "SSE, replayable", layer: "api", s: 5, e: 97, d: 1, what: "Progress streams to the browser as it happens.", why: "Events are persisted first, so a reconnecting browser replays what it missed." },
      { label: "build, fix, publish", sub: "Vercel", layer: "infra", s: 76, e: 94, d: 1, what: "A production build is deployed to Vercel.", why: "If the build fails, the agent reads the error and fixes it before publishing." },
      { label: "live preview", sub: "Next.js", layer: "ui", s: 68, e: 100, d: 1, what: "The user sees the running app and its code.", why: "Seeing it run is the fastest feedback loop for the next prompt." },
    ],
    solved: [
      ["Agents forget their users", "Three memory layers: preferences extracted by LangMem into Postgres, project notes versioned in git, and a rolling summary that keeps the prompt small."],
      ["Generated code is untrusted", "Every project runs in its own E2B sandbox, with secrets and OAuth tokens kept on the worker."],
      ["Runs fail halfway", "A separate worker fed by a Postgres queue; dead workers mark their runs failed, and failed builds get fixed by the agent before publishing."],
      ["A refresh loses progress", "Every step is saved as an event and streamed over SSE, so a reconnecting browser replays what it missed."],
    ],
    stack: ["Next.js", "Python 3.12", "FastAPI", "SQLAlchemy", "PostgreSQL", "LangGraph Deep Agents", "Claude", "LangMem", "E2B", "Vercel", "LangSmith"],
  },
  {
    id: "perp", title: "Perpetual futures exchange",
    tag: "A working crypto derivatives exchange, built from scratch: order matching, margin, funding, liquidation and a live trading screen.",
    links: [["Live exchange", "https://perp-new-web.vercel.app/"], ["Code on GitHub", "https://github.com/HameedAsmath/perp-v2-db-version"]],
    traceTitle: "Trace: one limit order",
    spans: [
      { label: "place order", sub: "React trading UI", layer: "ui", s: 0, e: 100, d: 0, what: "A trader places a limit order and watches it fill.", why: "Everything the trader sees comes back over WebSockets, not polling." },
      { label: "POST /order", sub: "API server", layer: "api", s: 0, e: 9, d: 1, what: "The API validates the order.", why: "Bad orders stop here, before they reach the engine." },
      { label: "XADD orders", sub: "Redis Streams", layer: "data", s: 8, e: 15, d: 1, what: "The order joins a stream read by the engine's consumer group.", why: "A stream keeps order and survives a slow consumer." },
      { label: "match in memory", sub: "matching engine", layer: "api", s: 15, e: 30, d: 1, what: "The order book, positions and balances all live in memory.", why: "A database can't sit on the hot path of every order." },
      { label: "margin, funding, liquidation", sub: "risk checks", layer: "api", s: 18, e: 30, d: 2, what: "Mark prices, funding payments, liquidations, an insurance fund and auto-deleveraging.", why: "These keep accounts solvent when the market moves fast." },
      { label: "XACK after processing", sub: "Redis Streams", layer: "data", s: 30, e: 34, d: 1, what: "The engine acknowledges the order only after handling it.", why: "An order caught in a crash stays pending instead of vanishing." },
      { label: "push depth and fills", sub: "WebSocket", layer: "api", s: 34, e: 44, d: 1, what: "The new order book and fills go out to subscribers.", why: "Traders see the book move the moment it changes." },
      { label: "update the book view", sub: "React", layer: "ui", s: 42, e: 54, d: 1, what: "The depth chart and positions re-render.", why: "Only what changed is redrawn." },
      { label: "write fills and candles", sub: "PostgreSQL, async", layer: "data", s: 34, e: 78, d: 1, what: "Orders, fills and candles are written after matching.", why: "Durable history without slowing the match." },
      { label: "snapshot state", sub: "restored on restart", layer: "infra", s: 62, e: 100, d: 1, what: "The engine saves users, positions and the order book, and loads the snapshot on startup.", why: "Memory disappears on a crash; the snapshot brings it back." },
    ],
    solved: [
      ["Matching has to be fast", "The order book, positions and balances live in memory; PostgreSQL is written after matching, never before it."],
      ["Memory disappears on a crash", "Snapshots restore engine state on restart, and orders are acknowledged on Redis Streams only after processing."],
      ["Risk has to be handled", "Mark prices, funding, liquidations, an insurance fund and auto-deleveraging."],
      ["Knowing the real limit", "k6 and Prometheus: about 100 orders a second at 0% failures (p95 129 ms). At 200 a second, the bottleneck was a growing Redis stream backlog."],
    ],
    stack: ["TypeScript", "Bun", "React", "WebSockets", "Redis Streams", "PostgreSQL", "Prisma", "Prometheus", "Grafana", "k6"],
  },
  {
    id: "interviewer", title: "Real-time voice AI interviewer",
    tag: "A candidate shares their GitHub, then talks live with an AI interviewer that asks about their own projects and scores the call afterwards.",
    links: [["Live demo", "https://ai-interviewer-frontend-cyan.vercel.app/"], ["Code on GitHub", "https://github.com/HameedAsmath/ai-interviewer"]],
    traceTitle: "Trace: one interview",
    spans: [
      { label: "one interview", sub: "React", layer: "ui", s: 0, e: 100, d: 0, what: "From sharing a GitHub profile to reading the score.", why: "The live call sits in the middle; everything slow happens before or after it." },
      { label: "read repos, write questions", sub: "LLM", layer: "ai", s: 0, e: 12, d: 1, what: "Questions are generated from the candidate's own repositories.", why: "Each interview is about work the candidate actually did." },
      { label: "relay SDP offer", sub: "Bun + Express", layer: "api", s: 12, e: 17, d: 1, what: "The server only passes the WebRTC connection offer along.", why: "It sets up the call, then steps out of the audio path." },
      { label: "voice conversation", sub: "WebRTC ↔ OpenAI Realtime", layer: "ai", s: 17, e: 82, d: 1, what: "Audio flows straight between the browser and OpenAI Realtime.", why: "No server hop means lower lag, which is what makes it feel like a conversation." },
      { label: "candidate transcript", sub: "Deepgram, live", layer: "ai", s: 18, e: 82, d: 2, what: "The candidate's speech is transcribed as they talk.", why: "Transcription runs beside the call, never in front of it." },
      { label: "interviewer transcript", sub: "sideband WebSocket", layer: "api", s: 18, e: 82, d: 2, what: "A sideband connection records the interviewer's side.", why: "Recording without touching the audio stream." },
      { label: "save transcript", sub: "PostgreSQL via Prisma", layer: "data", s: 82, e: 88, d: 1, what: "The full conversation is stored.", why: "Scoring works from the saved record, not the live call." },
      { label: "score and feedback", sub: "Gemini, async", layer: "ai", s: 88, e: 100, d: 1, what: "Gemini scores the transcript and writes structured feedback.", why: "Scoring after the call keeps the call itself fast." },
    ],
    solved: [
      ["Voice lag kills conversation", "Audio goes browser to OpenAI over WebRTC; my server only relays the connection offer."],
      ["Recording without slowing the call", "A sideband WebSocket and live Deepgram transcription run beside the audio, not in it."],
      ["Generic questions", "Questions come from the candidate's own repositories."],
      ["Scoring without slowing the call", "Gemini scores the saved transcript afterwards, asynchronously."],
    ],
    stack: ["React", "Bun", "Express", "Prisma", "PostgreSQL", "OpenAI Realtime", "WebRTC", "Deepgram", "Gemini", "Turborepo"],
  },
  {
    id: "screenshots", title: "On-device screenshot search",
    tag: "An Android app that finds any screenshot by what it shows, with the AI running entirely on the phone. In early access on Google Play.",
    links: [["Google Play, early access", ""], ["Code on GitHub", "https://github.com/HameedAsmath/screenshort-organizer-flutter"]],
    traceTitle: "Trace: index a screenshot, then find it",
    spans: [
      { label: "find a screenshot", sub: "Flutter", layer: "ui", s: 0, e: 100, d: 0, what: "Indexing happens in the background; search happens when you type.", why: "Both halves run on the phone, so nothing leaves the device." },
      { label: "preprocess image", sub: "resize, 224 px crop", layer: "ai", s: 0, e: 14, d: 1, what: "Each screenshot is resized and centre-cropped the way CLIP expects.", why: "Ported to Dart so no server is needed." },
      { label: "encode image", sub: "CLIP ViT-B/32, ONNX", layer: "ai", s: 14, e: 40, d: 1, what: "A quantized CLIP image encoder turns it into a 512-number vector.", why: "Screenshots hold tickets, chats and bank details; inference stays on the phone." },
      { label: "store vector", sub: "SQLite", layer: "data", s: 40, e: 47, d: 1, what: "Vectors, tags and metadata are saved locally.", why: "Search is instant and works offline." },
      { label: "group into pools", sub: "spherical k-means", layer: "ai", s: 47, e: 66, d: 1, what: "k-means++ seeding, on a background isolate; CLIP names each pool from text labels.", why: "Hundreds of unsorted images become browsable groups without manual tagging." },
      { label: "type a query", sub: "search box", layer: "ui", s: 66, e: 71, d: 1, what: "You describe what you remember.", why: "Instead of scrolling back by date, you search by what you remember." },
      { label: "tokenize", sub: "BPE, ported to Dart", layer: "ai", s: 71, e: 78, d: 1, what: "CLIP's byte-level BPE tokenizer splits the words.", why: "No Dart version existed in the app, so I wrote one." },
      { label: "encode text", sub: "CLIP text encoder", layer: "ai", s: 78, e: 89, d: 1, what: "The query becomes a vector in the same space as the images.", why: "Words and pictures can now be compared directly." },
      { label: "rank by cosine similarity", sub: "on device", layer: "data", s: 89, e: 100, d: 1, what: "The closest screenshots come first.", why: "A simple measure that works well once both live in one space." },
    ],
    solved: [
      ["Screenshots get lost", "In Google Photos they pile up next to camera photos; here you search by what they show."],
      ["Screenshots are private", "A quantized CLIP model runs through ONNX Runtime on the phone, so no image leaves the device."],
      ["CLIP in Dart", "Ported CLIP's byte-level BPE tokenizer and image preprocessing to Dart."],
      ["Hundreds of unsorted images", "Spherical k-means groups them into pools, named by CLIP."],
    ],
    stack: ["Flutter", "Dart", "Riverpod", "ONNX Runtime", "CLIP ViT-B/32", "SQLite"],
  },
  {
    id: "parkeasy", title: "ParkEasy, a MERN booking app",
    tag: "Users find and book parking lots and pay with Stripe; admins manage the lots.",
    links: [["Code on GitHub", "https://github.com/HameedAsmath/ParkEasy"]],
    traceTitle: "Trace: one booking",
    spans: [
      { label: "book a parking slot", sub: "React", layer: "ui", s: 0, e: 100, d: 0, what: "From logging in to a confirmed, paid booking.", why: "A full MERN flow: React, Express, MongoDB, Node.js." },
      { label: "POST /login", sub: "JWT in a cookie", layer: "api", s: 0, e: 12, d: 1, what: "The server checks the password and sets a JWT cookie.", why: "Every later request carries the session automatically." },
      { label: "GET parkings", sub: "MongoDB via Mongoose", layer: "data", s: 12, e: 26, d: 1, what: "Available lots load from MongoDB.", why: "Mongoose models for users, lots and bookings keep the shape consistent." },
      { label: "choose a lot", sub: "React Router", layer: "ui", s: 26, e: 38, d: 1, what: "The user picks a lot and a slot.", why: "Client-side routing keeps the flow quick." },
      { label: "create checkout session", sub: "Express + Stripe", layer: "api", s: 38, e: 50, d: 1, what: "The server creates a Stripe Checkout session.", why: "Card details never touch my server." },
      { label: "pay", sub: "Stripe Checkout", layer: "infra", s: 50, e: 78, d: 1, what: "The user pays on Stripe's page.", why: "Payments handled by a provider built for it." },
      { label: "update payment status", sub: "Mongoose", layer: "data", s: 78, e: 90, d: 1, what: "The booking is marked paid on the server.", why: "A booking only counts once payment is confirmed." },
      { label: "booking confirmed", sub: "React", layer: "ui", s: 90, e: 100, d: 1, what: "The user sees their booking.", why: "The end of the flow." },
    ],
    solved: [
      ["Only admins manage lots", "Create, update and delete routes are guarded by admin middleware."],
      ["Sessions without friction", "JWT authentication carried in cookies."],
      ["Payment you can trust", "Stripe Checkout, with each booking's payment status updated on the server."],
      ["Shipping it", "Backend deployed on Vercel."],
    ],
    stack: ["MongoDB", "Mongoose", "Express", "React", "React Router", "Node.js", "JWT", "Stripe", "Vercel"],
  },
];

/* ---------------- helpers ---------------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const month = (ym) => { const [y, m] = ym.split("-").map(Number); return y * 12 + (m - 1); };

function buildTrace(container, spans, opts) {
  const wrap = h("div", "trace-wrap");
  const trace = h("div", "trace");
  const details = h("aside", "details");
  details.setAttribute("aria-live", "polite");
  wrap.append(trace, details);
  container.append(wrap);

  const pos = opts.pos;
  if (opts.ticks) {
    const axis = h("div", "axis");
    axis.append(h("div"));
    const lane = h("div", "lane");
    opts.ticks.forEach((t) => { const tk = h("span", "tick", t); tk.style.left = pos(`${t}-01`, 0) + "%"; lane.append(tk); });
    axis.append(lane);
    trace.append(axis);
  }

  const track = h("div", "track");
  (opts.grid || []).forEach((g) => { const gl = h("span", "grid"); gl.style.left = g + "%"; track.append(gl); });
  const playhead = h("span", "playhead");
  track.append(playhead);
  trace.append(track);

  const rows = spans.map((sp, i) => {
    const row = h("button", "row");
    row.type = "button";
    row.style.setProperty("--d", sp.d || 0);
    const color = COLORS[sp.kind || sp.layer];
    const name = h("span", "name");
    const dot = h("span", "dot"); dot.style.background = color;
    name.append(dot, h("b", null, sp.label), h("small", null, sp.sub || ""));
    const lane = h("span", "lane");
    const bar = h("span", "span");
    const left = pos(sp.s, 0), right = pos(sp.e, 1);
    bar.style.left = left + "%";
    bar.style.width = Math.max(right - left, 0.9) + "%";
    bar.style.background = color;
    bar.style.setProperty("--delay", `${120 + i * 110}ms`);
    lane.append(bar);
    row.append(name, lane);
    row.setAttribute("aria-label", `${sp.label}, ${KIND_NAME[sp.kind || sp.layer]}. Show details`);
    row.addEventListener("click", () => select(i));
    trace.append(row);
    return row;
  });

  function select(i) {
    const sp = spans[i];
    rows.forEach((r, j) => r.setAttribute("aria-pressed", String(i === j)));
    details.textContent = "";
    const meta = h("div", "meta");
    const sw = h("i"); sw.style.background = COLORS[sp.kind || sp.layer];
    meta.append(sw, document.createTextNode([KIND_NAME[sp.kind || sp.layer], sp.dates || sp.sub].filter(Boolean).join(", ")));
    details.append(meta, h("h3", null, sp.label));
    details.append(h("h5", null, opts.whatLabel || "What happens"), h("p", null, sp.what));
    details.append(h("h5", null, opts.whyLabel || "Why it's built this way"), h("p", null, sp.why));
  }
  select(opts.initial || 0);

  const sweep = 120 + spans.length * 110 + 600;
  trace.style.setProperty("--sweep", `${sweep}ms`);
  return {
    play() {
      if (reduce) return;
      trace.classList.remove("playing");
      trace.classList.add("armed");
      void trace.offsetWidth;
      requestAnimationFrame(() => trace.classList.add("playing"));
    },
    arm() { if (!reduce) trace.classList.add("armed"); },
  };
}

/* ---------------- career ---------------- */
const c0 = month(CAREER.from), c1 = month(CAREER.to);
const careerPos = (v) => ((month(v) - c0) / (c1 - c0)) * 100;
const careerHost = document.querySelector('[data-trace="career"]');
const career = buildTrace(careerHost, CAREER.spans, {
  pos: careerPos, ticks: CAREER.ticks, grid: CAREER.ticks.map((t) => careerPos(`${t}-01`)),
  whatLabel: "What happened", whyLabel: "Worth knowing", initial: 0,
});
career.arm();
setTimeout(() => career.play(), 250);
document.querySelector('[data-replay="career"]').addEventListener("click", () => career.play());

/* ---------------- projects ---------------- */
const list = document.getElementById("project-list");
const players = [];
PROJECTS.forEach((p) => {
  const art = h("article", "proj"); art.id = p.id;
  const head = h("header", "proj-head");
  head.append(h("h3", null, p.title), h("p", "tag", p.tag));
  const ul = h("ul", "plinks");
  p.links.forEach(([label, href]) => {
    const li = h("li");
    if (href) { const a = h("a", null, label); a.href = href; a.target = "_blank"; a.rel = "noopener"; li.append(a); }
    else { li.className = "muted"; li.textContent = label; }
    ul.append(li);
  });
  head.append(ul);
  art.append(head);

  const th = h("div", "trace-head");
  th.append(h("h4", null, p.traceTitle));
  const rb = h("button", "replay", "Replay"); rb.type = "button";
  th.append(rb);
  art.append(th);
  const host = h("div");
  art.append(host);
  const player = buildTrace(host, p.spans, { pos: (v) => v, grid: [25, 50, 75] });
  player.arm();
  rb.addEventListener("click", () => player.play());
  players.push([host, player]);

  const dl = h("dl", "solved");
  p.solved.forEach(([t, d]) => { const div = h("div"); div.append(h("dt", null, t), h("dd", null, d)); dl.append(div); });
  const sh = h("h4", null, "Problems solved");
  sh.className = "visually-hidden";
  art.append(dl);

  const st = h("p", "stack");
  p.stack.forEach((s) => st.append(h("span", null, s)));
  art.append(st);
  list.append(art);
});

if ("IntersectionObserver" in window && !reduce) {
  const seen = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !seen.has(en.target)) {
        seen.add(en.target);
        const pair = players.find(([el]) => el === en.target);
        if (pair) pair[1].play();
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.35 });
  players.forEach(([el]) => io.observe(el));
}
}
