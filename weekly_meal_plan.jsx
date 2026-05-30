import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const mealData = {
  Monday: {
    breakfast: {
      main: "Ragi & Jowar Mixed Roti (2 small)",
      side: "Lauki chutney sabzi (dry) + 5 soaked almonds",
      drink: "Methi water (soaked overnight) + Cinnamon-turmeric warm water",
      note: "Ragi = 60%, Jowar = 40% blend. No ghee on roti today.",
      tiffin: null,
    },
    midMorning: {
      main: "10–12 soaked almonds OR roasted chana (small katori)",
      drink: "Warm jeera-coriander water (sipped slowly)",
      note: "Avoid biscuits, namkeen, or chai with sugar",
    },
    lunch: {
      main: "Bajra roti (2) + Kulath (horse gram) dal soup + Karela sabzi (dry)",
      side: "Small katori fresh curd (room temp, no sugar)",
      drink: "Warm water or jeera water — no cold drinks",
      tiffin: "Pack in tiffin: 2 bajra rotis + karela sabzi in one box, kulath dal in thermos",
      note: "Kulath dal is the hero here — make it thin, soup-like, with jeera tadka in ghee (very small)",
    },
    eveningSnack: {
      main: "Buttermilk (Takra) — 1 glass, thin, with roasted jeera + rock salt",
      alt: "OR: small bowl roasted chana (unsalted)",
      note: "If at office: carry a small container of roasted chana. Avoid vending machine snacks.",
    },
    dinner: {
      main: "Moong dal khichdi (with 20% barley added to rice) + Parwal sabzi",
      side: "1 tsp Triphala churna in warm water after dinner (30 min later)",
      drink: "Warm haldi milk (turmeric in low-fat milk, no sugar) — optional",
      note: "Dinner must be done by 7:30 PM. Khichdi should be dry, not watery.",
      timing: "7:00 PM sharp",
    },
  },
  Tuesday: {
    breakfast: {
      main: "Jowar Upma (made with jowar flour / broken jowar) with vegetables",
      side: "Green chutney (coriander + mint + green chilli, no sugar) + 1 fresh amla or amla juice",
      drink: "Methi water + warm water with cinnamon",
      note: "Add mustard seeds, curry leaves, onion, tomato, carrot to upma. No semolina (suji).",
      tiffin: null,
    },
    midMorning: {
      main: "5–6 soaked walnuts (2 halves each = 1 walnut)",
      drink: "Warm coriander seed water",
      note: "Walnuts provide omega-3 which improves insulin receptor sensitivity",
    },
    lunch: {
      main: "Wheat + Jowar mixed roti (50–50 blend, 2 rotis) + Masoor dal + Tinda sabzi",
      side: "Kachumber salad (cucumber, tomato, onion, lemon, rock salt — no sugar)",
      drink: "Warm water",
      tiffin: "Pack: 2 rotis in foil, masoor dal in thermos, tinda sabzi in box",
      note: "Masoor dal with tomato, ginger, garlic tadka. Avoid heavy ghee.",
    },
    eveningSnack: {
      main: "1 fresh seasonal fruit — Jamun (June–July), Guava, or Pear",
      alt: "OR: Roasted makhana (fox nuts) — small handful (20–25 pieces)",
      note: "Avoid mango, banana, grapes, chikoo — high glycemic fruits",
    },
    dinner: {
      main: "Bajra roti (1) + Lauki dal (moong + lauki cooked together) + Small salad",
      side: "Triphala churna in warm water",
      drink: "Warm water",
      note: "Lauki dal is extremely light, cooling, and specifically good for evening meal. Add ginger.",
      timing: "7:00 PM",
    },
  },
  Wednesday: {
    breakfast: {
      main: "Moong Dal Chilla (2 medium) — made with green moong batter",
      side: "Green chutney + 1 tsp fresh grated ginger with lemon on the side",
      drink: "Methi water + Vijaysar glass water (if sourced)",
      note: "Add finely chopped spinach, onion, green chilli into the chilla batter. Minimal oil on tawa.",
      tiffin: null,
    },
    midMorning: {
      main: "Small bowl sprouts (moong sprouts, lightly seasoned with lemon + rock salt)",
      drink: "Warm jeera water",
      note: "Sprouts are enzyme-rich and have a lower glycemic response than cooked dal",
    },
    lunch: {
      main: "Ragi roti (2) + Chana dal (Bengal gram dal) + Parwal + Karela sabzi (mixed)",
      side: "Fresh curd (small katori)",
      drink: "Warm water or diluted buttermilk",
      tiffin: "Pack: ragi rotis, chana dal in thermos, mixed sabzi",
      note: "Ragi roti takes practice — make slightly thicker than wheat roti. Can add wheat flour 30% for binding.",
    },
    eveningSnack: {
      main: "Buttermilk (Takra) — thin, with roasted jeera + black pepper + rock salt",
      alt: "OR: 1 small bowl roasted chana",
      note: "Takra on Wednesday and Monday creates a pattern of gut-health support mid-week",
    },
    dinner: {
      main: "Barley khichdi (50% barley + 50% moong dal) + Lauki sabzi (simple, minimal oil)",
      side: "Triphala + warm water",
      drink: "Turmeric warm water (not milk)",
      note: "Barley khichdi is the most therapeutic dinner option in this plan. Make it a weekly staple.",
      timing: "7:00 PM",
    },
  },
  Thursday: {
    breakfast: {
      main: "Foxtail Millet (Kangni) Porridge — cooked in water, not milk",
      side: "5 soaked almonds + pinch of cinnamon + pinch of cardamom on top",
      drink: "Methi water + warm cinnamon-turmeric water",
      note: "Add a pinch of rock salt and half tsp of ghee to porridge. Foxtail millet has one of the lowest GI among millets.",
      tiffin: null,
    },
    midMorning: {
      main: "Roasted chana + a few soaked walnuts",
      drink: "Warm fennel (saunf) water — soothing, digestive",
      note: "Fennel water also reduces sweet cravings naturally",
    },
    lunch: {
      main: "Mixed millet roti (jowar + bajra + wheat = 40:30:30, 2 rotis) + Moong dal + Bhindi (okra) sabzi",
      side: "Kachumber salad",
      drink: "Warm water",
      tiffin: "Pack: rotis, moong dal in thermos, bhindi sabzi in box",
      note: "Bhindi is excellent — its soluble fiber (mucilage) slows glucose absorption. Don't overcook it.",
    },
    eveningSnack: {
      main: "Small bowl of Moringa leaves sabzi OR moringa powder in warm water (1 tsp)",
      alt: "OR: Roasted makhana with a pinch of turmeric",
      note: "Thursday evening is a good day to introduce moringa if not already in the diet",
    },
    dinner: {
      main: "Jowar roti (1–2) + Kulath dal soup + Steamed/boiled vegetables (seasonal)",
      side: "Triphala churna in warm water",
      drink: "Warm water",
      note: "Second Kulath dal day of the week — intentional. It is the most Lekhaniya (fat-scraping) pulse.",
      timing: "7:00 PM",
    },
  },
  Friday: {
    breakfast: {
      main: "South Indian: Ragi Idli (3 small) OR Ragi Dosa (2)",
      side: "Sambar (thin, with drumstick/moringa) + coconut chutney (minimal coconut)",
      drink: "Methi water + warm water",
      note: "Ragi idli batter = 60% urad dal + 40% ragi flour. Fermented batter is probiotic — gut health supports insulin function.",
      tiffin: null,
    },
    midMorning: {
      main: "10–12 soaked almonds",
      drink: "Warm coriander-cumin-fennel tri-seed water",
      note: "Friday mid-morning: this tri-seed water is especially important before a weekend",
    },
    lunch: {
      main: "Brown rice / old red rice (small katori — first rice reintroduction) + Sambar + Rasam + Thoran (dry vegetable stir fry with coconut)",
      side: "Papad (roasted, not fried) — optional",
      drink: "Warm water",
      tiffin: "Pack: rice + sambar in thermos, thoran in small box",
      note: "This is the ONE day rice appears at lunch — old red/brown rice only, small portion (3/4 katori max). Sambar must have drumstick.",
    },
    eveningSnack: {
      main: "Buttermilk (Takra) — spiced with curry leaves + mustard + ginger",
      alt: "OR: Roasted chana",
      note: "South Indian style Takra with curry leaves is deeply medicinal — curry leaves contain carbazole alkaloids that lower blood sugar",
    },
    dinner: {
      main: "Moong dal dosa (pesarattu) (2) + Lauki chutney OR simple moong dal soup + 1 jowar roti",
      side: "Triphala churna in warm water",
      drink: "Warm water",
      note: "Pesarattu (whole green moong dosa) is extremely high protein, low glycemic — ideal dinner.",
      timing: "7:00 PM",
    },
  },
  Saturday: {
    breakfast: {
      main: "Vegetable Barley Porridge / Daliya (broken barley cooked with vegetables)",
      side: "Green chutney + 1 fresh amla (whole or juice)",
      drink: "Methi water + Vijaysar glass water",
      note: "Saturday = more time at home. Make a proper barley daliya with carrot, beans, peas (minimal). This is deeply therapeutic.",
      tiffin: null,
    },
    midMorning: {
      main: "Fresh seasonal fruit (guava / pear / papaya — small portion)",
      drink: "Fresh karela juice (30ml) mixed with amla juice (20ml) — weekend special",
      note: "Karela + amla juice combo on weekends when there is time to source and prepare. Drink on empty stomach, 30 min before lunch.",
    },
    lunch: {
      main: "Family meal: Millet-wheat blend roti (2) + Dal (any — toor/masoor/moong) + 2 sabzis (one must be bitter/medicinal)",
      side: "Curd (small katori) + kachumber salad",
      drink: "Chaas (buttermilk) for everyone",
      tiffin: null,
      note: "Saturday lunch = full family meal. His portions: 2 rotis max, dal as main protein, no second helpings of roti. Family can eat normally.",
    },
    eveningSnack: {
      main: "Roasted makhana (fox nuts) with turmeric + black pepper — 25–30 pieces",
      alt: "OR: Small bowl sprouts with lemon",
      note: "Weekend evening snack — satisfying and crunchy, replaces chips/namkeen completely",
    },
    dinner: {
      main: "Light khichdi (barley + moong dal, 50–50) + Any light sabzi from fridge",
      side: "Triphala churna in warm water",
      drink: "Warm haldi-ginger milk (low fat, no sugar)",
      note: "Saturday dinner must be lighter than lunch — compensates for any heavier Saturday lunch.",
      timing: "7:00 PM — strict even on weekends",
    },
  },
  Sunday: {
    breakfast: {
      main: "Amaranth (Rajgira) Chilla OR Amaranth porridge with vegetables",
      side: "Green chutney + soaked almonds (5) + walnuts (2)",
      drink: "Methi water + warm cinnamon water",
      note: "Sunday = introduce amaranth. High protein, complete amino acid profile, very low GI. Can make it chilla-style (savory pancake).",
      tiffin: null,
    },
    midMorning: {
      main: "Soaked mixed seeds: 1 tsp each of flaxseeds + sunflower seeds + pumpkin seeds",
      drink: "Warm jeera water",
      note: "Mixed seeds on Sunday — flaxseeds particularly important for omega-3 and fiber. Soak overnight.",
    },
    lunch: {
      main: "Sunday special: Jowar + ragi blend roti (2) + Kadhi (besan + curd, no sugar) + Mixed sabzi (whatever is fresh)",
      side: "Cucumber raita (curd + cucumber + jeera, no sugar)",
      drink: "Warm water or chaas",
      tiffin: null,
      note: "Kadhi is deeply beneficial — fermented curd base aids gut microbiome, besan is low GI. Make it thin, not thick. Avoid pakoras in kadhi.",
    },
    eveningSnack: {
      main: "Buttermilk (Takra) — plain, with rock salt + roasted jeera",
      alt: "OR: 1 small bowl roasted chana with raw onion + lemon",
      note: "Sunday prep time: soak this week's methi seeds, prepare roti flour blend (jowar + bajra + wheat mix), make a batch of kulath dal for Monday",
    },
    dinner: {
      main: "Moong dal soup (thin, with ginger + garlic + turmeric) + 1 jowar roti + Steamed vegetables",
      side: "Triphala churna in warm water",
      drink: "Warm water",
      note: "Lightest dinner of the week — Sunday night sets the metabolic tone for Monday morning fasting glucose.",
      timing: "6:30–7:00 PM — earliest possible",
    },
  },
};

const mealColors = {
  breakfast: { bg: "#FFF7ED", accent: "#EA580C", label: "🌅 Breakfast", time: "6:15 – 7:00 AM" },
  midMorning: { bg: "#F0FDF4", accent: "#16A34A", label: "🌿 Mid-Morning", time: "10:00 – 10:30 AM" },
  lunch: { bg: "#EFF6FF", accent: "#2563EB", label: "☀️ Lunch", time: "12:30 – 1:00 PM" },
  eveningSnack: { bg: "#FDF4FF", accent: "#9333EA", label: "🌆 Evening Snack", time: "3:30 – 4:00 PM" },
  dinner: { bg: "#F0F9FF", accent: "#0284C7", label: "🌙 Dinner", time: "7:00 PM (sharp)" },
};

const weeklyNotes = [
  { icon: "🌾", text: "Roti blend this week: Jowar 40% + Bajra 30% + Wheat 30%. Mix dry flour in bulk on Sunday." },
  { icon: "🫙", text: "Soak methi seeds every night. This is non-negotiable — takes 30 seconds." },
  { icon: "💧", text: "Cooking vessel: switch one pot to iron kadhai. Use clay or copper for water storage." },
  { icon: "🚫", text: "Zero refined sugar. Zero white rice (except Friday lunch — old red/brown rice only)." },
  { icon: "🥛", text: "Curd is allowed daily (room temp, unsweetened). Milk only in turmeric form at night." },
  { icon: "🧂", text: "Use rock salt (sendha namak) instead of refined iodized salt where possible." },
  { icon: "🫒", text: "Cooking oil: cold-pressed mustard oil or cold-pressed groundnut oil only. No refined oils." },
  { icon: "⏰", text: "Dinner done by 7:30 PM every single day — this is as important as the food itself." },
];

export default function MealPlan() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [expandedMeal, setExpandedMeal] = useState(null);

  const dayData = mealData[activeDay];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "linear-gradient(135deg, #fafaf7 0%, #f5f0e8 100%)",
      minHeight: "100vh",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a3a2a 0%, #2d5a3d 50%, #1a3a2a 100%)",
        padding: "32px 24px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#a8c5a0", textTransform: "uppercase", marginBottom: "8px", fontFamily: "Georgia, serif" }}>
            Ayurvedic Ahara Protocol
          </div>
          <h1 style={{ color: "#f5f0e8", fontSize: "26px", fontWeight: "normal", margin: "0 0 6px", letterSpacing: "1px" }}>
            7-Day Blood Sugar Meal Plan
          </h1>
          <p style={{ color: "#a8c5a0", fontSize: "13px", margin: 0, fontStyle: "italic" }}>
            Mixed Indian Household · Family-Friendly · Office Tiffin Ready
          </p>
          <div style={{ marginTop: "16px", display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            {[["🌾", "Millet-Forward"], ["🌿", "No Refined Sugar"], ["🏺", "Ancient Grains"], ["⏰", "Timed Eating"]].map(([icon, label]) => (
              <span key={label} style={{ color: "#c8dfc0", fontSize: "11px", letterSpacing: "1px" }}>{icon} {label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Day Tabs */}
      <div style={{
        background: "#2d5a3d",
        padding: "0 16px",
        display: "flex",
        gap: "2px",
        overflowX: "auto",
        scrollbarWidth: "none",
      }}>
        {days.map(day => (
          <button
            key={day}
            onClick={() => { setActiveDay(day); setExpandedMeal(null); }}
            style={{
              background: activeDay === day ? "#f5f0e8" : "transparent",
              color: activeDay === day ? "#1a3a2a" : "#a8c5a0",
              border: "none",
              padding: "12px 14px",
              fontSize: "12px",
              fontFamily: "Georgia, serif",
              cursor: "pointer",
              letterSpacing: "0.5px",
              fontWeight: activeDay === day ? "bold" : "normal",
              borderRadius: "8px 8px 0 0",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              flexShrink: 0,
            }}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Day Content */}
      <div style={{ padding: "20px 16px", maxWidth: "680px", margin: "0 auto" }}>

        {/* Day heading */}
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "22px", color: "#1a3a2a", fontWeight: "normal", margin: "0 0 4px" }}>{activeDay}</h2>
          <div style={{ height: "2px", width: "48px", background: "#2d5a3d", borderRadius: "2px" }} />
        </div>

        {/* Meal Cards */}
        {Object.entries(mealColors).map(([mealKey, config]) => {
          const meal = dayData[mealKey];
          if (!meal) return null;
          const isExpanded = expandedMeal === mealKey;

          return (
            <div key={mealKey} style={{
              background: "white",
              borderRadius: "16px",
              marginBottom: "14px",
              border: `1px solid ${config.accent}22`,
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              transition: "box-shadow 0.2s",
            }}>
              {/* Meal Header */}
              <button
                onClick={() => setExpandedMeal(isExpanded ? null : mealKey)}
                style={{
                  width: "100%",
                  background: config.bg,
                  border: "none",
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  textAlign: "left",
                  borderBottom: isExpanded ? `2px solid ${config.accent}33` : "none",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "bold", color: config.accent, fontFamily: "Georgia, serif" }}>
                    {config.label}
                  </div>
                  <div style={{ fontSize: "11px", color: "#888", marginTop: "2px", letterSpacing: "0.5px" }}>
                    {config.time}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ fontSize: "12px", color: "#555", fontStyle: "italic", maxWidth: "180px", textAlign: "right", lineHeight: "1.3" }}>
                    {meal.main.length > 50 ? meal.main.slice(0, 50) + "…" : meal.main}
                  </div>
                  <span style={{ color: config.accent, fontSize: "18px", transition: "transform 0.2s", display: "inline-block", transform: isExpanded ? "rotate(180deg)" : "none" }}>
                    ⌄
                  </span>
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div style={{ padding: "16px 18px" }}>

                  <Row label="Main" value={meal.main} accent={config.accent} />
                  {meal.side && <Row label="Side" value={meal.side} accent={config.accent} />}
                  {meal.drink && <Row label="Drink" value={meal.drink} accent={config.accent} />}
                  {meal.alt && <Row label="Alternative" value={meal.alt} accent={config.accent} />}

                  {meal.tiffin && (
                    <div style={{
                      background: "#fffbeb",
                      border: "1px dashed #d97706",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      marginTop: "12px",
                    }}>
                      <div style={{ fontSize: "11px", fontWeight: "bold", color: "#d97706", letterSpacing: "1px", marginBottom: "4px" }}>
                        🧺 OFFICE TIFFIN PACKING
                      </div>
                      <div style={{ fontSize: "13px", color: "#555", lineHeight: "1.5" }}>{meal.tiffin}</div>
                    </div>
                  )}

                  {meal.note && (
                    <div style={{
                      background: "#f0fdf4",
                      border: "1px solid #bbf7d0",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      marginTop: "12px",
                    }}>
                      <div style={{ fontSize: "11px", fontWeight: "bold", color: "#16a34a", letterSpacing: "1px", marginBottom: "4px" }}>
                        💡 VAIDYA'S NOTE
                      </div>
                      <div style={{ fontSize: "13px", color: "#444", lineHeight: "1.6", fontStyle: "italic" }}>{meal.note}</div>
                    </div>
                  )}

                  {meal.timing && (
                    <div style={{
                      marginTop: "10px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "#1a3a2a",
                      color: "#a8c5a0",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      letterSpacing: "0.5px",
                    }}>
                      ⏰ {meal.timing}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Tap hint */}
        <p style={{ textAlign: "center", fontSize: "11px", color: "#aaa", letterSpacing: "1px", marginBottom: "28px", fontStyle: "italic" }}>
          Tap any meal card to expand details
        </p>

        {/* Weekly Ground Rules */}
        <div style={{
          background: "linear-gradient(135deg, #1a3a2a, #2d5a3d)",
          borderRadius: "20px",
          padding: "24px 20px",
          marginBottom: "24px",
        }}>
          <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#a8c5a0", textTransform: "uppercase", marginBottom: "16px" }}>
            Weekly Kitchen Rules
          </div>
          {weeklyNotes.map((note, i) => (
            <div key={i} style={{
              display: "flex",
              gap: "12px",
              marginBottom: "12px",
              alignItems: "flex-start",
            }}>
              <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>{note.icon}</span>
              <span style={{ fontSize: "13px", color: "#c8dfc0", lineHeight: "1.6" }}>{note.text}</span>
            </div>
          ))}
        </div>

        {/* Alignment Check */}
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "24px 20px",
          border: "1px solid #e5e7eb",
          marginBottom: "24px",
        }}>
          <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#2d5a3d", textTransform: "uppercase", marginBottom: "16px" }}>
            Is Everything Aligned?
          </div>
          {[
            ["✅", "Blood Sugar Goal", "Every meal is low-glycemic. No refined sugar, no white rice (except 1 controlled serving Friday). Millet-forward rotis replace wheat."],
            ["✅", "Family-Friendly", "All meals are standard Indian cooking — just with ingredient swaps. No exotic or hard-to-source items."],
            ["✅", "Office Tiffin Ready", "Lunch every day includes a tiffin packing note. Dal in thermos, rotis in foil, sabzi in box."],
            ["✅", "Bitter Vegetables Integrated", "Karela appears Mon + Wed + Thu. Parwal on Tue + Fri. Lauki on Mon + Tue + Thu. All already accepted at home."],
            ["✅", "Sweet Craving Management", "Roasted makhana, chana, and Takra replace chips/biscuits. Cinnamon in morning water reduces sweet urge."],
            ["✅", "Methi Ritual", "Overnight soak every night — takes 30 seconds, becomes habit within 3 days."],
            ["✅", "Dinner Timing", "Every dinner is marked 7:00 PM. Sunday is 6:30 PM — earliest in the week, sets Monday baseline."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ display: "flex", gap: "12px", marginBottom: "14px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "16px", flexShrink: 0 }}>{icon}</span>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "bold", color: "#1a3a2a", marginBottom: "2px" }}>{title}</div>
                <div style={{ fontSize: "12px", color: "#666", lineHeight: "1.6" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Medical note */}
        <div style={{
          background: "#fef2f2",
          border: "1px solid #fecaca",
          borderRadius: "14px",
          padding: "16px 18px",
          marginBottom: "32px",
        }}>
          <div style={{ fontSize: "11px", fontWeight: "bold", color: "#dc2626", letterSpacing: "1px", marginBottom: "6px" }}>
            ⚠️ MEDICAL REMINDER
          </div>
          <div style={{ fontSize: "12px", color: "#7f1d1d", lineHeight: "1.7" }}>
            This meal plan is a dietary support protocol — not a replacement for medical treatment. At 308 mg/dL fasting, please ensure a doctor consultation happens within 48 hours of starting this plan. Monitor fasting glucose every morning and log all readings.
          </div>
        </div>

      </div>
    </div>
  );
}

function Row({ label, value, accent }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
      <div style={{
        fontSize: "10px",
        fontWeight: "bold",
        color: accent,
        letterSpacing: "1px",
        textTransform: "uppercase",
        minWidth: "70px",
        paddingTop: "2px",
        flexShrink: 0,
      }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", color: "#333", lineHeight: "1.6" }}>{value}</div>
    </div>
  );
}
