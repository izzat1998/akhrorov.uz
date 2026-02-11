# Implementation Plan — akhrorov.uz

## Team Structure

### DEV Teams
| Agent | Role | Scope |
|-------|------|-------|
| **dev-foundation** | Foundation Developer | Project setup, design system, layout shell, shared components |
| **dev-portfolio** | Portfolio Pages Developer | Home, About, Experience, Research, Contact pages |
| **dev-dashboard** | Dashboard Developer | Project #1: Uzbekistan Development Dashboard |
| **dev-budget** | Budget Simulator Developer | Project #2: Budget Impact Simulator |
| **dev-agriculture** | Agriculture Developer | Project #3: Agricultural Sector Analysis |
| **dev-financial** | Financial Inclusion Developer | Project #4: Credit Access & Financial Inclusion |

### Review Teams
| Agent | Role | Scope |
|-------|------|-------|
| **reviewer-economist** | Economist Reviewer | Reviews ALL 4 interactive projects for economic accuracy, realistic models, correct data relationships, policy relevance, and World Bank alignment |
| **reviewer-ux** | UX/Design Reviewer | Reviews entire site for visual consistency, professional quality, responsive design, accessibility, and impression on WB recruiters |

---

## Phase 1: Foundation (Sequential — blocks everything)
**Agent:** dev-foundation
**Duration:** First

### Task 1.1: Project Initialization
- Initialize Next.js 14 project with App Router
- Install dependencies: tailwindcss, plotly.js, recharts, react-simple-maps, framer-motion
- Configure Tailwind with custom color palette (#002244, #0071BC, #F4B400, etc.)
- Set up Google Fonts: Inter, Source Sans Pro, JetBrains Mono
- Create folder structure:
  ```
  src/
  ├── app/
  │   ├── layout.tsx          (root layout with sidebar)
  │   ├── page.tsx            (home)
  │   ├── about/page.tsx
  │   ├── experience/page.tsx
  │   ├── research/page.tsx
  │   ├── contact/page.tsx
  │   └── projects/
  │       ├── page.tsx                    (projects landing)
  │       ├── development-dashboard/page.tsx
  │       ├── budget-simulator/page.tsx
  │       ├── agriculture-analysis/page.tsx
  │       └── financial-inclusion/page.tsx
  ├── components/
  │   ├── layout/
  │   │   ├── Sidebar.tsx
  │   │   ├── TopBar.tsx
  │   │   └── Footer.tsx
  │   ├── ui/
  │   │   ├── MetricCounter.tsx
  │   │   ├── Card.tsx
  │   │   ├── Timeline.tsx
  │   │   ├── SkillBar.tsx
  │   │   ├── SliderControl.tsx
  │   │   └── InsightPanel.tsx
  │   └── charts/
  │       ├── LineChart.tsx
  │       ├── BarChart.tsx
  │       ├── MiniChart.tsx
  │       └── ChoroplethMap.tsx
  ├── data/
  │   ├── cv.ts               (structured CV data)
  │   ├── agriculture.csv
  │   ├── budget-model.ts
  │   └── financial-inclusion.ts
  ├── lib/
  │   ├── worldbank-api.ts    (WDI API client)
  │   └── utils.ts
  └── styles/
      └── globals.css
  ```

### Task 1.2: Design System & Shared Components
- Build Sidebar component (280px, persistent, 4 project cards with hover animations)
- Build TopBar component (name, page title, dark/light toggle)
- Build Footer component
- Build root layout.tsx integrating sidebar + topbar + main content area
- Build reusable UI components:
  - MetricCounter (animated number counter with label)
  - Card (flexible card with hover states)
  - Timeline (vertical timeline for experience)
  - SkillBar (visual skill proficiency bar)
  - SliderControl (draggable slider for simulators)
  - InsightPanel (styled analysis text block with icon)
- Build reusable chart wrapper components (Plotly/Recharts)
- Ensure responsive: sidebar → bottom nav on mobile
- Verify: `npm run build` passes, layout renders correctly at all breakpoints

### Task 1.3: Data Layer Setup
- Create structured CV data file (cv.ts) with all of Amirbek's info
- Create World Bank API client (worldbank-api.ts) with functions:
  - `fetchIndicator(country, indicator, startYear, endYear)`
  - `fetchMultiCountry(countries[], indicator, startYear, endYear)`
- Create budget model constants and multiplier functions
- Create agriculture dataset (curated CSV with regional data)
- Create financial inclusion dataset (Global Findex + modeled data)

**EXIT CRITERIA:** Project builds, layout renders with sidebar + topbar, all shared components exist, data layer is functional.

---

## Phase 2: Parallel Development (6 agents work simultaneously)

### IMPORTANT: All Phase 2 work starts ONLY after Phase 1 is complete.

---

### DEV TRACK A: Portfolio Pages
**Agent:** dev-portfolio
**Blocked by:** Phase 1

#### Task 2A.1: Home Page (`/`)
- Hero section: tagline, 2 CTA buttons (View Projects, Download CV)
- Animated metric counters section (4 counters with scroll-trigger animation)
- 3 experience highlight cards (TUNE, Ministry, AloqaBank) — each with impact metric
- Featured research horizontal scroll section (5 cards)
- Smooth scroll-reveal animations (framer-motion)

#### Task 2A.2: About Page (`/about`)
- Bio section with placeholder for professional photo
- Education timeline (2 entries with GPA highlights)
- Technical skills with visual bars (Python, STATA, R, BPMN, MS Office, Confluence, Notion)
- Language proficiency (Uzbek native, English C1, Russian B2)
- Certifications section

#### Task 2A.3: Experience Page (`/experience`)
- Vertical timeline with 4 entries:
  1. TUNE Consulting (June 2023 – present) — Business/Technical Analyst
  2. Ministry of Finance (Jan 2025 – May 2025) — Intern-manager
  3. AloqaBank (Sep 2023 – May 2024) — Credit Manager
  4. AloqaBank (June 2023 – Sep 2023) — Corporate Academy Manager
- Each entry: bold impact metrics, tags for skills used
- Placeholder for company logos

#### Task 2A.4: Research Page (`/research`)
- Card grid (5 research works)
- Each card: title, date, methodology tags, abstract
- Expand/collapse for full description
- Tags: ANOVA, Regression, VAR Analysis, Game Theory, SWOT, STATA

#### Task 2A.5: Contact Page (`/contact`)
- Contact info: email, LinkedIn, phone numbers
- Contact form (Formspree integration or simple mailto)
- Download CV button (PDF)
- LinkedIn profile link

**EXIT CRITERIA:** All 5 portfolio pages render correctly, navigation works, responsive on mobile.

---

### DEV TRACK B: Project #1 — Development Dashboard
**Agent:** dev-dashboard
**Blocked by:** Phase 1

#### Task 2B.1: Dashboard Controls & Layout
- Page header: title + description
- Country multi-select checkboxes: UZB (default), KAZ, KGZ, TJK, TKM
- Time range slider (2000–2024)
- Indicator dropdown with 8 options
- Layout: controls top, main chart center, mini-charts bottom

#### Task 2B.2: Main Interactive Chart
- Plotly.js line chart (multi-series for country comparison)
- Hover tooltips with exact values
- Toggle between line and bar chart
- Responsive sizing
- Loading state while fetching WDI API data

#### Task 2B.3: Data Integration & Insights
- Connect to World Bank WDI API (use lib/worldbank-api.ts)
- Fetch and cache indicator data
- 3 secondary mini-charts (Poverty Rate, FDI Inflows, Trade Openness)
- Auto-generated insight text based on current selection
- Fallback to embedded data if API is unavailable

**EXIT CRITERIA:** Dashboard loads real WDI data, all controls work, charts update reactively, insight panel generates relevant text.

---

### DEV TRACK C: Project #2 — Budget Simulator
**Agent:** dev-budget
**Blocked by:** Phase 1

#### Task 2C.1: Budget Allocation Interface
- 7 draggable sliders (Healthcare, Education, Agriculture, Infrastructure, Defense, Social Protection, Other)
- Sliders must always sum to 100% (auto-adjust logic)
- Total budget display: $24.3B baseline
- Visual percentage bars next to each slider
- Sector icons for each category

#### Task 2C.2: Economic Impact Model
- Implement multiplier model in TypeScript:
  - Education spending → literacy rate (+), long-term GDP (+, lagged)
  - Healthcare spending → life expectancy (+), HDI (+)
  - Social protection → Gini coefficient (−), poverty rate (−)
  - Infrastructure → short-term GDP (+)
  - Cross-effects: education + health → compounding HDI gains
- Output 5 indicators: HDI, Poverty Rate, Literacy, Life Expectancy, Gini
- Display as comparison table: "Your Allocation" vs "Uzbekistan Actual 2024"

#### Task 2C.3: Scenarios & Analysis
- 5 scenario presets: Uzbekistan Actual, South Korea 1980, Singapore Model, Nordic Model, Crisis Mode −20%
- Clicking a preset sets all sliders to that country's actual allocation
- Smart analysis panel: context-aware text that changes based on allocation patterns
- Warning messages for extreme allocations (e.g., healthcare < 10%)

**EXIT CRITERIA:** Sliders work with 100% constraint, model produces realistic outputs, presets load correctly, analysis text is contextually relevant.

---

### DEV TRACK D: Project #3 — Agriculture Analysis
**Agent:** dev-agriculture
**Blocked by:** Phase 1

#### Task 2D.1: Uzbekistan Choropleth Map
- SVG map of Uzbekistan's 14 regions using react-simple-maps
- Color-coded by selected metric (gradient: light → dark)
- Hover: region name + quick stat tooltip
- Click: opens region detail panel
- Legend bar at bottom

#### Task 2D.2: Controls & Region Detail
- Metric dropdown: Crop Yield, Irrigation Efficiency, Arable Land, Agricultural Employment
- Year comparison: select 2 years for before/after
- Crop toggle: Cotton, Wheat, Fruits/Vegetables
- Region detail panel: 4 metric bars + year-over-year change percentages
- Responsive: map stacks above detail on mobile

#### Task 2D.3: Reform Timeline & Insights
- Horizontal interactive timeline: 5 reform events (2017–2024)
- Click reform → map highlights most affected regions
- Policy insight panel with contextual analysis
- Data loaded from embedded CSV (curated agricultural data)

**EXIT CRITERIA:** Map renders all 14 regions, colors update by metric, region clicks work, timeline is interactive, insights display correctly.

---

### DEV TRACK E: Project #4 — Financial Inclusion
**Agent:** dev-financial
**Blocked by:** Phase 1

#### Task 2E.1: Inclusion Overview Section
- 4 horizontal benchmark bars: Bank Account, Credit Access, Mobile Money, Women's Access
- Each bar shows: Uzbekistan vs Central Asia vs World Average
- Animated fill on scroll

#### Task 2E.2: Intervention Simulator
- 4 toggle + slider controls:
  - Mobile banking expansion (coverage 40%–90%)
  - Microfinance scaling (200–800 branches)
  - Alternative credit scoring (on/off)
  - Financial literacy programs ($2M–$20M)
- Projection chart: Recharts line chart showing baseline vs intervention (2024–2032)
- Live updates as toggles/sliders change

#### Task 2E.3: Credit Scoring Demo
- Borrower profile form: Age, Monthly Income, Employment Type, Credit History
- Side-by-side score display: Traditional Score vs Enhanced Score
- Visual score bars with pass/fail threshold markers
- Explanation text: how alternative data changes the outcome

#### Task 2E.4: Gender Gap Analysis
- 3 mini-charts: Access Gap, Loan Gap, Digital Gap
- Male vs Female bars with percentage gap highlighted
- Brief analytical caption per chart

**EXIT CRITERIA:** All 4 sections render and are interactive, credit scoring demo produces different scores based on input, projection chart updates live.

---

## Phase 3: Review (Parallel — 2 reviewers work simultaneously)

### IMPORTANT: Phase 3 starts ONLY after ALL Phase 2 work is complete.

---

### REVIEW TRACK A: Economist Review
**Agent:** reviewer-economist
**Reviews:** All 4 interactive projects

#### Task 3A.1: Review Development Dashboard
- Are the WDI indicators correctly labeled and interpreted?
- Do the auto-generated insights make economic sense?
- Is the country comparison methodology sound?
- Are there any misleading visualizations or data representations?
- Does the narrative align with World Bank's analytical frameworks?
- Suggest specific text improvements for insight panels

#### Task 3A.2: Review Budget Simulator
- Are the multiplier relationships between sectors and outcomes realistic?
- Do the scenario presets use accurate historical allocations?
- Is the economic model defensible (even if simplified)?
- Are the outcome ranges plausible?
- Would a World Bank fiscal economist find anything obviously wrong?
- Check: does "Crisis Mode −20%" produce realistic crisis outcomes?

#### Task 3A.3: Review Agriculture Analysis
- Are regional agricultural statistics plausible for Uzbekistan?
- Is the reform timeline historically accurate?
- Do the crop yield ranges make sense?
- Is the irrigation efficiency metric reasonable?
- Does the policy insight text accurately connect reforms to outcomes?
- Are there any factual errors about Uzbekistan's agricultural sector?

#### Task 3A.4: Review Financial Inclusion
- Are the Global Findex benchmarks current and correct?
- Is the intervention model's impact projection plausible?
- Does the credit scoring demo produce realistic score differentials?
- Is the gender gap data representative?
- Would a WB financial inclusion specialist find credibility issues?
- Does the alternative credit scoring narrative align with current fintech discourse?

**DELIVERABLE:** For each project, provide:
1. List of factual/economic issues found (with severity: critical/medium/minor)
2. Specific text/number corrections
3. Suggestions for improving WB credibility
4. Overall credibility rating (1–5)

---

### REVIEW TRACK B: UX/Design Review
**Agent:** reviewer-ux
**Reviews:** Entire site

#### Task 3B.1: Review Visual Consistency
- Does the color palette apply consistently across all pages?
- Are fonts (Inter, Source Sans Pro) used correctly for hierarchy?
- Do cards, buttons, panels have consistent styling?
- Are hover/active states present and consistent?
- Does the sidebar look professional and uncluttered?

#### Task 3B.2: Review Responsive Design
- Test at 3 breakpoints: desktop (1440px), tablet (768px), mobile (375px)
- Does sidebar collapse properly to bottom nav on mobile?
- Do charts resize without breaking?
- Is the map usable on mobile (tap vs click)?
- Are sliders usable on touch devices?

#### Task 3B.3: Review Professional Impression
- Would a World Bank recruiter find this credible and professional?
- Are there any elements that look "student project" rather than "professional portfolio"?
- Is the information hierarchy clear (most important info seen first)?
- Do animations enhance or distract?
- Is the CV download prominent enough?

#### Task 3B.4: Review Accessibility & Performance
- Check color contrast (WCAG AA minimum)
- Are interactive elements keyboard-accessible?
- Do charts have alt text or aria labels?
- Page load performance (should be <3s on initial load)
- Image optimization

**DELIVERABLE:** For each area, provide:
1. Issues found (with severity and screenshot/location)
2. Specific CSS/component fixes needed
3. Overall professional quality rating (1–5)

---

## Phase 4: Polish & Deploy (Sequential)

### Task 4.1: Apply Review Fixes
- Address all critical and medium issues from both reviewers
- Priority: Economist fixes first (accuracy > aesthetics)
- Re-verify all interactive features after fixes

### Task 4.2: Final Content Pass
- Proofread all text for grammar (English C1 quality)
- Verify all links work
- Ensure CV PDF is downloadable
- Check Formspree contact form works

### Task 4.3: SEO & Meta
- Add meta tags (title, description, og:image)
- Create og:image (social sharing preview)
- Add structured data (JSON-LD for Person schema)
- Sitemap generation

### Task 4.4: Deploy
- Connect to Vercel
- Configure custom domain: akhrorov.uz
- Verify production build
- Test all interactive features on production
- Performance audit (Lighthouse)

---

## Dependency Graph

```
Phase 1 (Foundation)
    │
    ├──→ Phase 2A (Portfolio Pages)     ──┐
    ├──→ Phase 2B (Dev Dashboard)       ──┤
    ├──→ Phase 2C (Budget Simulator)    ──├──→ Phase 3A (Economist Review) ──┐
    ├──→ Phase 2D (Agriculture)         ──┤                                  ├──→ Phase 4 (Polish & Deploy)
    └──→ Phase 2E (Financial Inclusion) ──┴──→ Phase 3B (UX Review)      ──┘
```

## Key Constraints
- All Phase 2 agents must use the shared components from Phase 1 (do not create duplicate components)
- All chart components must use the wrappers from components/charts/
- All data fetching must go through lib/worldbank-api.ts or data/ files
- No agent should modify another agent's page files
- Reviewers produce reports; fix implementation happens in Phase 4
