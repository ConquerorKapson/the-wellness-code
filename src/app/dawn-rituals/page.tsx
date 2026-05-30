"use client";

import { useState } from "react";
import Link from "next/link";

const weekdaySchedule = [
  { time: "7:30 AM", duration: "2 min", title: "Wake Up + Copper Water", icon: "💧", category: "ritual", steps: ["Do NOT check phone first — this raises cortisol immediately", "Sit up slowly, take 3 deep breaths before standing", "Drink 1–2 glasses of water stored overnight in copper vessel (Tamra Jal)", "Water should be room temperature — not refrigerated, not hot"], note: "Copper vessel water is the first act of the day. It kindles Agni, flushes overnight Ama, and prepares the gut for herbs. Keep the copper vessel filled every night before sleeping — takes 10 seconds.", herb: null },
  { time: "7:32 AM", duration: "3 min", title: "Tongue Scraping + Oil Pulling", icon: "🪥", category: "ritual", steps: ["Tongue scraper (copper or steel): 7–14 gentle strokes front to back", "Look at tongue — thick white coating = high Ama overnight (common in his case)", "Immediately follow with oil pulling: 1 tbsp sesame or coconut oil", "Swish gently for 5–7 minutes while moving to next steps — do not gargle", "Spit into bin (not sink — clogs pipes), rinse mouth with warm water"], note: "Tongue scraping removes overnight Ama before it gets reabsorbed. The white coating will reduce visibly within 2 weeks of dietary changes — this is a direct progress indicator.", herb: null },
  { time: "7:35 AM", duration: "5 min", title: "Herbal Waters — Morning Stack", icon: "🌿", category: "herb", steps: ["FIRST: Vijaysar glass water (150–200ml, prepared overnight — water will be reddish-brown)", "Wait 5 minutes — do not eat or drink anything else in between", "SECOND: Methi (fenugreek) water — chew and swallow the soaked seeds, drink the water", "Optional third (alternate days): 30ml fresh neem leaf water OR karela juice"], note: "This sequence matters. Vijaysar first because it works on an empty stomach to begin beta-cell stimulation. Methi second because its fiber needs to coat the gut before food arrives. Both together on an empty stomach = maximum absorption.", herb: "vijaysar + methi" },
  { time: "7:40 AM", duration: "3 min", title: "Nasya + Warm Water Rinse", icon: "🫁", category: "ritual", steps: ["2 drops warm sesame oil (or Anu Taila if sourced) in each nostril", "Tilt head back slightly, apply with clean fingertip or dropper", "Sniff gently — do not force", "Rinse face with warm water (never cold)"], note: "Nasya clears the Shira (head channels), reduces morning Kapha congestion in the sinuses, and is especially useful given his heavy workload — it clears mental fog and prepares the mind for the day. Takes under 2 minutes once you have the oil ready.", herb: null },
  { time: "7:43 AM", duration: "17 min", title: "Pranayama — Core Morning Practice", icon: "🌬️", category: "pranayama", steps: ["Sit cross-legged or on a chair — spine straight, eyes closed", "ANULOM VILOM (10 min): Inhale left (4 counts) → Hold (4 counts) → Exhale right (8 counts). Repeat other side. Do 15–20 rounds. This is the single most important practice for lowering cortisol and morning glucose.", "BHRAMARI (4 min): Deep inhale, close ears with thumbs, eyes with fingers, hum on exhale for full breath. 8–10 rounds. Directly stimulates vagus nerve — activates parasympathetic system.", "SHEETALI (3 min): Curl tongue, inhale through the curl, exhale through nose. 10 rounds. Reduces internal heat and sweet cravings."], note: "Skip Kapalbhati for now — introduce only after blood sugar drops below 250 mg/dL. At 308, vigorous breathing pranayama can temporarily stress the system. Anulom Vilom + Bhramari are the priority pair — they directly lower fasting glucose with consistent practice.", herb: null },
  { time: "8:00 AM", duration: "15 min", title: "Gentle Movement — Phase 1", icon: "🧘", category: "movement", steps: ["Surya Namaskar: 2–4 rounds ONLY, done slowly with breath. Not for fitness — for Agni activation.", "Mandukasana (Frog Pose): Sit in Vajrasana, fists on either side of navel, bend forward pressing in. Hold 20–30 sec. 3 rounds. Directly stimulates pancreas.", "Vakrasana (Seated Twist): 3 rounds each side. Squeezes and releases pancreas and liver alternately.", "Pavanamuktasana (Wind Release): Lying on back, knees to chest. 3 rounds. Releases abdominal gas, reduces Apana Vata.", "End with 5 min Vajrasana — sitting still on heels, regulating breath."], note: "Total movement = 15 minutes. This is not a workout — it is targeted organ stimulation. Mandukasana is the single most important pose for pancreatic function in Ayurvedic yoga. Do not skip it even on busy days.", herb: null },
  { time: "8:15 AM", duration: "5 min", title: "Pre-Breakfast Herb — Gudmar", icon: "🌱", category: "herb", steps: ["Take Gudmar (Meshashringi) — 1 capsule (400–500mg) OR ½ tsp churna in small amount of water", "Take 10–15 minutes BEFORE breakfast — this is critical for its glucose-blocking mechanism", "If using fresh/dried Gudmar leaf: chew 2–3 leaves directly — sweet taste will disappear for 1–2 hrs, breaking the craving cycle at the sensory level", "Do not take with hot water — lukewarm or room temperature only"], note: "Gudmar's gymnemic acids need to reach the intestinal wall BEFORE food arrives to block glucose receptor sites. Taking it with or after food dramatically reduces its effectiveness. The 10–15 minute window before eating is non-negotiable.", herb: "gudmar" },
  { time: "8:20 AM", duration: "20 min", title: "Breakfast + Morning Chai", icon: "🌅", category: "meal", steps: ["Breakfast as per weekly meal plan (see Meal Plan)", "Morning chai AFTER food begins — never first sip on empty stomach", "Chai: spiced (elaichi + ginger + dalchini), jaggery/stevia, 50-50 milk-water", "1 fresh Amla (whole) OR 1 tsp Amla churna in small amount of water — can take alongside breakfast", "5–10 minutes Vajrasana after finishing breakfast (sit on heels — even on the floor or chair equivalent)"], note: "Vajrasana after breakfast is the easiest habit to build — it requires no equipment, can be done anywhere, and has direct evidence for reducing postprandial (post-meal) glucose spikes. Even 5 minutes makes a measurable difference.", herb: "amla" },
  { time: "8:45 AM", duration: null, title: "Leave for Office / Begin Work", icon: "💼", category: "transition", steps: ["Pack office tiffin (already prepared as per meal plan)", "Carry: small container of roasted chana or makhana for mid-morning", "Carry: thermos of warm tri-seed water (jeera + coriander + fennel) for sipping through the day", "Glucometer reading: take fasting glucose reading BEFORE the herbal waters if not done yet — log it"], note: "The thermos of warm seed water replaces office tea/coffee top-ups and cold water. Sipping warm, spiced water through the workday is one of the simplest and most underrated metabolic interventions.", herb: null },
];

const weekendAdditions = [
  { time: "8:40 AM", title: "Karela + Amla Juice Combo", detail: "30ml fresh karela juice + 20ml amla juice. Drink on semi-empty stomach (after herbal waters, before full breakfast). Weekend only — sourcing and preparation takes time. Chase with warm water." },
  { time: "9:00 AM", title: "Abhyanga (Self Oil Massage)", detail: "Warm mustard oil (Kapha type) — massage soles of feet, lower abdomen, lower back for 10 minutes. Activates lymphatic system, improves insulin receptor sensitivity over weeks. Leave oil for 20 min then shower." },
  { time: "Extended Movement", title: "Add Dhanurasana + Setu Bandhasana", detail: "Introduce from Week 5 onwards when blood sugar begins improving. Bow pose + Bridge pose — stronger pancreas and adrenal stimulation. 3 rounds each, held 20–30 seconds." },
];

const phases = [
  { phase: "Phase 1", weeks: "Week 1–2", color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0", title: "Foundation — Kitchen Herbs Only", description: "Establish the daily ritual first. Introduce only kitchen-available herbs. No new supplements yet.", morning: [
    { time: "7:35 AM", herb: "Vijaysar Glass Water", dose: "150–200ml", prep: "Fill glass with water the night before. Drink the reddish-brown water every morning.", buy: "Order immediately — takes 2–3 days to arrive online (Patanjali / Amazon)." },
    { time: "7:37 AM", herb: "Methi (Fenugreek) Water", dose: "1–2 tsp seeds soaked overnight", prep: "Soak in copper vessel every night. Chew seeds + drink water in morning.", buy: "Available in any kirana store. Already in your kitchen." },
    { time: "8:20 AM", herb: "Amla (fresh or churna)", dose: "1 fresh amla OR 1 tsp churna", prep: "With or just after breakfast. Fresh amla is best; churna in warm water if fresh unavailable.", buy: "Fresh from market seasonally. Patanjali Amla Churna from any medical store." },
    { time: "9:30 PM", herb: "Triphala Churna", dose: "1 tsp in warm water", prep: "Every single night, 30 minutes before sleep. This is the most consistent night ritual.", buy: "Patanjali / Dabur / Himalaya Triphala — any medical store. Always in stock." },
  ], cooking: ["Turmeric (Haridra): in every cooked dish, every day", "Ceylon Cinnamon (Twak): in morning porridge, chai, warm water daily", "Fenugreek leaves (Methi saag): as vegetable 2–3 times/week", "Ginger (Adrak): in chai, dals, sabzis — fresh ginger daily", "Neem leaf water: soak 5–7 leaves overnight, drink in morning (alternate days)"], warning: "Do not introduce more than 2 new things in Week 1. Let the body adjust. Monitor morning glucose daily." },
  { phase: "Phase 2", weeks: "Week 3–4", color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe", title: "Building — Add Gudmar & Jamun", description: "Ritual is established. Now layer in the two most powerful glucose-specific herbs.", morning: [
    { time: "8:15 AM", herb: "Gudmar / Meshashringi", dose: "400–500mg capsule OR ½ tsp churna", prep: "10–15 min BEFORE breakfast. Non-negotiable timing. Lukewarm water only.", buy: "Himalaya Meshashringi capsules — Amazon or medical store. Also available as churna from Patanjali." },
    { time: "Before lunch", herb: "Jamun Seed Powder", dose: "½ tsp in water", prep: "Mix in half glass water, drink 10 min before lunch. Slightly astringent taste — normal.", buy: "Order Jamun Beej Churna from Patanjali, Baidyanath, or Amazon. Also sold as 'Jamun Seed Powder'." },
  ], cooking: ["Continue all Phase 1 herbs without break", "Add Karela juice: 30–50ml fresh juice, 3–4 mornings/week (before herbal waters)", "Add Dalchini (cinnamon) water: boil ½ tsp in 1 glass water, sip in evening"], warning: "Introduce Gudmar first (Day 1 of Week 3). Add Jamun only on Day 4–5. One at a time — monitor blood sugar response to each." },
  { phase: "Phase 3", weeks: "Week 5–8", color: "#7e22ce", bg: "#fdf4ff", border: "#e9d5ff", title: "Full Protocol — Add Shilajit", description: "Blood sugar should be showing improvement. Now add the deep metabolic rejuvenator.", morning: [
    { time: "After breakfast", herb: "Shilajit (Shuddha)", dose: "250–500mg capsule", prep: "After breakfast only — never on empty stomach. With warm water or warm low-fat milk.", buy: "Dabur Shilajit Gold OR Patanjali Shilajit capsules. ONLY certified Shuddha Shilajit. Confirm with doctor before starting." },
  ], cooking: ["Continue all Phase 1 + Phase 2 herbs", "Add Daruharidra (Barberry) if available — ½ tsp churna in warm water at bedtime (contains Berberine)", "Weekend: Vijaysar glass starts new 30-day cycle (replace the glass)"], warning: "Shilajit must be confirmed with your doctor first — it can interact with certain blood pressure medications and raise uric acid. Do not start without physician clearance." },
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

const categoryColors: Record<string, { bg: string; border: string; dot: string; label: string }> = {
  ritual: { bg: "#fff7ed", border: "#fed7aa", dot: "#ea580c", label: "Morning Ritual" },
  herb: { bg: "#f0fdf4", border: "#bbf7d0", dot: "#15803d", label: "Herbal" },
  pranayama: { bg: "#eff6ff", border: "#bfdbfe", dot: "#2563eb", label: "Pranayama" },
  movement: { bg: "#fdf4ff", border: "#e9d5ff", dot: "#7e22ce", label: "Movement" },
  meal: { bg: "#fefce8", border: "#fde68a", dot: "#ca8a04", label: "Meal" },
  transition: { bg: "#f8fafc", border: "#e2e8f0", dot: "#64748b", label: "Transition" },
};

const milestones = [
  { period: "Week 1–2", target: "280–295", note: "Stabilisation. Readings stop climbing. Morning number becomes consistent." },
  { period: "Week 3–4", target: "250–270", note: "Diet + Vijaysar + Methi + Gudmar all working. Visible downward trend." },
  { period: "Month 2", target: "200–230", note: "Herbal full stack in place. Pranayama consistent. Sleep improving." },
  { period: "Month 3", target: "160–180", note: "Lifestyle embedded. Body responding. Doctor likely pleased." },
  { period: "Month 4–6", target: "120–140", note: "Target range with full compliance. HbA1c should show improvement." },
];

const emergencySigns = [
  "Fasting glucose reads above 400 mg/dL on any morning",
  "Fruity or acetone-like smell from breath at any time",
  "Confusion, inability to concentrate, sudden extreme weakness",
  "Nausea + vomiting + abdominal pain together",
  "No downward trend in fasting glucose after 2 full weeks of strict compliance",
  "Any new symptoms: excessive thirst, blurred vision, numbness in feet",
];

const dailyLogItems = ["Morning fasting glucose (time + number)", "What he ate for each meal", "Whether methi water + Vijaysar was taken", "Sleep time the night before", "Any symptoms or unusual feelings", "Evening glucose if possible"];

type Tab = "morning" | "herbs" | "night" | "monitor";

export default function DawnRitualsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("morning");
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "morning", label: "Morning", icon: "🌅" },
    { id: "herbs", label: "Herbs", icon: "🌿" },
    { id: "night", label: "Night", icon: "🌙" },
    { id: "monitor", label: "Monitor", icon: "📊" },
  ];

  return (
    <div style={{ fontFamily: "Georgia, serif", minHeight: "100vh", backgroundColor: "#fafaf8" }}>
      {/* Back Link */}
      <div style={{ padding: "12px 20px", backgroundColor: "#f5f0e8" }}>
        <Link href="/" style={{ color: "#2d5a3d", textDecoration: "none", fontSize: "0.9rem" }}>
          ← Back to Home
        </Link>
      </div>

      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #1a2f23 0%, #2d5a3d 50%, #1a2f23 100%)", padding: "32px 20px 16px" }}>
        <h1 style={{ color: "#f5f0e8", fontSize: "1.8rem", margin: "0 0 8px", textAlign: "center" }}>
          🌄 Dawn Healing Rituals
        </h1>
        <p style={{ color: "#8fb88a", fontSize: "0.9rem", textAlign: "center", margin: "0 0 24px" }}>
          Built for 7:30 AM wake-up · 8-week phased herb introduction
        </p>

        {/* Tab Buttons */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setExpandedItem(null); setExpandedPhase(null); }}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "none",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontFamily: "Georgia, serif",
                fontWeight: activeTab === tab.id ? "600" : "400",
                backgroundColor: activeTab === tab.id ? "#f5f0e8" : "rgba(255,255,255,0.1)",
                color: activeTab === tab.id ? "#1a2f23" : "#a8c5a0",
                transition: "all 0.2s ease",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "24px 16px" }}>
        {activeTab === "morning" && <MorningTab expandedItem={expandedItem} setExpandedItem={setExpandedItem} />}
        {activeTab === "herbs" && <HerbsTab expandedPhase={expandedPhase} setExpandedPhase={setExpandedPhase} />}
        {activeTab === "night" && <NightTab expandedItem={expandedItem} setExpandedItem={setExpandedItem} />}
        {activeTab === "monitor" && <MonitorTab />}
      </main>
    </div>
  );
}

/* ─── MORNING TAB ─── */
function MorningTab({ expandedItem, setExpandedItem }: { expandedItem: number | null; setExpandedItem: (v: number | null) => void }) {
  return (
    <div>
      {/* Category Legend */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
        {Object.entries(categoryColors).map(([key, val]) => (
          <span key={key} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", padding: "4px 10px", borderRadius: "12px", backgroundColor: val.bg, border: `1px solid ${val.border}` }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: val.dot, display: "inline-block" }} />
            {val.label}
          </span>
        ))}
      </div>

      {/* Timeline Cards */}
      {weekdaySchedule.map((item, idx) => {
        const cat = categoryColors[item.category];
        const isExpanded = expandedItem === idx;
        return (
          <div
            key={idx}
            onClick={() => setExpandedItem(isExpanded ? null : idx)}
            style={{ marginBottom: "12px", borderRadius: "12px", border: `1px solid ${cat.border}`, backgroundColor: cat.bg, padding: "16px", cursor: "pointer", transition: "all 0.2s ease" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: "600" }}>{item.time}</span>
                  {item.duration && <span style={{ fontSize: "0.7rem", color: "#94a3b8", backgroundColor: "#f1f5f9", padding: "2px 6px", borderRadius: "8px" }}>{item.duration}</span>}
                  {item.herb && <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#15803d", display: "inline-block" }} title="Herbal component" />}
                </div>
                <h3 style={{ margin: "4px 0 0", fontSize: "0.95rem", color: "#1a2f23" }}>{item.title}</h3>
              </div>
              <span style={{ fontSize: "1.2rem", color: "#94a3b8", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
            </div>

            {isExpanded && (
              <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: `1px solid ${cat.border}` }}>
                <ol style={{ margin: "0 0 12px", paddingLeft: "20px", fontSize: "0.85rem", color: "#374151", lineHeight: "1.7" }}>
                  {item.steps.map((step, i) => (
                    <li key={i} style={{ marginBottom: "6px" }}>{step}</li>
                  ))}
                </ol>
                {item.note && (
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "#6b7280", fontStyle: "italic", padding: "8px 12px", backgroundColor: "rgba(0,0,0,0.03)", borderRadius: "8px" }}>
                    💡 {item.note}
                  </p>
                )}
                {item.herb && (
                  <p style={{ margin: "8px 0 0", fontSize: "0.75rem", color: "#15803d", fontWeight: "600" }}>
                    🌿 Herb: {item.herb}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Weekend Additions */}
      <div style={{ marginTop: "32px", padding: "20px", borderRadius: "12px", backgroundColor: "#1a2f23", color: "#f5f0e8" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: "#8fb88a" }}>🌿 Weekend Additions</h3>
        {weekendAdditions.map((item, idx) => (
          <div key={idx} style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: idx < weekendAdditions.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontSize: "0.75rem", color: "#fbbf24", fontWeight: "600" }}>{item.time}</span>
              <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>{item.title}</span>
            </div>
            <p style={{ margin: 0, fontSize: "0.8rem", color: "#a8c5a0", lineHeight: "1.6" }}>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── HERBS TAB ─── */
function HerbsTab({ expandedPhase, setExpandedPhase }: { expandedPhase: number | null; setExpandedPhase: (v: number | null) => void }) {
  return (
    <div>
      {/* Why Phased Warning */}
      <div style={{ padding: "16px", borderRadius: "12px", backgroundColor: "#fffbeb", border: "1px solid #fde68a", marginBottom: "24px" }}>
        <h4 style={{ margin: "0 0 8px", color: "#b45309", fontSize: "0.9rem" }}>⚠️ Why Phased Introduction?</h4>
        <p style={{ margin: 0, fontSize: "0.8rem", color: "#92400e", lineHeight: "1.6" }}>
          Introducing all herbs at once makes it impossible to identify which one is causing an effect (positive or negative).
          The body needs time to adjust. Start slow, observe, then layer. This phased approach is designed around 8 weeks of gradual integration.
        </p>
      </div>

      {/* Phase Cards */}
      {phases.map((phase, idx) => {
        const isExpanded = expandedPhase === idx;
        return (
          <div
            key={idx}
            onClick={() => setExpandedPhase(isExpanded ? null : idx)}
            style={{ marginBottom: "16px", borderRadius: "12px", border: `2px solid ${phase.border}`, backgroundColor: phase.bg, padding: "20px", cursor: "pointer", transition: "all 0.2s ease" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: "700", color: phase.color, backgroundColor: "rgba(255,255,255,0.7)", padding: "2px 8px", borderRadius: "8px" }}>{phase.phase}</span>
                  <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{phase.weeks}</span>
                </div>
                <h3 style={{ margin: "4px 0 0", fontSize: "1rem", color: "#1a2f23" }}>{phase.title}</h3>
                <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "#6b7280" }}>{phase.description}</p>
              </div>
              <span style={{ fontSize: "1.2rem", color: "#94a3b8", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
            </div>

            {isExpanded && (
              <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: `1px solid ${phase.border}` }} onClick={(e) => e.stopPropagation()}>
                {/* Morning Herbs */}
                <h4 style={{ margin: "0 0 12px", fontSize: "0.85rem", color: phase.color }}>🌅 Morning Herbs</h4>
                {phase.morning.map((herb, i) => (
                  <div key={i} style={{ marginBottom: "12px", padding: "12px", borderRadius: "8px", backgroundColor: "rgba(255,255,255,0.6)", border: "1px solid rgba(0,0,0,0.05)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                      <span style={{ fontSize: "0.7rem", color: "#64748b" }}>{herb.time}</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#1a2f23" }}>{herb.herb}</span>
                    </div>
                    <p style={{ margin: "0 0 4px", fontSize: "0.8rem", color: "#374151" }}><strong>Dose:</strong> {herb.dose}</p>
                    <p style={{ margin: "0 0 4px", fontSize: "0.8rem", color: "#374151" }}><strong>Prep:</strong> {herb.prep}</p>
                    <p style={{ margin: 0, fontSize: "0.75rem", color: "#6b7280" }}>🛒 {herb.buy}</p>
                  </div>
                ))}

                {/* Cooking Herbs */}
                <h4 style={{ margin: "16px 0 8px", fontSize: "0.85rem", color: phase.color }}>🍳 Cooking Integration</h4>
                <ul style={{ margin: "0 0 12px", paddingLeft: "20px", fontSize: "0.8rem", color: "#374151", lineHeight: "1.7" }}>
                  {phase.cooking.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                {/* Warning */}
                <div style={{ padding: "10px 14px", borderRadius: "8px", backgroundColor: "#fffbeb", border: "1px solid #fde68a" }}>
                  <p style={{ margin: 0, fontSize: "0.75rem", color: "#92400e" }}>⚠️ {phase.warning}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Quick Reference */}
      <div style={{ marginTop: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#1a2f23", color: "#f5f0e8" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: "#8fb88a" }}>📋 Quick Reference — All Herbs</h3>
        <div style={{ fontSize: "0.8rem", lineHeight: "1.8" }}>
          <p style={{ margin: "0 0 8px", color: "#a8c5a0" }}><strong style={{ color: "#f5f0e8" }}>Daily (from Week 1):</strong> Vijaysar water, Methi water, Amla, Triphala, Turmeric, Cinnamon, Ginger</p>
          <p style={{ margin: "0 0 8px", color: "#a8c5a0" }}><strong style={{ color: "#f5f0e8" }}>From Week 3:</strong> + Gudmar, Jamun Seed, Karela juice</p>
          <p style={{ margin: "0 0 8px", color: "#a8c5a0" }}><strong style={{ color: "#f5f0e8" }}>From Week 5:</strong> + Shilajit (doctor-cleared), Daruharidra</p>
          <p style={{ margin: 0, color: "#fbbf24", fontStyle: "italic" }}>Total daily herbs at full protocol: 8–10 items (sounds like a lot, but most are just water-soaking or adding to food)</p>
        </div>
      </div>
    </div>
  );
}

/* ─── NIGHT TAB ─── */
function NightTab({ expandedItem, setExpandedItem }: { expandedItem: number | null; setExpandedItem: (v: number | null) => void }) {
  return (
    <div>
      {/* Night-Morning Connection */}
      <div style={{ padding: "16px", borderRadius: "12px", backgroundColor: "#fffbeb", border: "1px solid #fde68a", marginBottom: "24px" }}>
        <h4 style={{ margin: "0 0 8px", color: "#b45309", fontSize: "0.9rem" }}>🔗 Night-Morning Connection</h4>
        <p style={{ margin: 0, fontSize: "0.8rem", color: "#92400e", lineHeight: "1.6" }}>
          Tomorrow morning&apos;s fasting glucose is determined by tonight&apos;s actions. Late eating, screen time, poor sleep, and skipped Triphala
          all show up as higher morning numbers. The night ritual is not optional — it directly predicts tomorrow&apos;s readings.
        </p>
      </div>

      {/* Night Timeline Cards */}
      {nightRitual.map((item, idx) => {
        const isExpanded = expandedItem === idx;
        return (
          <div
            key={idx}
            onClick={() => setExpandedItem(isExpanded ? null : idx)}
            style={{ marginBottom: "12px", borderRadius: "12px", border: "1px solid #e2e8f0", backgroundColor: "#ffffff", padding: "16px", cursor: "pointer", transition: "all 0.2s ease" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: "600", minWidth: "60px" }}>{item.time}</span>
              <h3 style={{ margin: 0, fontSize: "0.9rem", color: "#1a2f23", flex: 1 }}>{item.action}</h3>
              <span style={{ fontSize: "1.2rem", color: "#94a3b8", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
            </div>
            {isExpanded && (
              <p style={{ margin: "12px 0 0", fontSize: "0.8rem", color: "#6b7280", lineHeight: "1.6", paddingLeft: "72px" }}>
                {item.detail}
              </p>
            )}
          </div>
        );
      })}

      {/* Nightly Methi Prep */}
      <div style={{ marginTop: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#1a2f23", color: "#f5f0e8" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: "#8fb88a" }}>🌙 Nightly Methi Prep (Before Bed)</h3>
        <ol style={{ margin: 0, paddingLeft: "20px", fontSize: "0.8rem", color: "#a8c5a0", lineHeight: "1.8" }}>
          <li>Fill copper vessel with fresh water (for morning Tamra Jal)</li>
          <li>Add 1–2 tsp methi seeds to a small glass of water (for morning soak)</li>
          <li>Set Vijaysar glass — fill with water if using Vijaysar tumbler</li>
          <li>Prepare next day&apos;s tiffin ingredients if possible</li>
          <li>Set phone to Do Not Disturb mode</li>
        </ol>
        <p style={{ margin: "12px 0 0", fontSize: "0.75rem", color: "#fbbf24", fontStyle: "italic" }}>
          Total prep time: under 3 minutes. This 3-minute investment makes the entire morning seamless.
        </p>
      </div>
    </div>
  );
}

/* ─── MONITOR TAB ─── */
function MonitorTab() {
  return (
    <div>
      {/* Glucose Log Cards */}
      <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: "#1a2f23" }}>📊 Glucose Monitoring Schedule</h3>
      {glucoseLog.map((item, idx) => (
        <div key={idx} style={{ marginBottom: "12px", borderRadius: "12px", border: "1px solid #e2e8f0", backgroundColor: "#ffffff", padding: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span style={{ fontSize: "0.7rem", fontWeight: "700", color: "#2d5a3d", backgroundColor: "#f0fdf4", padding: "2px 8px", borderRadius: "8px" }}>{item.timing}</span>
            <span style={{ fontSize: "0.9rem", fontWeight: "600", color: "#1a2f23" }}>{item.test}</span>
          </div>
          <p style={{ margin: "0 0 4px", fontSize: "0.8rem", color: "#374151" }}>{item.instruction}</p>
          <p style={{ margin: 0, fontSize: "0.75rem", color: "#6b7280", fontStyle: "italic" }}>🎯 {item.target}</p>
        </div>
      ))}

      {/* Milestone Targets */}
      <div style={{ marginTop: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#1a2f23", color: "#f5f0e8" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: "#8fb88a" }}>🎯 Milestone Targets (Fasting Glucose mg/dL)</h3>
        {milestones.map((item, idx) => (
          <div key={idx} style={{ marginBottom: "14px", paddingBottom: "14px", borderBottom: idx < milestones.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span style={{ fontSize: "0.75rem", color: "#fbbf24", fontWeight: "600" }}>{item.period}</span>
              <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>{item.target} mg/dL</span>
            </div>
            <p style={{ margin: 0, fontSize: "0.75rem", color: "#a8c5a0" }}>{item.note}</p>
          </div>
        ))}
      </div>

      {/* Emergency Signs */}
      <div style={{ marginTop: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#fef2f2", border: "2px solid #fecaca" }}>
        <h3 style={{ margin: "0 0 12px", fontSize: "1rem", color: "#dc2626" }}>🚨 Emergency Signs — See Doctor Immediately</h3>
        <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "0.8rem", color: "#dc2626", lineHeight: "1.8" }}>
          {emergencySigns.map((sign, idx) => (
            <li key={idx}>{sign}</li>
          ))}
        </ul>
      </div>

      {/* Daily Log */}
      <div style={{ marginTop: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#fffbeb", border: "1px solid #fde68a" }}>
        <h3 style={{ margin: "0 0 12px", fontSize: "1rem", color: "#b45309" }}>📝 Daily Log — What to Record</h3>
        <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "0.8rem", color: "#92400e", lineHeight: "1.8" }}>
          {dailyLogItems.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
        <p style={{ margin: "12px 0 0", fontSize: "0.75rem", color: "#b45309", fontStyle: "italic" }}>
          A simple notebook or phone note is enough. The goal is pattern detection — correlating food/herbs/sleep with numbers.
        </p>
      </div>
    </div>
  );
}
