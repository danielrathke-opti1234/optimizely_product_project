import React, { useState } from "react";

/* ============================================================
   PERSONALIZATION USER FLOWS BY EXPERTISE
   Brainstorm board for Product Marketing, December 2026.
   Companion to the Agentic Personalization Maturity Model.
   ============================================================ */

const C = {
  lf: "#ABFF44",
  grass: "#7DDD3D",
  gtg: "#3AB533",
  fir: "#08251A",
  midFir: "#0D4A29",
  lightFir: "#197B5D",
  n1: "#FFFFFF",
  n2: "#EFF6E9",
  n3: "#E4F0DA",
  blue: "#91DBDA",
  sand: "#FFF0CC",
  pink: "#FF9BBA",
};

/* ---------------------- THE CAST ---------------------- */

const AGENTS = {
  planner: { name: "Personalization Planning", short: "Personalization Planning", kind: "New agent" },
  interpreter: { name: "Contextual Bandit Interpretation", short: "Contextual Bandit Interpretation", kind: "New agent" },
  analyst: { name: "Personalization Results Analysis", short: "Personalization Results Analysis", kind: "New agent" },
  strategist: { name: "Personalization Strategist", short: "Strategist", kind: "Virtual teammate" },
  limitless: { name: "Limitless 1:1 Personalization", short: "Limitless", kind: "Mark solution" },
};

const TAGS = {
  Live: { bg: C.lf, fg: C.fir },
  "Before Q1": { bg: C.sand, fg: C.fir },
  "Q1 2027": { bg: C.blue, fg: C.fir },
};

/* ---------------------- THE FIVE STEPS ---------------------- */

const STAGES = [
  { n: "01", name: "Find the opportunity", q: "Where would relevance change an outcome?" },
  { n: "02", name: "Check it and choose the approach", q: "Does the data support it, and is it a rule or a bandit?" },
  { n: "03", name: "Build and launch", q: "What changes, for whom, and is it ready to ship?" },
  { n: "04", name: "Measure", q: "Did it beat the holdback, and can I say so?" },
  { n: "05", name: "Decide the next move", q: "Keep, expand, change or stop?" },
];

/* ---------------------- THE THREE LEVELS ---------------------- */

const LEVELS = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Get my first personalization live",
    swatch: C.lf,
    ink: C.fir,
    maturity: "Maturity Level 2 · Rules-Based Targeting",
    persona: "The one-person show",
    who: "A marketer or digital manager with personalization as a second job. Runs the occasional A/B test. Has never launched a campaign, or launched one and stalled.",
    goal: "One campaign live this week, and a clear answer on whether it worked.",
    entry: "Runs Personalization Planning on one page in Mark. From Q1 2027, Personalization Opportunities finds them on the A/B results page they already use.",
    value: "From one URL to a scored plan and a paused draft campaign in about 10 minutes.",
    trust: "Nothing goes live without them. The agent drafts, they approve.",
    graduates: "A campaign is beating its holdback, and they have more ideas than rules can handle, including ones where nobody knows which version wins.",
    story: "Personalization stops starting from a blank page.",
    steps: [
      {
        h: "Personalization Planning scores up to 5 opportunities on one page",
        you: "Pastes one page URL and says what matters in plain words, like more demo requests.",
        agents: [
          { a: "planner", t: "Page mode. Reads the live page, the last 30 days of analytics from whatever is connected, and 12 months of past test results. Returns up to 5 scored opportunities, each with its evidence." },
        ],
        app: { t: "Connected analytics are picked up automatically. A missing source gets a Connect card and the run carries on." },
      },
      {
        h: "Picks one. The approach is a rule",
        you: "Chooses one opportunity from the ranked list.",
        agents: [
          { a: "planner", t: "Every opportunity is scored on the evidence behind it, so the choice is between ideas the data supports. At this level the approach is a rule: this audience sees this experience." },
        ],
        app: { t: "Ready-made audiences such as device, traffic source, location, and new or returning visitor." },
      },
      {
        h: "Personalization Planning builds it as a paused draft campaign",
        you: "Reviews the draft, adjusts the copy, previews it and publishes.",
        agents: [
          { a: "planner", t: "Builds the chosen opportunity as a paused draft Personalization campaign with the audience, experience and metric already filled in." },
        ],
        app: { t: "Personalization campaign editor, visual editor and preview, with a holdback in place by default." },
      },
      {
        h: "Personalization Results Analysis says whether it beat the holdback",
        you: "Asks whether it worked once traffic has come in.",
        agents: [
          { a: "analyst", t: "Compares the experience with the holdback, warns when the data is still too thin to call, and writes a plain summary they can forward to their manager." },
        ],
        app: { t: "Campaign results page with the holdback comparison." },
      },
      {
        h: "Keep it, widen it, or run the next idea",
        you: "Decides to keep it, widen the audience, or try the next opportunity.",
        agents: [
          { a: "analyst", t: "Ends every readout with next steps. The remaining opportunities from Personalization Planning are the natural second campaign." },
        ],
        app: { t: "The campaign list shows what is live, what is paused and what is next." },
      },
    ],
    upgrade: {
      tag: "Q1 2027",
      title: "The Basic front door moves to where they already work",
      body: "Personalization Opportunities: when an A/B test ends, the results page shows up to 3 audiences that preferred a different variation, explained in plain language. One click hands off to the headless Dev Agent, which builds a draft Personalization campaign with a 5% holdback. The user never has to go looking for personalization.",
    },
  },
  {
    id: "advanced",
    name: "Advanced",
    tagline: "Go beyond rules and learn what works for whom",
    swatch: C.grass,
    ink: C.fir,
    maturity: "Maturity Level 3 · Behavioral & Data-Driven",
    persona: "The optimization practitioner",
    who: "A CRO or experimentation lead who tests every week, has rules-based campaigns live and is comfortable with audiences and statistics. Has hit the limit of hand-written rules.",
    goal: "Personalize across the whole journey, and use a contextual bandit where several ideas could win.",
    entry: "Runs Personalization Planning in Full journey mode across the project. From Q1 2027, every concluded test also surfaces Personalization Opportunities.",
    value: "Knowing before launch whether a bandit will pay off, and understanding why it serves what it serves.",
    trust: "Handing traffic allocation to a model. Contextual Bandit Interpretation is what makes that trust possible.",
    graduates: "So many campaigns and bandits are running that their time, not ideas, is the ceiling, and leadership wants program-level ROI.",
    story: "Stop guessing which approach to use.",
    steps: [
      {
        h: "Personalization Planning maps the full journey, up to 8 opportunities",
        you: "Runs a journey-wide plan with business context: upcoming launches, audiences to avoid, content capacity.",
        agents: [
          { a: "planner", t: "Full journey mode. Finds the stages with the biggest gaps and spreads up to 8 scored opportunities across them, using GA4, Contentsquare, Fullstory, Quantum Metric, ODP or Optimizely Analytics where connected." },
        ],
        app: { t: "Concluded A/B tests surface Personalization Opportunities: audience wins hidden inside flat or losing results.", tag: "Q1 2027" },
      },
      {
        h: "Contextual Bandit Interpretation checks whether a bandit will pay off",
        you: "Decides per opportunity: a rule when the winner for each audience is known, a bandit when several options could work and nobody knows which wins for whom.",
        agents: [
          { a: "interpreter", t: "Pre-launch viability check, for example a 4-arm bandit on the pricing page optimizing form submissions. Returns one clear recommendation: go, change the setup, or use a rule or A/B test instead." },
        ],
        app: { t: "Behavioral and ODP audiences for the rules path." },
      },
      {
        h: "Rules as draft campaigns, bandits as their own type",
        you: "Approves the draft campaigns and the bandit setup.",
        agents: [
          { a: "planner", t: "Builds the rules-based opportunities as paused draft Personalization campaigns." },
        ],
        app: { t: "The contextual bandit is set up in Web Experimentation as its own optimization type. The random distribution holdback for bandits arrives in Q1 2027.", tag: "Q1 2027" },
      },
      {
        h: "Contextual Bandit Interpretation explains the bandit. Personalization Results Analysis breaks down audiences and arms",
        you: "Checks the bandit is learning and the campaigns are paying off.",
        agents: [
          { a: "interpreter", t: "Diagnoses the live bandit: setup faults, whether it is learning, conflicting numbers reconciled, and which visitor context drives each choice, in plain English." },
          { a: "analyst", t: "Audience and arm-level breakdowns against the holdback, and winners hidden inside flat averages." },
        ],
        app: { t: "A dedicated Optimizely Analytics results page for bandits and personalization.", tag: "Q1 2027" },
      },
      {
        h: "Promote, expand or retire, and the next plan learns from it",
        you: "Promotes a winning audience experience to a rule, expands it, or retires it.",
        agents: [
          { a: "analyst", t: "Recommends next steps for each audience." },
          { a: "interpreter", t: "Gives one call on the bandit: keep it, change the arms, or stop." },
        ],
        app: { t: "Results stay in the project's test history, which Personalization Planning reads on its next run, so each plan starts smarter." },
      },
    ],
    upgrade: {
      tag: "Q1 2027",
      title: "Bandits get the same proof standard as everything else",
      body: "A random distribution holdback for contextual bandits in Web Experimentation and FX, a dedicated Optimizely Analytics results page for bandits and personalization, and reconfigured bandit logic. Contextual Bandit Interpretation and Personalization Results Analysis read from the same place the user does.",
    },
  },
  {
    id: "expert",
    name: "Expert",
    tagline: "Run personalization as a program",
    swatch: C.fir,
    ink: C.lf,
    maturity: "Maturity Levels 4 to 5 · Adaptive & Orchestrated to Agentic 1:1",
    persona: "The program lead",
    who: "Leads optimization or personalization across teams or brands. Has many campaigns and bandits live at once, reports ROI to leadership and owns the guardrails.",
    goal: "More personalization live than the team could ever build by hand, with proof the program pays.",
    entry: "Hires the Personalization Strategist virtual teammate, with the three agents running on a schedule or ahead of each launch.",
    value: "The program reports its own results. The expert reviews decisions instead of making every one.",
    trust: "Governance: what Mark may change, where approval is required, and an audit trail of what it did.",
    graduates: "This is the target state. The frontier is 1:1 experiences at a volume no team could staff.",
    story: "Manage the boundaries, not the busywork.",
    steps: [
      {
        h: "The Strategist and Personalization Planning keep the pipeline full",
        you: "Sets the quarter's goals and boundaries once.",
        agents: [
          { a: "strategist", t: "Finds and ranks opportunities from audience behavior and analytics, including the Personalization Opportunities found in A/B results." },
          { a: "planner", t: "Full journey plans run on a schedule or ahead of each launch." },
        ],
        app: { t: "The Strategist works across Web Experimentation and FX today, and adds CMS, CMP, ODP and Mark IQ in Q1 2027.", tag: "Q1 2027" },
      },
      {
        h: "The Strategist picks the approach. Contextual Bandit Interpretation checks every bandit",
        you: "Reviews the ranked pipeline and approves what runs.",
        agents: [
          { a: "strategist", t: "Recommends the approach for each opportunity: a rule, a contextual bandit or a 1:1 page." },
          { a: "interpreter", t: "Checks every proposed bandit before it launches." },
        ],
        app: { t: "Guardrails set by the expert: what may change, and which approvals are required." },
      },
      {
        h: "Approvals at the expert's checkpoints. Limitless for 1:1 pages",
        you: "Approves at the checkpoints they defined, not at every step.",
        agents: [
          { a: "strategist", t: "Designs campaign plans and experiences for review, and owns who sees what." },
          { a: "limitless", t: "Builds account- or segment-specific landing pages in CMS at a volume no team could staff." },
        ],
        app: { t: "Campaigns and bandits in Web Experimentation, pages published through CMS with CMP approvals. Content roles, or the Content Marketer and Web Manager VTs when activated, own the content. Everything ships with a holdback." },
      },
      {
        h: "Portfolio summaries and personalization ROI",
        you: "Reads one portfolio view instead of twenty dashboards.",
        agents: [
          { a: "analyst", t: "Runs across every live campaign and bandit and produces stakeholder-ready summaries." },
          { a: "interpreter", t: "Watches the health of every running bandit." },
          { a: "strategist", t: "Monitors each campaign after launch." },
        ],
        app: { t: "Program Value Analysis with personalization ROI for leadership.", tag: "Before Q1" },
      },
      {
        h: "Strategist turns results into the next round",
        you: "Reviews the audit trail and the recommendations, and overrides where needed.",
        agents: [
          { a: "strategist", t: "Turns results into the next round: keep, expand, change or stop, and feeds the next plan." },
        ],
        app: { t: "Optimizely Analytics on the customer's own warehouse ties results to revenue." },
      },
    ],
    upgrade: {
      tag: "Q1 2027",
      title: "One virtual team across every Optimizely platform",
      body: "The Personalization Strategist and CRO Manager VTs add CMS, CMP, ODP and Mark IQ in Q1 2027, positioned as one virtual team. The Strategist owns the Personalization Opportunities found in A/B results and uses ODP segments and attributes to shape audiences.",
    },
  },
];

/* ---------------------- AGENT PROFILES ---------------------- */

const PROFILES = [
  {
    a: "planner",
    answers: "Where should I personalize, and what should change?",
    takes: [
      "A project, plus one page URL (Page mode, about 10 minutes) or Full journey (15 minutes or more)",
      "Optional business goal and context: launches, audiences to avoid, content capacity, legal limits",
      "Analytics sources, auto-detected: GA4, Quantum Metric, Fullstory, Contentsquare, Optimizely Analytics, ODP",
      "Up to 5 opportunities by default, 8 at most",
    ],
    gives: [
      "Scored opportunities, each with the evidence behind it",
      "A journey strip (Page mode) or the stages with the biggest gaps (Full journey)",
      "The chosen opportunity built as a paused draft",
    ],
  },
  {
    a: "interpreter",
    answers: "Will a bandit pay off here, and is it working?",
    takes: [
      "A request in plain words, for example a full diagnostic on a live bandit, or whether a 4-arm bandit on the pricing page is viable",
      "Optional experience ID and project name or ID",
    ],
    gives: [
      "A pre-launch viability check",
      "A diagnosis of live and finished bandits",
      "A data-backed report that ends in one clear recommendation",
    ],
  },
  {
    a: "analyst",
    answers: "Did it work, for whom, and what should we do next?",
    takes: [
      "The campaign, experience or bandit rule name or ID",
      "Optional report focus (auto-detected by default) and project",
    ],
    gives: [
      "Results analyzed at every level against the holdback",
      "Flags for thin data and for winners hidden in flat averages",
      "A stakeholder-ready summary with next steps",
    ],
  },
];

const ROLES = [
  {
    a: "planner",
    basic: "Tells them where to start and builds the first draft.",
    advanced: "Maps the whole journey and fills the pipeline.",
    expert: "Runs on a schedule to keep the program's pipeline full.",
  },
  {
    a: "interpreter",
    basic: "Not needed yet. Rules come first, and it becomes relevant when they outgrow them.",
    advanced: "The trust layer for their first bandits, before launch and while live.",
    expert: "Checks every bandit in the portfolio before and after launch.",
  },
  {
    a: "analyst",
    basic: "Tells them whether it worked, in words they can forward.",
    advanced: "Finds which audience or arm drove the result.",
    expert: "Writes stakeholder-ready summaries across the portfolio.",
  },
];

const SUPPORTING = [
  { n: "Personalization Strategist", k: "Virtual teammate", d: "Finds and ranks opportunities, designs campaigns for review and monitors performance after launch. The Expert user's main teammate." },
  { n: "Variation Development Agent", k: "Agent", d: "Builds and fixes variations in experiments and Personalization campaigns, and validates every change it applies." },
  { n: "Limitless 1:1 Personalization", k: "Mark solution", d: "Builds landing pages for each target account or segment in CMS. The Expert frontier." },
];

/* ---------------------- FRIDAY ---------------------- */

const AGENDA = [
  { t: "0:00 to 0:05", h: "The frame", d: "One flow, three levels, and the principle: agents do the thinking for beginners, the checking for practitioners and the volume for experts." },
  { t: "0:05 to 0:35", h: "Walk each level, 10 minutes each", d: "For each one: is the persona right, is the moment of value right, and where does the flow break today?" },
  { t: "0:35 to 0:50", h: "Agent roles and 2027 story lines", d: "Use the side-by-side view. Pick a headline for the overall story and one line per level." },
  { t: "0:50 to 1:00", h: "Decide and assign", d: "Close the open questions below and name an owner for each." },
];

const QUESTIONS = [
  { q: "Which lens leads the 2027 story: user expertise or program maturity?", d: "They line up: Basic is maturity Level 2, Advanced is Level 3, Expert is Levels 4 to 5. Expertise is easier for a buyer to recognize themselves in. Maturity is better for sizing the opportunity." },
  { q: "Where does the Basic user start?", d: "Personalization Planning on one page today, or Personalization Opportunities on the A/B results page from Q1 2027. Most customers already run A/B tests, so the results page may be the bigger front door." },
  { q: "Does the Basic user need the Contextual Bandit Interpretation agent at all?", d: "In these flows it first appears at Advanced, when a user outgrows rules. Is Basic simply Personalization Planning and Personalization Results Analysis, or does the bandit story belong in the first impression?" },
  { q: "At Expert level, three agents or one teammate?", d: "Should the three agents be positioned as the Personalization Strategist's jobs, so experts hire one teammate instead of running three agents?" },
  { q: "What is the proof moment at each level, and do we have a customer for each?", d: "Basic: the first result against the holdback. Advanced: the bandit explained in plain English. Expert: program ROI for leadership." },
  { q: "Which handoffs should happen without the user?", d: "Personalization Planning already goes from plan to draft. Should the first readout arrive on its own once a campaign has enough data, and should the readout feed straight into the next plan?" },
];

const HEADLINES = [
  "Agents do the thinking for beginners, the checking for practitioners and the volume for experts.",
  "Start with one page. Grow into a program.",
  "Personalization that meets every team where it is.",
];

/* ---------------------- PRIMITIVES ---------------------- */

function Pill({ children, bg, fg, border }) {
  return (
    <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: bg, color: fg, border: border ? `1px solid ${border}` : "none" }}>
      {children}
    </span>
  );
}

function Tag({ t }) {
  if (!t) return null;
  const s = TAGS[t];
  return (
    <span className="inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider" style={{ backgroundColor: s.bg, color: s.fg, border: `1px solid ${C.fir}33` }}>
      {t}
    </span>
  );
}

function LevelBadge({ lv }) {
  return (
    <span className="inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ backgroundColor: lv.swatch, color: lv.ink, border: `1px solid ${C.fir}33` }}>
      {lv.name}
    </span>
  );
}

function AgentChip({ a, dark }) {
  const ag = AGENTS[a];
  const isNew = ag.kind === "New agent";
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold"
      style={{ backgroundColor: isNew ? C.lf : dark ? `${C.n1}1A` : C.n3, color: C.fir, border: `1px solid ${C.fir}33` }}>
      {ag.short}
    </span>
  );
}

function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div className="mb-8">
      {eyebrow && <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: C.lightFir }}>{eyebrow}</div>}
      <h2 className="text-3xl font-extrabold leading-tight md:text-4xl" style={{ color: C.fir }}>{title}</h2>
      {sub && <p className="mt-3 max-w-4xl text-base leading-relaxed" style={{ color: `${C.fir}B0` }}>{sub}</p>}
    </div>
  );
}

function Legend() {
  const items = [
    ["You", C.n1, C.fir],
    ["Mark agent", C.lf, C.fir],
    ["The app", C.blue, C.fir],
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map(([l, bg, fg]) => (
        <span key={l} className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: C.fir }}>
          <span className="inline-block h-3.5 w-3.5 rounded" style={{ backgroundColor: bg, border: `1.5px solid ${fg}` }} />
          {l}
        </span>
      ))}
      <span className="ml-2 flex flex-wrap items-center gap-2">
        <Tag t="Live" /><Tag t="Before Q1" /><Tag t="Q1 2027" />
        <span className="text-[11px]" style={{ color: `${C.fir}90` }}>Untagged app items are live today</span>
      </span>
    </div>
  );
}

/* ---------------------- FLOW COLUMN ---------------------- */

function StepColumn({ stage, step }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-2xl p-3" style={{ backgroundColor: C.fir }}>
        <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lf }}>Step {stage.n}</div>
        <div className="mt-0.5 text-sm font-extrabold leading-tight" style={{ color: C.n1 }}>{stage.name}</div>
        <div className="mt-1 text-[11px] italic leading-snug" style={{ color: `${C.n1}B0` }}>{stage.q}</div>
      </div>

      <div className="rounded-2xl p-3" style={{ backgroundColor: C.n1, border: `1.5px solid ${C.fir}` }}>
        <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>You</div>
        <p className="mt-1 text-xs leading-relaxed" style={{ color: C.fir }}>{step.you}</p>
      </div>

      {step.agents.map((ag, i) => {
        const def = AGENTS[ag.a];
        const isNew = def.kind === "New agent";
        return (
          <div key={i} className="rounded-2xl p-3" style={{ backgroundColor: isNew ? C.lf : C.grass, border: `1.5px solid ${C.fir}` }}>
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.midFir }}>{def.kind}</span>
            </div>
            <div className="mt-0.5 text-xs font-extrabold leading-tight" style={{ color: C.fir }}>{def.name}</div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: C.fir }}>{ag.t}</p>
          </div>
        );
      })}

      <div className="rounded-2xl p-3" style={{ backgroundColor: C.blue, border: `1.5px solid ${C.fir}` }}>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.fir }}>The app</span>
          <Tag t={step.app.tag} />
        </div>
        <p className="mt-1 text-xs leading-relaxed" style={{ color: C.fir }}>{step.app.t}</p>
      </div>
    </div>
  );
}

/* ---------------------- TAB: THE FLOWS ---------------------- */

function Flows({ level, setLevel }) {
  const lv = LEVELS.find((x) => x.id === level);
  return (
    <div>
      <SectionTitle
        eyebrow="The flows"
        title="The same five steps at every level. What changes is who does the thinking."
        sub="Select a level. Each column is one step of the flow, with what the person does, which Mark agent does the work and what the app provides."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {LEVELS.map((x) => {
          const on = x.id === level;
          return (
            <button key={x.id} onClick={() => setLevel(x.id)} className="rounded-2xl p-5 text-left transition-all duration-150"
              style={{ backgroundColor: on ? x.swatch : C.n1, color: on ? x.ink : C.fir, border: `2px solid ${on ? C.fir : `${C.fir}22`}`,
                       transform: on ? "translateY(-3px)" : "none", boxShadow: on ? `0 6px 0 0 ${C.fir}` : "none" }}>
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-70">{x.persona}</div>
              <div className="mt-1 text-2xl font-extrabold leading-tight">{x.name}</div>
              <div className="mt-1 text-sm font-semibold opacity-90">{x.tagline}</div>
              <div className="mt-3 text-[11px] font-bold opacity-75">{x.maturity}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl p-6 md:p-8" style={{ backgroundColor: C.n1, border: `2px solid ${C.fir}` }}>
        <div className="flex flex-wrap items-center gap-3">
          <Pill bg={lv.swatch} fg={lv.ink} border={`${C.fir}33`}>{lv.name} · {lv.persona}</Pill>
          <Pill bg={C.n3} fg={C.fir}>{lv.maturity}</Pill>
        </div>
        <p className="mt-4 text-xl font-bold leading-snug md:text-2xl" style={{ color: C.fir }}>{lv.who}</p>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.n3 }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>What they want</div>
            <p className="mt-1 text-sm font-semibold leading-relaxed" style={{ color: C.fir }}>{lv.goal}</p>
          </div>
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.n3 }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>How they get started</div>
            <p className="mt-1 text-sm font-semibold leading-relaxed" style={{ color: C.fir }}>{lv.entry}</p>
          </div>
        </div>

        <div className="mt-6 mb-4"><Legend /></div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((st, i) => (
            <StepColumn key={st.n} stage={st} step={lv.steps[i]} />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.lf }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.midFir }}>Moment of value</div>
            <p className="mt-1 text-sm font-extrabold leading-snug" style={{ color: C.fir }}>{lv.value}</p>
          </div>
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.pink }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.fir }}>The trust ask</div>
            <p className="mt-1 text-sm font-extrabold leading-snug" style={{ color: C.fir }}>{lv.trust}</p>
          </div>
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.sand }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>Ready for the next level when</div>
            <p className="mt-1 text-sm font-semibold leading-snug" style={{ color: C.fir }}>{lv.graduates}</p>
          </div>
          <div className="rounded-2xl p-4" style={{ backgroundColor: C.fir }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lf }}>2027 story line</div>
            <p className="mt-1 text-base font-extrabold leading-snug" style={{ color: C.n1 }}>{lv.story}</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl p-5" style={{ backgroundColor: C.n2, border: `2px dashed ${C.fir}55` }}>
          <div className="flex flex-wrap items-center gap-2">
            <Tag t={lv.upgrade.tag} />
            <span className="text-sm font-extrabold" style={{ color: C.fir }}>{lv.upgrade.title}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: `${C.fir}C0` }}>{lv.upgrade.body}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- TAB: SIDE BY SIDE ---------------------- */

function SideBySide({ setLevel, setTab }) {
  return (
    <div>
      <SectionTitle
        eyebrow="Side by side"
        title="Read across a row to see the agent's role change with expertise"
        sub="Each cell shows which agents do the work at that step and the one-line version of the flow. Select a level name to open its full flow."
      />
      <div className="overflow-x-auto rounded-2xl" style={{ border: `2px solid ${C.fir}` }}>
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr style={{ backgroundColor: C.fir }}>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: C.lf }}>Step</th>
              {LEVELS.map((lv) => (
                <th key={lv.id} className="px-4 py-3">
                  <button onClick={() => { setLevel(lv.id); setTab("flows"); }} className="text-left">
                    <LevelBadge lv={lv} />
                    <div className="mt-1 text-[11px] font-semibold" style={{ color: `${C.n1}B0` }}>{lv.tagline}</div>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STAGES.map((st, i) => (
              <tr key={st.n} style={{ backgroundColor: i % 2 ? C.n3 : C.n1 }}>
                <td className="px-4 py-4 align-top">
                  <div className="text-xs font-extrabold" style={{ color: C.gtg }}>{st.n}</div>
                  <div className="text-sm font-extrabold" style={{ color: C.fir }}>{st.name}</div>
                </td>
                {LEVELS.map((lv) => {
                  const s = lv.steps[i];
                  return (
                    <td key={lv.id} className="px-4 py-4 align-top">
                      <div className="flex flex-wrap gap-1">
                        {s.agents.map((ag, k) => <AgentChip key={k} a={ag.a} />)}
                        {s.app.tag && <Tag t={s.app.tag} />}
                      </div>
                      <p className="mt-2 text-sm font-semibold leading-snug" style={{ color: C.fir }}>{s.h}</p>
                    </td>
                  );
                })}
              </tr>
            ))}
            {[
              ["Moment of value", "value"],
              ["The trust ask", "trust"],
              ["2027 story line", "story"],
            ].map(([label, key], r) => (
              <tr key={key} style={{ backgroundColor: r === 2 ? C.fir : C.sand }}>
                <td className="px-4 py-4 align-top text-sm font-extrabold" style={{ color: r === 2 ? C.lf : C.fir }}>{label}</td>
                {LEVELS.map((lv) => (
                  <td key={lv.id} className="px-4 py-4 align-top text-sm font-semibold leading-snug" style={{ color: r === 2 ? C.n1 : C.fir }}>{lv[key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 rounded-3xl p-6 md:p-8" style={{ backgroundColor: C.fir }}>
        <div className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: C.lf }}>The pattern across the three flows</div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Basic", "The agent does the thinking", "It tells them where to start, builds the draft and explains the result."],
            ["Advanced", "The agent does the checking", "It confirms the approach before launch and explains what the model is doing while it runs."],
            ["Expert", "The agent does the volume", "It runs the loop across the portfolio inside boundaries the expert sets."],
          ].map(([l, h, d]) => (
            <div key={l} className="rounded-2xl p-5" style={{ backgroundColor: `${C.n1}10`, border: `1px solid ${C.lf}44` }}>
              <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lf }}>{l}</div>
              <div className="mt-1 text-lg font-extrabold leading-tight" style={{ color: C.n1 }}>{h}</div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: `${C.n1}CC` }}>{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-relaxed" style={{ color: `${C.n1}CC` }}>
          Every level ends the same way: a result read against a holdback and a decision about what happens next. And because Personalization Planning reads past test results, every finished campaign makes the next plan better at every level.
        </p>
      </div>
    </div>
  );
}

/* ---------------------- TAB: THE AGENTS ---------------------- */

function Agents() {
  return (
    <div>
      <SectionTitle
        eyebrow="The agents"
        title="Three new agents, one for each hard question"
        sub="What each agent takes and returns, based on its Agent Directory listing, and how its role changes from Basic to Expert."
      />

      <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PROFILES.map((p) => {
          const ag = AGENTS[p.a];
          return (
            <div key={p.a} className="flex flex-col rounded-3xl p-6" style={{ backgroundColor: C.n1, border: `2px solid ${C.fir}` }}>
              <Pill bg={C.lf} fg={C.fir} border={`${C.fir}33`}>New agent</Pill>
              <h3 className="mt-3 text-xl font-extrabold leading-tight" style={{ color: C.fir }}>{ag.name}</h3>
              <div className="mt-4 rounded-2xl p-4" style={{ backgroundColor: C.fir }}>
                <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lf }}>The question it answers</div>
                <p className="mt-1 text-base font-extrabold leading-snug" style={{ color: C.n1 }}>{p.answers}</p>
              </div>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>It takes</div>
              <ul className="mt-2 space-y-2">
                {p.takes.map((t, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed" style={{ color: C.fir }}>
                    <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: C.gtg }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>It gives back</div>
              <ul className="mt-2 space-y-2">
                {p.gives.map((t, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed" style={{ color: C.fir }}>
                    <span className="mt-1 inline-block h-3 w-3 shrink-0 rounded" style={{ backgroundColor: C.lf, border: `1px solid ${C.fir}` }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <h3 className="mb-4 text-xl font-extrabold" style={{ color: C.fir }}>How each agent's role changes with expertise</h3>
      <div className="mb-10 overflow-x-auto rounded-2xl" style={{ border: `2px solid ${C.fir}` }}>
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr style={{ backgroundColor: C.fir }}>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: C.lf }}>Agent</th>
              {LEVELS.map((lv) => (
                <th key={lv.id} className="px-4 py-3"><LevelBadge lv={lv} /></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r, i) => (
              <tr key={r.a} style={{ backgroundColor: i % 2 ? C.n3 : C.n1 }}>
                <td className="px-4 py-4 align-top text-sm font-extrabold" style={{ color: C.fir }}>{AGENTS[r.a].name}</td>
                <td className="px-4 py-4 align-top text-sm" style={{ color: C.fir }}>{r.basic}</td>
                <td className="px-4 py-4 align-top text-sm" style={{ color: C.fir }}>{r.advanced}</td>
                <td className="px-4 py-4 align-top text-sm" style={{ color: C.fir }}>{r.expert}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="mb-4 text-xl font-extrabold" style={{ color: C.fir }}>The supporting cast in these flows</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SUPPORTING.map((s) => (
          <div key={s.n} className="rounded-2xl p-5" style={{ backgroundColor: C.n3, border: `1px solid ${C.fir}22` }}>
            <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lightFir }}>{s.k}</div>
            <div className="mt-1 text-base font-extrabold" style={{ color: C.fir }}>{s.n}</div>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: `${C.fir}C0` }}>{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------- TAB: FRIDAY ---------------------- */

function Friday() {
  return (
    <div>
      <SectionTitle
        eyebrow="Friday 18 December · 60 minutes"
        title="A working session, not a walkthrough"
        sub="The flows are a starting position to react to. The goal is to leave with a headline for the 2027 story, one line per level, and decisions on the open questions."
      />

      <div className="mb-10 space-y-3">
        {AGENDA.map((a) => (
          <div key={a.t} className="flex flex-col gap-3 rounded-2xl p-5 md:flex-row md:items-start" style={{ backgroundColor: C.n1, border: `2px solid ${C.fir}` }}>
            <span className="shrink-0 rounded-full px-3 py-1 text-xs font-extrabold" style={{ backgroundColor: C.lf, color: C.fir, border: `1px solid ${C.fir}` }}>{a.t}</span>
            <div>
              <div className="text-base font-extrabold" style={{ color: C.fir }}>{a.h}</div>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: `${C.fir}B0` }}>{a.d}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mb-4 text-xl font-extrabold" style={{ color: C.fir }}>Questions to settle</h3>
      <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {QUESTIONS.map((x, i) => (
          <div key={i} className="rounded-3xl p-6" style={{ backgroundColor: C.n1, border: `2px solid ${C.fir}` }}>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold" style={{ backgroundColor: C.fir, color: C.lf }}>{i + 1}</span>
              <h4 className="text-base font-extrabold leading-snug" style={{ color: C.fir }}>{x.q}</h4>
            </div>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: `${C.fir}B0` }}>{x.d}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl p-6 md:p-8" style={{ backgroundColor: C.fir }}>
        <div className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: C.lf }}>Headlines to react to</div>
        <div className="mt-4 space-y-3">
          {HEADLINES.map((h, i) => (
            <p key={i} className="border-l-2 pl-4 text-lg font-extrabold leading-snug" style={{ borderColor: C.lf, color: C.n1 }}>{h}</p>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {LEVELS.map((lv) => (
            <div key={lv.id} className="rounded-2xl p-4" style={{ backgroundColor: `${C.n1}10`, border: `1px solid ${C.lf}44` }}>
              <div className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: C.lf }}>{lv.name}</div>
              <p className="mt-1 text-sm font-bold" style={{ color: C.n1 }}>{lv.story}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------- SHELL ---------------------- */

export default function PersonalizationFlows() {
  React.useEffect(() => {
    const previousTitle = document.title;
    document.title = "Personalization User Flows | Basic, Advanced, Expert";
    return () => { document.title = previousTitle; };
  }, []);
  const [tab, setTab] = useState("flows");
  const [level, setLevel] = useState("basic");

  const TABS = [
    { id: "flows", label: "The flows" },
    { id: "side", label: "Side by side" },
    { id: "agents", label: "The agents" },
    { id: "friday", label: "Friday's session" },
  ];

  return (
    <div className="min-h-screen w-full px-5 py-10 md:px-10" style={{ backgroundColor: C.n3, fontFamily: "Inter, Arial, sans-serif" }}>
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <div className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: C.lightFir }}>
            Personalization user flows · Brainstorm with Product Marketing · December 2026
          </div>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] md:text-6xl" style={{ color: C.fir }}>
            One flow. Three levels of expertise.
            <br />
            <span style={{ color: C.gtg }}>The agents meet each user where they are.</span>
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed" style={{ color: `${C.fir}C0` }}>
            Every personalization follows the same five steps: find the opportunity, check it and choose the approach, build and launch it, measure it, and decide what happens next. What changes with expertise is who does the thinking at each step. This board maps the ideal flow for a Basic, Advanced and Expert user, combining the app with the three new Mark agents: Personalization Planning, Contextual Bandit Interpretation and Personalization Results Analysis.
          </p>
          <div className="mt-6 rounded-2xl p-5" style={{ backgroundColor: C.fir }}>
            <p className="text-base font-bold leading-relaxed" style={{ color: C.lf }}>
              Agents do the thinking for beginners, the checking for practitioners and the volume for experts.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {LEVELS.map((lv) => (
              <div key={lv.id} className="rounded-2xl p-4" style={{ backgroundColor: C.n1, border: `1px solid ${C.fir}22` }}>
                <div className="flex items-center gap-2"><LevelBadge lv={lv} /><span className="text-xs font-semibold" style={{ color: C.lightFir }}>{lv.persona}</span></div>
                <p className="mt-2 text-xs font-semibold" style={{ color: `${C.fir}A0` }}>{lv.maturity}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 max-w-4xl text-sm" style={{ color: `${C.fir}A0` }}>
            Expertise describes the person and maturity describes the program. The two line up with the Agentic Personalization Maturity Model, so the 2027 story can use either lens.
          </p>
        </header>

        <nav className="mb-10 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const on = t.id === tab;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} className="rounded-full px-5 py-2.5 text-sm font-bold transition-colors"
                style={{ backgroundColor: on ? C.fir : "transparent", color: on ? C.lf : C.fir, border: `2px solid ${C.fir}` }}>
                {t.label}
              </button>
            );
          })}
        </nav>

        <main>
          {tab === "flows" && <Flows level={level} setLevel={setLevel} />}
          {tab === "side" && <SideBySide setLevel={setLevel} setTab={setTab} />}
          {tab === "agents" && <Agents />}
          {tab === "friday" && <Friday />}
        </main>

        <footer className="mt-16 border-t pt-6 text-xs leading-relaxed" style={{ borderColor: `${C.fir}22`, color: `${C.fir}80` }}>
          Agent capabilities from the Mark Agent Directory listings, December 2026. Roadmap items from the Q1 2027 Personalization roadmap. Levels mapped to the Agentic Personalization Maturity Model, September 2026.
        </footer>
      </div>
    </div>
  );
}
