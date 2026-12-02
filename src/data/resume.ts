// The one source for the resume page, the PDF and /resume.json, in the JSON
// Resume schema (https://jsonresume.org/schema). Titles, employers and dates
// are the confirmed facts from section 7.5 of the plan. The descriptions are
// condensed from Michael's LinkedIn entries (read 2026-12-02) at his request,
// rewritten in the site's voice; he edits them from here.

export type ResumeWork = {
  name: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  summary: string;
  highlights: string[];
  url?: string;
};

export type ResumeProject = {
  name: string;
  url?: string;
  description: string;
  roles: string[];
};

export const resume = {
  $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
  basics: {
    name: "Michael Walsh",
    label: "Full-Stack Developer and Automation / AI Specialist",
    image: "https://mjwalsh.net/img/michael-walsh.jpg",
    email: "me@mjwalsh.net",
    url: "https://mjwalsh.net",
    summary:
      "I've built software for twenty years, starting as a freelancer at 14. Since then I've solved the hosting problems nobody else could at Hostgator, written the internal systems three hosting companies ran on, founded a hosting company and run it for seven years until I sold it, and led technology at two companies as Director of Technology. In 2022 a brain tumor took most of my sight. I spent two years relearning my trade with a screen reader, then went back to full-stack work and built AI and automation systems for a marketing agency. In 2026 I launched FF Beacon on my own time, and it drew more than 100,000 Google impressions in its first 90 days. I can run the servers, write the application, get it found in search and automate the busywork around it, and I have done each of those for a living.",
    location: { city: "Fort Wayne", region: "Indiana", countryCode: "US" },
    profiles: [
      {
        network: "LinkedIn",
        username: "michaeljameswalsh",
        url: "https://www.linkedin.com/in/michaeljameswalsh",
      },
      { network: "GitHub", username: "mjwalsh1988", url: "https://github.com/mjwalsh1988" },
    ],
  },
  openTo: ["engineering", "development", "AI implementation and automation", "marketing", "SEO"],
  work: [
    {
      name: "JWeis Marketing",
      position: "Full-Stack Developer and Automation / AI Specialist",
      location: "Remote",
      startDate: "2024-10",
      endDate: "2026-12",
      summary:
        "Led technology for a growing marketing agency, with most of my time on AI and automation. Built full-stack applications in React, Next.js, Supabase and Convex, and put AI to work inside them for copywriting, data analysis, customer support and internal tasks. Ran SEO for the agency's own sites and its clients' sites, and kept the hosting secure and fast.",
      highlights: [
        "Trained and tuned custom language models on agency and client data, from building the datasets through deployment.",
        "Took AI-assisted products from a first version to launch.",
      ],
      url: "https://jweis.com",
    },
    {
      name: "Career break",
      position: "Recovery and relearning how to live blind",
      startDate: "2022-10",
      endDate: "2024-10",
      summary:
        "In 2022 I started having vision problems. That October doctors found a brain tumor, and I had a craniotomy to remove it. I lost most of my sight to the tumor and the surgery. I took two years to recover and to relearn my work with accessibility tools.",
      highlights: [],
    },
    {
      name: "BigScoots",
      position: "Support Engineer",
      location: "Remote",
      startDate: "2022-01",
      endDate: "2023-04",
      summary:
        "Handled high-level support for hosting clients: server, DNS, email and CMS problems. Worked with the infrastructure team to provision and configure servers. Designed and built internal tools and customer-facing pages, and worked with leadership on how the company delivered support.",
      highlights: [],
    },
    {
      name: "Hoststing LLC",
      position: "Chief Executive Officer and founder",
      location: "Houston, Texas",
      startDate: "2015-02",
      endDate: "2022-04",
      summary:
        "Founded a Linux web hosting company and ran every part of it for seven years: operations, product, infrastructure and the brand. Built hosting environments for small and mid-sized businesses, and the automation behind them. Managed a global team of developers and support engineers who kept it running around the clock. Sold it in a private sale to GlowHost in 2022, together with its sister company.",
      highlights: ["More than 100 clients at its peak."],
    },
    {
      name: "JWeis Marketing",
      position: "Director of Technology",
      location: "Sugar Land, Texas",
      startDate: "2020-08",
      endDate: "2022-01",
      summary:
        "Led technology for a marketing agency: the internal systems, the client platforms and the servers under them. Ran SEO across the agency's web properties. Built landing pages and conversion funnels and tuned them for load speed and analytics tracking. Backed campaigns with automation tools and analytics dashboards.",
      highlights: [],
      url: "https://jweis.com",
    },
    {
      name: "Marie Forleo International",
      position: "Full Stack Developer",
      location: "Remote",
      startDate: "2019-08",
      endDate: "2020-03",
      summary:
        "Built and maintained full-stack features on a headless WordPress backend with Vue.js and Nuxt.js on the front end. Built and ran a proprietary learning management system that carried high-traffic courses and live virtual events. Worked on a fully remote team and fixed production problems as they happened.",
      highlights: [],
    },
    {
      name: "Supplement Technologies",
      position: "Director of Technology",
      location: "Houston, Texas",
      startDate: "2015-08",
      endDate: "2019-08",
      summary:
        "Ran SEO across the company's network of websites. Set up and monitored a distributed server infrastructure and kept it secure and online. Led development of high-traffic web platforms, including in-house systems that handled large volumes of ecommerce transactions and API requests. Also ran internal IT: on-premise servers, workstations, patching and the office network.",
      highlights: [],
    },
    {
      name: "Kualo",
      position: "Systems Engineer and Developer",
      location: "Remote",
      startDate: "2014-05",
      endDate: "2015-08",
      summary:
        "Provisioned and maintained high-performance Linux servers with custom configurations for hosting customers. Wrote internal tools and automation scripts that cut manual work. Worked with the development and support teams to find recurring problems and fix them at the source, and handled advanced customer issues.",
      highlights: [],
    },
    {
      name: "A Small Orange",
      position: "Technical Support",
      location: "Remote",
      startDate: "2013-12",
      endDate: "2014-04",
      summary:
        "Monitored and troubleshot a large fleet of production servers. Resolved advanced tickets on server performance, DNS, Apache, MySQL and Exim mail delivery, and supported WordPress, Joomla and other CMS platforms.",
      highlights: [],
    },
    {
      name: "Arvixe.com",
      position: "Systems Developer",
      location: "Remote",
      startDate: "2013-01",
      endDate: "2013-11",
      summary:
        "Designed and built the internal systems for billing, employee management, HR and server automation. Most of the work was backend code and API integrations that removed repetitive manual tasks.",
      highlights: [],
    },
    {
      name: "OEGLLC",
      position: "Lead Developer",
      location: "Houston, Texas",
      startDate: "2012-10",
      endDate: "2013-02",
      summary:
        "Primary designer and full-stack developer on every client project. Designed the interfaces, built responsive front ends and wrote the back ends behind them. Worked directly with clients to turn what the business needed into working software, often on tight timelines.",
      highlights: [],
    },
    {
      name: "Hostgator.com",
      position: "Systems Developer",
      location: "Houston, Texas",
      startDate: "2011-02",
      endDate: "2012-10",
      summary:
        "Built internal systems from scratch for employee management, billing and support. Worked with the support, HR and technical departments so each tool fit how its team worked, and cut manual work across the company.",
      highlights: [],
    },
    {
      name: "Hostgator.com",
      position: "Level 3 Technical Support",
      location: "Houston, Texas",
      startDate: "2009-08",
      endDate: "2011-02",
      summary:
        "Handled the hosting problems that lower support tiers escalated: server performance, outages and custom server configurations. Found root causes, mentored junior support staff and documented troubleshooting procedures.",
      highlights: [],
    },
    {
      name: "Freelance development",
      position: "Developer",
      startDate: "2002",
      endDate: "2009-08",
      summary:
        "Paid development work for clients from the age of 14, and alongside my first full-time jobs.",
      highlights: [],
    },
  ] satisfies ResumeWork[],
  education: [
    {
      institution: "Woodstock High School",
      studyType: "High school diploma",
      startDate: "2003",
      endDate: "2007",
    },
  ],
  skills: [
    {
      name: "Full-stack development",
      keywords: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Astro",
        "Vue.js",
        "Nuxt.js",
        "PHP",
        "WordPress",
        "Supabase",
        "Convex",
        "Tailwind CSS",
        "API development",
        "Database design",
      ],
    },
    {
      name: "Automation and AI",
      keywords: [
        "Claude Code",
        "AI implementation",
        "Language model fine-tuning",
        "Workflow automation",
        "API integrations",
        "AI-assisted product development",
      ],
    },
    {
      name: "Hosting and Linux",
      keywords: [
        "Linux server administration",
        "CentOS",
        "Apache",
        "Nginx",
        "MySQL",
        "Exim",
        "DNS",
        "Bash",
        "Vercel",
        "Server security and monitoring",
      ],
    },
    {
      name: "SEO and marketing technology",
      keywords: [
        "Technical SEO",
        "Ecommerce SEO",
        "Google Search Console",
        "Google Analytics 4",
        "Landing pages and conversion funnels",
        "Analytics dashboards",
      ],
    },
    {
      name: "Accessibility",
      keywords: [
        "Accessible front-end development",
        "Screen reader testing with NVDA",
        "Keyboard accessibility",
        "Automated accessibility testing with axe and Playwright",
      ],
    },
    {
      name: "Leadership",
      keywords: [
        "Director of Technology, twice",
        "Company founder",
        "Remote and global teams",
        "Technical support at every level",
      ],
    },
  ],
  projects: [
    {
      name: "FF Beacon",
      url: "https://ffbeacon.com",
      description:
        "A free fantasy football site built accessibility-first, with a Discord community at its center. More than 100,000 organic Google impressions and 2,000 leagues synced in its first 90 days.",
      roles: ["Founder", "Designer", "Developer"],
    },
    {
      name: "Gridiron Sites",
      url: "https://gridironsites.com",
      description:
        "Custom websites for fantasy football creators, leagues and communities: player values, trade calculators, Sleeper league tools, memberships and Discord integrations. Two full platforms built, hosted and live.",
      roles: ["Founder", "Developer"],
    },
    {
      name: "Dynasty Price Check",
      url: "https://dynastypricecheck.com",
      description:
        "A dynasty fantasy football hub I designed, built and help run with a creator. It prices every player like a stock, reads any Sleeper league and runs a Discord community of more than 3,000 members.",
      roles: ["Developer", "Brand and design", "Community"],
    },
    {
      name: "mjwalsh.net",
      url: "https://mjwalsh.net",
      description:
        "This site. Built in Astro with a screen reader and Claude Code, with automated accessibility tests on every page.",
      roles: ["Designer", "Developer", "Writer"],
    },
    {
      name: "Hoststing",
      description:
        "A full-service hosting company: web, email, dedicated and VPS hosting, domains and SSL certificates. Founded in 2015 and sold to GlowHost in 2022.",
      roles: ["Founder", "2015 to 2022"],
    },
    {
      name: "cutalltheshit.com",
      description:
        "Hoststing's sister company under the same LLC, sold with it to GlowHost in 2022.",
      roles: ["Founder", "Sold 2022"],
    },
  ] satisfies ResumeProject[],
  meta: {
    canonical: "https://mjwalsh.net/resume.json",
    version: "v1.0.0",
    lastModified: "2026-12-02",
  },
};

export type Resume = typeof resume;

/** "2024-10" to "October 2024"; a bare year stays a year; a placeholder stays as written. */
export function formatResumeDate(value: string | undefined): string {
  if (!value) return "present";
  if (value.startsWith("[MICHAEL")) return value;
  const [year, month] = value.split("-");
  if (!month) return year ?? value;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, 1));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
