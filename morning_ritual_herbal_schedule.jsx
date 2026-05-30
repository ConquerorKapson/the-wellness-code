import { useState } from "react";

const weekdaySchedule = [
  {
    time: "7:30 AM",
    duration: "2 min",
    title: "Wake Up + Copper Water",
    icon: "💧",
    category: "ritual",
    steps: [
      "Do NOT check phone first — this raises cortisol immediately",
      "Sit up slowly, take 3 deep breaths before standing",
      "Drink 1–2 glasses of water stored overnight in copper vessel (Tamra Jal)",
      "Water should be room temperature — not refrigerated, not hot",
    ],
    note: "Copper vessel water is the first act of the day. It kindles Agni, flushes overnight Ama, and prepares the gut for herbs. Keep the copper vessel filled every night before sleeping — takes 10 seconds.",
    herb: null,
  },
  {
    time: "7:32 AM",
    duration: "3 min",
    title: "Tongue Scraping + Oil Pulling",
    icon: "🪥",
    category: "ritual",
    steps: [
      "Tongue scraper (copper or steel): 7–14 gentle strokes front to back",
      "Look at tongue — thick white coating = high Ama overnight (common in his case)",
      "Immediately follow with oil pulling: 1 tbsp sesame or coconut oil",
      "Swish gently for 5–7 minutes while moving to next steps — do not gargle",
      "Spit into bin (not sink — clogs pipes), rinse mouth with warm water",
    ],
    note: "Tongue scraping removes overnight Ama before it gets reabsorbed. The white coating will reduce visibly within 2 weeks of dietary changes — this is a direct progress indicator.",
    herb: null,
  },
  {
    time: "7:35 AM",
    duration: "5 min",
    title: "Herbal Waters — Morning Stack",
    icon: "🌿",
    category: "herb",
    steps: [
      "FIRST: Vijaysar glass water (150–200ml, prepared overnight — water will be reddish-brown)",
      "Wait 5 minutes — do not eat or drink anything else in between",
      "SECOND: Methi (fenugreek) water — chew and swallow the soaked seeds, drink the water",
      "Optional third (alternate days): 30ml fresh neem leaf water OR karela juice",
    ],
    note: "This sequence matters. Vijaysar first because it works on an empty stomach to begin beta-cell stimulation. Methi second because its fiber needs to coat the gut before food arrives. Both together on an empty stomach = maximum absorption.",
    herb: "vijaysar + methi",
  },
  {
    time: "7:40 AM",
    duration: "3 min",
    title: "Nasya + Warm Water Rinse",
    icon: "🫁",
    category: "ritual",
    steps: [
      "2 drops warm sesame oil (or Anu Taila if sourced) in each nostril",
      "Tilt head back slightly, apply with clean fingertip or dropper",
      "Sniff gently — do not force",
      "Rinse face with warm water (never cold)",
    ],
    note: "Nasya clears the Shira (head channels), reduces morning Kapha congestion in the sinuses, and is especially useful given his heavy workload — it clears mental fog and prepares the mind for the day. Takes under 2 minutes once you have the oil ready.",
    herb: null,
  },
  {
    time: "7:43 AM",
    duration: "17 min",
    title: "Pranayama — Core Morning Practice",
    icon: "🌬️",
    category: "pranayama",
    steps: [
      "Sit cross-legged or on a chair — spine straight, eyes closed",
      "ANULOM VILOM (10 min): Inhale left (4 counts) → Hold (4 counts) → Exhale right (8 counts). Repeat other side. Do 15–20 rounds. This is the single most important practice for lowering cortisol and morning glucose.",
      "BHRAMARI (4 min): Deep inhale, close ears with thumbs, eyes with fingers, hum on exhale for full breath. 8–10 rounds. Directly stimulates vagus nerve — activates parasympathetic system.",
      "SHEETALI (3 min): Curl tongue, inhale through the curl, exhale through nose. 10 rounds. Reduces internal heat and sweet cravings.",
    ],
    note: "Skip Kapalbhati for now — introduce only after blood sugar drops below 250 mg/dL. At 308, vigorous breathing pranayama can temporarily stress the system. Anulom Vilom + Bhramari are the priority pair — they directly lower fasting glucose with consistent practice.",
    herb: null,
  },
  {
    time: "8:00 AM",
    duration: "15 min",
    title: "Gentle Movement — Phase 1",
    icon: "🧘",
    category: "movement",
    steps: [
      "Surya Namaskar: 2–4 rounds ONLY, done slowly with breath. Not for fitness — for Agni activation.",
      "Mandukasana (Frog Pose): Sit in Vajrasana, fists on either side of navel, bend forward pressing in. Hold 20–30 sec. 3 rounds. Directly stimulates pancreas.",
      "Vakrasana (Seated Twist): 3 rounds each side. Squeezes and releases pancreas and liver alternately.",
      "Pavanamuktasana (Wind Release): Lying on back, knees to chest. 3 rounds. Releases abdominal gas, reduces Apana Vata.",
      "End with 5 min Vajrasana — sitting still on heels, regulating breath.",
    ],
    note: "Total movement = 15 minutes. This is not a workout — it is targeted organ stimulation. Mandukasana is the single most important pose for pancreatic function in Ayurvedic yoga. Do not skip it even on busy days.",
    herb: null,
  },
  {
    time: "8:15 AM",
    duration: "5 min",
    title: "Pre-Breakfast Herb — Gudmar",
    icon: "🌱",
    category: "herb",
    steps: [
      "Take Gudmar (Meshashringi) — 1 capsule (400–500mg) OR ½ tsp churna in small amount of water",
      "Take 10–15 minutes BEFORE breakfast — this is critical for its glucose-blocking mechanism",
      "If using fresh/dried Gudmar leaf: chew 2–3 leaves directly — sweet taste will disappear for 1–2 hrs, breaking the craving cycle at the sensory level",
      "Do not take with hot water — lukewarm or room temperature only",
    ],
    note: "Gudmar's gymnemic acids need to reach the intestinal wall BEFORE food arrives to block glucose receptor sites. Taking it with or after food dramatically reduces its effectiveness. The 10–15 minute window before eating is non-negotiable.",
    herb: "gudmar",
  },
  {
    time: "8:20 AM",
    duration: "20 min",
    title: "Breakfast + Morning Chai",
    icon: "🌅",
    category: "meal",
    steps: [
      "Breakfast as per weekly meal plan (see Meal Plan)",
      "Morning chai AFTER food begins — never first sip on empty stomach",
      "Chai: spiced (elaichi + ginger + dalchini), jaggery/stevia, 50-50 milk-water",
      "1 fresh Amla (whole) OR 1 tsp Amla churna in small amount of water — can take alongside breakfast",
      "5–10 minutes Vajrasana after finishing breakfast (sit on heels — even on the floor or chair equivalent)",
    ],
    note: "Vajrasana after breakfast is the easiest habit to build — it requires no equipment, can be done anywhere, and has direct evidence for reducing postprandial (post-meal) glucose spikes. Even 5 minutes makes a measurable difference.",
    herb: "amla",
  },
  {
    time: "8:45 AM",
    duration: null,
    title: "Leave for Office / Begin Work",
    icon: "💼",
    category: "transition",
    steps: [
      "Pack office tiffin (already prepared as per meal plan)",
      "Carry: small container of roasted chana or makhana for mid-morning",
      "Carry: thermos of warm tri-seed water (jeera + coriander + fennel) for sipping through the day",
      "Glucometer reading: take fasting glucose reading BEFORE the herbal waters if not done yet — log it",
    ],
    note: "The thermos of warm seed water replaces office tea/coffee top-ups and cold water. Sipping warm, spiced water through the workday is one of the simplest and most underrated metabolic interventions.",
    herb: null,
  },
];

const weekendAdditions = [
  { time: "8:40 AM", title: "Karela + Amla Juice Combo", detail: "30ml fresh karela juice + 20ml amla juice. Drink on semi-empty stomach (after herbal waters, before full breakfast). Weekend only — sourcing and preparation takes time. Chase with warm water." },
  { time: "9:00 AM", title: "Abhyanga (Self Oil Massage)", detail: "Warm mustard oil (Kapha type) — massage soles of feet, lower abdomen, lower back for 10 minutes. Activates lymphatic system, improves insulin receptor sensitivity over weeks. Leave oil for 20 min then shower." },
  { time: "Extended Movement", title: "Add Dhanurasana + Setu Bandhasana", detail: "Introduce from Week 5 onwards when blood sugar begins improving. Bow pose + Bridge pose — stronger pancreas and adrenal stimulation. 3 rounds each, held 20–30 seconds." },
];

const phases = [
  {
    phase: "Phase 1",
    weeks: "Week 1–2",
    color: "#15803d",
    bg: "#f0fdf4",
    border: "#bbf7d0",
    title: "Foundation — Kitchen Herbs Only",
    description: "Establish the daily ritual first. Introduce only kitchen-available herbs. No new supplements yet.",
    morning: [
      { time: "7:35 AM", herb: "Vijaysar Glass Water", dose: "150–200ml", prep: "Fill glass with water the night before. Drink the reddish-brown water every morning.", buy: "Order immediately — takes 2–3 days to arrive online (Patanjali / Amazon)." },
      { time: "7:37 AM", herb: "Methi (Fenugreek) Water", dose: "1–2 tsp seeds soaked overnight", prep: "Soak in copper vessel every night. Chew seeds + drink water in morning.", buy: "Available in any kirana store. Already in your kitchen." },
      { time: "8:20 AM", herb: "Amla (fresh or churna)", dose: "1 fresh amla OR 1 tsp churna", prep: "With or just after breakfast. Fresh amla is best; churna in warm water if fresh unavailable.", buy: "Fresh from market seasonally. Patanjali Amla Churna from any medical store." },
      { time: "9:30 PM", herb: "Triphala Churna", dose: "1 tsp in warm water", prep: "Every single night, 30 minutes before sleep. This is the most consistent night ritual.", buy: "Patanjali / Dabur / Himalaya Triphala — any medical store. Always in stock." },
    ],
    cooking: [
      "Turmeric (Haridra): in every cooked dish, every day",
      "Ceylon Cinnamon (Twak): in morning porridge, chai, warm water daily",
      "Fenugreek leaves (Methi saag): as vegetable 2–3 times/week",
      "Ginger (Adrak): in chai, dals, sabzis — fresh ginger daily",
      "Neem leaf water: soak 5–7 leaves overnight, drink in morning (alternate days)",
    ],
    warning: "Do not introduce more than 2 new things in Week 1. Let the body adjust. Monitor morning glucose daily.",
  },
  {
    phase: "Phase 2",
    weeks: "Week 3–4",
    color: "#1d4ed8",
    bg: "#eff6ff",
    border: "#bfdbfe",
    title: "Building — Add Gudmar & Jamun",
    description: "Ritual is established. Now layer in the two most powerful glucose-specific herbs.",
    morning: [
      { time: "8:15 AM", herb: "Gudmar / Meshashringi", dose: "400–500mg capsule OR ½ tsp churna", prep: "10–15 min BEFORE breakfast. Non-negotiable timing. Lukewarm water only.", buy: "Himalaya Meshashringi capsules — Amazon or medical store. Also available as churna from Patanjali." },
      { time: "Before lunch", herb: "Jamun Seed Powder", dose: "½ tsp in water", prep: "Mix in half glass water, drink 10 min before lunch. Slightly astringent taste — normal.", buy: "Order Jamun Beej Churna from Patanjali, Baidyanath, or Amazon. Also sold as 'Jamun Seed Powder'." },
    ],
    cooking: [
      "Continue all Phase 1 herbs without break",
      "Add Karela juice: 30–50ml fresh juice, 3–4 mornings/week (before herbal waters)",
      "Add Dalchini (cinnamon) water: boil ½ tsp in 1 glass water, sip in evening",
    ],
    warning: "Introduce Gudmar first (Day 1 of Week 3). Add Jamun only on Day 4–5. One at a time — monitor blood sugar response to each.",
  },
  {
    phase: "Phase 3",
    weeks: "Week 5–8",
    color: "#7e22ce",
    bg: "#fdf4ff",
    border: "#e9d5ff",
    title: "Full Protocol — Add Shilajit",
    description: "Blood sugar should be showing improvement. Now add the deep metabolic rejuvenator.",
    morning: [
      { time: "After breakfast", herb: "Shilajit (Shuddha)", dose: "250–500mg capsule", prep: "After breakfast only — never on empty stomach. With warm water or warm low-fat milk.", buy: "Dabur Shilajit Gold OR Patanjali Shilajit capsules. ONLY certified Shuddha Shilajit. Confirm with doctor before starting." },
    ],
    cooking: [
      "Continue all Phase 1 + Phase 2 herbs",
      "Add Daruharidra (Barberry) if available — ½ tsp churna in warm water at bedtime (contains Berberine)",
      "Weekend: Vijaysar glass starts new 30-day cycle (replace the glass)",
    ],
    warning: "Shilajit must be confirmed with your doctor first — it can interact with certain blood pressure medications and raise uric acid. Do not start without physician clearance.",
  },
];

const nightRitual = [
  { time: "7:30 PM", action: "Finish dinner", detail: "Dinner done. No food after this point." },
  { time: "7:40 PM", action: "Vajrasana (5–10 min)", detail: "Post-dinner Vajrasana — sit on heels for 5–10 minutes. This alone can reduce post-dinner glucose spike by measurable amounts." },
  { time: "7:50 PM", action: "Short walk (10–15 min)", detail: "Even a slow walk around the house or terrace. Post-dinner walking is one of the most evidence-backed interventions for T2D glucose control." },
  { time: "9:00 PM", action: "Abhyanga (feet + abdomen)", detail: "Warm mustard oil on soles of feet + lower abdomen. 5 minutes. Activates Vata-calming, improves overnight insulin receptor sensitivity. Wipe off with cloth — no need to shower again." },
  { time: "9:15 PM", action: "No screens — dim lights", detail: "Screen light suppresses melatonin → disrupts sleep → raises morning cortisol → raises fasting glucose. This is a direct chain." },
  { time: "9:30 PM", action: "Triphala Churna (1 tsp in warm water)", detail: "The single most important nightly herb. Cleanses all channels overnight, reduces Ama, supports liver glucose regulation. Take every single night without fail." },
  { time: "9:45 PM", action: "Bhramari Pranayama (5 min)", detail: "5 rounds in bed if needed — deepens sleep quality, lowers cortisol before sleep. The humming activates the vagus nerve one final time before rest." },
  { time: "10:00 PM", action: "Sleep — non-negotiable", detail: "Target: 10 PM to 5:30–6:00 AM = 7.5 hours. Every 30 minutes of sleep gained directly improves next morning's fasting glucose. Sleep is medicine." },
];

const glucoseLog = [
  { timing: "Every morning", test: "Fasting glucose", instruction: "Before herbal waters, before anything. First reading of the day.", target: "Track trend — week on week reduction is the goal" },
  { timing: "2 hrs after breakfast", test: "Post-breakfast", instruction: "Set a reminder on phone. Log what you ate.", target: "Should be under 200 mg/dL by Week 4" },
  { timing: "2 hrs after lunch", test: "Post-lunch", instruction: "Especially important on days with millet rotis vs wheat.", target: "Should be under 180 mg/dL by Week 4" },
  { timing: "Bedtime", test: "Pre-sleep", instruction: "Before Triphala. Last reading of the day.", target: "Should not exceed 180 mg/dL" },
];

const categoryColors = {
  ritual: { bg: "#fff7ed", border: "#fed7aa", dot: "#ea580c", label: "Morning Ritual" },
  herb: { bg: "#f0fdf4", border: "#bbf7d0", dot: "#15803d", label: "Herbal" },
  pranayama: { bg: "#eff6ff", border: "#bfdbfe", dot: "#2563eb", label: "Pranayama" },
  movement: { bg: "#fdf4ff", border: "#e9d5ff", dot: "#7e22ce", label: "Movement" },
  meal: { bg: "#fefce8", border: "#fde68a", dot: "#ca8a04", label: "Meal" },
  transition: { bg: "#f8fafc", border: "#e2e8f0", dot: "#64748b", label: "Transition" },
};

export default function MorningRitual() {
  const [activeTab, setActiveTab] = useState("morning");
  const [expandedItem, setExpandedItem] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState(0);

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "linear-gradient(180deg, #fafaf7, #f3efe6)", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d, #1a2f23)", padding: "28px 20px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "6px" }}>Dinacharya + Aushadha</div>
        <h1 style={{ color: "#f5f0e8", fontSize: "22px", fontWeight: "normal", margin: "0 0 4px" }}>Morning Ritual & Herbal Schedule</h1>
        <p style={{ color: "#8fb88a", fontSize: "12px", margin: "0 0 16px", fontStyle: "italic" }}>Built for 7:30 AM wake-up · 8-week phased herb introduction</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "5px", flexWrap: "wrap" }}>
          {[["morning", "🌅 Morning"], ["herbs", "🌿 Herb Phases"], ["night", "🌙 Night"], ["monitor", "📊 Monitor"]].map(([key, label]) => (
            <button key={key} onClick={() => setActiveTab(key)} style={{
              background: activeTab === key ? "#f5f0e8" : "rgba(255,255,255,0.1)",
              color: activeTab === key ? "#1a2f23" : "#a8c5a0",
              border: "none", padding: "8px 14px", borderRadius: "20px",
              fontSize: "11px", fontFamily: "Georgia, serif", cursor: "pointer",
              fontWeight: activeTab === key ? "bold" : "normal",
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px", maxWidth: "680px", margin: "0 auto" }}>

        {/* MORNING RITUAL TAB */}
        {activeTab === "morning" && (
          <div>
            <SectionHeader title="🌅 Morning Schedule" subtitle="7:30 AM wake-up — every step timed and purposeful" />

            {/* Legend */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
              {Object.entries(categoryColors).map(([key, val]) => (
                <span key={key} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "#666", background: "white", padding: "3px 8px", borderRadius: "10px", border: "1px solid #e8e0d4" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: val.dot, flexShrink: 0 }} />
                  {val.label}
                </span>
              ))}
            </div>

            {weekdaySchedule.map((item, i) => {
              const cat = categoryColors[item.category];
              const isExpanded = expandedItem === i;
              return (
                <div key={i} style={{ marginBottom: "10px" }}>
                  <button onClick={() => setExpandedItem(isExpanded ? null : i)} style={{
                    width: "100%", background: "white", border: `1px solid ${cat.border}`,
                    borderRadius: isExpanded ? "14px 14px 0 0" : "14px",
                    padding: "12px 14px", cursor: "pointer", textAlign: "left",
                    display: "flex", alignItems: "center", gap: "12px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  }}>
                    <div style={{ background: cat.bg, border: `1px solid ${cat.border}`, borderRadius: "10px", padding: "8px", fontSize: "18px", flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "12px", fontWeight: "bold", color: "#1a2f23" }}>{item.time}</span>
                        {item.duration && <span style={{ fontSize: "10px", color: "#999", background: "#f5f5f5", padding: "1px 6px", borderRadius: "8px" }}>{item.duration}</span>}
                      </div>
                      <div style={{ fontSize: "13px", color: "#333", marginTop: "2px", fontWeight: "500" }}>{item.title}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {item.herb && <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#15803d", flexShrink: 0 }} />}
                      <span style={{ color: cat.dot, fontSize: "16px", transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>⌄</span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div style={{ background: cat.bg, border: `1px solid ${cat.border}`, borderTop: "none", borderRadius: "0 0 14px 14px", padding: "14px" }}>
                      {item.steps.map((step, j) => (
                        <div key={j} style={{ display: "flex", gap: "10px", marginBottom: "8px", alignItems: "flex-start" }}>
                          <span style={{ background: cat.dot, color: "white", width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "bold", flexShrink: 0, marginTop: "2px" }}>{j + 1}</span>
                          <span style={{ fontSize: "12.5px", color: "#333", lineHeight: "1.6" }}>{step}</span>
                        </div>
                      ))}
                      {item.note && (
                        <div style={{ background: "white", border: `1px solid ${cat.border}`, borderRadius: "10px", padding: "10px 12px", marginTop: "10px" }}>
                          <div style={{ fontSize: "10px", fontWeight: "bold", color: cat.dot, letterSpacing: "1px", marginBottom: "3px" }}>💡 VAIDYA'S NOTE</div>
                          <div style={{ fontSize: "12px", color: "#444", lineHeight: "1.6", fontStyle: "italic" }}>{item.note}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Weekend additions */}
            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "18px", marginTop: "16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>🌿 Weekend Additions (Sat & Sun only)</div>
              {weekendAdditions.map((item, i) => (
                <div key={i} style={{ marginBottom: "14px" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "11px", color: "#fbbf24", fontWeight: "bold", minWidth: "60px", flexShrink: 0, marginTop: "2px" }}>{item.time}</span>
                    <div>
                      <div style={{ fontSize: "13px", color: "#f5f0e8", fontWeight: "bold", marginBottom: "2px" }}>{item.title}</div>
                      <div style={{ fontSize: "11px", color: "#a8c5a0", lineHeight: "1.6" }}>{item.detail}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p style={{ textAlign: "center", fontSize: "10px", color: "#bbb", fontStyle: "italic", letterSpacing: "0.5px" }}>Tap any step to expand details</p>
          </div>
        )}

        {/* HERBAL PHASES TAB */}
        {activeTab === "herbs" && (
          <div>
            <SectionHeader title="🌿 8-Week Herb Introduction" subtitle="Phased, safe, one herb at a time — never all at once" />

            {/* Why phased */}
            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "14px", padding: "14px 16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#b45309", letterSpacing: "1px", marginBottom: "6px" }}>⚠️ WHY PHASED INTRODUCTION</div>
              <div style={{ fontSize: "12px", color: "#78350f", lineHeight: "1.7" }}>
                Introducing all herbs together makes it impossible to know which one is working, which one is causing a reaction, and how much each one is contributing. One herb every 3–5 days is the Ayurvedic principle of <strong>Yukti Vyapashraya</strong> — intelligent, reasoned treatment. This protects him and gives you real data.
              </div>
            </div>

            {phases.map((p, pi) => {
              const isOpen = expandedPhase === pi;
              return (
                <div key={pi} style={{ marginBottom: "12px" }}>
                  <button onClick={() => setExpandedPhase(isOpen ? -1 : pi)} style={{
                    width: "100%", background: p.bg, border: `1px solid ${p.border}`,
                    borderRadius: isOpen ? "14px 14px 0 0" : "14px",
                    padding: "14px 16px", cursor: "pointer", textAlign: "left",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "bold", color: p.color, background: "white", padding: "2px 8px", borderRadius: "10px", border: `1px solid ${p.border}` }}>{p.phase}</span>
                        <span style={{ fontSize: "11px", color: "#888" }}>{p.weeks}</span>
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#1a2f23", marginTop: "4px" }}>{p.title}</div>
                      <div style={{ fontSize: "11px", color: "#666", marginTop: "2px", fontStyle: "italic" }}>{p.description}</div>
                    </div>
                    <span style={{ color: p.color, fontSize: "18px", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0, marginLeft: "8px" }}>⌄</span>
                  </button>

                  {isOpen && (
                    <div style={{ background: "white", border: `1px solid ${p.border}`, borderTop: "none", borderRadius: "0 0 14px 14px", padding: "16px" }}>

                      {/* Morning herbs */}
                      <div style={{ fontSize: "10px", fontWeight: "bold", color: p.color, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px" }}>Herbs to Introduce</div>
                      {p.morning.map((h, hi) => (
                        <div key={hi} style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: "12px", padding: "12px 14px", marginBottom: "10px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "4px" }}>
                            <span style={{ fontSize: "13px", fontWeight: "bold", color: "#1a2f23" }}>{h.herb}</span>
                            <span style={{ fontSize: "10px", background: p.color, color: "white", padding: "2px 8px", borderRadius: "8px" }}>{h.time}</span>
                          </div>
                          <div style={{ fontSize: "12px", color: "#555", marginTop: "6px" }}>
                            <span style={{ fontWeight: "bold" }}>Dose: </span>{h.dose}
                          </div>
                          <div style={{ fontSize: "12px", color: "#555", marginTop: "4px", lineHeight: "1.5" }}>
                            <span style={{ fontWeight: "bold" }}>How: </span>{h.prep}
                          </div>
                          <div style={{ fontSize: "11px", color: p.color, marginTop: "6px", background: "white", borderRadius: "8px", padding: "6px 10px", lineHeight: "1.5" }}>
                            🛒 {h.buy}
                          </div>
                        </div>
                      ))}

                      {/* Cooking herbs */}
                      <div style={{ fontSize: "10px", fontWeight: "bold", color: p.color, letterSpacing: "2px", textTransform: "uppercase", margin: "14px 0 8px" }}>In Cooking / Daily Use</div>
                      {p.cooking.map((c, ci) => (
                        <div key={ci} style={{ display: "flex", gap: "8px", marginBottom: "6px", alignItems: "flex-start" }}>
                          <span style={{ color: p.color, fontSize: "12px", flexShrink: 0, marginTop: "3px" }}>•</span>
                          <span style={{ fontSize: "12px", color: "#555", lineHeight: "1.5" }}>{c}</span>
                        </div>
                      ))}

                      {/* Warning */}
                      <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 12px", marginTop: "14px" }}>
                        <div style={{ fontSize: "10px", fontWeight: "bold", color: "#dc2626", letterSpacing: "1px", marginBottom: "3px" }}>⚠️ CAUTION</div>
                        <div style={{ fontSize: "12px", color: "#7f1d1d", lineHeight: "1.5" }}>{p.warning}</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Master herb quick reference */}
            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "18px", marginTop: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>Quick Reference — All Herbs at a Glance</div>
              {[
                ["Vijaysar glass water", "Every morning, empty stomach", "150–200ml", "Week 1"],
                ["Methi water", "Every morning, empty stomach", "1–2 tsp seeds overnight", "Week 1"],
                ["Amla", "With breakfast", "1 fresh OR 1 tsp churna", "Week 1"],
                ["Triphala", "Every night, 9:30 PM", "1 tsp in warm water", "Week 1"],
                ["Neem water", "Alternate mornings", "5–7 leaves overnight", "Week 1"],
                ["Gudmar", "10–15 min before breakfast", "400–500mg capsule", "Week 3"],
                ["Jamun seed powder", "Before lunch", "½ tsp in water", "Week 3"],
                ["Karela juice", "3–4 mornings/week", "30–50ml fresh", "Week 3"],
                ["Shilajit", "After breakfast", "250–500mg (doctor confirmed)", "Week 5"],
              ].map(([herb, timing, dose, start], i) => (
                <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "10px", alignItems: "flex-start", borderBottom: i < 8 ? "1px solid rgba(255,255,255,0.06)" : "none", paddingBottom: "10px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: "bold", color: "#f5f0e8" }}>{herb}</div>
                    <div style={{ fontSize: "11px", color: "#8fb88a", marginTop: "1px" }}>{timing} · {dose}</div>
                  </div>
                  <span style={{ fontSize: "10px", background: "rgba(255,255,255,0.1)", color: "#fbbf24", padding: "2px 8px", borderRadius: "8px", flexShrink: 0, whiteSpace: "nowrap" }}>{start}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NIGHT RITUAL TAB */}
        {activeTab === "night" && (
          <div>
            <SectionHeader title="🌙 Night Ritual" subtitle="The evening routine that determines tomorrow's fasting glucose" />

            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "14px", padding: "14px 16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#b45309", letterSpacing: "1px", marginBottom: "4px" }}>💡 THE NIGHT-MORNING CONNECTION</div>
              <div style={{ fontSize: "12px", color: "#78350f", lineHeight: "1.7" }}>
                Everything that happens between 7 PM and 10 PM directly determines his fasting glucose reading the next morning. Dinner timing, post-dinner movement, oil massage, Triphala, and sleep time are not wellness extras — they are the primary levers for the morning number.
              </div>
            </div>

            {nightRitual.map((item, i) => (
              <div key={i} style={{
                background: "white", borderRadius: "14px", padding: "14px 16px",
                marginBottom: "10px", border: "1px solid #e8e0d4",
                display: "flex", gap: "14px", alignItems: "flex-start",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}>
                <div style={{ textAlign: "center", flexShrink: 0, minWidth: "54px" }}>
                  <div style={{ fontSize: "11px", fontWeight: "bold", color: "#1a2f23", background: "#f0f9ff", padding: "4px 6px", borderRadius: "8px", whiteSpace: "nowrap" }}>{item.time}</div>
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "bold", color: "#1a2f23", marginBottom: "4px" }}>{item.action}</div>
                  <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.6" }}>{item.detail}</div>
                </div>
              </div>
            ))}

            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "18px", marginTop: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "12px" }}>The Nightly Methi Prep — 30 Seconds</div>
              {["Take a small copper or steel bowl", "Add 1–2 tsp whole methi seeds", "Pour 1 glass water over seeds", "Cover and leave on kitchen counter overnight", "Fill Vijaysar glass with fresh water and leave beside it", "Done — tomorrow morning's first two medicines are ready"].map((s, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "8px", alignItems: "flex-start" }}>
                  <span style={{ background: "rgba(255,255,255,0.15)", color: "#f5f0e8", width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", flexShrink: 0, marginTop: "2px" }}>{i + 1}</span>
                  <span style={{ fontSize: "12px", color: "#c8dfc0", lineHeight: "1.6" }}>{s}</span>
                </div>
              ))}
              <div style={{ fontSize: "11px", color: "#8fb88a", fontStyle: "italic", marginTop: "10px", lineHeight: "1.6" }}>
                This 30-second nightly prep means no decisions or effort in the morning. Everything is waiting for him when he wakes up.
              </div>
            </div>
          </div>
        )}

        {/* MONITORING TAB */}
        {activeTab === "monitor" && (
          <div>
            <SectionHeader title="📊 Daily Monitoring" subtitle="What to measure, when, and what the numbers mean" />

            {glucoseLog.map((item, i) => (
              <div key={i} style={{ background: "white", borderRadius: "14px", padding: "14px 16px", marginBottom: "10px", border: "1px solid #e8e0d4", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "4px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "bold", color: "#1a2f23" }}>{item.test}</span>
                  <span style={{ fontSize: "10px", background: "#f0fdf4", color: "#15803d", padding: "2px 8px", borderRadius: "8px", fontWeight: "bold" }}>{item.timing}</span>
                </div>
                <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5", marginBottom: "6px" }}>{item.instruction}</div>
                <div style={{ fontSize: "11px", color: "#2563eb", fontStyle: "italic" }}>🎯 {item.target}</div>
              </div>
            ))}

            {/* Weekly milestone tracker */}
            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "18px", marginTop: "8px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>Realistic Milestone Targets</div>
              {[
                ["Week 1–2", "280–295", "Stabilisation. Readings stop climbing. Morning number becomes consistent."],
                ["Week 3–4", "250–270", "Diet + Vijaysar + Methi + Gudmar all working. Visible downward trend."],
                ["Month 2", "200–230", "Herbal full stack in place. Pranayama consistent. Sleep improving."],
                ["Month 3", "160–180", "Lifestyle embedded. Body responding. Doctor likely pleased."],
                ["Month 4–6", "120–140", "Target range with full compliance. HbA1c should show improvement."],
              ].map(([period, target, note]) => (
                <div key={period} style={{ display: "flex", gap: "12px", marginBottom: "12px", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "12px" }}>
                  <div style={{ minWidth: "70px", flexShrink: 0 }}>
                    <div style={{ fontSize: "10px", fontWeight: "bold", color: "#fbbf24" }}>{period}</div>
                    <div style={{ fontSize: "14px", fontWeight: "bold", color: "#f5f0e8", marginTop: "2px" }}>{target} <span style={{ fontSize: "10px", color: "#8fb88a" }}>mg/dL</span></div>
                  </div>
                  <div style={{ fontSize: "11px", color: "#a8c5a0", lineHeight: "1.6" }}>{note}</div>
                </div>
              ))}
            </div>

            {/* Emergency signs */}
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "14px", padding: "16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#dc2626", letterSpacing: "1px", marginBottom: "10px" }}>🚨 GO TO DOCTOR IMMEDIATELY IF</div>
              {[
                "Fasting glucose reads above 400 mg/dL on any morning",
                "Fruity or acetone-like smell from breath at any time",
                "Confusion, inability to concentrate, sudden extreme weakness",
                "Nausea + vomiting + abdominal pain together",
                "No downward trend in fasting glucose after 2 full weeks of strict compliance",
                "Any new symptoms: excessive thirst, blurred vision, numbness in feet",
              ].map((sign, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", alignItems: "flex-start" }}>
                  <span style={{ color: "#dc2626", fontSize: "12px", flexShrink: 0, marginTop: "2px" }}>⚠</span>
                  <span style={{ fontSize: "12px", color: "#7f1d1d", lineHeight: "1.5" }}>{sign}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "12px", padding: "14px 16px", marginBottom: "24px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#b45309", letterSpacing: "1px", marginBottom: "6px" }}>📋 WHAT TO LOG DAILY</div>
              {["Morning fasting glucose (time + number)", "What he ate for each meal", "Whether methi water + Vijaysar was taken", "Sleep time the night before", "Any symptoms or unusual feelings", "Evening glucose if possible"].map((item, i) => (
                <div key={i} style={{ fontSize: "12px", color: "#78350f", lineHeight: "1.8" }}>• {item}</div>
              ))}
              <div style={{ fontSize: "11px", color: "#92400e", marginTop: "8px", fontStyle: "italic" }}>
                A simple notebook works perfectly. App: MySugr (free, tracks all of this automatically with reminders).
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <h2 style={{ fontSize: "20px", color: "#1a2f23", fontWeight: "normal", margin: "0 0 3px" }}>{title}</h2>
      <p style={{ fontSize: "12px", color: "#777", margin: 0, fontStyle: "italic" }}>{subtitle}</p>
      <div style={{ height: "2px", width: "48px", background: "#2d5a3d", borderRadius: "2px", marginTop: "8px" }} />
    </div>
  );
}
