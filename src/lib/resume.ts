/**
 * Resume content — the /resume page and the downloadable PDF are both built from this file.
 * Edit here, then regenerate the PDF (see README → "Resume").
 */
export const resume = {
  headline: "Software Engineer & Technical Support Team Lead",
  summary:
    "Software engineer and technical support leader with 8+ years building web applications and SaaS platforms. " +
    "At rebel iQ (formerly LeadPops) I joined in technical support and was promoted to Team Lead within my first year. " +
    "I now lead the support team for a B2B lead-generation platform serving 3,000+ clients while still shipping code. " +
    "I combine hands-on full-stack engineering with incident management, clear client communication and process improvement.",

  highlights: [
    { value: "3,000+", label: "Client environments supported" },
    { value: "~20", label: "Team members led" },
    { value: "40%", label: "Fewer deployment errors" },
    { value: "25%", label: "Faster page loads" },
  ],

  experience: [
    {
      role: "Software Engineer & Technical Support Team Lead",
      company: "rebel iQ (formerly LeadPops)",
      meta: "B2B SaaS lead generation · Remote (San Diego, CA)",
      dates: "Nov 2019 – Present",
      bullets: [
        "Joined in technical support and was promoted to Technical Support Team Lead within the first year, ahead of more senior colleagues.",
        "Lead and mentor a support team of approximately 20, handling Tier 1–3 tickets and escalations for 3,000+ client environments with ServiceNow, Zendesk and Jira.",
        "Own complex technical escalations and incident response, working with engineering on root-cause analysis, fixes and post-release checks.",
        "Built a real estate and mortgage lead management platform in React and TypeScript used by 2,000+ users, improving performance and adoption by 40%.",
        "Reduced deployment errors by 40% through CI/CD pipelines with deployment validation (GitHub Actions, Bitbucket).",
        "Cut support response times by 40% with an AI chatbot, and improved client landing-page load speed by 25%.",
        "Wrote the internal knowledge base and Confluence runbooks, and configured and integrated Encompass® for mortgage clients.",
      ],
    },
    {
      role: "Full Stack Developer (Part-time)",
      company: "Capps Solution",
      meta: "Remote (Bahrain)",
      dates: "Aug 2016 – Sep 2024",
      bullets: [
        "Built and maintained client websites and web applications end to end, from front-end interfaces to MySQL databases.",
        "Developed custom WordPress themes and plugins, and delivered features and bug fixes in an existing C#/.NET codebase.",
      ],
    },
  ],

  projects: [
    {
      name: "Multi-tenant landing page platform",
      detail: "Node.js, Express, MySQL · 8 templates for mortgage and real estate brands with a shared admin, SEO schema and lead forms.",
    },
    {
      name: "PageClone Pro",
      detail: "My own SaaS in development: a landing-page and lead-form builder with a drag-and-drop form editor.",
    },
    {
      name: "Live client sites",
      detail: "homeswithali.ca · modernloans.com · structuredlendingco.com · shantbanosian.com · mortgagemanfro.com · laderalending.com",
    },
  ],

  skills: [
    { group: "Engineering", items: ["JavaScript", "TypeScript", "React", "Node.js", "Express", "PHP", "Laravel", "MySQL", "REST APIs", "Webhooks"] },
    { group: "Web", items: ["WordPress", "Custom themes & plugins", "ACF", "HTML", "CSS", "jQuery", "Technical SEO", "Structured data"] },
    { group: "Support & ops", items: ["Incident management", "Escalations & RCA", "SLA management", "ServiceNow", "Zendesk", "Jira", "Confluence", "HubSpot", "CI/CD"] },
    { group: "Mortgage tech", items: ["Encompass® configuration", "Lead capture & forms", "CRM integrations"] },
    { group: "AI", items: ["LLM integrations", "AI agents & RAG", "GitHub Copilot", "Claude Code"] },
  ],

  certifications: [
    { name: "Certified Ethical Hacker (CEH)", by: "EC-Council" },
    { name: "Cisco Certified Support Technician (CCST)", by: "Cisco" },
    { name: "Junior Cybersecurity Analyst", by: "Cisco" },
    { name: "Cybersecurity Fundamentals", by: "IBM" },
    { name: "CompTIA Security+", by: "In progress", pending: true },
    { name: "AWS Cloud Practitioner", by: "In progress", pending: true },
  ],

  education: [
    { name: "B.Sc. Computer Science", by: "Virtual University of Pakistan" },
    { name: "Cybersecurity Management Certificate", by: "University of Toronto · In progress" },
  ],

  languages: ["English (fluent)", "Urdu", "Punjabi", "Hindi"],
};
