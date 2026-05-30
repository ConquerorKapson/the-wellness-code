"use client";

import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const mealData: Record<string, any> = {
  Monday: {
    protein: "~58g", breakfast: { main: "Ragi-Jowar Roti (2 small) + Paneer Bhurji (50g paneer, dry, with onion-tomato-green chilli)", side: "5 soaked almonds", drink: "Methi water first → then Morning Chai ☕", note: "Paneer bhurji replaces egg bhurji at breakfast. ~9g protein from paneer. Cook in ½ tsp mustard oil. Add turmeric + ajwain — doubles as digestive medicine.", tiffin: null, chai: true },
    midMorning: { main: "Roasted chana (1 small katori ~30g) + 5 soaked almonds", drink: "Warm jeera-coriander water", note: "Roasted chana = 7g protein per 30g. Best office desk snack — keeps in a jar all week without refrigeration." },
    lunch: { main: "Bajra roti (2) + Kulath dal soup (thick) + Karela sabzi (dry fry)", side: "Small katori fresh curd (room temp, no sugar)", drink: "Warm water or jeera water", tiffin: "Pack: 2 bajra rotis + karela sabzi in one box, kulath dal in thermos, curd in small container", note: "Kulath dal = ~22g protein per cup cooked. Make thick with jeera-garlic tadka in ½ tsp ghee. Hero of the week — do not skip." },
    eveningSnack: { main: "Evening Chai ☕ + Roasted makhana (25–30 pieces, pinch of turmeric + black pepper)", alt: null, note: "Makhana with chai permanently replaces biscuits. Satisfying crunch, 4g protein, very low glycemic.", chai: true },
    dinner: { main: "Moong dal khichdi (with 20% barley) + Egg Bhurji (2 eggs, onion-tomato-green chilli, minimal oil)", side: "Parwal sabzi (light) + Triphala churna in warm water (30 min after dinner)", drink: "Warm haldi-ginger water", note: "DINNER PROTEIN: 2 eggs = ~14g protein. Cook bhurji in ½ tsp mustard oil. Add turmeric to eggs — anti-inflammatory and deeply Ayurvedic. Total dinner protein ~22g.", timing: "7:00 PM sharp" },
  },
  Tuesday: {
    protein: "~52g", vegDay: true, breakfast: { main: "Jowar Upma (broken jowar/jowar rava, with carrot + beans + curry leaves + mustard seeds)", side: "Green chutney (coriander + mint, no sugar) + 1 glass Sattu drink (2 tbsp sattu + lemon + rock salt)", drink: "Methi water first → then Morning Chai ☕", note: "FULLY VEGETARIAN DAY. Sattu drink = ~10g protein alone. Upma made with jowar rava (not semolina/suji — that is refined). Add peanuts to upma for extra protein.", tiffin: null, chai: true, vegDay: true },
    midMorning: { main: "Mixed seeds (1 tsp each: flax + sunflower + pumpkin) + 5 soaked almonds", drink: "Warm coriander seed water", note: "Mixed seeds add omega-3 and zinc — both critical for insulin receptor function. Can soak overnight or eat raw." },
    lunch: { main: "Wheat-Jowar roti (50-50 blend, 2 rotis) + Masoor dal (thick) + Tinda sabzi", side: "Kachumber salad (cucumber, tomato, onion, lemon) + Curd (small katori)", drink: "Warm water", tiffin: "Pack: 2 rotis in foil, masoor dal in thermos, tinda + salad in box", note: "Masoor dal = ~18g protein per cup cooked. Keep it thick — add ginger-garlic-tomato tadka. Thicker dal is more satiating and travels better in tiffin." },
    eveningSnack: { main: "Evening Chai ☕ + 1 fresh fruit (Guava / Pear / Papaya — small portion)", alt: "OR: Chai + small bowl moong sprouts with lemon + rock salt", note: "Guava is the best fruit for diabetics — very low GI, high fiber, high Vitamin C. Moong sprouts = 7g protein if choosing that option. Fully vegetarian snack.", chai: true },
    dinner: { main: "Bajra roti (1) + Lauki-Moong dal (lauki + moong cooked together, ginger tadka) + Paneer Tikka (3–4 cubes, tawa-grilled)", side: "Small salad + Triphala churna in warm water", drink: "Warm water", note: "TUESDAY DINNER = vegetarian protein via paneer. 3–4 paneer tikka cubes = ~9g protein. Marinate in curd + haldi + red chilli + ajwain, grill on tawa with minimal oil. Dal adds ~12g. Total dinner ~21g protein.", timing: "7:00 PM" },
  },
  Wednesday: {
    protein: "~60g", breakfast: { main: "Moong Dal Chilla (2 medium, with spinach + onion + green chilli in batter)", side: "Green chutney + 1 tsp fresh grated ginger with lemon + Sattu drink (1 tbsp)", drink: "Methi water first → Vijaysar glass water → then Morning Chai ☕", note: "Moong chilla = ~8g protein each. Adding sattu drink bumps breakfast to ~22g protein total. Best vegetarian protein breakfast in the plan.", tiffin: null, chai: true },
    midMorning: { main: "Small bowl moong sprouts (seasoned with lemon + rock salt + chaat masala)", drink: "Warm jeera water", note: "Sprouted moong has higher bioavailable protein than cooked moong. Add black pepper — aids absorption significantly." },
    lunch: { main: "Ragi roti (2, blend 30% wheat for binding) + Chana dal (thick) + Parwal-Karela mixed sabzi", side: "Fresh curd (small katori)", drink: "Warm water or diluted buttermilk", tiffin: "Pack: ragi rotis in foil, chana dal in thermos, mixed sabzi in box", note: "Chana dal = ~15g protein per cup. Combined with ragi roti, this lunch provides a complete amino acid profile for the afternoon." },
    eveningSnack: { main: "Evening Chai ☕ + Roasted makhana with chaat masala + pinch of turmeric", alt: "OR: Chai + small bowl roasted chana", note: "Keeping it light at evening snack on Wednesday — dinner carries the protein load tonight.", chai: true },
    dinner: { main: "Barley khichdi (50% barley + 50% moong dal) + Grilled Chicken (100g, simple marinade)", side: "Lauki sabzi (light) + Triphala churna in warm water", drink: "Warm turmeric water", note: "DINNER PROTEIN: 100g grilled chicken = ~25g protein. Marinate in curd + turmeric + ginger-garlic + rock salt + jeera. Grill on tawa or bake. Barley khichdi is the most therapeutic base. Total dinner ~37g protein.", timing: "7:00 PM" },
  },
  Thursday: {
    protein: "~62g", breakfast: { main: "Foxtail Millet (Kangni) Porridge (cooked in water) + Paneer Bhurji (50g, dry, with capsicum + onion)", side: "5 soaked almonds + pinch of cinnamon on porridge", drink: "Methi water first → then Morning Chai ☕", note: "Foxtail millet has one of the lowest GI among all millets. Paneer bhurji = ~9g protein. Porridge + paneer = ~14g at breakfast. Cook bhurji in ½ tsp ghee with ajwain.", tiffin: null, chai: true },
    midMorning: { main: "Roasted chana (small handful) + few soaked walnuts", drink: "Warm fennel (saunf) water", note: "Fennel water naturally reduces sweet cravings — important mid-week when the craving pattern tends to peak." },
    lunch: { main: "Mixed millet roti (jowar+bajra+wheat 40:30:30, 2 rotis) + Moong dal (thick) + Bhindi (okra) sabzi", side: "Kachumber salad + small curd", drink: "Warm water", tiffin: "Pack: rotis in foil, moong dal in thermos, bhindi sabzi in box, salad in small container", note: "Bhindi is excellent for diabetics — its mucilaginous fiber directly slows glucose absorption. Do not overcook. Moong dal = ~14g protein." },
    eveningSnack: { main: "Evening Chai ☕ + Buttermilk (Takra) with roasted jeera + rock salt", alt: "OR: Chai + roasted makhana", note: "Takra on Thursday supports gut health mid-week. Make it thin and well-spiced. Light snack because dinner has good protein tonight.", chai: true },
    dinner: { main: "Jowar roti (1–2) + Kulath dal soup (thick, second time this week) + Chicken Curry (100g chicken, thin tomato-based gravy)", side: "Triphala churna in warm water", drink: "Warm water", note: "DINNER PROTEIN: 100g chicken = ~25g + Kulath dal = ~22g. Thursday is the highest protein dinner of the week. Chicken curry: thin gravy, tomato-ginger-garlic base, minimal oil. Packs well for next morning too.", timing: "7:00 PM" },
  },
  Friday: {
    protein: "~54g", breakfast: { main: "Ragi Idli (3 small) OR Ragi Dosa (2) — South Indian day", side: "Sambar (thin, with drumstick/moringa) + Coconut chutney (minimal coconut)", drink: "Methi water first → then Morning Chai ☕", note: "Fermented ragi batter is probiotic — gut health directly supports insulin sensitivity. Sambar with drumstick adds moringa's insulin-mimetic properties. Family-friendly South Indian day.", tiffin: null, chai: true },
    midMorning: { main: "Sattu drink (2 tbsp + lemon + rock salt + water) + 5 almonds", drink: "Tri-seed water (cumin + coriander + fennel boiled together)", note: "Sattu = ~10g protein. This drink alone carries mid-morning protein and keeps him full through to lunch." },
    lunch: { main: "Old red/brown rice (¾ katori MAX — only rice day of the week) + Sambar (thick, vegetable-loaded) + Rasam + Dry sabzi", side: "Roasted papad (not fried) — optional", drink: "Warm water", tiffin: "Pack: rice + thick sambar in thermos, dry sabzi in box", note: "ONE controlled rice serving for the entire week. Old red/brown rice only — never polished white. Sambar must have drumstick/moringa. Rasam aids digestion post-lunch." },
    eveningSnack: { main: "Evening Chai ☕ + South Indian Takra (thin buttermilk with curry leaves + ginger + mustard + rock salt)", alt: "OR: Chai + roasted chana", note: "Curry leaves contain carbazole alkaloids that actively lower blood sugar. South Indian Takra on Friday = a weekly ritual worth keeping forever.", chai: true },
    dinner: { main: "Pesarattu (whole green moong dosa, 2) + Egg Bhurji (2 eggs, with onion-tomato)", side: "Ginger chutney + Triphala churna in warm water", drink: "Warm water", note: "DINNER PROTEIN: 2 eggs = ~14g + pesarattu = ~16g. One of the highest protein dinners in the plan. Pesarattu = whole green moong batter, not split moong. ~30g total protein at dinner.", timing: "7:00 PM" },
  },
  Saturday: {
    protein: "~65g", breakfast: { main: "Vegetable Barley Daliya (broken barley + carrot + beans + peas, well-spiced)", side: "Green chutney + 1 fresh amla (whole or as 30ml juice) + Sattu drink (1 tbsp)", drink: "Methi water first → Vijaysar glass water → then Morning Chai ☕", note: "Saturday = more time at home. Make a proper barley daliya — therapeutic and filling. Sattu bumps morning protein to ~14g. Amla juice taken on semi-empty stomach works best.", tiffin: null, chai: true },
    midMorning: { main: "Fresh karela juice (30ml) + amla juice (20ml) — weekend ritual", drink: "Follow with warm water after 10 minutes", note: "Weekend karela-amla combo. Bitter but the most powerful direct blood sugar intervention available at home. Chase with warm water. This ritual alone can visibly move Monday morning readings." },
    lunch: { main: "Millet-wheat blend roti (2) + Palak Paneer (75g paneer, generous spinach, no cream) + Masoor dal (thin)", side: "Curd (small katori) + kachumber salad", drink: "Chaas (buttermilk, thin) for the whole family", tiffin: null, note: "Saturday = family lunch. Palak paneer = ~14g protein from paneer + iron from spinach. Make it at home without cream — restaurant versions have too much fat. Dal adds ~10g. Family enjoys this fully." },
    eveningSnack: { main: "Evening Chai ☕ + Roasted makhana (25–30 pieces) with turmeric + black pepper", alt: "OR: Chai + small bowl moong sprouts", note: "Keeping Saturday evening snack light — dinner has a good protein load tonight. No need to add heavy snacks before an early dinner.", chai: true },
    dinner: { main: "Jowar roti (1) + Light dal (moong) + Chicken Tikka (4–5 pieces, tawa-grilled, no oil)", side: "Cucumber raita (curd + cucumber + jeera, no sugar) + Triphala churna in warm water", drink: "Warm haldi-ginger water", note: "DINNER PROTEIN: 4–5 chicken tikka pieces = ~20g + dal = ~12g. Marinate chicken in curd + Kashmiri chilli + ginger-garlic + rock salt + turmeric. Weekend treat the whole family will enjoy. ~32g total dinner protein.", timing: "7:00 PM — strict even on weekends" },
  },
  Sunday: {
    protein: "~56g", breakfast: { main: "Amaranth (Rajgira) Chilla (2 savory pancakes, with onion + green chilli) OR Amaranth porridge", side: "5 soaked almonds + 2 walnuts + green chutney", drink: "Methi water first → then Morning Chai ☕", note: "Sunday = introduce amaranth. Complete amino acid profile (rare for a grain), very low GI, ~7g protein per 2 chillas. Add grated paneer (30g) into the batter for extra protein — invisible and tasty.", tiffin: null, chai: true },
    midMorning: { main: "Sattu drink (2 tbsp + lemon + rock salt) OR mixed seeds (flax + sunflower + pumpkin)", drink: "Warm jeera water", note: "Third sattu appearance this week. Sunday mid-morning: prep for the week ahead — soak methi seeds, prepare roti flour blend (jowar+bajra+wheat), make a batch of kulath dal for Monday." },
    lunch: { main: "Jowar-Ragi blend roti (2) + Kadhi (besan + curd, thin, NO pakoras) + Mixed seasonal sabzi", side: "Cucumber raita (curd + cucumber + jeera, no sugar)", drink: "Warm water or chaas", tiffin: null, note: "Kadhi = fermented curd base, besan = ~6g protein per serving. Make it thin, not thick. Strictly no pakoras — deep fried. Family can enjoy kadhi-chawal; he eats kadhi-roti. Simple, satisfying Sunday family meal." },
    eveningSnack: { main: "Evening Chai ☕ + Buttermilk (Takra) with roasted jeera + black pepper + rock salt", alt: "OR: Chai + roasted chana with raw onion + lemon", note: "Sunday evening is gentle — no heavy snack. Light, digestive snack that prepares the stomach for a very light dinner. Takra here supports overnight digestion.", chai: true },
    dinner: { main: "Moong dal soup (thin, with ginger + garlic + turmeric + lemon) + 1 jowar roti + Egg Bhurji (2 eggs, simple, minimal oil)", side: "Steamed vegetables (whatever is fresh) + Triphala churna in warm water", drink: "Warm water", note: "DINNER PROTEIN: 2 eggs = ~14g + moong dal = ~10g. LIGHTEST dinner of the week intentionally. Sunday night sets the metabolic tone for Monday morning fasting glucose. The lighter and earlier, the better Monday's reading.", timing: "6:30–7:00 PM — earliest dinner of the week" },
  },
};

const mealColors: Record<string, { bg: string; accent: string; label: string; time: string }> = {
  breakfast: { bg: "#FFF7ED", accent: "#C2410C", label: "🌅 Breakfast", time: "6:15 – 7:00 AM" },
  midMorning: { bg: "#F0FDF4", accent: "#15803D", label: "🌿 Mid-Morning", time: "10:00 – 10:30 AM" },
  lunch: { bg: "#EFF6FF", accent: "#1D4ED8", label: "☀️ Lunch", time: "12:30 – 1:00 PM" },
  eveningSnack: { bg: "#FDF4FF", accent: "#7E22CE", label: "🌆 Evening Snack", time: "3:30 – 4:30 PM" },
  dinner: { bg: "#F0F9FF", accent: "#0369A1", label: "🌙 Dinner", time: "7:00 PM (sharp)" },
};

const chaiProtocol = [
  { rule: "2 cups per day MAX", detail: "Morning (with breakfast) + Evening (with snack). No extra cups." },
  { rule: "Jaggery (½ tsp) or stevia — never white sugar", detail: "Unrefined jaggery powder has lower GI. Even better: 2 drops liquid stevia = zero glycemic impact. Target: reduce even jaggery to ¼ tsp by week 3." },
  { rule: "Spice the chai — it becomes your medicine", detail: "Boil every cup with: 2 crushed elaichi + 1 thin ginger slice + pinch dalchini (Ceylon cinnamon). All three are anti-diabetic spices hidden inside your daily chai." },
  { rule: "Reduce milk ratio gradually", detail: "Week 1: 70% milk / 30% water → Week 2: 60/40 → Week 3: 50/50. Taste adjusts within 2 weeks. Less milk = less lactose = less glucose load per cup." },
  { rule: "Never on empty stomach", detail: "Methi water first → light food → then chai. Empty stomach chai spikes cortisol → spikes blood sugar. This one rule can visibly reduce morning glucose." },
  { rule: "Last chai before 5 PM", detail: "Evening chai at 4:00–4:30 PM max. Caffeine after 5 PM disrupts the 10 PM sleep target — and poor sleep directly raises next morning's fasting sugar." },
];

const proteinSources = [
  { source: "Eggs (2) — dinner only", protein: "14g", frequency: "Mon, Fri, Sun dinners", icon: "🥚" },
  { source: "Chicken (100g) — dinner only", protein: "25g", frequency: "Wed, Thu, Sat dinners", icon: "🍗" },
  { source: "Paneer (50–75g)", protein: "9–14g", frequency: "Mon breakfast, Tue dinner, Thu breakfast, Sat lunch, Sun (in batter)", icon: "🧀" },
  { source: "Kulath Dal (1 cup)", protein: "22g", frequency: "Mon & Thu lunch, Thu dinner", icon: "🫘" },
  { source: "Masoor/Chana/Moong Dal", protein: "14–18g", frequency: "Daily as base dal", icon: "🍲" },
  { source: "Sattu drink (2 tbsp)", protein: "10g", frequency: "Tue, Wed, Fri, Sun mid-morning", icon: "🥤" },
  { source: "Curd / Chaas / Takra", protein: "5–8g", frequency: "Daily at lunch or evening", icon: "🥛" },
  { source: "Roasted Chana (30g)", protein: "7g", frequency: "3–4 days/week snack", icon: "🌰" },
  { source: "Moong Sprouts", protein: "7g", frequency: "Wed, Tue, Fri options", icon: "🌱" },
  { source: "Almonds + Walnuts (daily)", protein: "4–5g", frequency: "Every day", icon: "🥜" },
];

const nonVegRule = [
  { day: "Monday", dinner: "Egg Bhurji (2 eggs)", veg: "✅ Paneer bhurji at breakfast" },
  { day: "Tuesday", dinner: "Paneer Tikka (fully vegetarian)", veg: "✅ Fully vegetarian all day" },
  { day: "Wednesday", dinner: "Grilled Chicken (100g)", veg: "✅ All other meals vegetarian" },
  { day: "Thursday", dinner: "Chicken Curry (100g)", veg: "✅ All other meals vegetarian" },
  { day: "Friday", dinner: "Egg Bhurji (2 eggs)", veg: "✅ All other meals vegetarian" },
  { day: "Saturday", dinner: "Chicken Tikka (4–5 pieces)", veg: "✅ All other meals vegetarian" },
  { day: "Sunday", dinner: "Egg Bhurji (2 eggs)", veg: "✅ All other meals vegetarian" },
];

const weeklyRules = [
  { icon: "☕", text: "Chai: 2 cups only (morning + evening). Spiced. Jaggery/stevia. Never on empty stomach." },
  { icon: "🥩", text: "Non-veg & eggs: DINNER ONLY. Every other meal across the entire week is vegetarian." },
  { icon: "🌿", text: "Tuesday: fully vegetarian all day — paneer is the protein anchor." },
  { icon: "🌾", text: "Roti blend: Jowar 40% + Bajra 30% + Wheat 30%. Mix in bulk on Sunday." },
  { icon: "🚫", text: "Zero refined sugar. Zero white rice (Friday only — old red rice, ¾ katori)." },
  { icon: "🫒", text: "Cooking oil: cold-pressed mustard or groundnut. Ghee max 1 tsp/day total." },
  { icon: "⏰", text: "Dinner by 7:30 PM every day. Sunday by 6:30 PM." },
];

export default function BalancedPlatePage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<"plan" | "rules" | "chai" | "protein">("plan");

  const todayData = mealData[activeDay];
  const mealKeys = ["breakfast", "midMorning", "lunch", "eveningSnack", "dinner"];

  const sections = [
    { id: "plan" as const, label: "🍽️ Plan" },
    { id: "rules" as const, label: "📋 Rules" },
    { id: "chai" as const, label: "☕ Chai" },
    { id: "protein" as const, label: "💪 Protein" },
  ];

  return (
    <div style={{ fontFamily: "Georgia, serif", minHeight: "100vh", background: "#f9fafb" }}>
      {/* Back Link */}
      <div style={{ padding: "12px 20px", background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
        <a href="/" style={{ color: "#1a2f23", textDecoration: "none", fontSize: "14px" }}>← Back to Home</a>
      </div>

      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", padding: "32px 20px 20px" }}>
        <h1 style={{ color: "#f5f0e8", fontSize: "28px", margin: "0 0 8px", fontWeight: 700 }}>
          🥗 Balanced Plate Protocol
        </h1>
        <p style={{ color: "#8fb88a", fontSize: "14px", margin: "0 0 20px" }}>
          Tuesday Fully Vegetarian · Eggs &amp; Non-Veg at Dinner Only
        </p>

        {/* Section Toggle */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "none",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Georgia, serif",
                background: activeSection === s.id ? "#f5f0e8" : "rgba(255,255,255,0.1)",
                color: activeSection === s.id ? "#1a2f23" : "#a8c5a0",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>

        {/* === PLAN SECTION === */}
        {activeSection === "plan" && (
          <div>
            {/* Day Tabs */}
            <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "16px", marginBottom: "16px" }}>
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => { setActiveDay(day); setExpandedMeal(null); }}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "20px",
                    border: activeDay === day ? "2px solid #2d5a3d" : "1px solid #d1d5db",
                    background: activeDay === day ? "#2d5a3d" : "#fff",
                    color: activeDay === day ? "#fff" : "#374151",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    fontFamily: "Georgia, serif",
                  }}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>

            {/* Day Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <h2 style={{ margin: 0, fontSize: "22px", color: "#1a2f23" }}>{activeDay}</h2>
              <span style={{ background: "#f0fdf4", color: "#15803d", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 700 }}>
                {todayData.protein} protein
              </span>
              {todayData.vegDay && (
                <span style={{ background: "#15803d", color: "#fff", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 700 }}>
                  🌿 VEG DAY
                </span>
              )}
            </div>

            {/* Meal Cards */}
            {mealKeys.map((key) => {
              const meal = todayData[key];
              if (!meal) return null;
              const colors = mealColors[key];
              const isExpanded = expandedMeal === key;

              return (
                <div
                  key={key}
                  style={{
                    background: colors.bg,
                    borderRadius: "12px",
                    marginBottom: "12px",
                    border: `1px solid ${colors.accent}22`,
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() => setExpandedMeal(isExpanded ? null : key)}
                    style={{
                      width: "100%",
                      padding: "16px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 700, color: colors.accent, marginBottom: "4px" }}>
                          {colors.label}
                          {meal.chai && <span style={{ marginLeft: "8px", fontSize: "11px", background: "#fef3c7", color: "#92400e", padding: "2px 6px", borderRadius: "8px" }}>☕ Chai</span>}
                        </div>
                        <div style={{ fontSize: "13px", color: "#374151" }}>{colors.time}</div>
                      </div>
                      <span style={{ fontSize: "18px", color: colors.accent }}>{isExpanded ? "−" : "+"}</span>
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#1f2937", lineHeight: 1.5 }}>
                      {meal.main}
                    </p>
                  </button>

                  {isExpanded && (
                    <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${colors.accent}22` }}>
                      {meal.side && <p style={{ margin: "8px 0", fontSize: "13px", color: "#4b5563" }}><strong>Side:</strong> {meal.side}</p>}
                      {meal.drink && <p style={{ margin: "8px 0", fontSize: "13px", color: "#4b5563" }}><strong>Drink:</strong> {meal.drink}</p>}
                      {meal.tiffin && <p style={{ margin: "8px 0", fontSize: "13px", color: "#4b5563" }}><strong>🥡 Tiffin:</strong> {meal.tiffin}</p>}
                      {meal.alt && <p style={{ margin: "8px 0", fontSize: "13px", color: "#6b21a8" }}><strong>Alt:</strong> {meal.alt}</p>}
                      {meal.timing && <p style={{ margin: "8px 0", fontSize: "13px", color: "#0369a1", fontWeight: 600 }}>⏰ {meal.timing}</p>}
                      {meal.note && (
                        <div style={{ background: "#fffbeb", border: "1px solid #fbbf24", borderRadius: "8px", padding: "10px 12px", marginTop: "10px" }}>
                          <p style={{ margin: 0, fontSize: "12px", color: "#92400e", lineHeight: 1.6 }}>💡 {meal.note}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* === RULES SECTION === */}
        {activeSection === "rules" && (
          <div>
            <h2 style={{ fontSize: "22px", color: "#1a2f23", marginBottom: "16px" }}>📋 The Two Rules</h2>

            {/* Rules Card */}
            <div style={{ background: "#1a2f23", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {weeklyRules.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "18px" }}>{r.icon}</span>
                    <p style={{ margin: 0, fontSize: "13px", color: "#d1fae5", lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Non-veg Table */}
            <h3 style={{ fontSize: "18px", color: "#1a2f23", marginBottom: "12px" }}>🥩 Day-by-Day Dinner Protein</h3>
            <div style={{ overflowX: "auto", marginBottom: "24px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ background: "#f0fdf4" }}>
                    <th style={{ padding: "10px 12px", textAlign: "left", borderBottom: "2px solid #15803d", color: "#15803d" }}>Day</th>
                    <th style={{ padding: "10px 12px", textAlign: "left", borderBottom: "2px solid #15803d", color: "#15803d" }}>Dinner Protein</th>
                    <th style={{ padding: "10px 12px", textAlign: "left", borderBottom: "2px solid #15803d", color: "#15803d" }}>Rest of Day</th>
                  </tr>
                </thead>
                <tbody>
                  {nonVegRule.map((r, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f9fafb" }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>{r.day}</td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #e5e7eb" }}>{r.dinner}</td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #e5e7eb" }}>{r.veg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Why Dinner Only */}
            <div style={{ background: "#fffbeb", border: "1px solid #f59e0b", borderRadius: "12px", padding: "16px" }}>
              <h4 style={{ margin: "0 0 8px", fontSize: "15px", color: "#92400e" }}>🤔 Why dinner only?</h4>
              <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", color: "#78350f", lineHeight: 1.8 }}>
                <li>Keeps breakfast and lunch purely vegetarian — easier to pack tiffin</li>
                <li>Protein at dinner = muscle repair during sleep = better insulin sensitivity</li>
                <li>Family eats together at dinner — shared non-veg dishes are natural</li>
                <li>Tuesday is fully vegetarian — gives the digestive system one reset day</li>
                <li>Paneer appears at breakfast on Mon/Thu — no compromise on morning protein</li>
              </ul>
            </div>
          </div>
        )}

        {/* === CHAI SECTION === */}
        {activeSection === "chai" && (
          <div>
            <h2 style={{ fontSize: "22px", color: "#1a2f23", marginBottom: "16px" }}>☕ The Chai Protocol</h2>

            {/* Rules List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
              {chaiProtocol.map((c, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: "10px", padding: "14px 16px", border: "1px solid #e5e7eb" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ background: "#2d5a3d", color: "#fff", borderRadius: "50%", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>
                      {i + 1}
                    </span>
                    <div>
                      <p style={{ margin: "0 0 4px", fontSize: "14px", fontWeight: 700, color: "#1a2f23" }}>{c.rule}</p>
                      <p style={{ margin: 0, fontSize: "12px", color: "#6b7280", lineHeight: 1.6 }}>{c.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modified Doodh Patti Recipe */}
            <div style={{ background: "linear-gradient(135deg, #451a03, #78350f)", borderRadius: "12px", padding: "20px" }}>
              <h3 style={{ color: "#fbbf24", fontSize: "18px", margin: "0 0 12px" }}>☕ Modified Doodh Patti Recipe</h3>
              <p style={{ color: "#fef3c7", fontSize: "13px", margin: "0 0 16px", opacity: 0.8 }}>
                The chai that heals instead of harms — same warmth, zero guilt
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Boil 1 cup water with 2 crushed elaichi + 1 thin ginger slice + pinch dalchini (Ceylon cinnamon)",
                  "Add ½ cup full-fat milk (or gradually reduce to 50:50 ratio by week 3)",
                  "Add 1 tsp loose CTC tea leaves — boil 2 minutes on medium",
                  "Strain into cup. Add ½ tsp jaggery powder OR 2 drops liquid stevia",
                  "Drink ONLY after eating something — never on empty stomach",
                ].map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: "14px", minWidth: "20px" }}>{i + 1}.</span>
                    <p style={{ margin: 0, color: "#fef3c7", fontSize: "13px", lineHeight: 1.6 }}>{step}</p>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "16px", padding: "10px 12px", background: "rgba(251,191,36,0.15)", borderRadius: "8px" }}>
                <p style={{ margin: 0, color: "#fbbf24", fontSize: "12px", lineHeight: 1.6 }}>
                  💡 The spices (elaichi + ginger + dalchini) are clinically proven anti-diabetic — hidden inside your daily ritual. This is medicine disguised as comfort.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* === PROTEIN SECTION === */}
        {activeSection === "protein" && (
          <div>
            <h2 style={{ fontSize: "22px", color: "#1a2f23", marginBottom: "16px" }}>💪 Weekly Protein Strategy</h2>

            {/* Daily Estimates Grid */}
            <div style={{ background: "#1a2f23", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
              <h3 style={{ color: "#8fb88a", fontSize: "15px", margin: "0 0 14px" }}>Daily Protein Estimates</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px" }}>
                {days.map((day) => (
                  <div key={day} style={{ background: "rgba(255,255,255,0.08)", borderRadius: "8px", padding: "10px 12px", textAlign: "center" }}>
                    <div style={{ color: "#a8c5a0", fontSize: "12px", marginBottom: "4px" }}>{day}</div>
                    <div style={{ color: "#f5f0e8", fontSize: "18px", fontWeight: 700 }}>{mealData[day].protein}</div>
                    {mealData[day].vegDay && (
                      <span style={{ background: "#15803d", color: "#fff", padding: "2px 6px", borderRadius: "6px", fontSize: "10px", marginTop: "4px", display: "inline-block" }}>VEG</span>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "14px", padding: "10px", background: "rgba(143,184,138,0.15)", borderRadius: "8px" }}>
                <p style={{ margin: 0, color: "#8fb88a", fontSize: "12px", textAlign: "center" }}>
                  Weekly average: ~58g/day · Range: 52–65g · Target: 55–65g for diabetic protein needs
                </p>
              </div>
            </div>

            {/* Protein Sources List */}
            <h3 style={{ fontSize: "18px", color: "#1a2f23", marginBottom: "12px" }}>🥚 Protein Sources & Frequency</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
              {proteinSources.map((p, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: "10px", padding: "12px 14px", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "24px" }}>{p.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a2f23" }}>{p.source}</span>
                      <span style={{ background: "#f0fdf4", color: "#15803d", padding: "2px 8px", borderRadius: "8px", fontSize: "12px", fontWeight: 700 }}>{p.protein}</span>
                    </div>
                    <span style={{ fontSize: "11px", color: "#6b7280" }}>{p.frequency}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Priority Note */}
            <div style={{ background: "#fffbeb", border: "1px solid #f59e0b", borderRadius: "12px", padding: "16px" }}>
              <h4 style={{ margin: "0 0 8px", fontSize: "15px", color: "#92400e" }}>⚡ Protein Priority Order</h4>
              <ol style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", color: "#78350f", lineHeight: 1.8 }}>
                <li><strong>Dal/legumes</strong> — daily anchor, every single meal has some form</li>
                <li><strong>Eggs/Chicken</strong> — dinner only, 6 days/week (Tue = paneer)</li>
                <li><strong>Paneer</strong> — breakfast (Mon/Thu) and dinner (Tue) anchor</li>
                <li><strong>Sattu drink</strong> — 10g protein per glass, zero cooking needed</li>
                <li><strong>Sprouts/Chana</strong> — snack fillers that add 7g per serving</li>
                <li><strong>Curd/Chaas</strong> — daily at lunch, probiotic + protein combo</li>
              </ol>
            </div>
          </div>
        )}

        {/* Medical Reminder */}
        <div style={{ marginTop: "32px", padding: "16px", background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "12px" }}>
          <p style={{ margin: 0, fontSize: "12px", color: "#991b1b", lineHeight: 1.6, textAlign: "center" }}>
            ⚠️ <strong>Medical Disclaimer:</strong> This meal plan is for informational purposes only.
            It is not a substitute for professional medical advice. Consult your doctor or registered
            dietitian before making dietary changes, especially if managing diabetes or other conditions.
          </p>
        </div>
      </main>
    </div>
  );
}
