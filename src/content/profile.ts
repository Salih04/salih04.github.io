/**
 * Everything the home page and the resume show. Keep it in step with the CV:
 * same titles, dates and numbers. Nothing here is invented or rounded up.
 */

export interface Job {
  role: string;
  org: string;
  period: string;
  context: string;
  tech: string[];
  points: string[];
}

export interface Stat {
  value: number;
  /** Shown after the number, e.g. "%" or "+". */
  suffix?: string;
  label: string;
}

export interface Project {
  id: string;
  kind: string;
  title: string;
  period: string;
  context: string;
  summary: string;
  points: string[];
  stats: Stat[];
  tech: string[];
  /** Public repository, if there is one. PIT-Kernel stays private until the paper is submitted. */
  link?: { label: string; href: string };
  note?: string;
}

export const intro =
  "I have done three backend and database internships and one in QA, most recently on the live services of Hunt: Showdown at Crytek, in Go. Before that I built an HR module and ETL jobs in C# and SQL Server at PKF. I care about numbers that add up: when an audit found look-ahead bias in my thesis, I withdrew the result and re-ran it.";

export const availability = {
  headline: "Open to a working-student job or a summer internship",
  lines: [
    "Up to 15 hours a week from mid-March 2027",
    "Full-time from June to mid-September 2027",
    "Swiss B permit (student)",
  ],
  focus: "Backend or data engineering · Python, SQL, PostgreSQL",
};

export const experience: Job[] = [
  {
    role: "Backend Engineering Intern",
    org: "Crytek",
    period: "05/2026 – 07/2026",
    context: "Istanbul office, with the backend team in Frankfurt. Hybrid, 32 hours a week. Live services of Hunt: Showdown.",
    tech: ["Go", "Perforce", "Swarm", "Jira"],
    points: [
      "Fixed a play-time counter in an internal developer tool that reset on every request. Merged with unit tests after review rounds with the Frankfurt team.",
      "Built step matching and progress tracking in Go for a configuration-driven in-game event with three event types.",
      "Added free-weekend telemetry for the team analysing Steam player data.",
    ],
  },
  {
    role: "Quality Assurance Intern",
    org: "Crytek",
    period: "02/2026 – 04/2026",
    context: "Istanbul, Turkey.",
    tech: ["Jira"],
    points: ["Tested 8 to 10 builds per sprint. Offered the backend engineering internship in March 2026, while still in QA."],
  },
  {
    role: "Software Developer Intern",
    org: "PKF Teknoloji",
    period: "09/2025 – 02/2026",
    context: "Istanbul, Turkey. Five days a week in my final year.",
    tech: ["C#", "SQL Server", "Python"],
    points: [
      "Built the HR module on my own, from SQL Server tables to screens and tests. Adding an employee now takes about 2 minutes instead of 20.",
      "Designed SQL Server tables adopted into the main database, and built pages, code and tests for ERP and CRM modules used by 200+ people.",
      "Helped build a reporting module that cut a week of manual work to 30 minutes.",
      "Built ETL jobs in C# for HR and compliance data that handle more than 1,000 transactions and files a day, with validation and audit logging.",
      "Wrote a Python QR code tool that executives used often. Trained two interns in database design, coding and client requirements.",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "BizMED Sinerji Bilişim",
    period: "07/2025 – 08/2025",
    context: "Istanbul, Turkey. Hospital software.",
    tech: ["Delphi", "Oracle PL/SQL"],
    points: [
      "Traced a slow patient history form (up to 10 seconds) to a full table scan. A new index, agreed with the database administrator, cut load time by over 80% in tests.",
      "Built a patient notes module for doctors and nurses, both database and screens.",
      "Rated 5 out of 5 in every category of the final evaluation.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "pit-kernel",
    kind: "MSc research",
    title: "PIT-Kernel",
    period: "10/2026 – present",
    context: "University of Basel, Applied Programming Projects. Sole author.",
    summary: "A point-in-time database for Borsa Istanbul that shows what was known on any past date.",
    points: [
      "Seminar paper graded 6.0/6.0, now being expanded into a research paper.",
      "Cross-checked daily closing prices from 2009 to 2022 against a second data provider. All but 8 matched.",
      "Found two trading sessions missing from the exchange's own files.",
      "Built a 39-table bitemporal PostgreSQL store that never overwrites earlier data.",
    ],
    stats: [
      { value: 469832, label: "prices cross-checked" },
      { value: 1550, label: "automated tests" },
      { value: 39, label: "tables, bitemporal" },
    ],
    tech: ["Python", "PostgreSQL"],
    note: "Code is private until the paper is submitted.",
  },
  {
    id: "financeiq",
    kind: "Bachelor thesis",
    title: "FinanceIQ",
    period: "09/2025 – 06/2026",
    context: "Bahçeşehir University, capstone project, grade A.",
    summary: "Machine learning on Borsa Istanbul stocks, and what happened when the result did not survive an audit.",
    points: [
      "Compared six models, from linear regression to gradient boosting, with walk-forward tests on 2023 to 2025, permutation tests and bootstrap confidence intervals.",
      "An AI-assisted audit after graduation found look-ahead bias: 31 of the 40 features used annual reports before they were published.",
      "Withdrew the first result and re-ran the study point-in-time. No reliable signal remained (information coefficient 0.031 instead of 0.150, p = 0.63).",
      "Added a publication date to every feature, so values used too early are now rejected. PIT-Kernel grew out of this work.",
    ],
    stats: [
      { value: 81, label: "companies" },
      { value: 403, label: "company-years" },
      { value: 6, label: "models compared" },
    ],
    tech: ["Python", "pandas", "scikit-learn"],
    link: { label: "financeiq-research-code", href: "https://github.com/Salih04/financeiq-research-code" },
  },
  {
    id: "sams",
    kind: "Team project · team of two",
    title: "SAMS",
    period: "06/2026 – present",
    context: "Deployed on Render and Neon, not yet in use.",
    summary: "A platform where AI agents write and review code, and a person approves it.",
    points: [
      "Designed WebSocket reconnection that replays missed events from Redis Streams.",
      "Temporal workflows keep the approval state when a worker restarts.",
      "Made concurrent approve and reject decisions race-safe: the first decision wins, enforced in PostgreSQL.",
    ],
    stats: [
      { value: 111, label: "of the 124 pull requests merged by the two of us are mine" },
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Temporal", "LangGraph", "React", "Docker"],
    link: { label: "sams-reliability-core", href: "https://github.com/Salih04/sams-reliability-core" },
  },
];

export const education = [
  {
    degree: "MSc in Data Science",
    school: "University of Basel",
    period: "09/2026 – 2028 (expected)",
    detail:
      "Applied Programming Projects (6.0/6.0), Applied Mathematics and Informatics in Drug Discovery (5.5/6.0), Foundations of Distributed Systems, Mathematics of Data Science, Univariate Time Series Analysis.",
  },
  {
    degree: "BSc in Software Engineering",
    school: "Bahçeşehir University, Istanbul",
    period: "10/2022 – 07/2026",
    detail:
      "Taught in English. Final grade 3.21/4.00. Bachelor thesis grade A. Grade A in Probability and Statistics, Introduction to Data Mining, and Advanced Programming with Python.",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "Go", "C#", "Delphi", "Java"] },
  { group: "Databases", items: ["PostgreSQL", "SQL Server", "Oracle", "Redis"] },
  { group: "Data", items: ["pandas", "scikit-learn", "Walk-forward testing", "Permutation tests"] },
  { group: "Tools", items: ["Git", "GitHub Actions", "Docker", "Temporal", "FastAPI"] },
];

export const languages = [
  { name: "Turkish", level: "Native" },
  { name: "English", level: "C1 · IELTS Academic 7.0" },
  { name: "German", level: "A1 · A2 course from March 2027" },
];

export const certificates = [
  { name: "Supervised Machine Learning", issuer: "Stanford University and DeepLearning.AI", date: "09/2024" },
  { name: "Mathematics for Machine Learning: Linear Algebra", issuer: "Imperial College London", date: "08/2024" },
  { name: "Machine Learning Introduction for Everyone", issuer: "IBM", date: "07/2024" },
  { name: "Requirements Engineering, three courses", issuer: "University of Colorado", date: "03/2024 – 05/2024" },
];

export const volunteering = [
  { role: "Board member, then volunteer", org: "TEMA student club, Bahçeşehir University", period: "2023 – 2026" },
  { role: "Volunteer buddy", org: "Best Buddies Turkey", period: "2019 – 2020" },
  { role: "Volunteer", org: "Umut Halkası PAYDA", period: "2019 – 2020" },
];
