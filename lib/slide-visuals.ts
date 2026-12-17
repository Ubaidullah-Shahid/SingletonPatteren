import type { WingKey } from "@/lib/singleton-slides";

export function wingMotifSvg(wing: WingKey): string {
  if (wing === "root") {
    const radii = [128, 176, 228, 284, 344, 404];
    return `<svg class="motif" viewBox="0 0 820 820" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
      ${radii.map((r, i) => `<circle cx="410" cy="410" r="${r}" ${i % 2 ? 'stroke-dasharray="2 7"' : ""}/>`).join("")}
      <g class="orbit o1"><circle class="particle" cx="638" cy="410" r="4"/></g>
      <g class="orbit o2"><circle class="particle" cx="410" cy="66" r="3"/><circle class="particle" cx="410" cy="754" r="2.5"/></g>
      <g class="orbit o3"><circle class="particle" cx="234" cy="410" r="3"/></g>
    </svg>`;
  }
  if (wing === "intro") {
    const paths = Array.from({ length: 12 }, (_, i) => {
      const y = 110 + i * 52;
      return `<path class="${i === 5 ? "hl" : ""}" d="M -40 ${y} C 220 ${y - 130 + i * 7}, 560 ${y + 140 - i * 9}, 860 ${y - 40}"/>`;
    }).join("");
    return `<svg class="motif" viewBox="0 0 820 820" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
      <g class="ribbons">${paths}</g>
    </svg>`;
  }
  if (wing === "impl") {
    const traces = [
      "M499 350 H570 L600 320 H830",
      "M499 410 H630 L670 450 H830",
      "M499 470 H550 L590 510 V640 L620 670 V830",
      "M380 300 V230 L350 200 V-10",
      "M450 300 V210 L480 180 H650 L680 150 V-10",
      "M321 380 H230 L200 350 H-10",
      "M321 450 H260 L230 480 V650 L200 680 H-10",
      "M410 520 V590 L440 620 V830",
    ];
    const pads = [
      [570, 350],
      [630, 410],
      [550, 470],
      [380, 230],
      [450, 210],
      [230, 380],
      [260, 450],
      [410, 590],
    ];
    return `<svg class="motif" viewBox="0 0 820 820" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
      ${traces.map((d) => `<path d="${d}"/>`).join("")}
      ${pads.map(([x, y]) => `<circle class="pad" cx="${x}" cy="${y}" r="4"/>`).join("")}
      ${[0, 2, 4, 6].map((idx, k) => `<circle class="pulse-dot" r="3"><animateMotion dur="${3.2 + k * 0.6}s" begin="${k * 0.5}s" repeatCount="indefinite" path="${traces[idx]}"/></circle>`).join("")}
    </svg>`;
  }
  return `<svg class="motif" viewBox="0 0 820 820" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
    <g class="orbit o2">
      <polygon points="410,120 660,265 660,555 410,700 160,555 160,265" stroke-dasharray="6 8"/>
      <polygon points="410,190 600,300 600,520 410,630 220,520 220,300"/>
      <circle class="particle" cx="410" cy="120" r="4"/>
      <circle class="particle" cx="660" cy="555" r="3.2"/>
    </g>
    <circle cx="410" cy="410" r="145" class="hl" stroke-dasharray="3 9"/>
  </svg>`;
}

export function renderSlideVisual(type: string): string {
  const wrap = (label: string, liveText: string, svgBody: string) => `
    <div class="vp-head"><span>${label}</span><span class="vp-live"><i></i>${liveText}</span></div>
    <div class="vp-body">${svgBody}</div>
  `;

  switch (type) {
    case "opening-singleton":
      return wrap(
        "SHARED ARCHITECTURE",
        "01 / 18",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="180" cy="115" r="88" fill="url(#coreGlow)"/>
          <circle cx="180" cy="115" r="78" stroke="var(--accent)" stroke-opacity="0.28" stroke-dasharray="4 6"/>
          <circle cx="180" cy="115" r="56" stroke="var(--accent)" stroke-opacity="0.5"/>

          <!-- Connected Application Callers -->
          ${[
            [52, 46, "Caller A"],
            [308, 46, "Caller B"],
            [52, 184, "Caller C"],
            [308, 184, "Caller D"],
          ]
            .map(
              ([x, y, lbl], i) => `
              <path id="sp-ray-${i}" d="M${x} ${y} L180 115" stroke="var(--accent)" stroke-width="1.6" stroke-opacity="0.65" class="anim-dash"/>
              <circle r="3.2" fill="var(--accent)">
                <animateMotion dur="${1.8 + i * 0.25}s" repeatCount="indefinite" path="M${x} ${y} L180 115"/>
              </circle>
              <rect x="${Number(x) - 38}" y="${Number(y) - 16}" width="76" height="32" rx="9" fill="var(--panel-bg)" stroke="var(--accent)" stroke-width="1.3"/>
              <text x="${x}" y="${Number(y) + 4}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">${lbl}</text>
            `
            )
            .join("")}

          <!-- Central Single Instance -->
          <circle cx="180" cy="115" r="38" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="2.2"/>
          <text x="180" y="111" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800" letter-spacing="0.8">SINGLETON</text>
          <text x="180" y="126" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="700">1 INSTANCE</text>
        </svg>
      `
      );

    case "design-patterns-trio":
      return wrap(
        "DESIGN PATTERN CATEGORIES",
        "CREATIONAL FOCUS",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <!-- Creational Highlighted -->
          <rect x="20" y="18" width="320" height="62" rx="14" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="50" cy="49" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="50" y="53" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">01</text>
          <text x="78" y="44" fill="currentColor" font-size="13" font-weight="800">CREATIONAL</text>
          <text x="78" y="61" fill="currentColor" opacity="0.78" font-size="10.5">How objects are created · e.g. Singleton</text>
          <rect x="262" y="37" width="64" height="24" rx="12" fill="var(--accent)" fill-opacity="0.25"/>
          <text x="294" y="53" text-anchor="middle" fill="currentColor" font-size="9" font-weight="800">THIS TALK</text>

          <!-- Structural -->
          <rect x="20" y="92" width="320" height="56" rx="13" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.2"/>
          <circle cx="50" cy="120" r="13" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.3"/>
          <text x="50" y="124" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">02</text>
          <text x="78" y="116" fill="currentColor" font-size="12.5" font-weight="800">STRUCTURAL</text>
          <text x="78" y="133" fill="currentColor" opacity="0.72" font-size="10.5">How classes and objects fit together</text>

          <!-- Behavioral -->
          <rect x="20" y="160" width="320" height="56" rx="13" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.2"/>
          <circle cx="50" cy="188" r="13" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.3"/>
          <text x="50" y="192" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">03</text>
          <text x="78" y="184" fill="currentColor" font-size="12.5" font-weight="800">BEHAVIORAL</text>
          <text x="78" y="201" fill="currentColor" opacity="0.72" font-size="10.5">How objects communicate</text>
        </svg>
      `
      );

    case "singleton-core":
      return wrap(
        "ONE CLASS → ONE OBJECT → SHARED ACCESS",
        "CORE MODEL",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <!-- Step 1: One Class -->
          <rect x="18" y="56" width="94" height="114" rx="14" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="65" y="88" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="800">ONE CLASS</text>
          <rect x="31" y="102" width="68" height="44" rx="8" fill="currentColor" fill-opacity="0.06" stroke="var(--accent)" stroke-opacity="0.5"/>
          <text x="65" y="128" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">Singleton</text>

          <path d="M112 113 H138" stroke="var(--accent)" stroke-width="2" class="anim-dash"/>
          <polygon points="138,108 146,113 138,118" fill="var(--accent)"/>

          <!-- Step 2: One Instance -->
          <circle cx="192" cy="113" r="44" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="2.2"/>
          <text x="192" y="107" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">ONE</text>
          <text x="192" y="122" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">INSTANCE</text>
          <text x="192" y="140" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="700">@0x7F9A</text>

          <!-- Step 3: Shared Access Callers -->
          ${[48, 113, 178].map(
            (y, i) => `
            <path d="M236 113 C258 113, 256 ${y}, 276 ${y}" stroke="var(--accent)" stroke-width="1.6" class="anim-dash"/>
            <rect x="278" y="${y - 18}" width="66" height="36" rx="9" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.4"/>
            <text x="311" y="${y + 4}" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">Caller ${i + 1}</text>
          `
          ).join("")}
        </svg>
      `
      );

    case "why-singleton-compare":
      return wrap(
        "PROBLEM VS SOLUTION",
        "CONFIGURATION",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <!-- Top: Without Shared Instance -->
          <rect x="14" y="12" width="332" height="92" rx="14" fill="#ef4444" fill-opacity="0.08" stroke="#ef4444" stroke-opacity="0.4"/>
          <text x="28" y="32" fill="#ef4444" font-size="9.5" font-weight="800" letter-spacing="0.8">WITHOUT SHARED INSTANCE · DUPLICATE MANAGERS</text>
          ${[70, 180, 290]
            .map(
              (x, i) => `
              <rect x="${x - 42}" y="46" width="84" height="44" rx="10" fill="currentColor" fill-opacity="0.06" stroke="#ef4444" stroke-opacity="0.5"/>
              <text x="${x}" y="66" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">Config #${i + 1}</text>
              <text x="${x}" y="80" text-anchor="middle" fill="#ef4444" font-size="9">Separate state</text>
            `
            )
            .join("")}

          <!-- Bottom: With Singleton -->
          <rect x="14" y="118" width="332" height="100" rx="14" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="28" y="138" fill="var(--accent)" font-size="9.5" font-weight="800" letter-spacing="0.8">WITH SINGLETON · ONE CONFIG SERVICE</text>
          ${[56, 180, 304]
            .map(
              (x, i) => `
              <rect x="${x - 32}" y="148" width="64" height="24" rx="7" fill="currentColor" fill-opacity="0.08" stroke="var(--accent)" stroke-opacity="0.45"/>
              <text x="${x}" y="164" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Module ${i + 1}</text>
              <path d="M${x} 172 L180 184" stroke="var(--accent)" stroke-width="1.5" class="anim-dash"/>
            `
            )
            .join("")}
          <rect x="108" y="182" width="144" height="28" rx="9" fill="var(--accent)" fill-opacity="0.28" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="180" y="200" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">1 Shared Config</text>
        </svg>
      `
      );

    case "four-key-parts":
      return wrap(
        "ANATOMY OF CONTROL",
        "4 KEY PARTS",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [16, 18, "01", "Private Constructor", "Blocks new Singleton()"],
            [186, 18, "02", "Static Instance", "Holds the single object"],
            [16, 122, "03", "Public Access Method", "getInstance() entry"],
            [186, 122, "04", "Single Instance", "Same reference returned"],
          ]
            .map(
              ([x, y, num, title, sub]) => `
              <rect x="${x}" y="${y}" width="158" height="88" rx="14" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="${Number(x) + 14}" y="${Number(y) + 24}" fill="var(--accent)" font-size="10" font-weight="800" letter-spacing="1">PART ${num}</text>
              <text x="${Number(x) + 14}" y="${Number(y) + 48}" fill="currentColor" font-size="12" font-weight="800">${title}</text>
              <text x="${Number(x) + 14}" y="${Number(y) + 68}" fill="currentColor" opacity="0.75" font-size="9.5">${sub}</text>
            `
            )
            .join("")}
          <circle cx="180" cy="114" r="14" fill="var(--panel-bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="180" y="118" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">1</text>
        </svg>
      `
      );

    case "where-use-hub":
      return wrap(
        "SHARED SERVICES",
        "3 USE CASES",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <rect x="20" y="76" width="96" height="74" rx="14" fill="currentColor" fill-opacity="0.06" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="68" y="109" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">App Modules</text>
          <text x="68" y="126" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">Multiple callers</text>

          ${[
            [42, "LOGGER", "Central log stream"],
            [114, "CONFIGURATION", "Common app settings"],
            [186, "CACHE MANAGER", "Shared cached data"],
          ]
            .map(
              ([y, title, desc]) => `
              <path d="M116 113 C148 113, 148 ${y}, 178 ${y}" stroke="var(--accent)" stroke-width="1.6" class="anim-dash"/>
              <circle r="3" fill="var(--accent)">
                <animateMotion dur="2.1s" repeatCount="indefinite" path="M116 113 C148 113, 148 ${y}, 178 ${y}"/>
              </circle>
              <rect x="180" y="${Number(y) - 24}" width="162" height="48" rx="12" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="196" y="${Number(y) - 3}" fill="currentColor" font-size="11.5" font-weight="800">${title}</text>
              <text x="196" y="${Number(y) + 14}" fill="currentColor" opacity="0.75" font-size="9.5">${desc}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "how-it-works-flow":
      return wrap(
        "DECISION FLOW",
        "STEPS 1 → 4",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <!-- 1 Request -->
          <rect x="112" y="8" width="136" height="34" rx="10" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="180" y="29" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">1 · REQUEST</text>
          <path d="M180 42 V60" stroke="var(--accent)" stroke-width="1.6" class="anim-dash"/>

          <!-- 2 Check -->
          <polygon points="180,60 258,92 180,124 102,92" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.7"/>
          <text x="180" y="89" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">2 · CHECK</text>
          <text x="180" y="103" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="9">instance == null?</text>

          <!-- 3A Create (Left) & 3B Reuse (Right) -->
          <path d="M102 92 H58 V128" stroke="var(--accent)" stroke-width="1.5" class="anim-dash"/>
          <text x="72" y="84" fill="var(--accent)" font-size="9" font-weight="800">YES</text>
          <rect x="16" y="128" width="126" height="40" rx="10" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="79" y="146" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">3A · CREATE</text>
          <text x="79" y="160" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9">new Singleton()</text>

          <path d="M258 92 H302 V128" stroke="var(--accent)" stroke-width="1.5" class="anim-dash"/>
          <text x="274" y="84" fill="var(--accent)" font-size="9" font-weight="800">NO</text>
          <rect x="218" y="128" width="126" height="40" rx="10" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="281" y="146" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">3B · REUSE</text>
          <text x="281" y="160" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9">Return saved object</text>

          <path d="M79 168 V182 H281 V168 M180 182 V190" stroke="var(--accent)" stroke-width="1.5" class="anim-dash"/>

          <!-- 4 Return -->
          <rect x="96" y="190" width="168" height="32" rx="10" fill="var(--accent)" fill-opacity="0.26" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="180" y="210" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">4 · RETURN INSTANCE</text>
        </svg>
      `
      );

    case "uml-class-box":
      return wrap(
        "STANDARD UML DIAGRAM",
        "CLASS VIEW",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <rect x="44" y="16" width="272" height="174" rx="14" fill="var(--accent)" fill-opacity="0.1" stroke="var(--accent)" stroke-width="2"/>
          <!-- Class Title Compartment -->
          <line x1="44" y1="54" x2="316" y2="54" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="180" y="40" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">Singleton</text>

          <!-- Fields Compartment -->
          <line x1="44" y1="96" x2="316" y2="96" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="64" y="80" fill="currentColor" font-size="12" font-family="var(--mono)" text-decoration="underline">- instance : Singleton</text>

          <!-- Methods Compartment -->
          <text x="64" y="120" fill="currentColor" font-size="12" font-family="var(--mono)">- Singleton()</text>
          <text x="64" y="146" fill="currentColor" font-size="12" font-family="var(--mono)" text-decoration="underline">+ getInstance() : Singleton</text>
          <text x="64" y="172" fill="currentColor" font-size="12" font-family="var(--mono)">+ display() : void</text>

          <!-- Legend -->
          <text x="180" y="212" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="10" font-weight="600">− private   ·   + public   ·   underlined = static</text>
        </svg>
      `
      );

    case "lazy-init-gate":
      return wrap(
        "LAZY INITIALIZATION",
        "ON FIRST CALL",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <rect x="20" y="18" width="320" height="44" rx="11" fill="currentColor" fill-opacity="0.06" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="180" y="37" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="800">STATIC FIELD</text>
          <text x="180" y="53" text-anchor="middle" fill="currentColor" font-size="11.5" font-family="var(--mono)">private static Singleton instance = null;</text>

          <path d="M180 62 V84" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>

          <rect x="34" y="84" width="292" height="58" rx="12" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="180" y="108" text-anchor="middle" fill="currentColor" font-size="11.5" font-family="var(--mono)" font-weight="700">if (instance == null)</text>
          <text x="180" y="128" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.5">instance = new Singleton(); // created once</text>

          <path d="M180 142 V164" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>

          <rect x="64" y="164" width="232" height="46" rx="11" fill="var(--accent)" fill-opacity="0.24" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="180" y="191" text-anchor="middle" fill="currentColor" font-size="12" font-family="var(--mono)" font-weight="800">return instance;</text>
        </svg>
      `
      );

    case "same-object-check":
      return wrap(
        "REFERENCE COMPARISON",
        "FIRST == SECOND",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <rect x="24" y="34" width="114" height="46" rx="11" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="81" y="54" text-anchor="middle" fill="currentColor" font-size="12" font-family="var(--mono)" font-weight="700">first</text>
          <text x="81" y="70" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">getInstance()</text>

          <rect x="222" y="34" width="114" height="46" rx="11" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="279" y="54" text-anchor="middle" fill="currentColor" font-size="12" font-family="var(--mono)" font-weight="700">second</text>
          <text x="279" y="70" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">getInstance()</text>

          <path d="M81 80 L152 122" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>
          <path d="M279 80 L208 122" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>

          <rect x="92" y="122" width="176" height="48" rx="13" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="2"/>
          <text x="180" y="144" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">Same Heap Object</text>
          <text x="180" y="160" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="var(--mono)">Singleton @ 0x4A2E</text>

          <rect x="96" y="184" width="168" height="32" rx="999" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.5"/>
          <text x="180" y="204" text-anchor="middle" fill="#10b981" font-size="11.5" font-family="var(--mono)" font-weight="800">first == second → true</text>
        </svg>
      `
      );

    case "reference-diagram":
      return wrap(
        "CALL SEQUENCE TIMELINE",
        "OUTPUT: TRUE",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <!-- First Call -->
          <rect x="18" y="18" width="150" height="72" rx="13" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="93" y="42" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="800">FIRST CALL</text>
          <text x="93" y="61" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">No object exists</text>
          <text x="93" y="77" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">→ create one</text>

          <!-- Second Call -->
          <rect x="192" y="18" width="150" height="72" rx="13" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="267" y="42" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="800">SECOND CALL</text>
          <text x="267" y="61" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Object exists</text>
          <text x="267" y="77" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">→ return it again</text>

          <path d="M93 90 V132 H122" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>
          <path d="M267 90 V132 H238" stroke="var(--accent)" stroke-width="1.8" class="anim-dash"/>

          <!-- Shared Box -->
          <rect x="122" y="112" width="116" height="44" rx="12" fill="var(--accent)" fill-opacity="0.24" stroke="var(--accent)" stroke-width="2"/>
          <text x="180" y="138" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">ONE OBJECT</text>

          <text x="58" y="136" text-anchor="middle" fill="currentColor" font-size="11" font-family="var(--mono)" font-weight="700">first</text>
          <text x="302" y="136" text-anchor="middle" fill="currentColor" font-size="11" font-family="var(--mono)" font-weight="700">second</text>

          <rect x="98" y="176" width="164" height="34" rx="10" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.5"/>
          <text x="180" y="197" text-anchor="middle" fill="#10b981" font-size="12" font-family="var(--mono)" font-weight="800">Output: true</text>
        </svg>
      `
      );

    case "approaches-matrix":
      return wrap(
        "CREATION STRATEGIES",
        "4 APPROACHES",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [18, 20, "EAGER", "At class loading"],
            [188, 20, "LAZY", "On first request"],
            [18, 122, "THREAD-SAFE", "Guarded concurrency"],
            [188, 122, "STATIC INIT", "JVM class guarantee"],
          ]
            .map(
              ([x, y, t, s]) => `
              <rect x="${x}" y="${y}" width="154" height="86" rx="14" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="${Number(x) + 77}" y="${Number(y) + 38}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">${t}</text>
              <text x="${Number(x) + 77}" y="${Number(y) + 58}" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="10">${s}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "advantages-pillars":
      return wrap(
        "ARCHITECTURAL STRENGTHS",
        "4 ADVANTAGES",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [18, "ONE SHARED INSTANCE", "Avoids multiple manager objects"],
            [68, "CENTRAL ACCESS", "One place to obtain the service"],
            [118, "RESOURCE CONTROL", "Coordinates shared resources"],
            [168, "CONSISTENT STATE", "Settings and state stay together"],
          ]
            .map(
              ([y, title, sub]) => `
              <rect x="22" y="${y}" width="316" height="40" rx="10" fill="#10b981" fill-opacity="0.13" stroke="#10b981" stroke-opacity="0.65" stroke-width="1.4"/>
              <circle cx="42" cy="${Number(y) + 20}" r="6" fill="#10b981"/>
              <text x="58" y="${Number(y) + 17}" fill="currentColor" font-size="10.5" font-weight="800">${title}</text>
              <text x="58" y="${Number(y) + 31}" fill="currentColor" opacity="0.76" font-size="9.5">${sub}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "disadvantages-risks":
      return wrap(
        "ENGINEERING TRADE-OFFS",
        "4 CAUTIONS",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [18, 20, "GLOBAL STATE", "Harder to track behavior"],
            [188, 20, "HARDER TESTING", "Hidden shared test state"],
            [18, 122, "TIGHT COUPLING", "Depends on global object"],
            [188, 122, "THREADING RISKS", "Duplicate risk if careless"],
          ]
            .map(
              ([x, y, t, s]) => `
              <rect x="${x}" y="${y}" width="154" height="86" rx="14" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.5"/>
              <text x="${Number(x) + 77}" y="${Number(y) + 36}" text-anchor="middle" fill="#d97706" font-size="11.5" font-weight="800">${t}</text>
              <text x="${Number(x) + 77}" y="${Number(y) + 56}" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="9.8">${s}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "real-world-stack":
      return wrap(
        "PRODUCTION SERVICES",
        "REAL-WORLD",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [24, "LOGGING", "One unified logger across modules"],
            [92, "APP SETTINGS", "Consistent configuration values"],
            [160, "SHARED CACHE", "Coordinated in-memory cache"],
          ]
            .map(
              ([y, t, s]) => `
              <rect x="26" y="${y}" width="308" height="50" rx="12" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
              <circle cx="52" cy="${Number(y) + 25}" r="8" fill="var(--accent)" fill-opacity="0.28" stroke="var(--accent)"/>
              <text x="72" y="${Number(y) + 22}" fill="currentColor" font-size="12" font-weight="800">${t}</text>
              <text x="72" y="${Number(y) + 38}" fill="currentColor" opacity="0.78" font-size="10">${s}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "compare-creational":
      return wrap(
        "CREATIONAL COMPARISON",
        "4 PATTERNS",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [18, 20, "SINGLETON", "How many?", "One shared instance", true],
            [188, 20, "FACTORY", "Which object?", "Chooses & creates", false],
            [18, 122, "BUILDER", "How to build?", "Step-by-step complex", false],
            [188, 122, "PROTOTYPE", "Copy what?", "Clones existing one", false],
          ]
            .map(
              ([x, y, t, q, s, hl]) => `
              <rect x="${x}" y="${y}" width="154" height="86" rx="14" fill="var(--accent)" fill-opacity="${hl ? "0.22" : "0.09"}" stroke="var(--accent)" stroke-width="${hl ? "2" : "1.3"}"/>
              <text x="${Number(x) + 77}" y="${Number(y) + 28}" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">${t}</text>
              <text x="${Number(x) + 77}" y="${Number(y) + 48}" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="800">${q}</text>
              <text x="${Number(x) + 77}" y="${Number(y) + 66}" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9.5">${s}</text>
            `
            )
            .join("")}
        </svg>
      `
      );

    case "key-takeaways-compass":
      return wrap(
        "DECISION SUMMARY",
        "TAKEAWAYS",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          ${[
            [20, "WHAT IT DOES", "Keeps one shared instance"],
            [78, "WHERE IT HELPS", "Logging · settings · shared services"],
            [136, "WHAT TO CHECK", "Testing · coupling · thread safety"],
          ]
            .map(
              ([y, k, v]) => `
              <rect x="24" y="${y}" width="312" height="46" rx="11" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="42" y="${Number(y) + 20}" fill="var(--accent)" font-size="10" font-weight="800">${k}</text>
              <text x="42" y="${Number(y) + 36}" fill="currentColor" font-size="11" font-weight="700">${v}</text>
            `
            )
            .join("")}
          <text x="180" y="210" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">Create once · Share deliberately · Use responsibly</text>
        </svg>
      `
      );

    default: // closing-thankyou
      return wrap(
        "PRESENTATION COMPLETE",
        "18 / 18",
        `
        <svg class="vp-svg" viewBox="0 0 360 230" fill="none">
          <rect x="22" y="16" width="316" height="198" rx="18" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="180" y="54" text-anchor="middle" fill="var(--accent)" font-size="22" font-weight="800">✦</text>
          <text x="180" y="88" text-anchor="middle" fill="currentColor" font-size="20" font-weight="800" letter-spacing="1.5">THANK YOU</text>
          <text x="180" y="110" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="11.5">Questions &amp; Discussion</text>
          ${[
            [68, "2024-SE-37", "Ubaidullah"],
            [180, "2024-SE-08", "Ali Rana"],
            [292, "2024-SE-10", "Fahad"],
          ]
            .map(
              ([x, roll, name]) => `
              <rect x="${Number(x) - 46}" y="134" width="92" height="54" rx="11" fill="var(--panel-bg)" stroke="var(--accent)" stroke-width="1.3"/>
              <text x="${x}" y="156" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-family="var(--mono)" font-weight="700">${roll}</text>
              <text x="${x}" y="174" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">${name}</text>
            `
            )
            .join("")}
        </svg>
      `
      );
  }
}
