import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const mealData = {
  Monday: {
    protein: "~58g",
    breakfast: {
      main: "Ragi-Jowar Roti (2 small) + Paneer Bhurji (50g paneer, dry, with onion-tomato-green chilli)",
      side: "5 soaked almonds",
      drink: "Methi water first → then Morning Chai ☕",
      note: "Paneer bhurji replaces egg bhurji at breakfast. ~9g protein from paneer. Cook in ½ tsp mustard oil. Add turmeric + ajwain — doubles as digestive medicine.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Roasted chana (1 small katori ~30g) + 5 soaked almonds",
      drink: "Warm jeera-coriander water",
      note: "Roasted chana = 7g protein per 30g. Best office desk snack — keeps in a jar all week without refrigeration.",
    },
    lunch: {
      main: "Bajra roti (2) + Kulath dal soup (thick) + Karela sabzi (dry fry)",
      side: "Small katori fresh curd (room temp, no sugar)",
      drink: "Warm water or jeera water",
      tiffin: "Pack: 2 bajra rotis + karela sabzi in one box, kulath dal in thermos, curd in small container",
      note: "Kulath dal = ~22g protein per cup cooked. Make thick with jeera-garlic tadka in ½ tsp ghee. Hero of the week — do not skip.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + Roasted makhana (25–30 pieces, pinch of turmeric + black pepper)",
      alt: null,
      note: "Makhana with chai permanently replaces biscuits. Satisfying crunch, 4g protein, very low glycemic.",
      chai: true,
    },
    dinner: {
      main: "Moong dal khichdi (with 20% barley) + Egg Bhurji (2 eggs, onion-tomato-green chilli, minimal oil)",
      side: "Parwal sabzi (light) + Triphala churna in warm water (30 min after dinner)",
      drink: "Warm haldi-ginger water",
      note: "DINNER PROTEIN: 2 eggs = ~14g protein. Cook bhurji in ½ tsp mustard oil. Add turmeric to eggs — anti-inflammatory and deeply Ayurvedic. Total dinner protein ~22g.",
      timing: "7:00 PM sharp",
    },
  },

  Tuesday: {
    protein: "~52g",
    breakfast: {
      main: "Jowar Upma (broken jowar/jowar rava, with carrot + beans + curry leaves + mustard seeds)",
      side: "Green chutney (coriander + mint, no sugar) + 1 glass Sattu drink (2 tbsp sattu + lemon + rock salt)",
      drink: "Methi water first → then Morning Chai ☕",
      note: "FULLY VEGETARIAN DAY. Sattu drink = ~10g protein alone. Upma made with jowar rava (not semolina/suji — that is refined). Add peanuts to upma for extra protein.",
      tiffin: null,
      chai: true,
      vegDay: true,
    },
    midMorning: {
      main: "Mixed seeds (1 tsp each: flax + sunflower + pumpkin) + 5 soaked almonds",
      drink: "Warm coriander seed water",
      note: "Mixed seeds add omega-3 and zinc — both critical for insulin receptor function. Can soak overnight or eat raw.",
    },
    lunch: {
      main: "Wheat-Jowar roti (50-50 blend, 2 rotis) + Masoor dal (thick) + Tinda sabzi",
      side: "Kachumber salad (cucumber, tomato, onion, lemon) + Curd (small katori)",
      drink: "Warm water",
      tiffin: "Pack: 2 rotis in foil, masoor dal in thermos, tinda + salad in box",
      note: "Masoor dal = ~18g protein per cup cooked. Keep it thick — add ginger-garlic-tomato tadka. Thicker dal is more satiating and travels better in tiffin.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + 1 fresh fruit (Guava / Pear / Papaya — small portion)",
      alt: "OR: Chai + small bowl moong sprouts with lemon + rock salt",
      note: "Guava is the best fruit for diabetics — very low GI, high fiber, high Vitamin C. Moong sprouts = 7g protein if choosing that option. Fully vegetarian snack.",
      chai: true,
    },
    dinner: {
      main: "Bajra roti (1) + Lauki-Moong dal (lauki + moong cooked together, ginger tadka) + Paneer Tikka (3–4 cubes, tawa-grilled)",
      side: "Small salad + Triphala churna in warm water",
      drink: "Warm water",
      note: "TUESDAY DINNER = vegetarian protein via paneer. 3–4 paneer tikka cubes = ~9g protein. Marinate in curd + haldi + red chilli + ajwain, grill on tawa with minimal oil. Dal adds ~12g. Total dinner ~21g protein.",
      timing: "7:00 PM",
    },
  },

  Wednesday: {
    protein: "~60g",
    breakfast: {
      main: "Moong Dal Chilla (2 medium, with spinach + onion + green chilli in batter)",
      side: "Green chutney + 1 tsp fresh grated ginger with lemon + Sattu drink (1 tbsp)",
      drink: "Methi water first → Vijaysar glass water → then Morning Chai ☕",
      note: "Moong chilla = ~8g protein each. Adding sattu drink bumps breakfast to ~22g protein total. Best vegetarian protein breakfast in the plan.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Small bowl moong sprouts (seasoned with lemon + rock salt + chaat masala)",
      drink: "Warm jeera water",
      note: "Sprouted moong has higher bioavailable protein than cooked moong. Add black pepper — aids absorption significantly.",
    },
    lunch: {
      main: "Ragi roti (2, blend 30% wheat for binding) + Chana dal (thick) + Parwal-Karela mixed sabzi",
      side: "Fresh curd (small katori)",
      drink: "Warm water or diluted buttermilk",
      tiffin: "Pack: ragi rotis in foil, chana dal in thermos, mixed sabzi in box",
      note: "Chana dal = ~15g protein per cup. Combined with ragi roti, this lunch provides a complete amino acid profile for the afternoon.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + Roasted makhana with chaat masala + pinch of turmeric",
      alt: "OR: Chai + small bowl roasted chana",
      note: "Keeping it light at evening snack on Wednesday — dinner carries the protein load tonight.",
      chai: true,
    },
    dinner: {
      main: "Barley khichdi (50% barley + 50% moong dal) + Grilled Chicken (100g, simple marinade)",
      side: "Lauki sabzi (light) + Triphala churna in warm water",
      drink: "Warm turmeric water",
      note: "DINNER PROTEIN: 100g grilled chicken = ~25g protein. Marinate in curd + turmeric + ginger-garlic + rock salt + jeera. Grill on tawa or bake. Barley khichdi is the most therapeutic base. Total dinner ~37g protein.",
      timing: "7:00 PM",
    },
  },

  Thursday: {
    protein: "~62g",
    breakfast: {
      main: "Foxtail Millet (Kangni) Porridge (cooked in water) + Paneer Bhurji (50g, dry, with capsicum + onion)",
      side: "5 soaked almonds + pinch of cinnamon on porridge",
      drink: "Methi water first → then Morning Chai ☕",
      note: "Foxtail millet has one of the lowest GI among all millets. Paneer bhurji = ~9g protein. Porridge + paneer = ~14g at breakfast. Cook bhurji in ½ tsp ghee with ajwain.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Roasted chana (small handful) + few soaked walnuts",
      drink: "Warm fennel (saunf) water",
      note: "Fennel water naturally reduces sweet cravings — important mid-week when the craving pattern tends to peak.",
    },
    lunch: {
      main: "Mixed millet roti (jowar+bajra+wheat 40:30:30, 2 rotis) + Moong dal (thick) + Bhindi (okra) sabzi",
      side: "Kachumber salad + small curd",
      drink: "Warm water",
      tiffin: "Pack: rotis in foil, moong dal in thermos, bhindi sabzi in box, salad in small container",
      note: "Bhindi is excellent for diabetics — its mucilaginous fiber directly slows glucose absorption. Do not overcook. Moong dal = ~14g protein.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + Buttermilk (Takra) with roasted jeera + rock salt",
      alt: "OR: Chai + roasted makhana",
      note: "Takra on Thursday supports gut health mid-week. Make it thin and well-spiced. Light snack because dinner has good protein tonight.",
      chai: true,
    },
    dinner: {
      main: "Jowar roti (1–2) + Kulath dal soup (thick, second time this week) + Chicken Curry (100g chicken, thin tomato-based gravy)",
      side: "Triphala churna in warm water",
      drink: "Warm water",
      note: "DINNER PROTEIN: 100g chicken = ~25g + Kulath dal = ~22g. Thursday is the highest protein dinner of the week. Chicken curry: thin gravy, tomato-ginger-garlic base, minimal oil. Packs well for next morning too.",
      timing: "7:00 PM",
    },
  },

  Friday: {
    protein: "~54g",
    breakfast: {
      main: "Ragi Idli (3 small) OR Ragi Dosa (2) — South Indian day",
      side: "Sambar (thin, with drumstick/moringa) + Coconut chutney (minimal coconut)",
      drink: "Methi water first → then Morning Chai ☕",
      note: "Fermented ragi batter is probiotic — gut health directly supports insulin sensitivity. Sambar with drumstick adds moringa's insulin-mimetic properties. Family-friendly South Indian day.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Sattu drink (2 tbsp + lemon + rock salt + water) + 5 almonds",
      drink: "Tri-seed water (cumin + coriander + fennel boiled together)",
      note: "Sattu = ~10g protein. This drink alone carries mid-morning protein and keeps him full through to lunch.",
    },
    lunch: {
      main: "Old red/brown rice (¾ katori MAX — only rice day of the week) + Sambar (thick, vegetable-loaded) + Rasam + Dry sabzi",
      side: "Roasted papad (not fried) — optional",
      drink: "Warm water",
      tiffin: "Pack: rice + thick sambar in thermos, dry sabzi in box",
      note: "ONE controlled rice serving for the entire week. Old red/brown rice only — never polished white. Sambar must have drumstick/moringa. Rasam aids digestion post-lunch.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + South Indian Takra (thin buttermilk with curry leaves + ginger + mustard + rock salt)",
      alt: "OR: Chai + roasted chana",
      note: "Curry leaves contain carbazole alkaloids that actively lower blood sugar. South Indian Takra on Friday = a weekly ritual worth keeping forever.",
      chai: true,
    },
    dinner: {
      main: "Pesarattu (whole green moong dosa, 2) + Egg Bhurji (2 eggs, with onion-tomato)",
      side: "Ginger chutney + Triphala churna in warm water",
      drink: "Warm water",
      note: "DINNER PROTEIN: 2 eggs = ~14g + pesarattu = ~16g. One of the highest protein dinners in the plan. Pesarattu = whole green moong batter, not split moong. ~30g total protein at dinner.",
      timing: "7:00 PM",
    },
  },

  Saturday: {
    protein: "~65g",
    breakfast: {
      main: "Vegetable Barley Daliya (broken barley + carrot + beans + peas, well-spiced)",
      side: "Green chutney + 1 fresh amla (whole or as 30ml juice) + Sattu drink (1 tbsp)",
      drink: "Methi water first → Vijaysar glass water → then Morning Chai ☕",
      note: "Saturday = more time at home. Make a proper barley daliya — therapeutic and filling. Sattu bumps morning protein to ~14g. Amla juice taken on semi-empty stomach works best.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Fresh karela juice (30ml) + amla juice (20ml) — weekend ritual",
      drink: "Follow with warm water after 10 minutes",
      note: "Weekend karela-amla combo. Bitter but the most powerful direct blood sugar intervention available at home. Chase with warm water. This ritual alone can visibly move Monday morning readings.",
    },
    lunch: {
      main: "Millet-wheat blend roti (2) + Palak Paneer (75g paneer, generous spinach, no cream) + Masoor dal (thin)",
      side: "Curd (small katori) + kachumber salad",
      drink: "Chaas (buttermilk, thin) for the whole family",
      tiffin: null,
      note: "Saturday = family lunch. Palak paneer = ~14g protein from paneer + iron from spinach. Make it at home without cream — restaurant versions have too much fat. Dal adds ~10g. Family enjoys this fully.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + Roasted makhana (25–30 pieces) with turmeric + black pepper",
      alt: "OR: Chai + small bowl moong sprouts",
      note: "Keeping Saturday evening snack light — dinner has a good protein load tonight. No need to add heavy snacks before an early dinner.",
      chai: true,
    },
    dinner: {
      main: "Jowar roti (1) + Light dal (moong) + Chicken Tikka (4–5 pieces, tawa-grilled, no oil)",
      side: "Cucumber raita (curd + cucumber + jeera, no sugar) + Triphala churna in warm water",
      drink: "Warm haldi-ginger water",
      note: "DINNER PROTEIN: 4–5 chicken tikka pieces = ~20g + dal = ~12g. Marinate chicken in curd + Kashmiri chilli + ginger-garlic + rock salt + turmeric. Weekend treat the whole family will enjoy. ~32g total dinner protein.",
      timing: "7:00 PM — strict even on weekends",
    },
  },

  Sunday: {
    protein: "~56g",
    breakfast: {
      main: "Amaranth (Rajgira) Chilla (2 savory pancakes, with onion + green chilli) OR Amaranth porridge",
      side: "5 soaked almonds + 2 walnuts + green chutney",
      drink: "Methi water first → then Morning Chai ☕",
      note: "Sunday = introduce amaranth. Complete amino acid profile (rare for a grain), very low GI, ~7g protein per 2 chillas. Add grated paneer (30g) into the batter for extra protein — invisible and tasty.",
      tiffin: null,
      chai: true,
    },
    midMorning: {
      main: "Sattu drink (2 tbsp + lemon + rock salt) OR mixed seeds (flax + sunflower + pumpkin)",
      drink: "Warm jeera water",
      note: "Third sattu appearance this week. Sunday mid-morning: prep for the week ahead — soak methi seeds, prepare roti flour blend (jowar+bajra+wheat), make a batch of kulath dal for Monday.",
    },
    lunch: {
      main: "Jowar-Ragi blend roti (2) + Kadhi (besan + curd, thin, NO pakoras) + Mixed seasonal sabzi",
      side: "Cucumber raita (curd + cucumber + jeera, no sugar)",
      drink: "Warm water or chaas",
      tiffin: null,
      note: "Kadhi = fermented curd base, besan = ~6g protein per serving. Make it thin, not thick. Strictly no pakoras — deep fried. Family can enjoy kadhi-chawal; he eats kadhi-roti. Simple, satisfying Sunday family meal.",
    },
    eveningSnack: {
      main: "Evening Chai ☕ + Buttermilk (Takra) with roasted jeera + black pepper + rock salt",
      alt: "OR: Chai + roasted chana with raw onion + lemon",
      note: "Sunday evening is gentle — no heavy snack. Light, digestive snack that prepares the stomach for a very light dinner. Takra here supports overnight digestion.",
      chai: true,
    },
    dinner: {
      main: "Moong dal soup (thin, with ginger + garlic + turmeric + lemon) + 1 jowar roti + Egg Bhurji (2 eggs, simple, minimal oil)",
      side: "Steamed vegetables (whatever is fresh) + Triphala churna in warm water",
      drink: "Warm water",
      note: "DINNER PROTEIN: 2 eggs = ~14g + moong dal = ~10g. LIGHTEST dinner of the week intentionally. Sunday night sets the metabolic tone for Monday morning fasting glucose. The lighter and earlier, the better Monday's reading.",
      timing: "6:30–7:00 PM — earliest dinner of the week",
    },
  },
};

const mealColors = {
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

export default function MealPlan() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [activeSection, setActiveSection] = useState("plan");

  const dayData = mealData[activeDay];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "linear-gradient(180deg, #fafaf7 0%, #f3efe6 100%)", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a2f23 0%, #2d5a3d 50%, #1a2f23 100%)",
        padding: "28px 20px 20px", textAlign: "center",
      }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "6px" }}>
          Ayurvedic Ahara Protocol — v3
        </div>
        <h1 style={{ color: "#f5f0e8", fontSize: "22px", fontWeight: "normal", margin: "0 0 4px" }}>
          7-Day Blood Sugar Meal Plan
        </h1>
        <p style={{ color: "#8fb88a", fontSize: "12px", margin: "0 0 6px", fontStyle: "italic" }}>
          Tuesday Fully Vegetarian · Eggs & Non-Veg at Dinner Only
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
          {[["🌿", "Tue = Full Veg"], ["🍽️", "Non-veg = Dinner only"], ["☕", "2 Chais/day"], ["💪", "55–65g protein"]].map(([icon, label]) => (
            <span key={label} style={{ color: "#a8c5a0", fontSize: "10px", letterSpacing: "0.5px" }}>{icon} {label}</span>
          ))}
        </div>

        {/* Section Toggle */}
        <div style={{ display: "flex", justifyContent: "center", gap: "6px", flexWrap: "wrap" }}>
          {[["plan", "📋 Meal Plan"], ["rules", "🥩 Non-Veg Rules"], ["chai", "☕ Chai Rules"], ["protein", "💪 Protein Map"]].map(([key, label]) => (
            <button key={key} onClick={() => setActiveSection(key)} style={{
              background: activeSection === key ? "#f5f0e8" : "rgba(255,255,255,0.1)",
              color: activeSection === key ? "#1a2f23" : "#a8c5a0",
              border: "none", padding: "7px 12px", borderRadius: "20px",
              fontSize: "11px", fontFamily: "Georgia, serif", cursor: "pointer",
              fontWeight: activeSection === key ? "bold" : "normal",
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px", maxWidth: "680px", margin: "0 auto" }}>

        {/* NON-VEG RULES SECTION */}
        {activeSection === "rules" && (
          <div>
            <SectionHeader title="🥩 Non-Veg & Egg Rules" subtitle="When, what, and how much — every day of the week" />

            {/* The Rule Card */}
            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "20px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>The Two Rules</div>
              {[
                ["🌿", "Tuesday = 100% Vegetarian", "No eggs, no chicken, no non-veg of any kind — all day. Paneer is the protein anchor on Tuesday."],
                ["🍽️", "Eggs & Non-Veg = Dinner Only", "Every other day, eggs and chicken are reserved exclusively for dinner. Breakfast, mid-morning, lunch, and evening snack are always vegetarian."],
              ].map(([icon, title, desc]) => (
                <div key={title} style={{ display: "flex", gap: "12px", marginBottom: "14px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "18px", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "bold", color: "#f5f0e8", marginBottom: "3px" }}>{title}</div>
                    <div style={{ fontSize: "12px", color: "#a8c5a0", lineHeight: "1.6" }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Day-by-day table */}
            <div style={{ background: "white", borderRadius: "16px", overflow: "hidden", border: "1px solid #e8e0d4", marginBottom: "16px" }}>
              <div style={{ background: "#f5f0e8", padding: "12px 16px", fontSize: "10px", fontWeight: "bold", letterSpacing: "2px", color: "#555", textTransform: "uppercase" }}>
                Day-by-Day Dinner Protein
              </div>
              {nonVegRule.map((row, i) => (
                <div key={row.day} style={{
                  padding: "12px 16px",
                  borderBottom: i < nonVegRule.length - 1 ? "1px solid #f0ece4" : "none",
                  display: "flex", alignItems: "center", gap: "12px",
                  background: row.day === "Tuesday" ? "#f0fdf4" : "white",
                }}>
                  <div style={{ minWidth: "80px", fontSize: "13px", fontWeight: "bold", color: row.day === "Tuesday" ? "#15803d" : "#1a2f23" }}>
                    {row.day}
                    {row.day === "Tuesday" && <span style={{ fontSize: "9px", marginLeft: "4px", background: "#15803d", color: "white", padding: "1px 5px", borderRadius: "6px" }}>VEG</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", color: "#333", fontWeight: "bold" }}>{row.dinner}</div>
                    <div style={{ fontSize: "11px", color: "#888", marginTop: "2px" }}>{row.veg}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Why dinner only */}
            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "14px", padding: "16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#b45309", letterSpacing: "1px", marginBottom: "8px" }}>💡 WHY DINNER ONLY MAKES SENSE</div>
              {[
                ["Easier digestion of protein at rest", "The body digests proteins more efficiently when activity winds down. Heavy protein at lunch = afternoon sluggishness at office."],
                ["Ayurvedic Ahara principle", "Charaka recommends Guru (heavy) foods be consumed when the body is winding down toward rest — evening fits this naturally."],
                ["Keeps breakfast & lunch lighter", "Lighter mornings = stable glucose through the workday. The spikes happen when heavy meals hit at the wrong time."],
                ["Practical for the household", "One protein-focused dinner = one special dish per meal. Your mother cooks one non-veg item at dinner; rest of the day is standard family cooking."],
              ].map(([title, desc]) => (
                <div key={title} style={{ marginBottom: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "#78350f" }}>• {title}</div>
                  <div style={{ fontSize: "11px", color: "#92400e", lineHeight: "1.6", marginTop: "2px", paddingLeft: "12px" }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHAI PROTOCOL SECTION */}
        {activeSection === "chai" && (
          <div>
            <SectionHeader title="☕ The Chai Protocol" subtitle="How to keep doodh patti AND manage blood sugar" />
            {chaiProtocol.map((item, i) => (
              <div key={i} style={{ background: "white", borderRadius: "14px", padding: "14px 16px", marginBottom: "10px", border: "1px solid #e8e0d4", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ background: "#2d5a3d", color: "#a8c5a0", width: "22px", height: "22px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "bold", flexShrink: 0, marginTop: "2px" }}>{i + 1}</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "bold", color: "#1a2f23", marginBottom: "4px" }}>{item.rule}</div>
                    <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.7" }}>{item.detail}</div>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ background: "linear-gradient(135deg, #451a03, #78350f)", borderRadius: "16px", padding: "20px", marginTop: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#fbbf24", textTransform: "uppercase", marginBottom: "12px" }}>☕ The Modified Doodh Patti Recipe</div>
              {["1. Boil ½ cup water with 2 crushed elaichi + thin ginger slice + pinch dalchini (Ceylon cinnamon)", "2. Add 1 tsp chai patti, boil 2 minutes", "3. Add ½ cup toned/low-fat milk, simmer 2 minutes", "4. Strain. Add ½ tsp jaggery powder OR 2 drops liquid stevia", "5. Serve only after food — never on empty stomach"].map((s, i) => (
                <div key={i} style={{ fontSize: "12px", color: "#fef3c7", lineHeight: "1.8", marginBottom: "2px" }}>{s}</div>
              ))}
              <div style={{ marginTop: "12px", fontSize: "11px", color: "#d97706", fontStyle: "italic", lineHeight: "1.6" }}>
                Elaichi + ginger + dalchini are all anti-diabetic spices. Your medicine is already inside your chai — just remove the sugar.
              </div>
            </div>
          </div>
        )}

        {/* PROTEIN MAP SECTION */}
        {activeSection === "protein" && (
          <div>
            <SectionHeader title="💪 Weekly Protein Map" subtitle="Every meal has a protein anchor — no meal is carb-only" />
            <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "18px", marginBottom: "16px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>Daily Protein Estimates</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {days.map(day => (
                  <div key={day} style={{ background: "rgba(255,255,255,0.08)", borderRadius: "10px", padding: "8px 12px", textAlign: "center", flex: "1 0 70px" }}>
                    <div style={{ fontSize: "10px", color: "#8fb88a", letterSpacing: "1px" }}>
                      {day.slice(0, 3)}{day === "Tuesday" && " 🌿"}
                    </div>
                    <div style={{ fontSize: "16px", color: "#f5f0e8", fontWeight: "bold", marginTop: "2px" }}>{mealData[day].protein}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "12px", fontSize: "11px", color: "#a8c5a0", fontStyle: "italic", textAlign: "center" }}>
                Target for 54M: 55–70g/day · Tuesday is vegetarian-protein, slightly lower — this is fine
              </div>
            </div>
            {proteinSources.map((item, i) => (
              <div key={i} style={{ background: "white", borderRadius: "12px", padding: "12px 14px", marginBottom: "8px", border: "1px solid #e8e0d4", display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "20px", flexShrink: 0 }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: "bold", color: "#1a2f23" }}>{item.source}</div>
                  <div style={{ fontSize: "11px", color: "#777", marginTop: "2px" }}>{item.frequency}</div>
                </div>
                <div style={{ background: "#f0fdf4", color: "#15803d", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", flexShrink: 0 }}>{item.protein}</div>
              </div>
            ))}
            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "14px", padding: "14px 16px", marginTop: "12px" }}>
              <div style={{ fontSize: "10px", fontWeight: "bold", color: "#b45309", letterSpacing: "0.5px", marginBottom: "6px" }}>💡 Protein vs. Diabetes Priority</div>
              <div style={{ fontSize: "12px", color: "#78350f", lineHeight: "1.7" }}>
                Protein slows glucose absorption from carbs, increases satiety (reducing sweet cravings), preserves muscle during fat loss, and has virtually zero glycemic impact. Priority order: <strong>Diabetes management first → Protein adequacy second → Taste variety third.</strong> All three are covered every day.
              </div>
            </div>
          </div>
        )}

        {/* MEAL PLAN SECTION */}
        {activeSection === "plan" && (
          <div>
            <div style={{ display: "flex", gap: "4px", marginBottom: "16px", overflowX: "auto", scrollbarWidth: "none", paddingBottom: "4px" }}>
              {days.map(day => (
                <button key={day} onClick={() => { setActiveDay(day); setExpandedMeal(null); }} style={{
                  background: activeDay === day ? "#2d5a3d" : "white",
                  color: activeDay === day ? "#f5f0e8" : "#555",
                  border: activeDay === day ? "none" : "1px solid #d4cfc5",
                  padding: "9px 13px", borderRadius: "12px", fontSize: "12px",
                  fontFamily: "Georgia, serif", cursor: "pointer",
                  fontWeight: activeDay === day ? "bold" : "normal",
                  whiteSpace: "nowrap", flexShrink: 0,
                  position: "relative",
                }}>
                  {day.slice(0, 3)}
                  {day === "Tuesday" && <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "#15803d", borderRadius: "50%", width: "8px", height: "8px" }} />}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "14px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <h2 style={{ fontSize: "20px", color: "#1a2f23", fontWeight: "normal", margin: 0 }}>{activeDay}</h2>
                  {dayData.vegDay && <span style={{ fontSize: "10px", background: "#15803d", color: "white", padding: "2px 8px", borderRadius: "10px", letterSpacing: "0.5px" }}>FULL VEG DAY</span>}
                </div>
                <div style={{ height: "2px", width: "40px", background: "#2d5a3d", borderRadius: "2px", marginTop: "6px" }} />
              </div>
              <div style={{ background: "#f0fdf4", color: "#15803d", padding: "5px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>
                💪 {dayData.protein}
              </div>
            </div>

            {Object.entries(mealColors).map(([mealKey, config]) => {
              const meal = dayData[mealKey];
              if (!meal) return null;
              const isExpanded = expandedMeal === mealKey;
              return (
                <div key={mealKey} style={{ background: "white", borderRadius: "14px", marginBottom: "10px", border: `1px solid ${config.accent}18`, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                  <button onClick={() => setExpandedMeal(isExpanded ? null : mealKey)} style={{
                    width: "100%", background: config.bg, border: "none", padding: "12px 16px",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    cursor: "pointer", textAlign: "left",
                    borderBottom: isExpanded ? `1.5px solid ${config.accent}25` : "none",
                  }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "13px", fontWeight: "bold", color: config.accent, fontFamily: "Georgia, serif" }}>{config.label}</span>
                        {meal.chai && <span style={{ fontSize: "10px", background: "#78350f", color: "#fef3c7", padding: "1px 5px", borderRadius: "6px" }}>☕</span>}
                      </div>
                      <div style={{ fontSize: "10px", color: "#999", marginTop: "2px" }}>{config.time}</div>
                    </div>
                    <span style={{ color: config.accent, fontSize: "16px", display: "inline-block", transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>⌄</span>
                  </button>

                  {isExpanded && (
                    <div style={{ padding: "14px 16px" }}>
                      <Row label="Main" value={meal.main} accent={config.accent} />
                      {meal.side && <Row label="Side" value={meal.side} accent={config.accent} />}
                      {meal.drink && <Row label="Drink" value={meal.drink} accent={config.accent} />}
                      {meal.alt && <Row label="Or" value={meal.alt} accent={config.accent} />}
                      {meal.tiffin && (
                        <div style={{ background: "#fffbeb", border: "1px dashed #d97706", borderRadius: "10px", padding: "10px 12px", marginTop: "10px" }}>
                          <div style={{ fontSize: "10px", fontWeight: "bold", color: "#d97706", letterSpacing: "1px", marginBottom: "3px" }}>🧺 TIFFIN</div>
                          <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5" }}>{meal.tiffin}</div>
                        </div>
                      )}
                      {meal.note && (
                        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "10px 12px", marginTop: "10px" }}>
                          <div style={{ fontSize: "10px", fontWeight: "bold", color: "#15803d", letterSpacing: "1px", marginBottom: "3px" }}>💡 NOTE</div>
                          <div style={{ fontSize: "12px", color: "#444", lineHeight: "1.6", fontStyle: "italic" }}>{meal.note}</div>
                        </div>
                      )}
                      {meal.timing && (
                        <div style={{ marginTop: "8px", display: "inline-flex", alignItems: "center", gap: "4px", background: "#1a2f23", color: "#a8c5a0", padding: "5px 10px", borderRadius: "16px", fontSize: "11px" }}>
                          ⏰ {meal.timing}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            <p style={{ textAlign: "center", fontSize: "10px", color: "#bbb", letterSpacing: "1px", margin: "12px 0 20px", fontStyle: "italic" }}>
              Tap any meal to expand · ☕ chai included · 🌿 green dot = full veg day
            </p>
          </div>
        )}

        {/* Weekly Rules — always visible */}
        <div style={{ background: "linear-gradient(135deg, #1a2f23, #2d5a3d)", borderRadius: "16px", padding: "20px 16px", marginBottom: "16px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#8fb88a", textTransform: "uppercase", marginBottom: "14px" }}>Weekly Kitchen Rules</div>
          {[
            ["☕", "Chai: 2 cups only (morning + evening). Spiced. Jaggery/stevia. Never on empty stomach."],
            ["🥩", "Non-veg & eggs: DINNER ONLY. Every other meal across the entire week is vegetarian."],
            ["🌿", "Tuesday: fully vegetarian all day — paneer is the protein anchor."],
            ["🌾", "Roti blend: Jowar 40% + Bajra 30% + Wheat 30%. Mix in bulk on Sunday."],
            ["🚫", "Zero refined sugar. Zero white rice (Friday only — old red rice, ¾ katori)."],
            ["🫒", "Cooking oil: cold-pressed mustard or groundnut. Ghee max 1 tsp/day total."],
            ["⏰", "Dinner by 7:30 PM every day. Sunday by 6:30 PM."],
          ].map(([icon, text], i) => (
            <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "14px", flexShrink: 0 }}>{icon}</span>
              <span style={{ fontSize: "12px", color: "#c8dfc0", lineHeight: "1.6" }}>{text}</span>
            </div>
          ))}
        </div>

        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "12px", padding: "14px 16px", marginBottom: "24px" }}>
          <div style={{ fontSize: "10px", fontWeight: "bold", color: "#dc2626", letterSpacing: "1px", marginBottom: "4px" }}>⚠️ MEDICAL REMINDER</div>
          <div style={{ fontSize: "11px", color: "#7f1d1d", lineHeight: "1.7" }}>
            This meal plan supports blood sugar management but does not replace medical treatment. At 308 mg/dL, please ensure a doctor consultation within 48 hours. Monitor fasting glucose every morning and log all readings.
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ fontSize: "20px", color: "#1a2f23", fontWeight: "normal", margin: "0 0 4px" }}>{title}</h2>
      <p style={{ fontSize: "12px", color: "#777", margin: 0, fontStyle: "italic" }}>{subtitle}</p>
      <div style={{ height: "2px", width: "48px", background: "#2d5a3d", borderRadius: "2px", marginTop: "8px" }} />
    </div>
  );
}

function Row({ label, value, accent }) {
  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "8px", alignItems: "flex-start" }}>
      <div style={{ fontSize: "9px", fontWeight: "bold", color: accent, letterSpacing: "1px", textTransform: "uppercase", minWidth: "42px", paddingTop: "3px", flexShrink: 0 }}>{label}</div>
      <div style={{ fontSize: "12.5px", color: "#333", lineHeight: "1.6" }}>{value}</div>
    </div>
  );
}
