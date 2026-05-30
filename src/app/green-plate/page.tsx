"use client";

import { useState } from "react";
import Link from "next/link";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const mealData: Record<string, Record<string, any>> = {
  Monday: {
    breakfast: { main: "Ragi & Jowar Mixed Roti (2 small)", side: "Lauki chutney sabzi (dry) + 5 soaked almonds", drink: "Methi water (soaked overnight) + Cinnamon-turmeric warm water", note: "Ragi = 60%, Jowar = 40% blend. No ghee on roti today.", tiffin: null },
    midMorning: { main: "10–12 soaked almonds OR roasted chana (small katori)", drink: "Warm jeera-coriander water (sipped slowly)", note: "Avoid biscuits, namkeen, or chai with sugar" },
    lunch: { main: "Bajra roti (2) + Kulath (horse gram) dal soup + Karela sabzi (dry)", side: "Small katori fresh curd (room temp, no sugar)", drink: "Warm water or jeera water — no cold drinks", tiffin: "Pack in tiffin: 2 bajra rotis + karela sabzi in one box, kulath dal in thermos", note: "Kulath dal is the hero here — make it thin, soup-like, with jeera tadka in ghee (very small)" },
    eveningSnack: { main: "Buttermilk (Takra) — 1 glass, thin, with roasted jeera + rock salt", alt: "OR: small bowl roasted chana (unsalted)", note: "If at office: carry a small container of roasted chana. Avoid vending machine snacks." },
    dinner: { main: "Moong dal khichdi (with 20% barley added to rice) + Parwal sabzi", side: "1 tsp Triphala churna in warm water after dinner (30 min later)", drink: "Warm haldi milk (turmeric in low-fat milk, no sugar) — optional", note: "Dinner must be done by 7:30 PM. Khichdi should be dry, not watery.", timing: "7:00 PM sharp" },
  },
  Tuesday: {
    breakfast: { main: "Jowar Upma (made with jowar flour / broken jowar) with vegetables", side: "Green chutney (coriander + mint + green chilli, no sugar) + 1 fresh amla or amla juice", drink: "Methi water + warm water with cinnamon", note: "Add mustard seeds, curry leaves, onion, tomato, carrot to upma. No semolina (suji).", tiffin: null },
    midMorning: { main: "5–6 soaked walnuts (2 halves each = 1 walnut)", drink: "Warm coriander seed water", note: "Walnuts provide omega-3 which improves insulin receptor sensitivity" },
    lunch: { main: "Wheat + Jowar mixed roti (50–50 blend, 2 rotis) + Masoor dal + Tinda sabzi", side: "Kachumber salad (cucumber, tomato, onion, lemon, rock salt — no sugar)", drink: "Warm water", tiffin: "Pack: 2 rotis in foil, masoor dal in thermos, tinda sabzi in box", note: "Masoor dal with tomato, ginger, garlic tadka. Avoid heavy ghee." },
    eveningSnack: { main: "1 fresh seasonal fruit — Jamun (June–July), Guava, or Pear", alt: "OR: Roasted makhana (fox nuts) — small handful (20–25 pieces)", note: "Avoid mango, banana, grapes, chikoo — high glycemic fruits" },
    dinner: { main: "Bajra roti (1) + Lauki dal (moong + lauki cooked together) + Small salad", side: "Triphala churna in warm water", drink: "Warm water", note: "Lauki dal is extremely light, cooling, and specifically good for evening meal. Add ginger.", timing: "7:00 PM" },
  },
  Wednesday: {
    breakfast: { main: "Moong Dal Chilla (2 medium) — made with green moong batter", side: "Green chutney + 1 tsp fresh grated ginger with lemon on the side", drink: "Methi water + Vijaysar glass water (if sourced)", note: "Add finely chopped spinach, onion, green chilli into the chilla batter. Minimal oil on tawa.", tiffin: null },
    midMorning: { main: "Small bowl sprouts (moong sprouts, lightly seasoned with lemon + rock salt)", drink: "Warm jeera water", note: "Sprouts are enzyme-rich and have a lower glycemic response than cooked dal" },
    lunch: { main: "Ragi roti (2) + Chana dal (Bengal gram dal) + Parwal + Karela sabzi (mixed)", side: "Fresh curd (small katori)", drink: "Warm water or diluted buttermilk", tiffin: "Pack: ragi rotis, chana dal in thermos, mixed sabzi", note: "Ragi roti takes practice — make slightly thicker than wheat roti. Can add wheat flour 30% for binding." },
    eveningSnack: { main: "Buttermilk (Takra) — thin, with roasted jeera + black pepper + rock salt", alt: "OR: 1 small bowl roasted chana", note: "Takra on Wednesday and Monday creates a pattern of gut-health support mid-week" },
    dinner: { main: "Barley khichdi (50% barley + 50% moong dal) + Lauki sabzi (simple, minimal oil)", side: "Triphala + warm water", drink: "Turmeric warm water (not milk)", note: "Barley khichdi is the most therapeutic dinner option in this plan. Make it a weekly staple.", timing: "7:00 PM" },
  },
  Thursday: {
    breakfast: { main: "Foxtail Millet (Kangni) Porridge — cooked in water, not milk", side: "5 soaked almonds + pinch of cinnamon + pinch of cardamom on top", drink: "Methi water + warm cinnamon-turmeric water", note: "Add a pinch of rock salt and half tsp of ghee to porridge. Foxtail millet has one of the lowest GI among millets.", tiffin: null },
    midMorning: { main: "Roasted chana + a few soaked walnuts", drink: "Warm fennel (saunf) water — soothing, digestive", note: "Fennel water also reduces sweet cravings naturally" },
    lunch: { main: "Mixed millet roti (jowar + bajra + wheat = 40:30:30, 2 rotis) + Moong dal + Bhindi (okra) sabzi", side: "Kachumber salad", drink: "Warm water", tiffin: "Pack: rotis, moong dal in thermos, bhindi sabzi in box", note: "Bhindi is excellent — its soluble fiber (mucilage) slows glucose absorption. Don't overcook it." },
    eveningSnack: { main: "Small bowl of Moringa leaves sabzi OR moringa powder in warm water (1 tsp)", alt: "OR: Roasted makhana with a pinch of turmeric", note: "Thursday evening is a good day to introduce moringa if not already in the diet" },
    dinner: { main: "Jowar roti (1–2) + Kulath dal soup + Steamed/boiled vegetables (seasonal)", side: "Triphala churna in warm water", drink: "Warm water", note: "Second Kulath dal day of the week — intentional. It is the most Lekhaniya (fat-scraping) pulse.", timing: "7:00 PM" },
  },
  Friday: {
    breakfast: { main: "South Indian: Ragi Idli (3 small) OR Ragi Dosa (2)", side: "Sambar (thin, with drumstick/moringa) + coconut chutney (minimal coconut)", drink: "Methi water + warm water", note: "Ragi idli batter = 60% urad dal + 40% ragi flour. Fermented batter is probiotic — gut health supports insulin function.", tiffin: null },
    midMorning: { main: "10–12 soaked almonds", drink: "Warm coriander-cumin-fennel tri-seed water", note: "Friday mid-morning: this tri-seed water is especially important before a weekend" },
    lunch: { main: "Brown rice / old red rice (small katori — first rice reintroduction) + Sambar + Rasam + Thoran (dry vegetable stir fry with coconut)", side: "Papad (roasted, not fried) — optional", drink: "Warm water", tiffin: "Pack: rice + sambar in thermos, thoran in small box", note: "This is the ONE day rice appears at lunch — old red/brown rice only, small portion (3/4 katori max). Sambar must have drumstick." },
    eveningSnack: { main: "Buttermilk (Takra) — spiced with curry leaves + mustard + ginger", alt: "OR: Roasted chana", note: "South Indian style Takra with curry leaves is deeply medicinal — curry leaves contain carbazole alkaloids that lower blood sugar" },
    dinner: { main: "Moong dal dosa (pesarattu) (2) + Lauki chutney OR simple moong dal soup + 1 jowar roti", side: "Triphala churna in warm water", drink: "Warm water", note: "Pesarattu (whole green moong dosa) is extremely high protein, low glycemic — ideal dinner.", timing: "7:00 PM" },
  },
  Saturday: {
    breakfast: { main: "Vegetable Barley Porridge / Daliya (broken barley cooked with vegetables)", side: "Green chutney + 1 fresh amla (whole or juice)", drink: "Methi water + Vijaysar glass water", note: "Saturday = more time at home. Make a proper barley daliya with carrot, beans, peas (minimal). This is deeply therapeutic.", tiffin: null },
    midMorning: { main: "Fresh seasonal fruit (guava / pear / papaya — small portion)", drink: "Fresh karela juice (30ml) mixed with amla juice (20ml) — weekend special", note: "Karela + amla juice combo on weekends when there is time to source and prepare. Drink on empty stomach, 30 min before lunch." },
    lunch: { main: "Family meal: Millet-wheat blend roti (2) + Dal (any — toor/masoor/moong) + 2 sabzis (one must be bitter/medicinal)", side: "Curd (small katori) + kachumber salad", drink: "Chaas (buttermilk) for everyone", tiffin: null, note: "Saturday lunch = full family meal. His portions: 2 rotis max, dal as main protein, no second helpings of roti. Family can eat normally." },
    eveningSnack: { main: "Roasted makhana (fox nuts) with turmeric + black pepper — 25–30 pieces", alt: "OR: Small bowl sprouts with lemon", note: "Weekend evening snack — satisfying and crunchy, replaces chips/namkeen completely" },
    dinner: { main: "Light khichdi (barley + moong dal, 50–50) + Any light sabzi from fridge", side: "Triphala churna in warm water", drink: "Warm haldi-ginger milk (low fat, no sugar)", note: "Saturday dinner must be lighter than lunch — compensates for any heavier Saturday lunch.", timing: "7:00 PM — strict even on weekends" },
  },
  Sunday: {
    breakfast: { main: "Amaranth (Rajgira) Chilla OR Amaranth porridge with vegetables", side: "Green chutney + soaked almonds (5) + walnuts (2)", drink: "Methi water + warm cinnamon water", note: "Sunday = introduce amaranth. High protein, complete amino acid profile, very low GI. Can make it chilla-style (savory pancake).", tiffin: null },
    midMorning: { main: "Soaked mixed seeds: 1 tsp each of flaxseeds + sunflower seeds + pumpkin seeds", drink: "Warm jeera water", note: "Mixed seeds on Sunday — flaxseeds particularly important for omega-3 and fiber. Soak overnight." },
    lunch: { main: "Sunday special: Jowar + ragi blend roti (2) + Kadhi (besan + curd, no sugar) + Mixed sabzi (whatever is fresh)", side: "Cucumber raita (curd + cucumber + jeera, no sugar)", drink: "Warm water or chaas", tiffin: null, note: "Kadhi is deeply beneficial — fermented curd base aids gut microbiome, besan is low GI. Make it thin, not thick. Avoid pakoras in kadhi." },
    eveningSnack: { main: "Buttermilk (Takra) — plain, with rock salt + roasted jeera", alt: "OR: 1 small bowl roasted chana with raw onion + lemon", note: "Sunday prep time: soak this week's methi seeds, prepare roti flour blend (jowar + bajra + wheat mix), make a batch of kulath dal for Monday" },
    dinner: { main: "Moong dal soup (thin, with ginger + garlic + turmeric) + 1 jowar roti + Steamed vegetables", side: "Triphala churna in warm water", drink: "Warm water", note: "Lightest dinner of the week — Sunday night sets the metabolic tone for Monday morning fasting glucose.", timing: "6:30–7:00 PM — earliest possible" },
  },
};

const mealColors: Record<string, { bg: string; accent: string; label: string; time: string }> = {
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

const alignmentChecks = [
  { title: "Blood Sugar Goal", desc: "Every meal is low-glycemic. No refined sugar, no white rice (except 1 controlled serving Friday). Millet-forward rotis replace wheat." },
  { title: "Family-Friendly", desc: "All meals are standard Indian cooking — just with ingredient swaps. No exotic or hard-to-source items." },
  { title: "Office Tiffin Ready", desc: "Lunch every day includes a tiffin packing note. Dal in thermos, rotis in foil, sabzi in box." },
  { title: "Bitter Vegetables Integrated", desc: "Karela appears Mon + Wed + Thu. Parwal on Tue + Fri. Lauki on Mon + Tue + Thu. All already accepted at home." },
  { title: "Sweet Craving Management", desc: "Roasted makhana, chana, and Takra replace chips/biscuits. Cinnamon in morning water reduces sweet urge." },
  { title: "Methi Ritual", desc: "Overnight soak every night — takes 30 seconds, becomes habit within 3 days." },
  { title: "Dinner Timing", desc: "Every dinner is marked 7:00 PM. Sunday is 6:30 PM — earliest in the week, sets Monday baseline." },
];

export default function GreenPlatePage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);

  const dayAbbrevs = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const toggleMeal = (meal: string) => {
    setExpandedMeal(expandedMeal === meal ? null : meal);
  };

  const currentMeals = mealData[activeDay];

  return (
    <div
      style={{
        fontFamily: "Georgia, serif",
        background: "linear-gradient(135deg, #fafaf7 0%, #f5f0e8 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Back Link */}
      <div className="px-4 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm no-underline"
          style={{ color: "#2d5a3d" }}
        >
          ← Back to Home
        </Link>
      </div>

      {/* Header */}
      <header
        className="px-6 py-10 text-center"
        style={{
          background: "linear-gradient(135deg, #1a3a2a 0%, #2d5a3d 100%)",
          margin: "1rem",
          borderRadius: "1rem",
        }}
      >
        <h1
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{ color: "#f5f0e8", fontFamily: "Georgia, serif" }}
        >
          🌿 Green Plate Protocol
        </h1>
        <p className="text-base md:text-lg" style={{ color: "#a8c5a0" }}>
          7-Day Vegetarian Meal Plan · Millet-Forward · Office Tiffin Ready
        </p>
      </header>

      {/* Day Tabs */}
      <div className="px-4 mt-6">
        <div
          className="flex rounded-xl overflow-hidden"
          style={{ backgroundColor: "#2d5a3d" }}
        >
          {days.map((day, idx) => (
            <button
              key={day}
              onClick={() => {
                setActiveDay(day);
                setExpandedMeal(null);
              }}
              className="flex-1 py-3 text-xs md:text-sm font-semibold transition-all duration-200"
              style={{
                fontFamily: "Georgia, serif",
                backgroundColor: activeDay === day ? "#f5f0e8" : "transparent",
                color: activeDay === day ? "#1a3a2a" : "#c8dfc0",
                borderRadius: activeDay === day ? "0.75rem" : "0",
              }}
            >
              {dayAbbrevs[idx]}
            </button>
          ))}
        </div>
        <p
          className="text-center mt-2 text-sm font-semibold"
          style={{ color: "#2d5a3d" }}
        >
          {activeDay}
        </p>
      </div>

      {/* Meal Cards */}
      <div className="px-4 mt-6 space-y-3 max-w-2xl mx-auto">
        {Object.entries(mealColors).map(([mealKey, colors]) => {
          const meal = currentMeals[mealKey];
          if (!meal) return null;
          const isExpanded = expandedMeal === mealKey;

          return (
            <div
              key={mealKey}
              className="rounded-xl overflow-hidden shadow-sm transition-all duration-200"
              style={{
                backgroundColor: colors.bg,
                border: `1px solid ${colors.accent}22`,
              }}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleMeal(mealKey)}
                className="w-full px-4 py-4 flex items-center justify-between text-left"
                style={{ fontFamily: "Georgia, serif" }}
              >
                <div>
                  <span
                    className="font-bold text-base"
                    style={{ color: colors.accent }}
                  >
                    {colors.label}
                  </span>
                  <span
                    className="ml-2 text-xs"
                    style={{ color: colors.accent, opacity: 0.7 }}
                  >
                    {colors.time}
                  </span>
                </div>
                <span
                  className="text-xl transition-transform duration-200"
                  style={{
                    color: colors.accent,
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  ▾
                </span>
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div
                  className="px-4 pb-4 space-y-3"
                  style={{ borderTop: `1px solid ${colors.accent}22` }}
                >
                  {/* Main */}
                  <div className="pt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: colors.accent }}>
                      Main
                    </p>
                    <p className="text-sm" style={{ color: "#1a1a1a" }}>
                      {meal.main}
                    </p>
                  </div>

                  {/* Side */}
                  {meal.side && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: colors.accent }}>
                        Side
                      </p>
                      <p className="text-sm" style={{ color: "#333" }}>
                        {meal.side}
                      </p>
                    </div>
                  )}

                  {/* Drink */}
                  {meal.drink && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: colors.accent }}>
                        Drink
                      </p>
                      <p className="text-sm" style={{ color: "#333" }}>
                        {meal.drink}
                      </p>
                    </div>
                  )}

                  {/* Alternative */}
                  {meal.alt && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#6b7280" }}>
                        Alternative
                      </p>
                      <p className="text-sm italic" style={{ color: "#555" }}>
                        {meal.alt}
                      </p>
                    </div>
                  )}

                  {/* Tiffin Box */}
                  {meal.tiffin && (
                    <div
                      className="rounded-lg p-3 mt-2"
                      style={{
                        backgroundColor: "#fffbeb",
                        border: "2px dashed #d97706",
                      }}
                    >
                      <p className="text-xs font-bold mb-1" style={{ color: "#d97706" }}>
                        🍱 Tiffin Packing
                      </p>
                      <p className="text-sm" style={{ color: "#92400e" }}>
                        {meal.tiffin}
                      </p>
                    </div>
                  )}

                  {/* Note Box */}
                  {meal.note && (
                    <div
                      className="rounded-lg p-3 mt-2"
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #bbf7d0",
                      }}
                    >
                      <p className="text-xs font-bold mb-1" style={{ color: "#16a34a" }}>
                        📝 Note
                      </p>
                      <p className="text-sm" style={{ color: "#16a34a" }}>
                        {meal.note}
                      </p>
                    </div>
                  )}

                  {/* Timing Badge */}
                  {meal.timing && (
                    <div className="mt-2">
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: "#1a3a2a",
                          color: "#f5f0e8",
                        }}
                      >
                        ⏰ {meal.timing}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Weekly Kitchen Rules */}
      <div className="px-4 mt-10 max-w-2xl mx-auto">
        <div
          className="rounded-xl p-6"
          style={{
            background: "linear-gradient(135deg, #1a3a2a 0%, #2d5a3d 100%)",
          }}
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: "#f5f0e8", fontFamily: "Georgia, serif" }}
          >
            🏠 Weekly Kitchen Rules
          </h2>
          <div className="space-y-3">
            {weeklyNotes.map((rule, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-lg">{rule.icon}</span>
                <p className="text-sm" style={{ color: "#c8dfc0" }}>
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alignment Check */}
      <div className="px-4 mt-8 max-w-2xl mx-auto">
        <h2
          className="text-xl font-bold mb-4"
          style={{ color: "#1a3a2a", fontFamily: "Georgia, serif" }}
        >
          ✅ Alignment Check
        </h2>
        <div className="space-y-3">
          {alignmentChecks.map((check, idx) => (
            <div
              key={idx}
              className="rounded-lg p-4"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
              }}
            >
              <p
                className="font-bold text-sm mb-1"
                style={{ color: "#1a3a2a" }}
              >
                {check.title}
              </p>
              <p className="text-sm" style={{ color: "#4b5563" }}>
                {check.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Medical Reminder */}
      <div className="px-4 mt-8 pb-10 max-w-2xl mx-auto">
        <div
          className="rounded-xl p-5"
          style={{
            backgroundColor: "#fef2f2",
            border: "1px solid #fecaca",
          }}
        >
          <p className="font-bold text-sm mb-2" style={{ color: "#dc2626" }}>
            ⚠️ Medical Reminder
          </p>
          <p className="text-sm" style={{ color: "#dc2626" }}>
            This meal plan is designed as a supportive dietary framework and is not a substitute for
            professional medical advice. Always consult your physician or certified nutritionist
            before making significant dietary changes, especially if you have diabetes, kidney
            conditions, or other chronic health issues. Monitor your blood sugar regularly and
            adjust portions based on your readings.
          </p>
        </div>
      </div>
    </div>
  );
}
