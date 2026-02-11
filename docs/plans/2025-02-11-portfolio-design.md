# Akhrorov.uz — Portfolio Website Design

## Vision
A professional portfolio website that positions Amirbek Akhrorov as a junior development economist who builds analytical tools. Four interactive projects transform CV line items into living proof of capability. Targeting World Bank internship reviewers.

## Tech Stack
| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | SSG for portfolio, CSR for simulations, great SEO |
| Styling | Tailwind CSS | Rapid, consistent, responsive design |
| Charts | Plotly.js + Recharts | Plotly for complex interactives, Recharts for simple metrics |
| Map | React Simple Maps | Lightweight SVG choropleth for Uzbekistan |
| Data | World Bank WDI API + embedded CSVs | Real data where possible, curated where not |
| Fonts | Inter + Source Sans Pro | Professional, institutional feel |
| Deploy | Vercel | Free, fast, perfect for Next.js |
| Domain | akhrorov.uz | Personal, professional, memorable |

## Color System
```
Navy    #002244  — Headers, primary text, authority
WB Blue #0071BC  — Links, accents, interactive elements
Gold    #F4B400  — Highlights, achievements, CTAs
Light   #F8F9FA  — Background
White   #FFFFFF  — Cards, panels
Green   #00A86B  — Positive indicators in charts
Red     #E63946  — Negative indicators in charts
```

## Typography
- Headings: Inter
- Body: Source Sans Pro
- Monospace: JetBrains Mono (data/code snippets)

## Site Structure

```
akhrorov.uz/
├── / (Home — Hero + Summary Portfolio)
├── /about (Full Bio, Education, Skills, Timeline)
├── /experience (Professional Experience — detailed)
├── /research (Publications & Research Papers)
├── /projects/ (Projects Landing)
│   ├── /projects/development-dashboard
│   ├── /projects/budget-simulator
│   ├── /projects/agriculture-analysis
│   └── /projects/financial-inclusion
└── /contact (Contact form + links)
```

## Layout System
- Persistent right sidebar (280px) with 4 project cards (always visible on desktop)
- Main content area (left) — full portfolio pages
- Top bar — name, current page title, dark/light toggle
- Mobile: sidebar collapses to bottom tab navigation

## Home Page
- Hero: tagline "Economist & Data Analyst — Turning data into development impact across Central Asia"
- CTA: [View Projects] [Download CV]
- Animated metric counters: 5+ Research Papers, 3+ Sector Experience, 4.93 GPA, C1 IELTS 7
- 3 experience highlight cards (TUNE Consulting, Ministry of Finance, AloqaBank) — each leading with impact metric
- Featured research horizontal scroll
- Footer: LinkedIn, Email, Download CV

## About Page
- Professional photo + bio (development-focused framing)
- Education timeline (Bachelor → Master's with GPA highlights)
- Technical skills (visual bars: Python, STATA, R, BPMN, etc.)
- Languages with proficiency levels
- Certifications (ACCA, Excel)

## Experience Page
- Vertical timeline — 4 positions
- Each entry: role, org, duration, 3-4 bullets with bold impact metrics
- Company logos where available

## Research Page
- Card grid — 5 research works
- Each card: title, date, abstract snippet, methodology tags
- Click to expand full description + key findings

## Contact Page
- Email, LinkedIn, phone
- Simple contact form (Formspree)
- Download CV button (PDF)

---

## Interactive Project #1: Uzbekistan Development Dashboard

**Concept:** Live dashboard pulling real data from World Bank WDI API. Users explore Uzbekistan's development trajectory and compare with Central Asian peers.

**Features:**
- Country multi-select: UZB, KAZ, KGZ, TJK, TKM
- Time slider: 2000–2024
- Indicator dropdown: GDP Growth, GDP Per Capita PPP, Poverty Rate, FDI, Trade Openness, Inflation, Unemployment, Gov Expenditure
- Main Plotly interactive chart (line/bar toggle)
- Auto-generated insight text panel
- 3 secondary mini-charts (Poverty, FDI, Trade)

**Data Source:** World Bank WDI API (live) — api.worldbank.org/v2/

---

## Interactive Project #2: Budget Impact Simulator

**Concept:** Users allocate national budget across sectors, see how decisions affect development outcomes in real-time.

**Features:**
- Draggable sliders for 7 sectors (must sum to 100%): Healthcare, Education, Agriculture, Infrastructure, Defense, Social Protection, Other
- Total budget display: $24.3B (UZB 2024 baseline)
- Live impact projection: HDI, Poverty Rate, Literacy, Life Expectancy, Gini
- Scenario presets: Uzbekistan Actual, South Korea 1980, Singapore Model, Nordic Model, Crisis Mode -20%
- Smart analysis panel with context-aware commentary

**Economic Model:** Simplified but real multiplier relationships:
- Education → literacy, long-term GDP (with lag)
- Healthcare → life expectancy, HDI
- Social protection → Gini, poverty rate
- Infrastructure → short-term GDP boost
- Cross-effects: education + health → compounding HDI

---

## Interactive Project #3: Agricultural Sector Analysis

**Concept:** Interactive choropleth map of Uzbekistan showing agricultural performance by region with reform timeline.

**Features:**
- SVG choropleth map of Uzbekistan's 14 regions
- Metric dropdown: Crop Yield, Irrigation Efficiency, Arable Land, Agricultural Employment
- Year comparison selector (before/after)
- Crop toggle: Cotton, Wheat, Fruits/Vegetables
- Click region → detail panel (4 metrics + year-over-year change)
- Reform timeline: 2017 Cotton reform → 2019 Land reform → 2020 Water reform → 2022 Export liberalization → 2024 Cluster strategy
- Policy insight panel connecting data to policy decisions

**Data Sources:** stat.uz, FAO, WB Climate Portal, curated CSVs

---

## Interactive Project #4: Credit Access & Financial Inclusion

**Concept:** Visualize financial inclusion gaps, simulate policy interventions, demo credit scoring innovation.

**Three Sections:**

1. **Inclusion Overview** — Benchmark bars: Uzbekistan vs Central Asia vs World (Bank Account, Credit Access, Mobile Money, Women's Access)

2. **Intervention Simulator** — Toggle policies + adjust sliders:
   - Mobile banking expansion (coverage %)
   - Microfinance scaling (branch count)
   - Alternative credit scoring (on/off)
   - Financial literacy programs (budget)
   - Live projection chart: baseline vs intervention scenario 2024–2032

3. **Credit Scoring Demo** — Input borrower profile (age, income, employment, history):
   - Traditional score vs Enhanced score side-by-side
   - Shows how alternative data reveals creditworthy borrowers
   - Ties to Amirbek's actual AloqaBank work

4. **Gender Gap Analysis** — 3 mini-charts: Access gap, Loan gap, Digital gap (Male vs Female bars)

**Data Sources:** Global Findex, modeled projections

---

## Strategic Positioning
- Every project maps to a WB priority
- Uses WB's own data tools
- Regional expertise (Central Asia) front and center
- Gender-disaggregated analysis matches WB cross-cutting theme
- Projects tell a capability arc: data analysis → policy → sector expertise → impact delivery
