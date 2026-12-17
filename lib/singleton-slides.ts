export type WingKey = "root" | "intro" | "impl" | "eval";

export type IconKey =
  | "crown"
  | "box"
  | "bolt"
  | "shield"
  | "layers"
  | "spark"
  | "git"
  | "check"
  | "cpu"
  | "rocket"
  | "code";

export interface PresenterInfo {
  name: string;
  roll: string;
  initials: string;
  photoSrc?: string;
  cutout?: boolean;
}

export interface SlideNode {
  id: string;
  slideNumber: number;
  rank: 1 | 2 | 3;
  wing: WingKey;
  icon: IconKey;
  tier: string;
  shortTitle: string;
  subCell?: string;
  title: string;
  presenter: PresenterInfo;
  description: string;
  points: { label?: string; text: string }[];
  codeBlock?: string;
  takeawayLabel?: string;
  takeaway?: string;
  visual: string;
  parentId: string | null;
  children: string[];
}

export const ROOT_ID = "sp-root";

export const PRESENTERS: Record<Exclude<WingKey, "root">, PresenterInfo> = {
  intro: {
    name: "Ubaidullah Shahid",
    roll: "2024-SE-37",
    initials: "US",
    photoSrc: "/presenters/ubaidullah-shahid.png",
    cutout: true,
  },
  impl: {
    name: "Muhammad Ali Rana",
    roll: "2024-SE-08",
    initials: "MA",
    photoSrc: "/presenters/muhammad-ali-rana.jpg",
    cutout: false,
  },
  eval: {
    name: "Muhammad Fahad",
    roll: "2024-SE-10",
    initials: "MF",
    photoSrc: "/presenters/muhammad-fahad.jpg",
    cutout: false,
  },
};

const GROUP_PRESENTER: PresenterInfo = {
  name: "2024-SE-37 · 2024-SE-08 · 2024-SE-10",
  roll: "SE · JAVA",
  initials: "SP",
};

/**
 * Exact 18-slide Singleton Design Pattern presentation in strict PPTX order:
 * 01 Opening -> 02..06 Person 1 (2024-SE-37) -> 07..11 Person 2 (2024-SE-08) ->
 * 12..17 Person 3 (2024-SE-10) -> 18 Thank You.
 */
export const SLIDE_NODES: Record<string, SlideNode> = {
  "sp-root": {
    id: "sp-root",
    slideNumber: 1,
    rank: 1,
    wing: "root",
    icon: "crown",
    tier: "OPENING · SLIDE 01",
    shortTitle: "Singleton Pattern",
    title: "SINGLETON DESIGN PATTERN",
    presenter: GROUP_PRESENTER,
    description: "A simple way to share one object across an application",
    points: [
      { label: "PRESENTED BY", text: "2024-SE-37 · Ubaidullah Shahid" },
      { label: "PRESENTED BY", text: "2024-SE-08 · Muhammad Ali Rana" },
      { label: "PRESENTED BY", text: "2024-SE-10 · Muhammad Fahad" },
    ],
    takeawayLabel: "SOFTWARE ENGINEERING • JAVA",
    takeaway: "One class → One shared instance → Coordinated access across the app.",
    visual: "opening-singleton",
    parentId: null,
    children: ["p1-patterns", "p2-how", "p3-approaches", "sp-closing"],
  },

  // ================= PERSON 1: UBAIDULLAH SHAHID (2024-SE-37) — SLIDES 2–6 =================
  "p1-patterns": {
    id: "p1-patterns",
    slideNumber: 2,
    rank: 2,
    wing: "intro",
    icon: "layers",
    tier: "PERSON 1 • INTRODUCTION · ROLL NO. 2024-SE-37",
    shortTitle: "Design Patterns",
    subCell: "Ubaidullah Shahid · 2024-SE-37",
    title: "What are Design Patterns?",
    presenter: PRESENTERS.intro,
    description: "Reusable ideas for solving common software design problems.",
    points: [
      { label: "CREATIONAL", text: "How objects are created" },
      { label: "STRUCTURAL", text: "How classes and objects fit together" },
      { label: "BEHAVIORAL", text: "How objects communicate" },
    ],
    takeawayLabel: "KEY IDEA",
    takeaway: "Design patterns make code easier to understand, reuse, and maintain.",
    visual: "design-patterns-trio",
    parentId: "sp-root",
    children: ["p1-what", "p1-why", "p1-parts", "p1-where"],
  },
  "p1-what": {
    id: "p1-what",
    slideNumber: 3,
    rank: 3,
    wing: "intro",
    icon: "box",
    tier: "PERSON 1 • INTRODUCTION · ROLL NO. 2024-SE-37",
    shortTitle: "What is Singleton?",
    title: "What is the Singleton Pattern?",
    presenter: PRESENTERS.intro,
    description:
      "A creational pattern that controls how many objects a class creates.",
    points: [
      { label: "ONE CLASS", text: "The class manages its own object." },
      { label: "ONE INSTANCE", text: "Only one shared object is created." },
      { label: "SHARED ACCESS", text: "Every caller gets the same object." },
    ],
    takeawayLabel: "CORE PRINCIPLE",
    takeaway: "One class  →  One object  →  Shared access",
    visual: "singleton-core",
    parentId: "p1-patterns",
    children: [],
  },
  "p1-why": {
    id: "p1-why",
    slideNumber: 4,
    rank: 3,
    wing: "intro",
    icon: "bolt",
    tier: "PERSON 1 • INTRODUCTION · ROLL NO. 2024-SE-37",
    shortTitle: "Why use Singleton?",
    title: "Why use Singleton?",
    presenter: PRESENTERS.intro,
    description:
      "Use it when the application genuinely needs one shared service.",
    points: [
      {
        label: "WITHOUT A SHARED INSTANCE",
        text: "Different parts may create separate manager objects.",
      },
      {
        label: "WITH SINGLETON",
        text: "All parts use the same managed object.",
      },
    ],
    takeawayLabel: "EXAMPLE",
    takeaway:
      "Example: one configuration service can provide the same application settings to every module.",
    visual: "why-singleton-compare",
    parentId: "p1-patterns",
    children: [],
  },
  "p1-parts": {
    id: "p1-parts",
    slideNumber: 5,
    rank: 3,
    wing: "intro",
    icon: "shield",
    tier: "PERSON 1 • INTRODUCTION · ROLL NO. 2024-SE-37",
    shortTitle: "Four key parts",
    title: "Four key parts",
    presenter: PRESENTERS.intro,
    description: "These pieces work together to control object creation.",
    points: [
      {
        label: "PRIVATE CONSTRUCTOR",
        text: "Stops other classes from calling new directly.",
      },
      { label: "STATIC INSTANCE", text: "Stores the shared object." },
      {
        label: "PUBLIC ACCESS METHOD",
        text: "Returns the shared object to callers.",
      },
      {
        label: "SINGLE INSTANCE",
        text: "All callers receive the same reference.",
      },
    ],
    takeawayLabel: "STRUCTURE",
    takeaway: "Private constructor + Static instance + Public getter = Single instance.",
    visual: "four-key-parts",
    parentId: "p1-patterns",
    children: [],
  },
  "p1-where": {
    id: "p1-where",
    slideNumber: 6,
    rank: 3,
    wing: "intro",
    icon: "cpu",
    tier: "PERSON 1 • INTRODUCTION · ROLL NO. 2024-SE-37",
    shortTitle: "Where might we use it?",
    title: "Where might we use it?",
    presenter: PRESENTERS.intro,
    description: "Examples of services that may need one shared instance.",
    points: [
      {
        label: "LOGGER",
        text: "Collects messages from different parts of the app.",
      },
      { label: "CONFIGURATION", text: "Shares common app settings." },
      { label: "CACHE MANAGER", text: "Coordinates shared cached data." },
    ],
    takeawayLabel: "GUIDELINE",
    takeaway:
      "Choose Singleton only when one shared instance is actually required.",
    visual: "where-use-hub",
    parentId: "p1-patterns",
    children: [],
  },

  // ================= PERSON 2: MUHAMMAD ALI RANA (2024-SE-08) — SLIDES 7–11 =================
  "p2-how": {
    id: "p2-how",
    slideNumber: 7,
    rank: 2,
    wing: "impl",
    icon: "bolt",
    tier: "PERSON 2 • IMPLEMENTATION · ROLL NO. 2024-SE-08",
    shortTitle: "How does it work?",
    subCell: "Muhammad Ali Rana · 2024-SE-08",
    title: "How does it work?",
    presenter: PRESENTERS.impl,
    description: "The class checks first, then creates or reuses its object.",
    points: [
      { label: "1 · REQUEST", text: "Application asks for the object." },
      { label: "2 · CHECK", text: "Is an instance already stored?" },
      { label: "3A · CREATE", text: "If not, create and save it." },
      { label: "3B · REUSE", text: "If yes, return the saved object." },
      { label: "4 · RETURN", text: "Caller receives the shared object." },
    ],
    takeawayLabel: "EXECUTION FLOW",
    takeaway: "The first request creates the object. Later requests reuse it.",
    visual: "how-it-works-flow",
    parentId: "sp-root",
    children: ["p2-uml", "p2-java", "p2-check", "p2-meaning"],
  },
  "p2-uml": {
    id: "p2-uml",
    slideNumber: 8,
    rank: 3,
    wing: "impl",
    icon: "layers",
    tier: "PERSON 2 • IMPLEMENTATION · ROLL NO. 2024-SE-08",
    shortTitle: "UML Class View",
    title: "Singleton class (UML view)",
    presenter: PRESENTERS.impl,
    description: "A visual summary of the class members.",
    points: [
      { label: "CLASS", text: "Singleton" },
      { label: "STATIC FIELD", text: "- instance : Singleton" },
      { label: "CONSTRUCTOR", text: "- Singleton()" },
      { label: "STATIC ACCESS", text: "+ getInstance() : Singleton" },
      { label: "METHOD", text: "+ display() : void" },
    ],
    takeawayLabel: "UML NOTATION",
    takeaway: "− private     + public     Underlined members are static in standard UML.",
    visual: "uml-class-box",
    parentId: "p2-how",
    children: [],
  },
  "p2-java": {
    id: "p2-java",
    slideNumber: 9,
    rank: 3,
    wing: "impl",
    icon: "code",
    tier: "PERSON 2 • IMPLEMENTATION · ROLL NO. 2024-SE-08",
    shortTitle: "Java: basic Singleton",
    title: "Java: basic Singleton",
    presenter: PRESENTERS.impl,
    description:
      "Lazy initialization — creates the object when it is first requested.",
    points: [],
    codeBlock: `class Singleton {
    private static Singleton instance;

    private Singleton() { }

    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
    takeawayLabel: "LAZY INITIALIZATION",
    takeaway: "Creates the single instance only on the first call to getInstance().",
    visual: "lazy-init-gate",
    parentId: "p2-how",
    children: [],
  },
  "p2-check": {
    id: "p2-check",
    slideNumber: 10,
    rank: 3,
    wing: "impl",
    icon: "check",
    tier: "PERSON 2 • IMPLEMENTATION · ROLL NO. 2024-SE-08",
    shortTitle: "Verify Same Object",
    title: "Java: check that it is the same object",
    presenter: PRESENTERS.impl,
    description:
      "The comparison returns true when both variables point to the same instance.",
    points: [],
    codeBlock: `public class Main {
    public static void main(String[] args) {
        Singleton first = Singleton.getInstance();
        Singleton second = Singleton.getInstance();
        System.out.println(first == second);
    }
}
// Output: true`,
    takeawayLabel: "REFERENCE EQUALITY",
    takeaway: "first == second compares memory references and prints true.",
    visual: "same-object-check",
    parentId: "p2-how",
    children: [],
  },
  "p2-meaning": {
    id: "p2-meaning",
    slideNumber: 11,
    rank: 3,
    wing: "impl",
    icon: "git",
    tier: "PERSON 2 • IMPLEMENTATION · ROLL NO. 2024-SE-08",
    shortTitle: "Output Meaning",
    title: "What does the output mean?",
    presenter: PRESENTERS.impl,
    description: "Both variables hold the same object reference.",
    points: [
      { label: "FIRST CALL", text: "No object exists → create one." },
      { label: "SECOND CALL", text: "Object exists → return it again." },
      {
        label: "ONE SHARED OBJECT",
        text: "first  ───────────▶ ◀────────── second",
      },
    ],
    takeawayLabel: "RESULT",
    takeaway: "Output: true",
    visual: "reference-diagram",
    parentId: "p2-how",
    children: [],
  },

  // ================= PERSON 3: MUHAMMAD FAHAD (2024-SE-10) — SLIDES 12–17 =================
  "p3-approaches": {
    id: "p3-approaches",
    slideNumber: 12,
    rank: 2,
    wing: "eval",
    icon: "cpu",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Common Approaches",
    subCell: "Muhammad Fahad · 2024-SE-10",
    title: "Common Singleton approaches",
    presenter: PRESENTERS.eval,
    description:
      "Different ways to control when the instance is created.",
    points: [
      { label: "EAGER", text: "Created during class initialization." },
      { label: "LAZY", text: "Created only when first requested." },
      {
        label: "THREAD-SAFE",
        text: "Protects creation when multiple threads request it.",
      },
      {
        label: "STATIC INITIALIZATION",
        text: "Uses Java's class initialization guarantees.",
      },
    ],
    takeawayLabel: "APPROACH SELECTION",
    takeaway: "Choose creation timing and thread safety based on runtime needs.",
    visual: "approaches-matrix",
    parentId: "sp-root",
    children: [
      "p3-advantages",
      "p3-disadvantages",
      "p3-examples",
      "p3-compare",
      "p3-takeaways",
    ],
  },
  "p3-advantages": {
    id: "p3-advantages",
    slideNumber: 13,
    rank: 3,
    wing: "eval",
    icon: "check",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Advantages",
    title: "Advantages",
    presenter: PRESENTERS.eval,
    description: "Why developers may choose Singleton.",
    points: [
      {
        label: "ONE SHARED INSTANCE",
        text: "Avoids multiple manager objects.",
      },
      { label: "CENTRAL ACCESS", text: "One place to obtain the service." },
      {
        label: "RESOURCE CONTROL",
        text: "Can coordinate access to shared resources.",
      },
      {
        label: "CONSISTENT STATE",
        text: "Shared settings or service state stay together.",
      },
    ],
    takeawayLabel: "BENEFITS",
    takeaway: "Controlled instantiation, central access, and shared consistency.",
    visual: "advantages-pillars",
    parentId: "p3-approaches",
    children: [],
  },
  "p3-disadvantages": {
    id: "p3-disadvantages",
    slideNumber: 14,
    rank: 3,
    wing: "eval",
    icon: "shield",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Disadvantages",
    title: "Disadvantages",
    presenter: PRESENTERS.eval,
    description: "Singleton is useful, but it also has trade-offs.",
    points: [
      { label: "GLOBAL STATE", text: "Can make behavior harder to track." },
      {
        label: "HARDER TESTING",
        text: "Hidden shared state can complicate unit tests.",
      },
      {
        label: "TIGHT COUPLING",
        text: "Classes can become dependent on a global object.",
      },
      {
        label: "THREADING RISKS",
        text: "A careless lazy implementation may create duplicates.",
      },
    ],
    takeawayLabel: "TRADE-OFFS",
    takeaway: "Global state, testability, coupling, and concurrency require care.",
    visual: "disadvantages-risks",
    parentId: "p3-approaches",
    children: [],
  },
  "p3-examples": {
    id: "p3-examples",
    slideNumber: 15,
    rank: 3,
    wing: "eval",
    icon: "layers",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Real-world examples",
    title: "Real-world examples",
    presenter: PRESENTERS.eval,
    description:
      "A single shared service can be useful in these situations.",
    points: [
      {
        label: "LOGGING",
        text: "Different modules send messages to one logger.",
      },
      {
        label: "APP SETTINGS",
        text: "Modules read the same configuration.",
      },
      {
        label: "SHARED CACHE",
        text: "Components access one cache service.",
      },
    ],
    takeawayLabel: "APPROPRIATE USE",
    takeaway:
      "The pattern is appropriate only if one coordinated instance is needed.",
    visual: "real-world-stack",
    parentId: "p3-approaches",
    children: [],
  },
  "p3-compare": {
    id: "p3-compare",
    slideNumber: 16,
    rank: 3,
    wing: "eval",
    icon: "git",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Creational Patterns",
    title: "Compare four creational patterns",
    presenter: PRESENTERS.eval,
    description: "Each pattern solves a different object-creation problem.",
    points: [
      {
        label: "SINGLETON · How many?",
        text: "Keeps one shared instance.",
      },
      {
        label: "FACTORY · Which object?",
        text: "Chooses and creates an object.",
      },
      {
        label: "BUILDER · How to build?",
        text: "Builds a complex object step by step.",
      },
      {
        label: "PROTOTYPE · Copy what?",
        text: "Creates a new object by copying an existing one.",
      },
    ],
    takeawayLabel: "PATTERN CHOICE",
    takeaway: "Singleton answers 'How many?' — keeping one shared instance.",
    visual: "compare-creational",
    parentId: "p3-approaches",
    children: [],
  },
  "p3-takeaways": {
    id: "p3-takeaways",
    slideNumber: 17,
    rank: 3,
    wing: "eval",
    icon: "spark",
    tier: "PERSON 3 • APPLICATIONS & EVALUATION · ROLL NO. 2024-SE-10",
    shortTitle: "Key takeaways",
    title: "Key takeaways",
    presenter: PRESENTERS.eval,
    description:
      "Remember these points when deciding whether to use Singleton.",
    points: [
      { label: "WHAT IT DOES", text: "Keeps one shared instance." },
      {
        label: "WHERE IT HELPS",
        text: "Logging, settings, shared services.",
      },
      { label: "WHAT TO CHECK", text: "Testing, coupling, thread safety." },
    ],
    takeawayLabel: "CLOSING PRINCIPLE",
    takeaway: "Create once. Share deliberately. Use responsibly.",
    visual: "key-takeaways-compass",
    parentId: "p3-approaches",
    children: [],
  },

  // ================= CLOSING SLIDE (18 / 18) =================
  "sp-closing": {
    id: "sp-closing",
    slideNumber: 18,
    rank: 2,
    wing: "root",
    icon: "spark",
    tier: "CLOSING · SLIDE 18",
    shortTitle: "THANK YOU",
    subCell: "Questions & Discussion",
    title: "THANK YOU",
    presenter: GROUP_PRESENTER,
    description: "Questions & Discussion",
    points: [
      { label: "2024-SE-37", text: "Ubaidullah Shahid — Introduction" },
      { label: "2024-SE-08", text: "Muhammad Ali Rana — Implementation" },
      {
        label: "2024-SE-10",
        text: "Muhammad Fahad — Applications & Evaluation",
      },
    ],
    takeawayLabel: "2024-SE-37   •   2024-SE-08   •   2024-SE-10",
    takeaway: "Singleton Design Pattern · Software Engineering · Java",
    visual: "closing-thankyou",
    parentId: "sp-root",
    children: [],
  },
};
