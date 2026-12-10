export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  url: string;
  kind: "Client project";
  /**
   * Optional screenshot saved in /public/projects (e.g. "/projects/modernloans.webp").
   * When empty, a live screenshot of `url` is loaded in the visitor's browser.
   */
  image?: string;
  /** Accent hue used for the placeholder while the live screenshot loads. */
  hue: number;
};

export const projects: Project[] = [
  {
    slug: "modernloans",
    name: "ModernLoans.com",
    category: "Web Development / Mortgage Technology",
    description: "Mortgage-focused digital experience and conversion-oriented web development.",
    tech: ["Responsive UI", "Lead capture", "Mortgage"],
    url: "https://modernloans.com/",
    kind: "Client project",
    hue: 20,
  },
  {
    slug: "structured-lending-co",
    name: "Structured Lending Co.",
    category: "Web Development",
    description: "Custom lending-industry web experience and responsive digital solutions.",
    tech: ["Responsive UI", "Custom theme", "Lending"],
    url: "https://structuredlendingco.com/",
    kind: "Client project",
    hue: 210,
  },
  {
    slug: "homes-with-ali",
    name: "Homes With Ali",
    category: "Real Estate / Web Experience",
    description: "Real estate digital presence with a user-focused website experience.",
    tech: ["PHP", "MySQL", "Lead dashboard"],
    url: "https://homeswithali.ca/",
    kind: "Client project",
    hue: 160,
  },
  {
    slug: "shant-banosian",
    name: "Shant Banosian",
    category: "WordPress Development",
    description: "Customized mortgage-industry web development and digital experiences.",
    tech: ["WordPress", "Custom theme", "Mortgage"],
    url: "https://shantbanosian.com/",
    kind: "Client project",
    hue: 35,
  },
  {
    slug: "crush-theme",
    name: "Crush Theme",
    category: "Mortgage Website Theme",
    description: "A mortgage website theme, live in production for a loan officer.",
    tech: ["Theme development", "Responsive UI", "Mortgage"],
    url: "https://mortgagemanfro.com/",
    kind: "Client project",
    hue: 345,
  },
  {
    slug: "excellence-theme",
    name: "Excellence Theme",
    category: "Mortgage Website Theme",
    description: "A mortgage lender website theme, live in production.",
    tech: ["Theme development", "Responsive UI", "Mortgage"],
    url: "https://laderalending.com/",
    kind: "Client project",
    hue: 45,
  },
];

export const stats = [
  { value: 7, suffix: "+", label: "Years in technology and SaaS" },
  { value: 3000, suffix: "+", label: "Clients and users supported" },
  { value: 20, suffix: "", label: "Team members led" },
  { value: 50, to: 80, suffix: "", label: "Daily support requests handled by the team" },
];

export const expertise = [
  {
    title: "Software Engineering",
    items: ["PHP", "JavaScript", "TypeScript", "React", "Node.js", "MySQL", "Laravel"],
    art: "code",
  },
  {
    title: "Web Development",
    items: ["WordPress", "Custom themes", "Plugins", "ACF", "HTML", "CSS", "jQuery", "Responsive development"],
    art: "layout",
  },
  {
    title: "AI & Automation",
    items: ["AI agents", "RAG", "LLM integrations", "Intelligent workflows", "Automation"],
    art: "ai",
  },
  {
    title: "Technical Leadership",
    items: ["Team management", "Mentoring", "Technical escalations", "Support operations", "Process improvement"],
    art: "team",
  },
  {
    title: "API & System Integrations",
    items: ["REST APIs", "CRM integrations", "Webhooks", "Third-party integrations", "Databases"],
    art: "api",
  },
  {
    title: "Technical SEO / AEO / GEO",
    items: ["Technical SEO", "Structured data", "Website auditing", "Analytics", "AEO", "Generative engine optimization"],
    art: "seo",
  },
] as const;

export type ExpertiseArt = (typeof expertise)[number]["art"];

export const timeline = [
  {
    when: "2016",
    title: "Early technical experience",
    org: "",
    body: "Started working with web technologies, development, and digital solutions.",
    points: [] as string[],
  },
  {
    when: "Nov 2019",
    title: "Joined LeadPops in Technical Support",
    org: "rebel iQ (formerly LeadPops) · US-based SaaS",
    body: "Started on the front line: answering client tickets, learning the platform inside out, and fixing issues where they actually happened.",
    points: [],
  },
  {
    when: "Within year one",
    title: "Promoted to Technical Support Team Lead",
    org: "rebel iQ (formerly LeadPops)",
    body: "Promoted to lead the team in under a year, ahead of more senior colleagues, by owning the hardest escalations and turning recurring issues into lasting fixes.",
    points: [],
  },
  {
    when: "2019 – Present",
    title: "Technical Support Team Lead / Software Engineer",
    org: "rebel iQ (formerly LeadPops)",
    current: true,
    body: "Working with a US-based SaaS technology company, contributing across technical support, software development, customer experience, and team leadership.",
    points: [
      "Lead and mentor a team of approximately 20 members.",
      "Support a platform serving thousands of clients and users.",
      "Manage complex technical escalations.",
      "Work with PHP, WordPress, JavaScript, APIs and integrations.",
      "Work with Jira, Confluence, Zendesk and HubSpot.",
      "Improved technical documentation and internal support processes.",
      "Handle Tier 1, Tier 2 and Tier 3 support responsibilities.",
    ],
  },
  {
    when: "Alongside",
    title: "Building what's next",
    org: "Personal projects",
    body: "Exploring software engineering, AI, automation, and modern technology while building independent products and expanding my technical expertise.",
    points: [],
  },
];

export const beyond = [
  {
    title: "AI & Intelligent Systems",
    body: "Exploring AI agents, RAG architectures, LLM integrations and intelligent automation.",
    art: "network",
  },
  {
    title: "Open Source & Architecture",
    body: "Interested in scalable architecture, open-source technologies, Rust, and provider-independent systems.",
    art: "blocks",
  },
  {
    title: "Continuous Learning",
    body: "Cybersecurity, cloud architecture, artificial intelligence, and modern engineering.",
    art: "orbit",
  },
] as const;

export const certs = {
  earned: ["CEH", "Cisco CCST", "IBM Cybersecurity Fundamentals"],
  inProgress: ["CompTIA Security+", "AWS Cloud Practitioner"],
};
