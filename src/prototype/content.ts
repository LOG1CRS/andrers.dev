/**
 * Every visible string of the Opus prototype. Facts come only from docs/CREATIVE_BRIEF.md,
 * section 7. New wording is listed for approval in docs/DESIGN_OPUS.md.
 */
export const links = {
  email: "contact@andrers.dev",
  linkedin: "https://www.linkedin.com/in/andre-marco-rs",
  cv: "/andre-ruiz-cv.pdf",
};

export const nav = [
  { href: "#stance", label: "Stance" },
  { href: "#work", label: "Work" },
  { href: "#path", label: "Path" },
  { href: "#toolkit", label: "Toolkit" },
];

export const hero = {
  title: ["Where data becomes product,", "and product becomes impact."],
  intro:
    "I’m André Ruiz. I read a problem as a product person, solve it as an engineer, and stay until people use it.",
  role: "Senior Analytics Specialist at PiSA Farmacéutica",
};

export const becomes = [
  { word: "Data", text: "Data only creates value when people can trust it enough to make decisions." },
  {
    word: "Product",
    text: "Great products begin with understanding the problem, not rushing to build the solution.",
  },
  {
    word: "Impact",
    text: "The work is not finished when something ships. It is finished when something changes.",
  },
];

export const stance = {
  title: "Get close, or get it wrong.",
  lines: ["Live the process.", "Know the people.", "Understand the business."],
  end: "Anything less is half a product.",
};

export const work = {
  title: "Fourteen plants. One set of rules.",
  name: "Manufacturing Data Warehouse",
  place: "PiSA Farmacéutica",
  steps: [
    {
      label: "The problem",
      text: "Production and quality data from 14 plants had to be consolidated by hand.",
    },
    {
      label: "The decision",
      text: "Foundation first. One warehouse on BigQuery, with the same business rules for every plant, before any product on top of it.",
    },
    {
      label: "What changed",
      text: "Delivered in 8 months. Manual consolidation is gone, and this is what now stands on it.",
    },
  ],
  products: [
    {
      name: "Red Neuronal",
      figure: "300 users",
      text: "The official monthly metric central directors use to evaluate each of the 14 plants, made with Power BI. The name is Spanish for “neural network”, but it is a performance metric, not AI.",
    },
    {
      name: "Metrix",
      figure: "300 area analysts",
      text: "A suite of KPI dashboards in Power BI that replaced manual reports.",
    },
    {
      name: "DMX",
      figure: "1,000+ employees",
      text: "A progressive web app for tracking projects and activities.",
    },
  ],
  notes: [
    {
      label: "Why the foundation came first",
      text: "A dashboard is only as good as the agreement underneath it. With one set of rules, a number means the same in every plant, and each new product starts from there instead of from zero.",
    },
    {
      label: "My part",
      text: "Primary technical owner. I defined the approach and the architecture, coordinated the engineers and answered for it through adoption, working directly with central directors of Manufacturing and Quality, plant directors and area managers.",
    },
  ],
};

export const reuse = {
  title: "Solved once. Used again.",
  text: "Global Solution Finder is Genpact’s internal catalog of solutions already delivered. It lets teams take what worked for one client and use it with another.",
  figure: "Used by 2,000+ employees",
};

export const path = {
  title: "From building software to directing products.",
  roles: [
    {
      when: "Jun 2020 – Jun 2021",
      place: "Freelance",
      role: "Web Developer",
      text: "Landing pages, web APIs and workflow automation, from requirements to delivery.",
    },
    {
      when: "Jun 2021 – Jun 2022",
      place: "Genpact",
      role: "Web Developer",
      text: "Full stack applications for enterprise clients. Promoted to Senior in 12 months.",
    },
    {
      when: "Jun 2022 – Aug 2023",
      place: "Genpact",
      role: "Senior Web Developer",
      text: "Led projects for clients in banking, technology and supply chain.",
    },
    {
      when: "Sep 2023 – Present",
      place: "PiSA Farmacéutica",
      role: "Senior Analytics Specialist",
      text: "Technical owner of each solution for manufacturing and quality operations across 14 plants.",
    },
  ],
  next: { when: "Next", role: "Technical Product Management" },
};

export const toolkit = {
  title: "In plain light.",
  now: "Now: technical direction of digital products and data platforms at PiSA. I live in Guadalajara, Mexico, and I’m open to remote and hybrid work.",
  skills: [
    {
      name: "Decide what to build",
      items: "Product discovery, requirements, prioritization, prototyping in Figma",
    },
    {
      name: "Lead it to adoption",
      items: "Technical direction, stakeholder management, Agile Scrum, Lean Six Sigma",
    },
    {
      name: "Lay the data foundation",
      items: "BigQuery, Dataform, Datastream, SQL, data modeling, Power BI",
    },
    {
      name: "Design the system",
      items: "Google Cloud, solution architecture, event-driven systems, enterprise integrations",
    },
    { name: "Write the software", items: "TypeScript, React, Next.js, Node.js, Python, PostgreSQL" },
    { name: "Put AI to work", items: "LLM integration, MCP, agent workflows, Power Automate" },
  ],
  degree: {
    name: "B.S. Computer Graphics and Systems Engineering",
    place: "Universidad Panamericana, Guadalajara, 2017 – 2020",
  },
  certifications: [
    { name: "Analysis & Problem-Solving", place: "4PAR, 2024" },
    { name: "Agile Intermediate", place: "Genpact, 2023" },
    { name: "Lean Six Sigma Green Belt", place: "Genpact, 2022" },
    { name: "Lean & Data Lean", place: "Genpact, 2021" },
  ],
  languages: [
    { name: "Spanish", place: "Native" },
    { name: "English", place: "Professional" },
  ],
};

export const contact = {
  title: "Bring me a problem worth getting close to.",
};
