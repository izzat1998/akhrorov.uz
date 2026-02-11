export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
  gpa?: string;
  honors?: string;
  location: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  skills: string[];
}

export interface Research {
  title: string;
  date: string;
  abstract: string;
  methodology: string[];
  keyFindings: string[];
  policyImplication: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "technical" | "analytical" | "tools";
}

export interface Language {
  name: string;
  level: string;
  proficiency: number; // 0-100
  certification?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export const personalInfo = {
  name: "Amirbek Akhrorov",
  title: "Economist & Data Analyst",
  tagline: "Turning data into development impact across Central Asia",
  email: "akhrorovamirbek@gmail.com",
  linkedin: "https://www.linkedin.com/in/akhrorovamirbek",
  location: "Tashkent, Uzbekistan",
  phone: "+998 99 744 70 57",
  website: "akhrorov.uz",
};

export const education: Education[] = [
  {
    institution: "New Uzbekistan University",
    degree: "Master",
    field: "Economics and Data Science",
    period: "Sep 2025 – June 2027",
    gpa: "A / 92.2/100",
    honors: "Major subjects A+ / 98.5/100",
    location: "Tashkent, Uzbekistan",
  },
  {
    institution: "Tashkent State University of Economics",
    degree: "Bachelor",
    field: "Finance and Financial Technologies",
    period: "Sep 2021 – June 2025",
    gpa: "4.93/5.0",
    honors: "Major subjects 5/5",
    location: "Tashkent, Uzbekistan",
  },
];

export const experience: Experience[] = [
  {
    company: "TUNE Consulting",
    role: "Business/Technical Analyst",
    period: "June 2023 – Present",
    location: "Tashkent, Uzbekistan",
    type: "Full-time",
    highlights: [
      "Built a developer time-tracking workflow, turning daily logs into actionable reports and reducing client reporting time by 80%",
      "Delivered BPMN-based process sequence models as project passports for the CLICK client, doubling customer satisfaction at handover",
      "Coordinated task assignment for programmers/developers, enabling automation of credit processing workflows for major clients including KAPITAL bank, APEX bank, ISHONCH SAVDO organization and TAYANCH microfinance organization",
    ],
    skills: ["BPMN 2.0", "Sequence Modelling", "Confluence", "Notion", "Task Coordination"],
  },
  {
    company: "Ministry of Finance and Economy",
    role: "Intern-Manager, Financing Agriculture Developments",
    period: "January 2025 – May 2025",
    location: "Tashkent, Uzbekistan",
    type: "Contract",
    highlights: [
      "Implemented SWOT analysis for important decrees of Cabinet of Ministry to increase work efficiency",
      "Made situational analysis of the agriculture and irrigation sector performance of regions with exact numbers and ratios",
      "Reporting on analytics of Castalia, CAMCE Corp., Tadweer Group and data collection",
    ],
    skills: ["SWOT Analysis", "Data Collection", "Situational Analysis", "Reporting"],
  },
  {
    company: "AloqaBank",
    role: "State Credit Manager for Individuals",
    period: "September 2023 – May 2024",
    location: "Tashkent, Uzbekistan",
    type: "Part-time",
    highlights: [
      "Increased bank's credit portfolio with 3 new types of credit products and prepared daily reports about them",
      "Created a BPMN-model of online Auto-Credit in the Zoomrad app for programmers/developers",
      "Improved bank's creditworthiness (scoring) calculations and regularly checked tasks assigned to programmers/developers",
    ],
    skills: ["Credit Analysis", "BPMN Modelling", "Scoring", "Reporting"],
  },
  {
    company: "AloqaBank",
    role: "Corporate Academy Manager",
    period: "June 2023 – September 2023",
    location: "Tashkent, Uzbekistan",
    type: "Contract",
    highlights: [
      "Resolved customer problems and reduced monthly complaints by approximately 10%",
      "Greeted approximately 300 incoming visitors daily and reduced waiting times by implementing a more efficient check-in process",
      "Increased number of foreign accounts in debit cards department to almost 5% by providing information to international clients",
    ],
    skills: ["Customer Service", "Process Improvement", "Client Relations"],
  },
];

export const research: Research[] = [
  {
    title: "Effective Use of State Budget Funds in Times of Economic Crises",
    date: "June 2025",
    abstract:
      "Graduation work analyzing budget efficiency during economic downturns, drawing on the experiences of developed countries and proposing practical measures to prevent and mitigate probable economic crises in Uzbekistan.",
    methodology: ["ANOVA", "Regression Analysis", "Correlation Analysis", "STATA"],
    keyFindings: [
      "Statistical analysis reveals key fiscal levers that protect development outcomes during downturns",
      "Social protection spending has the highest crisis-mitigation multiplier",
      "Developed country experiences provide transferable crisis-response frameworks",
    ],
    policyImplication:
      "Governments in transition economies should build fiscal buffers and prioritize social protection spending during crises to protect development gains — applicable to World Bank fiscal advisory in Central Asia.",
  },
  {
    title: "Real Estate Market Dynamics in Uzbekistan",
    date: "April 2024",
    abstract:
      "Research project assessing factors influencing the real estate market in Uzbekistan, including urban development policies, investment trends, and economic growth drivers that shape housing and commercial property dynamics.",
    methodology: ["Market Analysis", "Trend Assessment", "Statistical Analysis"],
    keyFindings: [
      "Urban development policies are the primary driver of regional real estate price variation",
      "Investment trends correlate strongly with economic growth indicators",
      "Policy interventions in housing finance could improve affordability",
    ],
    policyImplication:
      "Coordinated urban development and housing finance policies are needed to ensure real estate market growth benefits broad segments of the population.",
  },
  {
    title: "The Relationship Between Economic Development and Selected Macro-Economic Indicators of the United States of America",
    date: "July 2023",
    abstract:
      "Explored the correlation among macro-economic indicators and calculated regression coefficients for overall summary. Used VAR analysis for forecasting the next 10 years of change using 30 years of historical US macro-economic data.",
    methodology: ["VAR Analysis", "Regression Analysis", "Forecasting", "Correlation Analysis"],
    keyFindings: [
      "Strong correlations identified between key US macro-economic indicators over 30-year period",
      "VAR model provides reliable 10-year forecasts of economic development trajectories",
      "Regression coefficients reveal relative importance of each macro-economic indicator",
    ],
    policyImplication:
      "Long-run macro-economic forecasting using VAR methodology can inform fiscal planning in both developed and developing economies.",
  },
  {
    title: "The Role of Business Mathematics in the Development Strategy of New Uzbekistan",
    date: "May 2023",
    abstract:
      "Research project examining the crediting system of banks in Uzbekistan and proposing improvements through the application of game theory to optimize lending strategies and bank competition.",
    methodology: ["Game Theory", "Mathematical Modeling", "Banking Analysis"],
    keyFindings: [
      "Game theory applications can optimize bank lending strategies in Uzbekistan",
      "Current crediting system has inefficiencies addressable through mathematical modeling",
      "Competitive dynamics between banks influence credit availability for borrowers",
    ],
    policyImplication:
      "Applying game-theoretic models to banking regulation could improve credit market efficiency and expand access to financial services in Uzbekistan.",
  },
  {
    title: "Organization of New Types of Services to Improve the Effectiveness of the Implementation of the Digital Economy",
    date: "June 2023",
    abstract:
      "Article-thesis exploring the pathways of digitalization and digitization in the financial sectors of Uzbekistan, examining how new service types can accelerate the transition to a digital economy.",
    methodology: ["Qualitative Analysis", "Policy Review", "Benchmarking"],
    keyFindings: [
      "Digitalization of financial services is critical for Uzbekistan's economic modernization",
      "New service types can bridge the gap between traditional and digital financial systems",
      "International best practices offer transferable frameworks for digital economy implementation",
    ],
    policyImplication:
      "A phased approach to financial digitalization, incorporating new service types alongside existing infrastructure, will accelerate Uzbekistan's digital economy transition.",
  },
];

export const skills: Skill[] = [
  { name: "Python", level: 85, category: "technical" },
  { name: "STATA", level: 90, category: "technical" },
  { name: "R-Studio", level: 70, category: "technical" },
  { name: "Microsoft Office Package", level: 95, category: "technical" },
  { name: "BPMN & Sequence Modelling", level: 90, category: "tools" },
  { name: "Confluence", level: 85, category: "tools" },
  { name: "Notion", level: 80, category: "tools" },
];

export const languages: Language[] = [
  { name: "Uzbek", level: "Native", proficiency: 100 },
  { name: "English", level: "C1 Advanced", proficiency: 85, certification: "IELTS 7.0" },
  { name: "Russian", level: "B2 Upper-Intermediate", proficiency: 70 },
];

export const certifications: Certification[] = [
  {
    name: "ACCA F3 and F7 Accounting Courses",
    issuer: "Association of Chartered Certified Accountants",
    year: "Sep – Nov 2022",
  },
  {
    name: "Microsoft Office Excel Course",
    issuer: "Microsoft",
    year: "Sep – Nov 2022",
  },
  {
    name: "Certificate for Research Project",
    issuer: "Academic Institution",
    year: "July 2023",
  },
];

export const metrics = {
  researchPapers: 5,
  sectorExperience: 4,
  gpa: 4.93,
  ielts: 7,
};
