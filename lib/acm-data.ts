export interface NavLink {
  label: string;
  href: string;
}

export interface PurposePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  metricTag: string;
  visualType: "learn" | "build" | "connect" | "lead";
}

export type TeamWing = "executive" | "non-tech" | "tech";
export type TeamTier = "President" | "Executive Council" | "Director" | "Head";

export interface TeamMember {
  id: string;
  precedence: number;
  order: string;
  title: string;
  shortTitle: string;
  name: string;
  portraitUrl: string;
  tier: TeamTier;
  rank: number;
  wing: TeamWing;
  wingLabel: string;
  department: string | null;
  description: string;
  duties: string[];
  reportsTo: string | null;
  directReports: string[];
  instagramUrl: string | null;
  instagramHandle: string | null;
  instagramPostUrl: string | null;
}

export interface DepartmentHeadSlot {
  id: string;
  name: string;
  role: string;
  portraitUrl: string;
}

export interface DepartmentItem {
  id: string;
  code: string;
  wing: TeamWing;
  name: string;
  shortLabel: string;
  description: string;
  leadName: string;
  leadTitle: string;
  leadPortraitUrl: string;
  visualTheme:
    | "architecture"
    | "neural"
    | "stage"
    | "geometry"
    | "signals"
    | "editorial"
    | "lattice"
    | "constellation";
  members: DepartmentHeadSlot[];
}

export interface ActivityCategory {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  environmentLabel: string;
  accentCoordinate: string;
  imageUrl: string | null;
}

export interface GalleryMoment {
  id: string;
  category: string;
  title: string;
  caption: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  layoutVariant: "wide" | "tall" | "feature" | "compact";
  imageUrl: string | null;
}

export interface JourneyMilestone {
  id: string;
  yearOrDate: string;
  title: string;
  description: string;
  tag: string;
  photoUrl: string | null;
  photoLabel: string;
}

export interface ImpactStat {
  id: string;
  /** Set a real verified number (e.g. 240) to enable scroll counter animation. Keep null until verified. */
  value: number | null;
  suffix?: string;
  placeholder: string;
  label: string;
}

const TEAM_BASE = "";

export const SITE_CONFIG = {
  shortName: "ACM UET NC",
  fullName: "Association for Computing Machinery",
  campusLine: "UET LAHORE — NEW CAMPUS",
  departmentLine: "Department of Computer Science",
  institutionFull:
    "University of Engineering and Technology, Lahore — New Campus",
  locationTag: "UET / NC / ACM",
  officialTermPlaceholder: "2026–27",
  joinUrl: "#join-acm",
  connectUrl: "#connect",
  socialLinks: {
    linkedin: "#linkedin",
    instagram: "https://www.instagram.com/acmuetnc/",
    facebook: "#facebook",
    email: "mailto:acm@uet.edu.pk",
    emailDisplay: "acm@uet.edu.pk",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Leadership", href: "#leadership" },
  { label: "Teams", href: "#teams" },
  { label: "Events", href: "#activities" },
  { label: "Gallery", href: "#gallery" },
];

export const ABOUT_MEDIA_SLOTS = {
  primaryPhotoUrl:
    "https://cdn.stocksnap.io/img-thumbs/960w/NT1Q3GZVFI.jpg" as string | null,
  primaryPhotoLabel: "Collaborative Software Engineering Lab",
  primaryPhotoMeta: "CAM_01 // CS WORKSPACE",
  secondaryPhotoUrl:
    "https://cdn.stocksnap.io/img-thumbs/960w/DKO3B7QNG7.jpg" as string | null,
  secondaryPhotoLabel: "Student Technical Discussion & Architecture",
  secondaryPhotoMeta: "CAM_02 // INNOVATION SESSION",
};

export const PURPOSE_PILLARS: PurposePillar[] = [
  {
    id: "learn",
    number: "01",
    title: "Learn",
    description:
      "Build knowledge through technical workshops, mentorship and practical learning.",
    metricTag: "SYSTEM // KNOWLEDGE ARCHITECTURE",
    visualType: "learn",
  },
  {
    id: "build",
    number: "02",
    title: "Build",
    description:
      "Turn ideas into meaningful software, projects and real-world solutions.",
    metricTag: "ENGINE // MODULAR EXECUTION",
    visualType: "build",
  },
  {
    id: "connect",
    number: "03",
    title: "Connect",
    description:
      "Meet like-minded students, collaborate and build professional relationships.",
    metricTag: "GRAPH // PEER TOPOLOGY",
    visualType: "connect",
  },
  {
    id: "lead",
    number: "04",
    title: "Lead",
    description:
      "Develop leadership, confidence and the ability to inspire others.",
    metricTag: "VECTOR // ASCENDING IMPACT",
    visualType: "lead",
  },
];

function extractHandle(url: string): string | null {
  if (!url) return null;
  const cleaned = url.replace(/\/+$/, "");
  const parts = cleaned.split("/");
  return parts[parts.length - 1] || null;
}

/**
 * Official ACM UET New Campus Team 2026–27 in exact hierarchy precedence order (01 -> 24).
 * Sourced from https://acm-uet-nc.vercel.app/teams
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "president",
    precedence: 1,
    order: "01",
    title: "President",
    shortTitle: "President",
    name: "Abdullah Feroz",
    portraitUrl: `${TEAM_BASE}/team/president.jpg`,
    tier: "President",
    rank: 1,
    wing: "executive",
    wingLabel: "Executive",
    department: null,
    description:
      "Leads the chapter and speaks for it. Sets the vision for the term, chairs the Executive Council and is accountable for everything ACM UET New Campus does.",
    duties: [
      "Set the chapter's vision, annual goals and event calendar",
      "Chair Executive Council meetings and make final decisions",
      "Represent the chapter to the university administration, faculty advisor, ACM and external partners",
      "Oversee both the Tech and Non-Tech wings and resolve cross-team conflicts",
      "Approve major budgets, sponsorship deals and official communications",
    ],
    reportsTo: null,
    directReports: ["vp-non-tech", "general-secretary", "treasurer", "vp-tech"],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/Db5uwwOiFGi/",
  },
  {
    id: "vp-non-tech",
    precedence: 2,
    order: "02",
    title: "Vice President Non-Tech",
    shortTitle: "VP Non-Tech",
    name: "Ahmad Wahab",
    portraitUrl: `${TEAM_BASE}/team/vp-non-tech.jpg`,
    tier: "Executive Council",
    rank: 2,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: null,
    description:
      "Leads the non-technical wing (events, creative media and marketing) so that every chapter activity is well organised, well presented and well promoted.",
    duties: [
      "Supervise the Directors of Event Operations, Creative Media and Marketing",
      "Keep non-tech teams aligned with the chapter calendar and priorities",
      "Coordinate with the VP Tech so technical events get logistics, design and promotion support",
      "Review event plans, campaigns and creative output before release",
      "Stand in for the President on non-technical matters",
    ],
    reportsTo: "president",
    directReports: [
      "director-event-operations",
      "director-creative-media",
      "director-marketing",
    ],
    instagramUrl: "https://www.instagram.com/aw.ahmadwahab/",
    instagramHandle: extractHandle("https://www.instagram.com/aw.ahmadwahab/"),
    instagramPostUrl: "https://www.instagram.com/p/Db5udqiCHNO/",
  },
  {
    id: "general-secretary",
    precedence: 3,
    order: "03",
    title: "General Secretary",
    shortTitle: "Gen. Secretary",
    name: "Muhammad Junaid",
    portraitUrl: `${TEAM_BASE}/team/general-secretary.jpg`,
    tier: "Executive Council",
    rank: 2,
    wing: "executive",
    wingLabel: "Executive",
    department: null,
    description:
      "Keeps the chapter running day to day by handling records, official communication, membership and internal coordination.",
    duties: [
      "Schedule meetings, set agendas and record minutes",
      "Maintain official records, documentation and the member database",
      "Handle official correspondence and permissions with the university",
      "Track action items and deadlines across all teams",
      "Coordinate recruitment and onboarding of new members",
    ],
    reportsTo: "president",
    directReports: [],
    instagramUrl: "https://www.instagram.com/mjk.junaidkhalid/",
    instagramHandle: extractHandle("https://www.instagram.com/mjk.junaidkhalid/"),
    instagramPostUrl: "https://www.instagram.com/p/Db6zGEyAtWY/",
  },
  {
    id: "treasurer",
    precedence: 4,
    order: "04",
    title: "Treasurer",
    shortTitle: "Treasurer",
    name: "Ayesha Nadeem",
    portraitUrl: `${TEAM_BASE}/team/treasurer.jpg`,
    tier: "Executive Council",
    rank: 2,
    wing: "executive",
    wingLabel: "Executive",
    department: null,
    description:
      "Manages the chapter's money: budgeting, spending, reimbursements and financial transparency.",
    duties: [
      "Prepare and manage the annual budget and per-event budgets",
      "Record all income and expenses and keep receipts",
      "Process reimbursements and vendor payments",
      "Track sponsorship funds with the PR & Sponsorship team",
      "Present financial reports to the Executive Council",
    ],
    reportsTo: "president",
    directReports: [],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/Db5uDcdiMVk/",
  },
  {
    id: "vp-tech",
    precedence: 5,
    order: "05",
    title: "Vice President Tech",
    shortTitle: "VP Tech",
    name: "Irtiza Ali",
    portraitUrl: `${TEAM_BASE}/team/vp-tech.jpg`,
    tier: "Executive Council",
    rank: 2,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: null,
    description:
      "Leads the technical wing (robotics and technical operations) and drives the chapter's workshops, competitions and projects.",
    duties: [
      "Supervise the Directors of Robotics and Technical Operations",
      "Plan the technical calendar: workshops, bootcamps, hackathons and competitions",
      "Maintain the technical quality and relevance of all tech activities",
      "Build links with industry professionals, alumni and guest speakers",
      "Stand in for the President on technical matters",
    ],
    reportsTo: "president",
    directReports: ["director-robotics", "director-technical-operations"],
    instagramUrl: "https://www.instagram.com/iamirtizaali/",
    instagramHandle: extractHandle("https://www.instagram.com/iamirtizaali/"),
    instagramPostUrl: "https://www.instagram.com/p/Db5uUEMCQK1/",
  },
  {
    id: "director-event-operations",
    precedence: 6,
    order: "06",
    title: "Director of Event Operations",
    shortTitle: "Event Operations",
    name: "Husnain",
    portraitUrl: `${TEAM_BASE}/team/director-event-operations.jpg`,
    tier: "Director",
    rank: 3,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Event Operations",
    description:
      "Owns the planning and on-ground delivery of every chapter event, covering logistics, venue, décor and team coordination.",
    duties: [
      "Plan event timelines, venues and run-of-show",
      "Lead the Heads of Event Management & Logistics, Décor and Internal Operations",
      "Coordinate with Marketing and Creative Media for promotion and coverage",
      "Manage volunteers and event-day operations",
      "Run post-event reviews and carry the lessons into the next event",
    ],
    reportsTo: "vp-non-tech",
    directReports: [
      "head-event-management-logistics",
      "head-decor",
      "head-internal-operations",
    ],
    instagramUrl: "https://www.instagram.com/mr_unexpensive/",
    instagramHandle: extractHandle("https://www.instagram.com/mr_unexpensive/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbN67YKQ9I/",
  },
  {
    id: "director-creative-media",
    precedence: 7,
    order: "07",
    title: "Director of Creative Media",
    shortTitle: "Creative Media",
    name: "Yahya Mateen",
    portraitUrl: `${TEAM_BASE}/team/director-creative-media.jpg`,
    tier: "Director",
    rank: 3,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Creative Media",
    description:
      "Leads the chapter's visual identity and content production across photography, design and brand.",
    duties: [
      "Set the creative direction and keep the brand consistent",
      "Lead the Heads of Photography and Brand & Visual Design",
      "Approve designs, posters and media before they are published",
      "Plan photo and video coverage for every event",
      "Maintain the chapter's media archive",
    ],
    reportsTo: "vp-non-tech",
    directReports: ["head-photography", "head-brand-visual-design"],
    instagramUrl: "https://www.instagram.com/_yahya_._._/",
    instagramHandle: extractHandle("https://www.instagram.com/_yahya_._._/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbNhwti-dl/",
  },
  {
    id: "director-marketing",
    precedence: 8,
    order: "08",
    title: "Director of Marketing",
    shortTitle: "Marketing",
    name: "Muhammad Hamza",
    portraitUrl: `${TEAM_BASE}/team/director-marketing.jpg`,
    tier: "Director",
    rank: 3,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Marketing",
    description:
      "Grows the chapter's reach and partnerships through social media, public relations and sponsorship.",
    duties: [
      "Build the marketing strategy for events and recruitment drives",
      "Lead the Heads of Social Media and PR & Sponsorship",
      "Track engagement, reach and outreach results",
      "Build relationships with sponsors, other societies and media",
      "Brief Creative Media on the assets each campaign needs",
    ],
    reportsTo: "vp-non-tech",
    directReports: ["head-social-media", "head-pr-sponsorship"],
    instagramUrl: "https://www.instagram.com/hamza_shk25/",
    instagramHandle: extractHandle("https://www.instagram.com/hamza_shk25/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbOtfCiRTu/",
  },
  {
    id: "director-robotics",
    precedence: 9,
    order: "09",
    title: "Director of Robotics",
    shortTitle: "Robotics",
    name: "Hassan Awais",
    portraitUrl: `${TEAM_BASE}/team/director-robotics.jpg`,
    tier: "Director",
    rank: 3,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Robotics",
    description:
      "Leads the robotics domain: automation, embedded systems, hardware builds and robotics competitions.",
    duties: [
      "Plan robotics workshops, projects and competition entries",
      "Lead the Heads of Logic & Automation and Systems & Hardware",
      "Manage robotics equipment, kits and lab access",
      "Mentor members through hands-on builds",
      "Coordinate with Technical Operations on joint projects",
    ],
    reportsTo: "vp-tech",
    directReports: ["head-logic-automation", "head-systems-hardware"],
    instagramUrl: "https://www.instagram.com/h.cs2006/",
    instagramHandle: extractHandle("https://www.instagram.com/h.cs2006/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbOP7EiSF5/",
  },
  {
    id: "director-technical-operations",
    precedence: 10,
    order: "10",
    title: "Director of Technical Operations",
    shortTitle: "Technical Operations",
    name: "Mehboob Alam",
    portraitUrl: `${TEAM_BASE}/team/director-technical-operations.jpg`,
    tier: "Director",
    rank: 3,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Leads the software domains (cybersecurity, competitive programming, AI and data science) and the chapter's workshop and project pipeline.",
    duties: [
      "Lead the Heads of Cybersecurity, CP & DSA, AI & Data Science, Workshops and Development",
      "Plan technical sessions, contests and bootcamps",
      "Keep technical content accurate and up to date",
      "Manage technical infrastructure such as contest platforms and code repositories",
      "Report domain progress to the VP Tech",
    ],
    reportsTo: "vp-tech",
    directReports: [
      "head-cybersecurity",
      "head-competitive-programming-dsa",
      "head-ai-data-science",
      "head-workshops",
      "head-development",
    ],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/DdbSTmxigzy/",
  },
  {
    id: "head-event-management-logistics",
    precedence: 11,
    order: "11",
    title: "Head of Event Management & Logistics",
    shortTitle: "Event Management & Logistics",
    name: "Ayesha Abid",
    portraitUrl: `${TEAM_BASE}/team/head-event-management-logistics.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Event Operations",
    description:
      "Handles the practical side of events: venues, bookings, equipment, schedules and the people who make them run.",
    duties: [
      "Book venues, equipment and other resources",
      "Arrange refreshments, supplies and transport",
      "Build and manage event-day volunteer rosters",
      "Handle registrations and attendee flow",
      "Keep logistics checklists and vendor contacts up to date",
    ],
    reportsTo: "director-event-operations",
    directReports: [],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/DdbLUZhqkcs/",
  },
  {
    id: "head-decor",
    precedence: 12,
    order: "12",
    title: "Head of Décor",
    shortTitle: "Décor",
    name: "Ayesha Zulqurnain",
    portraitUrl: `${TEAM_BASE}/team/head-decor.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Event Operations",
    description:
      "Designs and sets up the physical look of events: stages, backdrops, stalls and themed spaces.",
    duties: [
      "Create décor concepts that fit each event's theme and the chapter brand",
      "Source materials within budget, working with the Treasurer",
      "Set up and take down décor on event day",
      "Maintain an inventory of reusable décor",
    ],
    reportsTo: "director-event-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/ayesha._.ax/",
    instagramHandle: extractHandle("https://www.instagram.com/ayesha._.ax/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbGXzkK6xx/",
  },
  {
    id: "head-internal-operations",
    precedence: 13,
    order: "13",
    title: "Head of Internal Operations",
    shortTitle: "Internal Operations",
    name: "Ammar Bin Yasir",
    portraitUrl: `${TEAM_BASE}/team/head-internal-operations.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Event Operations",
    description:
      "Keeps the chapter running smoothly behind the scenes: coordinating the core team and supporting event logistics.",
    duties: [
      "Keep the core team coordinated and on schedule",
      "Keep communication flowing between teams and members",
      "Support event logistics and on-the-day operations",
      "Track tasks, participation and follow-ups across teams",
      "Support the General Secretary with recruitment and onboarding",
    ],
    reportsTo: "director-event-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/ammar.binyasir_/",
    instagramHandle: extractHandle("https://www.instagram.com/ammar.binyasir_/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbJd14CL30/",
  },
  {
    id: "head-photography",
    precedence: 14,
    order: "14",
    title: "Head of Photography",
    shortTitle: "Photography",
    name: "Abshar Hussain",
    portraitUrl: `${TEAM_BASE}/team/head-photography.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Creative Media",
    description:
      "Captures the chapter's story in photos and video at every event.",
    duties: [
      "Cover events with photo and video",
      "Edit and deliver media quickly after each event",
      "Look after camera equipment",
      "Organise and maintain the media archive",
      "Train members in photography and videography",
    ],
    reportsTo: "director-creative-media",
    directReports: [],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/DdbJwUPip6I/",
  },
  {
    id: "head-brand-visual-design",
    precedence: 15,
    order: "15",
    title: "Head of Brand & Visual Design",
    shortTitle: "Brand & Visual Design",
    name: "Ashna Sami Butt",
    portraitUrl: `${TEAM_BASE}/team/head-brand-visual-design.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Creative Media",
    description:
      "Creates the chapter's visual content (posters, social graphics, certificates, videos and merch) and protects the brand identity.",
    duties: [
      "Design posters, social posts, banners and certificates",
      "Maintain brand guidelines: logo, colours and typography",
      "Produce video edits and motion graphics",
      "Deliver campaign assets on Marketing's timelines",
    ],
    reportsTo: "director-creative-media",
    directReports: [],
    instagramUrl: "https://www.instagram.com/ashnasamibutt/",
    instagramHandle: extractHandle("https://www.instagram.com/ashnasamibutt/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbF5plisvq/",
  },
  {
    id: "head-social-media",
    precedence: 16,
    order: "16",
    title: "Head of Social Media",
    shortTitle: "Social Media",
    name: "Roshan Ali Jaffri",
    portraitUrl: `${TEAM_BASE}/team/head-social-media.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Marketing",
    description:
      "Runs the chapter's online presence on Instagram and its other platforms.",
    duties: [
      "Plan and schedule the content calendar",
      "Write captions and publish posts, stories and reels",
      "Engage with followers and respond to messages",
      "Track analytics and follower growth",
    ],
    reportsTo: "director-marketing",
    directReports: [],
    instagramUrl: "https://www.instagram.com/its.roshan.official/",
    instagramHandle: extractHandle(
      "https://www.instagram.com/its.roshan.official/"
    ),
    instagramPostUrl: "https://www.instagram.com/p/DdbLMBoqMl6/",
  },
  {
    id: "head-pr-sponsorship",
    precedence: 17,
    order: "17",
    title: "Head of PR & Sponsorship",
    shortTitle: "PR & Sponsorship",
    name: "Abdullah Amir",
    portraitUrl: `${TEAM_BASE}/team/head-pr-sponsorship.jpg`,
    tier: "Head",
    rank: 4,
    wing: "non-tech",
    wingLabel: "Non-Tech Wing",
    department: "Marketing",
    description:
      "Builds the chapter's external relationships and secures sponsors and partners for events.",
    duties: [
      "Identify and pitch potential sponsors",
      "Prepare sponsorship proposals and decks",
      "Make sure sponsors receive what they were promised",
      "Liaise with other societies, universities and media",
      "Coordinate with the Treasurer on sponsorship funds",
    ],
    reportsTo: "director-marketing",
    directReports: [],
    instagramUrl: "https://www.instagram.com/still_abdullah/",
    instagramHandle: extractHandle("https://www.instagram.com/still_abdullah/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbFXNhCybc/",
  },
  {
    id: "head-logic-automation",
    precedence: 18,
    order: "18",
    title: "Head of Logic & Automation",
    shortTitle: "Logic & Automation",
    name: "Mustasim Hundal",
    portraitUrl: `${TEAM_BASE}/team/head-logic-automation.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Robotics",
    description:
      "Leads the software side of robotics: control logic, microcontroller programming and automation systems.",
    duties: [
      "Run sessions on microcontroller programming, sensors and control logic",
      "Lead automation and robot software development",
      "Prepare teams for robotics competitions",
      "Document code and designs for future members",
    ],
    reportsTo: "director-robotics",
    directReports: [],
    instagramUrl: "https://www.instagram.com/mmh._.777/",
    instagramHandle: extractHandle("https://www.instagram.com/mmh._.777/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbKFRCitnx/",
  },
  {
    id: "head-systems-hardware",
    precedence: 19,
    order: "19",
    title: "Head of Systems & Hardware",
    shortTitle: "Systems & Hardware",
    name: "Syed Muhammad Ali",
    portraitUrl: `${TEAM_BASE}/team/head-systems-hardware.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Robotics",
    description:
      "Leads the electronics and mechanical side of robotics: circuits, components, builds and the hardware inventory.",
    duties: [
      "Design and assemble circuits and mechanical builds",
      "Maintain the hardware inventory and lab safety",
      "Teach soldering and electronics fundamentals",
      "Troubleshoot and repair hardware",
    ],
    reportsTo: "director-robotics",
    directReports: [],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/DdbJ5GniuCN/",
  },
  {
    id: "head-cybersecurity",
    precedence: 20,
    order: "20",
    title: "Head of Cybersecurity",
    shortTitle: "Cybersecurity",
    name: "Affan Tahir",
    portraitUrl: `${TEAM_BASE}/team/head-cybersecurity.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Leads the security domain: security awareness, ethical hacking skills and CTF competitions.",
    duties: [
      "Organise workshops on security fundamentals and ethical hacking",
      "Train teams for Capture The Flag (CTF) competitions",
      "Run digital-safety awareness sessions",
      "Advise on securing the chapter's accounts and systems",
    ],
    reportsTo: "director-technical-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/affanislost/",
    instagramHandle: extractHandle("https://www.instagram.com/affanislost/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbEfwCiyYR/",
  },
  {
    id: "head-competitive-programming-dsa",
    precedence: 21,
    order: "21",
    title: "Head of CP & DSA",
    shortTitle: "CP & DSA",
    name: "Abdul Rahman",
    portraitUrl: `${TEAM_BASE}/team/head-competitive-programming-dsa.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Builds members' problem-solving skills through competitive programming and data structures & algorithms.",
    duties: [
      "Run DSA classes and practice sessions",
      "Organise internal coding contests",
      "Prepare teams for ICPC and other programming contests",
      "Maintain problem sets and learning resources",
    ],
    reportsTo: "director-technical-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/abd.ul.rahman_/",
    instagramHandle: extractHandle("https://www.instagram.com/abd.ul.rahman_/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbFDkMCvLo/",
  },
  {
    id: "head-ai-data-science",
    precedence: 22,
    order: "22",
    title: "Head of AI & Data Science",
    shortTitle: "AI & Data Science",
    name: "Akhyar",
    portraitUrl: `${TEAM_BASE}/team/head-ai-data-science.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Leads the artificial intelligence, machine learning and data science domain.",
    duties: [
      "Run sessions on machine learning, data analysis and AI tools",
      "Guide member projects and data-science competitions",
      "Keep members current on developments in AI",
      "Organise AI-focused hackathons and challenges",
    ],
    reportsTo: "director-technical-operations",
    directReports: [],
    instagramUrl: null,
    instagramHandle: null,
    instagramPostUrl: "https://www.instagram.com/p/DdbKibzisqq/",
  },
  {
    id: "head-workshops",
    precedence: 23,
    order: "23",
    title: "Head of Workshops",
    shortTitle: "Workshops",
    name: "Ayan Sajid",
    portraitUrl: `${TEAM_BASE}/team/head-workshops.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Runs the chapter's workshop programme: hands-on tech sessions and skill-building masterclasses.",
    duties: [
      "Plan the workshop schedule across tech domains",
      "Arrange trainers and speakers and prepare material",
      "Design hands-on exercises members can follow along",
      "Collect feedback to improve future workshops",
    ],
    reportsTo: "director-technical-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/muhammadayan.sajid/",
    instagramHandle: extractHandle(
      "https://www.instagram.com/muhammadayan.sajid/"
    ),
    instagramPostUrl: "https://www.instagram.com/p/DdbKRdICF4-/",
  },
  {
    id: "head-development",
    precedence: 24,
    order: "24",
    title: "Head of Development",
    shortTitle: "Development",
    name: "Usman Shahid",
    portraitUrl: `${TEAM_BASE}/team/head-development.jpg`,
    tier: "Head",
    rank: 4,
    wing: "tech",
    wingLabel: "Tech Wing",
    department: "Technical Operations",
    description:
      "Leads the chapter's development team, turning ideas into shipped software projects.",
    duties: [
      "Lead the dev team and assign project work",
      "Plan, build and ship the chapter's software projects",
      "Review code and set good engineering practices",
      "Showcase completed projects to the chapter",
    ],
    reportsTo: "director-technical-operations",
    directReports: [],
    instagramUrl: "https://www.instagram.com/mrusman0092/",
    instagramHandle: extractHandle("https://www.instagram.com/mrusman0092/"),
    instagramPostUrl: "https://www.instagram.com/p/DdbExy_CzKl/",
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: "technical-operations",
    code: "TECH // 01",
    wing: "tech",
    name: "Technical Operations",
    shortLabel: "SOFTWARE & AI",
    description:
      "Leads software engineering, cybersecurity, competitive programming, AI & data science, and hands-on technical workshops.",
    leadName: "Mehboob Alam",
    leadTitle: "Director of Technical Operations",
    leadPortraitUrl: `${TEAM_BASE}/team/director-technical-operations.jpg`,
    visualTheme: "architecture",
    members: [
      {
        id: "head-cybersecurity",
        name: "Affan Tahir",
        role: "Head of Cybersecurity",
        portraitUrl: `${TEAM_BASE}/team/head-cybersecurity.jpg`,
      },
      {
        id: "head-competitive-programming-dsa",
        name: "Abdul Rahman",
        role: "Head of CP & DSA",
        portraitUrl: `${TEAM_BASE}/team/head-competitive-programming-dsa.jpg`,
      },
      {
        id: "head-ai-data-science",
        name: "Akhyar",
        role: "Head of AI & Data Science",
        portraitUrl: `${TEAM_BASE}/team/head-ai-data-science.jpg`,
      },
      {
        id: "head-workshops",
        name: "Ayan Sajid",
        role: "Head of Workshops",
        portraitUrl: `${TEAM_BASE}/team/head-workshops.jpg`,
      },
      {
        id: "head-development",
        name: "Usman Shahid",
        role: "Head of Development",
        portraitUrl: `${TEAM_BASE}/team/head-development.jpg`,
      },
    ],
  },
  {
    id: "robotics",
    code: "TECH // 02",
    wing: "tech",
    name: "Robotics",
    shortLabel: "AUTOMATION & HARDWARE",
    description:
      "Drives embedded systems, microcontroller control logic, circuits, mechanical builds, and robotics competitions.",
    leadName: "Hassan Awais",
    leadTitle: "Director of Robotics",
    leadPortraitUrl: `${TEAM_BASE}/team/director-robotics.jpg`,
    visualTheme: "neural",
    members: [
      {
        id: "head-logic-automation",
        name: "Mustasim Hundal",
        role: "Head of Logic & Automation",
        portraitUrl: `${TEAM_BASE}/team/head-logic-automation.jpg`,
      },
      {
        id: "head-systems-hardware",
        name: "Syed Muhammad Ali",
        role: "Head of Systems & Hardware",
        portraitUrl: `${TEAM_BASE}/team/head-systems-hardware.jpg`,
      },
    ],
  },
  {
    id: "event-operations",
    code: "NON-TECH // 01",
    wing: "non-tech",
    name: "Event Operations",
    shortLabel: "ON-GROUND DELIVERY",
    description:
      "Owns planning, venue logistics, event-day execution, spatial décor, and internal team coordination.",
    leadName: "Husnain",
    leadTitle: "Director of Event Operations",
    leadPortraitUrl: `${TEAM_BASE}/team/director-event-operations.jpg`,
    visualTheme: "stage",
    members: [
      {
        id: "head-event-management-logistics",
        name: "Ayesha Abid",
        role: "Head of Event Management & Logistics",
        portraitUrl: `${TEAM_BASE}/team/head-event-management-logistics.jpg`,
      },
      {
        id: "head-decor",
        name: "Ayesha Zulqurnain",
        role: "Head of Décor",
        portraitUrl: `${TEAM_BASE}/team/head-decor.jpg`,
      },
      {
        id: "head-internal-operations",
        name: "Ammar Bin Yasir",
        role: "Head of Internal Operations",
        portraitUrl: `${TEAM_BASE}/team/head-internal-operations.jpg`,
      },
    ],
  },
  {
    id: "creative-media",
    code: "NON-TECH // 02",
    wing: "non-tech",
    name: "Creative Media",
    shortLabel: "VISUAL IDENTITY",
    description:
      "Shapes brand design, posters, motion graphics, event photography, and the chapter visual archive.",
    leadName: "Yahya Mateen",
    leadTitle: "Director of Creative Media",
    leadPortraitUrl: `${TEAM_BASE}/team/director-creative-media.jpg`,
    visualTheme: "geometry",
    members: [
      {
        id: "head-photography",
        name: "Abshar Hussain",
        role: "Head of Photography",
        portraitUrl: `${TEAM_BASE}/team/head-photography.jpg`,
      },
      {
        id: "head-brand-visual-design",
        name: "Ashna Sami Butt",
        role: "Head of Brand & Visual Design",
        portraitUrl: `${TEAM_BASE}/team/head-brand-visual-design.jpg`,
      },
    ],
  },
  {
    id: "marketing",
    code: "NON-TECH // 03",
    wing: "non-tech",
    name: "Marketing",
    shortLabel: "GROWTH & PR",
    description:
      "Expands chapter reach, social campaigns, sponsor partnerships, and inter-campus relations.",
    leadName: "Muhammad Hamza",
    leadTitle: "Director of Marketing",
    leadPortraitUrl: `${TEAM_BASE}/team/director-marketing.jpg`,
    visualTheme: "signals",
    members: [
      {
        id: "head-social-media",
        name: "Roshan Ali Jaffri",
        role: "Head of Social Media",
        portraitUrl: `${TEAM_BASE}/team/head-social-media.jpg`,
      },
      {
        id: "head-pr-sponsorship",
        name: "Abdullah Amir",
        role: "Head of PR & Sponsorship",
        portraitUrl: `${TEAM_BASE}/team/head-pr-sponsorship.jpg`,
      },
    ],
  },
];

export const ACTIVITIES: ActivityCategory[] = [
  {
    id: "act-01",
    index: "01",
    category: "CORE DISCIPLINE",
    title: "Programming & Software Development",
    description:
      "Deepening algorithmic thinking, clean software architecture, version control workflows, and modern engineering craft.",
    environmentLabel: "VISUAL THEME // CODING ENVIRONMENT",
    accentCoordinate: "EXP_01 // DEV",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/AWXC4NOFZN.jpg",
  },
  {
    id: "act-02",
    index: "02",
    category: "FRONTIER COMPUTING",
    title: "Artificial Intelligence & Emerging Technologies",
    description:
      "Investigating machine learning foundations, neural architectures, data systems, and responsible technical experimentation.",
    environmentLabel: "VISUAL THEME // INTELLIGENT SYSTEMS",
    accentCoordinate: "EXP_02 // AI",
    imageUrl: "https://live.staticflickr.com/65535/54226570757_ca7988b0ea_b.jpg",
  },
  {
    id: "act-03",
    index: "03",
    category: "SKILL ACCELERATION",
    title: "Technical Workshops & Mentorship",
    description:
      "Peer-led sessions bridging classroom theory with practical tooling, guided code reviews, and foundational problem solving.",
    environmentLabel: "VISUAL THEME // MENTORSHIP LAB",
    accentCoordinate: "EXP_03 // LAB",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/CWYK8CLC61.jpg",
  },
  {
    id: "act-04",
    index: "04",
    category: "HIGH-INTENSITY ARENA",
    title: "Hackathons & Coding Competitions",
    description:
      "Competitive problem solving, rapid prototyping sprints, and collaborative engineering under real-world constraints.",
    environmentLabel: "VISUAL THEME // COMPETITION SPACE",
    accentCoordinate: "EXP_04 // ARENA",
    imageUrl: "https://live.staticflickr.com/65535/54136697381_146e04e99e_b.jpg",
  },
  {
    id: "act-05",
    index: "05",
    category: "PROFESSIONAL HORIZON",
    title: "Career Development & Industry Awareness",
    description:
      "Connecting students with engineering practices, portfolio readiness, technical interviews, and broader computing pathways.",
    environmentLabel: "VISUAL THEME // TECHNICAL DIALOGUE",
    accentCoordinate: "EXP_05 // PATH",
    imageUrl: "https://live.staticflickr.com/65535/54323381673_26b0d47250_b.jpg",
  },
  {
    id: "act-06",
    index: "06",
    category: "APPLIED CREATION",
    title: "Collaborative Student Projects",
    description:
      "Cross-disciplinary teams designing, shipping, and iterating on meaningful software built by UET New Campus students.",
    environmentLabel: "VISUAL THEME // PROJECT STUDIO",
    accentCoordinate: "EXP_06 // STUDIO",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/FSPLFPQBCZ.jpg",
  },
  {
    id: "act-07",
    index: "07",
    category: "SHARED MOMENTUM",
    title: "Networking & Community Building",
    description:
      "Building lasting relationships among curious builders, researchers, designers, and future leaders across batches.",
    environmentLabel: "VISUAL THEME // CAMPUS COMMUNITY",
    accentCoordinate: "EXP_07 // NETWORK",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/VQXYE2ZEHC.jpg",
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: "gal-01",
    category: "Team Gatherings",
    title: "Chapter Summit & Team Gathering",
    caption:
      "Chapter energy, collaborative planning sessions, and cross-wing alignment across student teams.",
    datePlaceholder: "Term 2026–27",
    locationPlaceholder: "UET New Campus — KSK",
    layoutVariant: "feature",
    imageUrl: "https://live.staticflickr.com/65535/52504554373_d74e179ac9_b.jpg",
  },
  {
    id: "gal-02",
    category: "Workshops",
    title: "Hands-On Technical Workshop",
    caption:
      "Students debugging, pair-programming, and learning modern engineering stacks side by side.",
    datePlaceholder: "Workshop Series",
    locationPlaceholder: "CS Computing Labs",
    layoutVariant: "tall",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/U3W2SHOLWQ.jpg",
  },
  {
    id: "gal-03",
    category: "Competitions",
    title: "Competitive Coding Arena",
    caption:
      "Focused problem solving during algorithmic contests and campus build sprints.",
    datePlaceholder: "Annual Contest",
    locationPlaceholder: "Main Hall — KSK",
    layoutVariant: "wide",
    imageUrl: "https://live.staticflickr.com/65535/52518221725_058785504f_b.jpg",
  },
  {
    id: "gal-04",
    category: "Society Orientations",
    title: "Freshmen & Society Orientation",
    caption:
      "Welcoming incoming computer science batches into the ACM UET New Campus community.",
    datePlaceholder: "Fall Welcome",
    locationPlaceholder: "Main Auditorium",
    layoutVariant: "compact",
    imageUrl: "https://live.staticflickr.com/65535/52504558333_664dc1cd45_b.jpg",
  },
  {
    id: "gal-05",
    category: "Leadership Meetings",
    title: "Executive Council Strategy",
    caption:
      "Executive council and department directors aligning on upcoming chapter initiatives.",
    datePlaceholder: "Term 2026–27",
    locationPlaceholder: "CS Department",
    layoutVariant: "compact",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/JBW2PXDOL6.jpg",
  },
  {
    id: "gal-06",
    category: "Technical Seminars",
    title: "Systems & AI Technical Seminar",
    caption:
      "Deep dives into systems, AI, and engineering craft with speakers and peers.",
    datePlaceholder: "Speaker Series",
    locationPlaceholder: "Seminar Hall — KSK",
    layoutVariant: "wide",
    imageUrl: "https://live.staticflickr.com/65535/54492731086_1b7af53275_b.jpg",
  },
  {
    id: "gal-07",
    category: "Behind-the-Scenes",
    title: "Behind the Build",
    caption:
      "Setup hours, whiteboards, late-afternoon rehearsals, and the quiet craft before doors open.",
    datePlaceholder: "Chapter Archive",
    locationPlaceholder: "UET New Campus",
    layoutVariant: "tall",
    imageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/TIV258VG3N.jpg",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "mile-01",
    yearOrDate: "Foundation",
    title: "Chapter Charter & Computing Vision",
    description:
      "Establishing an ACM student chapter at UET Lahore New Campus dedicated to engineering rigor, collaboration, and peer mentorship.",
    tag: "CHAPTER RECORD // 01",
    photoUrl: "https://cdn.stocksnap.io/img-thumbs/960w/ZDXHLQ6DZW.jpg",
    photoLabel: "Chapter Computing Lab",
  },
  {
    id: "mile-02",
    yearOrDate: "Technical Track",
    title: "Workshops, Labs & Engineering Sprints",
    description:
      "Building practical fluency across software development, competitive programming, cybersecurity, and applied AI.",
    tag: "CHAPTER RECORD // 02",
    photoUrl: "https://cdn.stocksnap.io/img-thumbs/960w/SCC00WCQ3I.jpg",
    photoLabel: "Technical Session",
  },
  {
    id: "mile-03",
    yearOrDate: "Community",
    title: "Cross-Wing Collaboration & Robotics",
    description:
      "Uniting hardware builders, creative designers, and student organizers under one collaborative campus roof.",
    tag: "CHAPTER RECORD // 03",
    photoUrl: "https://live.staticflickr.com/65535/52518284773_3cca2783cb_b.jpg",
    photoLabel: "Collaborative Build",
  },
  {
    id: "mile-04",
    yearOrDate: "2026–27",
    title: "Executive Body 2026–27 Appointment",
    description:
      "24 student leaders across Executive Council, Tech Wing, and Non-Tech Wing stepping forward to lead ACM UET New Campus.",
    tag: "CHAPTER RECORD // 04",
    photoUrl: "https://cdn.stocksnap.io/img-thumbs/960w/PFPNV9W5HK.jpg",
    photoLabel: "Team 2026–27",
  },
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "stat-leaders",
    value: 24,
    suffix: "",
    placeholder: "24",
    label: "Executive & Wing Leaders",
  },
  {
    id: "stat-departments",
    value: 5,
    suffix: "",
    placeholder: "5",
    label: "Specialized Departments",
  },
  {
    id: "stat-domains",
    value: 14,
    suffix: "",
    placeholder: "14",
    label: "Dedicated Domain Heads",
  },
  {
    id: "stat-tracks",
    value: 7,
    suffix: "",
    placeholder: "7",
    label: "Core Experience Tracks",
  },
];
