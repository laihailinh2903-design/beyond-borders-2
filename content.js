/* =====================================================================
   BEYOND BORDERS — PUBLIC CONTENT FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change text, statistics,
   images, documents and contact details. The layout and interactions
   in script.js read everything from here.

   Rules of thumb
   • Keep every `id` unchanged — links, deep links (#project-germany) and
     evidence connections depend on them.
   • Empty strings ("") and empty lists ([]) are hidden automatically.
     Nothing half-finished is ever shown on the public site.
   • `published: false` keeps an item in this file but off the website.
   • Image paths are relative to index.html, e.g. "assets/images/journey/cbre-01.webp".
   • Use British English in all public text.

   Image object format (used everywhere images are accepted):
     { src: "assets/images/...", alt: "What the image shows",
       caption: "", credit: "", date: "", relevance: "",
       type: "photo" | "figure" }      // "figure" = chart/table: never cropped

   Document object format:
     { title: "", href: "assets/documents/file.pdf", author: "", date: "",
       relevance: "", format: "PDF" }
   ===================================================================== */

window.PORTFOLIO_CONTENT = {

  /* ------------------------------------------------------------------ */
  site: {
    /* Header brand: `brand` is always shown; `brandSuffix` is added after an em dash on
       wide screens only. The site title and favicon keep the Beyond Borders identity. */
    brand: "LAI HAI LINH",
    brandSuffix: "GLOBAL BUSINESS",
    title: "Lai Hai Linh — Beyond Borders | Global Business Portfolio",
    description:
      "E-portfolio of Lai Hai Linh, Bachelor of Business (Global Business) student at RMIT University Vietnam: international business research, commercial analysis and stakeholder collaboration.",
    /* Leave empty until the site has a real public address. */
    canonicalUrl: "",
    ogImage: "" // absolute URL, only once a public address and approved image exist
  },

  /* ------------------------------------------------------------------ */
  profile: {
    name: "LAI HAI LINH",
    displayName: "Lai Hai Linh",
    degree: "Bachelor of Business — Global Business",
    institution: "RMIT University Vietnam",
    location: "Hanoi, Vietnam",
    identity: "A Global Perspective. An Analytical Mindset.",
    focusLine: "Global Business · Research · Commercial Analysis",
    statement:
      "Connecting markets, disciplines and analytical evidence to support informed business decisions."
  },

  /* Hero background slideshow (decorative photos, no alt text needed).
     Shown in this order and looped. Each slide: `src` (relative path, exact
     filename and extension), `focalPoint` = CSS background-position on wide
     screens, `focalPointMobile` = the same at ≤720px. `interval` = ms each photo
     is shown; `transition` = crossfade ms. `overlay` = navy strength on the text
     side (0–1). An empty `slides` list falls back to the plain navy background;
     a single slide shows a still photo without the slideshow controls. */
  hero: {
    slideshow: {
      interval: 3000,
      transition: 700,   // crossfade ms
      zoomFrom: 1.1,     // each photo starts at this scale and slowly zooms out to 1 (1 = no zoom)
      overlay: 0.9,
      slides: [
        { src: "assets/images/hero/background photo.jpeg",   focalPoint: "62% 55%", focalPointMobile: "64% 55%" },
        { src: "assets/images/hero/background photo 1.jpeg", focalPoint: "58% 62%", focalPointMobile: "55% 60%" },
        { src: "assets/images/hero/background photo 2.webp", focalPoint: "60% 50%", focalPointMobile: "68% 50%" },
        { src: "assets/images/hero/background photo 3.jpeg", focalPoint: "55% 55%", focalPointMobile: "65% 55%" },
        { src: "assets/images/hero/background photo 4.JPG",  focalPoint: "55% 45%", focalPointMobile: "72% 40%" }
      ]
    },
    primaryAction: { label: "Explore My Work", target: "#projects" },
    secondaryAction: { label: "View CV" } // shown only when contact.cv.href is set
  },

  /* Approved headline metrics — verified by the portfolio owner.
     Keep these consistent with About and the experience details. */
  metrics: [
    // icon: decorative outline icon on the Hero card (globe | chart | people | hand)
    { id: "metric-countries", value: "15", label: "Countries researched across 3 continents", icon: "globe" },
    { id: "metric-shortlist", value: "83.3%", label: "Shortlist conversion rate on proposals I supported (CBRE)", evidence: "experience-cbre", icon: "chart" },
    { id: "metric-participants", value: "250+", label: "Participants supported (SIFE & SAT)", evidence: "experience-sife-sat", icon: "people" },
    { id: "metric-aid", value: "50+", label: "Individuals personally connected to aid (LE Fund)", evidence: "experience-charity", icon: "hand" }
  ],

  /* ------------------------------------------------------------------ */
  about: {
    label: "01 / About",
    heading: "About Me",
    facts: [
      { term: "Programme", value: "Bachelor of Business – Global Business" },
      { term: "Institution", value: "RMIT University Vietnam" },
      { term: "Study Period", value: "October 2023 – January 2027 (Expected)" },
      { term: "Based in", value: "Hanoi, Vietnam" }
    ],
    paragraphs: [
      "I am a final-year Global Business student at RMIT University Vietnam with a growing interest in commercial and financial analysis. Through academic research on 15 countries and an exchange semester at ESSCA Budapest, I have developed a multidimensional understanding of how economic conditions, regulatory frameworks and cultural differences influence business decisions. My coursework in finance and economics has further strengthened my interest in using quantitative evidence to evaluate commercial opportunities. I have applied this analytical approach at CBRE, contributing to industrial property proposals that achieved an 83.3% shortlist conversion rate, while my experience in the manufacturing sector has broadened my understanding of cross-border business operations.",
      "Beyond analytical skills, I recognise the importance of understanding stakeholder needs and translating them into practical solutions. Supporting over 250 participants through student-led initiatives and helping connect more than 50 individuals with charitable assistance as a representative of LE Charity Fund have strengthened my ability to coordinate resources, communicate across diverse groups and respond to different needs. Combining these interpersonal capabilities with my analytical and commercial foundation, I am seeking graduate and internship opportunities in business research, commercial analysis and business planning within internationally oriented organisations, while progressively developing specialised expertise in International Financial Management."
    ],
    /* Short subheading shown above each paragraph (same order as `paragraphs`). */
    paragraphHeadings: ["Academic & Commercial Foundation", "Stakeholder Engagement & Career Direction"],
    /* Exact phrases inside `paragraphs` shown with a subtle teal emphasis.
       Each must match the paragraph text exactly; unmatched phrases are ignored. */
    highlights: ["15 countries", "83.3% shortlist conversion rate", "over 250 participants", "more than 50 individuals"],
    focusAreas: [
      "Global Business Strategy",
      "Market Research",
      "Commercial Analysis",
      "Economic & Financial Analysis",
      "Cross-cultural Collaboration"
    ],
    /* Optional — hidden until real, authorised assets exist. */
    portrait: { src: "assets/images/about/lai-hai-linh-portrait.webp", alt: "Portrait of Lai Hai Linh" },
    /* Optional — add only an approved quotation with written permission. */
    quote: { text: "", attribution: "", role: "" }
  },

  /* ------------------------------------------------------------------ */
  /* Global Footprint. `lat`/`lon` place the marker (approximate national
     reference point, not a city claim). `modes` decides which map mode
     shows the country. `exposure` keys: research | education | business |
     client | professional.  `evidence` entries with an `id` link to a
     detail window; entries with only `label` display as plain text.      */
  footprint: {
    heading: "Global Footprint",
    statement:
      "A geographical view of the markets I have studied and the international environments I have engaged with.",
    /* Shared introduction shown under the heading in every map mode. */
    intro:
      "As a Global Business student at RMIT University, I have developed an international perspective through academic research, overseas study and cross-border professional experience. Examining diverse markets across Asia, Europe and Oceania has strengthened my understanding of how economic, regulatory and cultural differences influence business decisions. Beyond the classroom, engaging with international business partners has allowed me to connect academic knowledge with commercial realities. Together, these experiences have shaped my ability to analyse business challenges from multiple perspectives and adapt to different market environments.",
    exploreLabel: "Explore my Global Footprint", // shown in capitals above the map mode selector
    note:
      "Illustrative map of professional and academic exposure. Markers indicate subject matter or working relationships, not travel or physical presence, unless stated. Not all 15 countries researched are shown.",
    attribution: "Base map: Natural Earth (public domain), 1:110m land data.",
    modes: [
      { id: "research", label: "Academic Research",
        description: "Countries explored through academic research, including selected projects and additional coursework at RMIT and ESSCA." },
      { id: "international", label: "International Experience",
        description: "International education, business interaction and client exposure through study and work." }
    ],
    exposureTypes: {
      research: "Academic research",
      professional: "Professional experience",
      education: "International education",
      business: "Business interaction",
      client: "Client exposure"
    },
    countries: [
      { id: "vietnam", name: "Vietnam", lat: 16.0, lon: 106.5, modes: ["research", "international"],
        exposure: ["research", "professional"],
        research: "Researched through a financial valuation of FPT Corporation, an Austria–Vietnam market entry proposal, a Vietnam–Canada global value chain study and a business strategy for a Hanoi boutique hotel.",
        international: "Home base for my professional experience at CBRE Vietnam and LE Transformer.",
        presence: true,
        evidence: [{ id: "project-fpt-valuation" }, { id: "project-austria-vietnam" }, { id: "project-global-value-chain" }, { id: "project-golden-lotus" },
                   { id: "experience-cbre" }, { id: "experience-le-transformer" }] },
      { id: "laos", name: "Laos", lat: 19.5, lon: 102.5, modes: ["research"],
        exposure: ["research"],
        research: "Analysis of monetary policy transmission, interest rates and financial market structures.",
        researchCourse: "Money and Debt Markets" },
      { id: "germany", name: "Germany", lat: 51.2, lon: 10.4, modes: ["research", "international"],
        exposure: ["research", "business"],
        research: "Analysed household consumption, investment and macroeconomic performance in a group project for Macroeconomics for Decision Making.",
        international: "International partner communication at LE Transformer.",
        evidence: [{ id: "project-germany" }, { id: "experience-le-transformer" }] },
      { id: "maldives", name: "Maldives", lat: 3.2, lon: 73.2, modes: ["research"],
        exposure: ["research"],
        research: "Analysis of macroeconomic performance, tourism dependence and post-pandemic economic recovery.",
        researchCourse: "Macroeconomics for Decision Making" },
      { id: "austria", name: "Austria", lat: 47.6, lon: 14.1, modes: ["research"],
        exposure: ["research"],
        research: "Researched Austria's chocolate industry and export profile for a market entry proposal during the ESSCA exchange (Doing Business in Central and Eastern Europe).",
        evidence: [{ id: "project-austria-vietnam" }] },
      { id: "canada", name: "Canada", lat: 56.1, lon: -106.3, modes: ["research"],
        exposure: ["research"],
        research: "Compared with Vietnam in two assessments on smartphone value chain participation, trade policy and economic resilience (Business in the Globalised Economy).",
        evidence: [{ id: "project-global-value-chain" }] },
      { id: "hungary", name: "Hungary", lat: 47.5, lon: 19.0, modes: ["international"],
        exposure: ["education", "business"],
        international: "International exchange at ESSCA School of Management, Budapest (September–December 2025), including company-based learning with Hungarian family-owned businesses.",
        presence: true,
        evidence: [{ id: "experience-essca" }] },
      { id: "japan", name: "Japan", lat: 36.2, lon: 138.3, modes: ["international"],
        exposure: ["business", "client"],
        international: "Export operations support and partner communication at LE Transformer; client requirements supported at CBRE.",
        evidence: [{ id: "experience-le-transformer" }, { id: "experience-cbre" }] },
      { id: "cambodia", name: "Cambodia", lat: 12.6, lon: 104.9, modes: ["international"],
        exposure: ["business"],
        international: "International partner communication at LE Transformer.",
        evidence: [{ id: "experience-le-transformer" }] },
      { id: "china", name: "China", lat: 35.0, lon: 104.0, modes: ["international"],
        exposure: ["business", "client"],
        international: "International partner communication at LE Transformer; client requirements and business engagement initiatives at CBRE.",
        evidence: [{ id: "experience-le-transformer" }, { id: "experience-cbre" }] },
      { id: "singapore", name: "Singapore", lat: 1.35, lon: 103.8, modes: ["international"],
        exposure: ["business"],
        international: "International partner communication at LE Transformer.",
        evidence: [{ id: "experience-le-transformer" }] },
      { id: "belgium", name: "Belgium", lat: 50.6, lon: 4.6, modes: ["international"],
        exposure: ["business"],
        international: "International partner communication at LE Transformer.",
        evidence: [{ id: "experience-le-transformer" }] },
      { id: "sweden", name: "Sweden", lat: 60.1, lon: 15.0, modes: ["international"],
        exposure: ["client"],
        international: "Client requirements supported at CBRE.",
        evidence: [{ id: "experience-cbre" }] },
      { id: "south-korea", name: "South Korea", lat: 36.4, lon: 127.9, modes: ["international"],
        exposure: ["client"],
        international: "Client requirements supported at CBRE.",
        evidence: [{ id: "experience-cbre" }] },
      /* Awaiting owner confirmation (Dec 2026): the records name only a course (Australia:
         Business Decision Making; New Zealand: Corporate Finance) or nothing (Thailand), not a
         research topic. Hidden from the map while `confirmed: false`; add `research` (topic) and
         `researchCourse`, then set `confirmed: true` to show them again. */
      { id: "australia", name: "Australia", lat: -25.3, lon: 134.5, modes: ["research"], confirmed: false,
        exposure: ["research"], research: "", researchCourse: "" },
      { id: "new-zealand", name: "New Zealand", lat: -41.5, lon: 172.8, modes: ["research"], confirmed: false,
        exposure: ["research"], research: "", researchCourse: "" },
      { id: "thailand", name: "Thailand", lat: 15.5, lon: 101.0, modes: ["research"], confirmed: false,
        exposure: ["research"], research: "", researchCourse: "" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Selected Academic Projects. Single source for the cards, the project
     windows, and every link to them (Global Footprint, Capability Compass,
     Applied Skillset). Optional fields are hidden when empty.
     • image: card preview. fit "cover" = photograph, "contain" = chart/slide
       (shown whole on a white panel). Exact paths, spaces and capitals kept.
     • evidence: images in the window (shown whole, click to enlarge).
       evidenceLayout: "pair" (default for 2), "lead" (first full width, rest
       in pairs) or "stack" (one per row, for wide tables).
     • documents: full academic files, opened on request in the embedded
       viewer. kind "report" | "presentation"; pages/size verified from the
       files themselves.
     • contributions: individual work. For group work set group: true and
       contributionsHeading "My Contributions"; groupNote explains the split.
     • capabilities shown in each window come from capabilities[].evidence. */
  projectsSection: {
    label: "02 / Selected Academic Work",
    heading: "Selected Academic Projects",
    statement: "Applying business, financial and economic knowledge to real-world challenges through research and analysis.",
    closing: "From understanding business contexts to supporting informed decisions."
  },
  projects: [
    {
      id: "project-fpt-valuation", published: true, number: "01",
      category: "Financial Analysis & Valuation",
      title: "FPT Financial Valuation",
      summary: "Financial forecasting and equity valuation using historical corporate financial statements and a two-stage dividend discount model.",
      course: "Corporate Finance", institution: "RMIT University Vietnam",
      year: "2026", projectType: "Individual academic project",
      cardTags: ["Financial Modelling", "Corporate Valuation", "Financial Forecasting"],
      objective: "Evaluate FPT Corporation's financial performance and estimate its equity value through financial forecasting and corporate valuation methods.",
      tools: ["Microsoft Excel", "Financial Statement Analysis", "CAPM", "WACC", "Two-stage Dividend Discount Model"],
      skills: ["Financial Modelling", "Financial Forecasting", "Corporate Valuation", "Financial Interpretation"],
      outcome: "Developed a five-year financial forecast and equity valuation model to assess FPT's valuation under stated financial assumptions.",
      outcomeNote: "All valuation figures are historical academic model estimates prepared for coursework. They are not current investment advice. The project was not commissioned by FPT Corporation.",
      contributions: [
        "Analysed historical financial performance from 2021 to 2025.",
        "Developed a five-year income statement forecast covering 2026–2030.",
        "Estimated the cost of equity using CAPM and calculated WACC.",
        "Established financial assumptions covering revenue growth, profitability, dividend distributions and capital structure.",
        "Applied a two-stage dividend discount model to estimate intrinsic equity value."
      ],
      image: { src: "assets/images/projects/FPT valuation/cover.jpg", fit: "cover", position: "50% 40%",
        alt: "FPT Corporation office towers in Hanoi" },
      evidenceLayout: "stack",
      evidence: [
        { src: "assets/images/projects/FPT valuation/evidence-01.png",
          alt: "Table of general valuation assumptions with values, units and sources",
          caption: "Valuation assumptions and cost of capital: risk-free rate, market risk premium, beta, cost of debt, effective tax rate, target capital structure and terminal growth rate, each with its source or justification, combined into WACC." },
        { src: "assets/images/projects/FPT valuation/evidence-02.png",
          alt: "Income statement table with actual figures for 2021–2025 and forecasts for 2026–2030",
          caption: "Historical financial performance (2021–2025 actual) and the five-year income statement forecast (2026–2030), from revenue and margins to net income and projected dividends (VND million)." },
        { src: "assets/images/projects/FPT valuation/evidence-03.png",
          alt: "Two-stage dividend discount model table with projected dividends and terminal value",
          caption: "Two-stage dividend discount model: projected dividends per share for 2026–2030, terminal value and the resulting intrinsic value per share. A historical academic model estimate, not investment advice." }
      ],
      documents: [
        { href: "assets/documents/projects/fpt-valuation.pdf", kind: "report",
          title: "FPT Financial Valuation — Written Report", format: "PDF", pages: 24, size: "2.6 MB" }
      ],
      takeaway: "Financial valuation requires critical judgement about business performance, growth assumptions and uncertainty, alongside technical modelling skills."
    },
    {
      id: "project-germany", published: true, number: "02",
      category: "Economic & Quantitative Analysis",
      title: "Germany Macroeconomic Analysis",
      summary: "An empirical investigation of household consumption, investment and macroeconomic performance using German economic data.",
      course: "Macroeconomics for Decision Making", institution: "RMIT University Vietnam",
      year: "2026", projectType: "Group academic project", group: true,
      cardTags: ["Quantitative Analysis", "OLS Regression", "Economic Interpretation"],
      objective: "Investigate the relationships between household consumption, investment and wider macroeconomic performance in Germany.",
      tools: ["Microsoft Excel", "OLS Regression", "Descriptive Statistics", "Residual Analysis", "Durbin–Watson Statistic", "Dummy Variable Modelling"],
      skills: ["Quantitative Analysis", "Economic Interpretation", "Data Visualisation", "Model Evaluation", "Critical Thinking"],
      outcome: "Developed and evaluated alternative household consumption models, contributing to a broader group assessment of Germany's aggregate expenditure and macroeconomic performance.",
      outcomeNote: "Group academic project. The overall assessment, including the investment analysis, was shared across the group; my individual contributions are listed below.",
      contributionsHeading: "My Contributions",
      contributions: [
        "Collected and analysed 20 years of German household income and consumption data covering 2006–2025.",
        "Estimated household consumption functions using OLS regression.",
        "Evaluated model performance through residual analysis and statistical diagnostics.",
        "Introduced a COVID-19 dummy variable to examine how external shocks affected the model.",
        "Compared empirical findings with alternative economic theories.",
        "Contributed to the group's analysis of aggregate expenditure and economic growth."
      ],
      image: { src: "assets/images/projects/germany-macroeconomics/cover.jpeg", fit: "cover", position: "50% 50%",
        alt: "Stacks of euro coins in front of the German flag" },
      evidenceLayout: "lead",
      evidence: [
        { src: "assets/images/projects/germany-macroeconomics/evidence 1.png",
          alt: "Table and stacked bar chart of contributions to German real GDP growth, 2006–2025",
          caption: "Contributions of household consumption, investment and other components to Germany's real GDP growth, 2006–2025 (Eurostat data), supporting the group's analysis of aggregate expenditure and growth." },
        { src: "assets/images/projects/germany-macroeconomics/evidence 2.png",
          alt: "Excel regression output with residual table and residual bar chart",
          caption: "Baseline consumption function: OLS regression of real household spending on real disposable income (20 annual observations), with residuals highlighting the 2020–2021 deviations." },
        { src: "assets/images/projects/germany-macroeconomics/evidence 3.png",
          alt: "Excel regression output with a COVID-19 dummy variable and a line-fit plot",
          caption: "Extended model with a COVID-19 dummy variable for 2020–2021: regression output, residuals and a line-fit plot of actual against predicted household spending." }
      ],
      documents: [
        { href: "assets/documents/projects/germany-macroeconomics.pdf", kind: "presentation", group: true,
          title: "Germany Macroeconomic Analysis — Group Presentation", format: "PDF", pages: 13, size: "2.6 MB",
          note: "Group academic submission: includes sections prepared by other group members." }
      ],
      takeaway: "Reliable quantitative analysis requires questioning model assumptions, recognising external shocks and interpreting statistical findings within their wider economic context."
    },
    {
      id: "project-austria-vietnam", published: true, number: "03",
      category: "International Business Strategy",
      title: "Austria–Vietnam Market Entry Strategy",
      summary: "A cross-border market entry proposal evaluating the commercial opportunity for Austrian chocolate in Vietnam.",
      course: "Doing Business in Central and Eastern Europe", institution: "ESSCA School of Management — Budapest, Hungary",
      year: "September–December 2025 (exchange semester)",
      cardTags: ["International Market Research", "Competitive Analysis", "Market Entry Planning"],
      objective: "Assess the commercial feasibility of introducing Austrian chocolate to the Vietnamese market.",
      tools: ["International Trade Data Analysis", "Competitive Positioning Map", "Pricing Analysis", "Business Model Canvas", "Strategic Roadmapping"],
      skills: ["International Market Research", "Competitive Analysis", "Commercial Feasibility Assessment", "Market Entry Planning"],
      outcome: "Proposed an accessible-premium market positioning supported by a phased five-year market entry and expansion roadmap.",
      outcomeNote: "Financial projections in the presentation are preliminary academic estimates, not confirmed commercial results.",
      contributions: [
        "Researched Austria's chocolate industry, export profile and Vietnam's market conditions.",
        "Evaluated consumer demand, competing imports and opportunities for differentiated market positioning.",
        "Assessed trade conditions and potential distribution channels.",
        "Developed preliminary pricing and revenue projections.",
        "Proposed a phased market entry strategy and business model."
      ],
      image: { src: "assets/images/projects/austria-vietnam/evidence 1.png", fit: "contain",
        alt: "Presentation slide on Vietnam's chocolate production and import sources" },
      evidence: [
        { src: "assets/images/projects/austria-vietnam/evidence 1.png",
          alt: "Slide with production and trade figures and a bar chart of Vietnam's top chocolate import sources",
          caption: "Vietnam's cocoa production, chocolate exports and imports, and leading import sources by market share (USA, China, Malaysia, Germany), identifying Austria's low share as an entry opportunity." },
        { src: "assets/images/projects/austria-vietnam/evidence 2.png",
          alt: "Slide with a confectionery revenue chart and market size figures for Vietnam",
          caption: "Vietnam market overview: confectionery revenue by segment (Statista), chocolate market size, forecast growth and per-capita consumption." }
      ],
      documents: [
        { href: "assets/documents/projects/austria-vietnam-market-entry.pdf", kind: "presentation",
          title: "Exporting Austrian Chocolate to Vietnam", format: "PDF", pages: 20, size: "55.1 MB" }
      ],
      takeaway: "Successful international expansion depends on adapting product positioning, distribution channels and commercial assumptions to local market conditions."
    },
    {
      id: "project-global-value-chain", published: true, number: "04",
      category: "Global Trade & Economic Resilience",
      title: "Vietnam & Canada Global Value Chain Analysis",
      summary: "Comparative research into global value chain participation, trade structures and economic resilience.",
      course: "Business in the Globalised Economy", institution: "RMIT University Vietnam",
      year: "2025", projectType: "Two related individual academic assessments",
      cardTags: ["Global Value Chain Analysis", "Comparative Country Research", "Economic Risk Assessment"],
      objective: "Explore how global value chain participation, international trade structures and external economic disruptions influence national competitiveness and resilience.",
      tools: ["World Bank Data", "WITS", "ILOSTAT", "Comparative Economic Analysis", "Economic Resilience Indicators"],
      skills: ["Global Value Chain Analysis", "Comparative Country Research", "Trade and Investment Analysis", "Economic Risk Assessment"],
      outcome: "Produced two related academic assessments examining global economic integration, structural vulnerabilities and national economic resilience.",
      outcomeNote: "The economic resilience index is an exploratory academic framework, not a commercially validated risk model.",
      contributions: [
        "Investigated participation in the smartphone global value chain.",
        "Analysed trade, investment and relevant economic indicators.",
        "Examined exposure to international disruptions and structural vulnerabilities.",
        "Constructed an exploratory multidimensional economic resilience index.",
        "Synthesised findings across two country-focused assessments."
      ],
      image: { src: "assets/images/projects/global-value-chain/evidence 1.png", fit: "contain",
        alt: "Bar chart of manufacturing labour costs per hour in China, Mexico and Vietnam" },
      evidence: [
        { src: "assets/images/projects/global-value-chain/evidence 1.png",
          alt: "Bar chart of hourly manufacturing labour costs in China, Mexico and Vietnam, 2016–2020",
          caption: "Manufacturing labour costs per hour in China, Mexico and Vietnam, 2016–2020 (Statista), used to assess Vietnam's position in the smartphone value chain." },
        { src: "assets/images/projects/global-value-chain/Evidence 2.png",
          alt: "Table of Vietnam's and Canada's exports and imports of smartphone components by HS code",
          caption: "Vietnam's and Canada's exports and imports of the main smartphone components by HS code: printed circuits, integrated circuits, capacitors, and plugs and sockets." }
      ],
      documents: [
        { href: "assets/documents/projects/vietnam-global-value-chain.pdf", kind: "report",
          title: "Operational Analysis of the Global Value Chain", format: "PDF", pages: 10, size: "0.6 MB",
          note: "Assessment 1 of 2: smartphone value chain participation." },
        { href: "assets/documents/projects/canada-economic-resilience.pdf", kind: "report",
          title: "Navigating Global Shocks: Trade Policy Evaluation", format: "PDF", pages: 15, size: "1.5 MB",
          note: "Assessment 2 of 2: trade policy, global shocks and the resilience index." }
      ],
      takeaway: "International competitiveness depends not only on market access but also on the structure, adaptability and resilience of economic relationships."
    },
    {
      id: "project-golden-lotus", published: true, number: "05",
      category: "Business Strategy & Decision-Making",
      title: "Golden Lotus Hotel Business Strategy",
      summary: "A business development proposal integrating market differentiation, implementation planning and risk management.",
      course: "Business Decision Making", institution: "RMIT University Vietnam",
      year: "2024", projectType: "Individual academic project",
      cardTags: ["Business Planning", "Stakeholder Analysis", "Risk Assessment"],
      objective: "Develop a business strategy for a boutique hotel seeking differentiation through culturally immersive guest experiences.",
      tools: ["Market Opportunity Assessment", "Stakeholder Mapping", "Strategic, Tactical and Operational Planning", "Risk Register", "Decision Prioritisation"],
      skills: ["Business Planning", "Strategic Thinking", "Stakeholder Analysis", "Risk Assessment"],
      outcome: "Developed an integrated business strategy connecting market differentiation with operational planning and risk management.",
      outcomeNote: "Recommendations were developed for academic assessment and were not implemented by the hotel.",
      contributions: [
        "Evaluated opportunities for differentiation through culturally immersive guest experiences.",
        "Developed strategic, tactical and operational recommendations.",
        "Identified relevant stakeholders and prioritised business actions.",
        "Assessed implementation risks and proposed mitigation measures."
      ],
      image: { src: "assets/images/projects/golden-lotus/Evidence 1.png", fit: "contain",
        alt: "Stakeholder map for Golden Lotus hotel" },
      evidence: [
        { src: "assets/images/projects/golden-lotus/Evidence 1.png",
          alt: "Diagram grouping Golden Lotus stakeholders into financial, internal, external and advisory groups",
          caption: "Self-generated stakeholder map grouping the hotel's financial institutions, internal stakeholders, external stakeholders and business consultants." },
        { src: "assets/images/projects/golden-lotus/Evidence 2.png",
          alt: "Influence–interest grid placing stakeholders in four quadrants",
          caption: "Stakeholder priority map positioning each group by influence and interest: manage closely, keep satisfied, keep informed or monitor." }
      ],
      documents: [
        { href: "assets/documents/projects/golden-lotus-strategy.pdf", kind: "report",
          title: "Golden Lotus Business Strategy — Individual Research Project", format: "PDF", pages: 16, size: "0.5 MB" }
      ],
      takeaway: "A credible business strategy must connect market opportunities with practical implementation, stakeholder requirements and potential risks."
    },
    {
      id: "project-lego-digital", published: true, number: "06",
      category: "Digital Business & Market Intelligence",
      title: "LEGO Digital Market Intelligence",
      summary: "Data-supported digital market research and SEO evaluation using professional online analytical tools.",
      course: "Digital Business Development", institution: "RMIT University Vietnam",
      year: "2024", projectType: "Individual academic project",
      cardTags: ["Digital Market Research", "Competitor Analysis", "Data Interpretation"],
      objective: "Evaluate LEGO's digital market presence and identify opportunities to improve online visibility and customer reach.",
      tools: ["Similarweb", "Semrush", "Ubersuggest", "Google PageSpeed Insights", "SEO Audit"],
      skills: ["Digital Market Research", "Competitor Analysis", "Digital Performance Evaluation", "Data Interpretation"],
      outcome: "Produced a data-supported digital market assessment and prioritised recommendations for improving online performance.",
      outcomeNote: "An academic assessment based on historical data. It was not commissioned by LEGO, and no outcomes from the recommendations are claimed.",
      contributions: [
        "Analysed website traffic, audience characteristics and competitor performance.",
        "Evaluated search behaviour and keyword opportunities.",
        "Conducted on-page and technical SEO assessments.",
        "Developed recommendations to improve digital visibility."
      ],
      image: { src: "assets/images/projects/lego-digital/evidence 1.png", fit: "contain",
        alt: "Bar chart of lego.com e-commerce net sales" },
      evidence: [
        { src: "assets/images/projects/lego-digital/evidence 1.png",
          alt: "Bar chart of lego.com e-commerce net sales, 2016–2025",
          caption: "lego.com e-commerce net sales, 2016–2025 (ECDB), used to establish the importance of LEGO's online channel." },
        { src: "assets/images/projects/lego-digital/Evidence 2.png",
          alt: "Semrush panel comparing organic and paid search traffic over six months",
          caption: "Organic and paid search traffic to lego.com over six months (Semrush): organic search was by far the larger source of search traffic." }
      ],
      documents: [
        { href: "assets/documents/projects/lego_digital.pdf", kind: "report",
          title: "LEGO Search Engine Optimisation Report", format: "PDF", pages: 16, size: "8.2 MB" }
      ],
      takeaway: "Digital tools become commercially valuable when their data is translated into actionable recommendations rather than treated as isolated performance metrics."
    }
  ],
  /* Previously featured coursework, kept as a record only (not rendered,
     not linked). Countries researched in it stay on the Global Footprint. */
  archivedProjects: [
    { id: "project-vietnam", title: "Counterfeit Goods in E-commerce", country: "Vietnam",
      course: "Geopolitics & Global Business Practice",
      summary: "Evaluated alternative policy responses to counterfeit goods in Vietnamese e-commerce." },
    { id: "project-laos", title: "Monetary Policy Transmission", country: "Laos", course: "Money & Debt",
      summary: "Examined monetary policy transmission across a segmented financial market and evaluated implications for future policy." }
  ],

  /* ------------------------------------------------------------------ */
  journeySection: {
    label: "03 / Experience Journey",
    heading: "Experience Journey",
    statement: "Five stages of professional development — connecting international business exposure, stakeholder engagement and applied commercial analysis.",
    combined: {
      heading: "A Global Perspective. An Analytical Mindset.",
      text: "From supporting cross-border business operations and coordinating stakeholder-driven projects to exploring international business environments and conducting commercial market analysis, my experiences have shaped an interdisciplinary approach to business. I bring together global market understanding, stakeholder collaboration and evidence-based reasoning to support informed and responsible business decisions."
    }
  },

  /* Experience fields (all optional except id/organisation):
     stage, theme, statement, organisation, position, duration, context,
     tools[], skills[],
     photo{src, alt, caption, credit, date, width, height, thumbPosition}
       → one image used twice: square thumbnail on the Journey card
         (cropped; thumbPosition is a CSS object-position such as
         "50% 40%") and full, uncropped photo in the detail window
         (click to enlarge). Set to null for no photo.
     impact, impactMetrics[{value,label,note}],
     progression[{date,role}], contributions[{title, text, image{src, alt, position}}]
       → optional image shown under that contribution in a 16:9 frame,
     thumbnail{src, position} → Journey card thumbnail only (defaults to photo),
     photos[2 × {src, alt, position}] → equal 4:3 pair in the detail window,
       placed where `photo` would be (after Tools & Skills, before Impact);
       photosShape: "portrait" → narrower, centred pair of 3:4 frames,
     groups[{heading, images[] (group-level pair, under the heading),
             activities[{name, metrics, scope, role, images[], link, linkLabel}]}],
       → images[] of 2 show as an equal two-column pair (4:3, cropped with
         each image's optional `position`; full photo when enlarged).
     gallery[], takeaway, recognition{text, attribution}               */
  experiences: [
    {
      id: "experience-le-transformer", published: true,
      stage: "01", organisation: "LE Transformer",
      theme: "Understanding Cross-border Business",
      statement: "International trade, commercial communication and business process improvement.",
      position: "International Business & Operations Assistant (Project-based)",
      duration: "May 2025 – Present",
      context: "Transformer Manufacturing · Vietnam",
      tools: ["Google Drive", "Microsoft Excel", "Export Documentation", "Business Interpreting"],
      skills: ["Cross-cultural Communication", "Commercial Awareness", "International Trade Operations", "Business Process Improvement", "Digital Transformation", "Stakeholder Collaboration"],
      photo: {
        src: "assets/images/journey/le-transformer-signing-ceremony.jpg",
        width: 1600, height: 1200,
        alt: "Representatives of LE Transformer and Neat Engineering Inc. stand in a line with linked hands in front of a banner reading “Signing Ceremony of Partnership Agreement between LE Transformer JSC and Neat Engineering Inc., Ha Noi, 12 March 2026”.",
        caption: "Signing ceremony of the partnership agreement between LE Transformer JSC and Neat Engineering Inc., Ha Noi, 12 March 2026.",
        thumbPosition: "50% 50%"
      },
      impact: "Supported cross-border business activities involving stakeholders from six countries and contributed to the implementation of a digital document approval system for 50 employees, streamlining administrative workflows and improving approval transparency.",
      impactMetrics: [
        { value: "6", label: "Countries of international partners", note: "Japan, Cambodia, China, Singapore, Belgium, Germany" },
        { value: "50", label: "Employees on the digital approval system", note: "Individual contribution: account configuration" }
      ],
      contributionsHeading: "Key Responsibilities & Contributions",
      contributions: [
        { title: "", text: "Facilitated business communication with international partners from 6 countries: Japan, Cambodia, China, Singapore, Belgium and Germany." },
        { title: "", text: "Provided interpretation and commercial support during negotiations concerning transformer exports and technology transfer." },
        { title: "", text: "Supported export operations to Japan, including logistics documentation, certification requirements and shipment information verification." },
        { title: "", text: "Contributed to the digitalisation of internal document preparation, contract generation and approval processes, reducing reliance on manual and paper-based procedures." }
      ],
      gallery: [],
      takeawayHeading: "Professional Development",
      takeaway: "This experience established my practical foundation in international business by connecting cross-border communication with export operations and internal business processes. It also developed my understanding of how digital tools can address operational inefficiencies and support more effective organisational decision-making.",
      recognition: null
    },
    {
      id: "experience-sife-sat", published: true,
      stage: "02", organisation: "SIFE & Student Ambassador Team",
      theme: "Working with People & Delivering Projects",
      statement: "Stakeholder engagement, teamwork and project execution.",
      position: "", duration: "October 2023 – March 2025", context: "RMIT University Vietnam student initiatives",
      tools: ["Project Planning", "Concept Development", "Event Logistics", "Expert Consultation", "Fundraising Activities"],
      skills: ["Team Coordination", "Stakeholder Engagement", "Public Speaking", "Project Execution", "Problem-solving"],
      photo: null,
      // Journey card thumbnail only (same file as the first SAT gallery photo below)
      thumbnail: { src: "assets/images/journey/Sife Sat/SAT 1.jpg", position: "30% 50%" },
      impact: "Contributed to the delivery of fundraising initiatives and a nationwide student competition through concept development, team coordination and event planning. As a Student Ambassador, I represented RMIT in direct engagement with prospective students and families, supporting a positive visitor experience through tailored communication and operational support.",
      impactNote: "Project- and event-wide figures (funds raised, prize pool, event registrations) describe the scale of each initiative. My individual contribution is described under each activity.",
      groups: [
        {
          heading: "SIFE — Project Planning & Execution",
          activities: [
            { name: "Wishing Paws",
              metrics: [
                { value: "VND 20M+", label: "raised at project level for Sân Nhà Nhiều Chó", scope: "project" },
                { value: "10", label: "team members coordinated", scope: "individual" },
                { value: "50+", label: "game participants", scope: "project" }
              ],
              role: "Fundraising concept development, coordination of a 10-member team and cross-team fundraising activities.",
              images: [
                { src: "assets/images/journey/Sife Sat/Wishing Paws 1.jpg", position: "50% 50%",
                  alt: "At a dog shelter, a person in a white T-shirt strokes a black-and-white dog standing on a wooden platform." },
                { src: "assets/images/journey/Sife Sat/Wishing Paws 2.jpg", position: "50% 50%",
                  alt: "A man crouches to pet a group of dogs in an outdoor shelter yard, with more dogs in kennels behind him." }
              ],
              link: "https://web.facebook.com/share/p/19zm9JMETA/", linkLabel: "View the post" },
            { name: "Peaking Point",
              metrics: [
                { value: "VND 300M", label: "total prize pool", scope: "event" },
                { value: "450+", label: "competition applications", scope: "event" },
                { value: "400+", label: "in-person audience members", scope: "event" }
              ],
              role: "Academic committee contribution: expert consultation, competition timeline development and on-site coordination.",
              images: [
                { src: "assets/images/journey/Sife Sat/Peaking Point 1.jpeg", position: "50% 35%",
                  alt: "Peaking Point promotional portrait: a woman in a white top holds a red and black fan beneath the Peaking Point title." },
                { src: "assets/images/journey/Sife Sat/Peaking Point 2.jpeg", position: "50% 50%",
                  alt: "Five people smile and make peace signs behind a control desk with computer monitors." }
              ],
              link: "https://web.facebook.com/share/p/1F3yQaW2VE/", linkLabel: "View the post" },
            { name: "Boarding Time",
              metrics: [],
              scope: "Campus-based recreational and charitable fundraising initiative.",
              role: "",
              images: [
                { src: "assets/images/journey/Sife Sat/Boarding Time 1.jpeg", position: "50% 75%",
                  alt: "Boarding Time promotional image: two students wearing paper crowns stand on a giant chessboard as a hand moves a chess piece." },
                { src: "assets/images/journey/Sife Sat/Boarding Time 2.jpeg", position: "50% 50%",
                  alt: "Students play a card game around a low table in a university common area." }
              ],
              link: "https://web.facebook.com/share/p/1CuQJLzGH3/", linkLabel: "View the post" }
          ]
        },
        {
          heading: "SAT — Stakeholder Engagement",
          // organisation-level photographs, shown under the heading (no post link)
          images: [
            { src: "assets/images/journey/Sife Sat/SAT 1.jpg", position: "58% 50%",
              alt: "Student ambassadors in red T-shirts and lanyards hold event brochures and pose beside a koala mascot." },
            { src: "assets/images/journey/Sife Sat/SAT 2.jpeg", position: "50% 40%",
              alt: "A large group of RMIT student ambassadors in red T-shirts pose in front of an RMIT Experience Day banner." }
          ],
          activities: [
            { name: "Experience Day",
              metrics: [{ value: "500+", label: "event registrations", scope: "event" }],
              role: "Visitor reception and enquiries from prospective students and families.",
              images: [], link: "" },
            { name: "High School Tour",
              metrics: [{ value: "~60", label: "students guided", scope: "individual" }],
              role: "Guided approximately 60 students from Nguyen Hue High School for the Gifted, supporting campus activities and visitor logistics.",
              images: [], link: "" },
            { name: "Campus Support",
              metrics: [{ value: "~20", label: "personalised campus tours", scope: "individual" }],
              role: "Individual enquiries and university representation through approximately 20 personalised campus tours.",
              images: [], link: "" }
          ]
        }
      ],
      gallery: [],
      takeaway: "Developed the ability to translate ideas into actionable plans, coordinate people around shared objectives and adapt communication to diverse stakeholder needs. These experiences established a foundation for cross-functional collaboration, project execution and client-facing responsibilities in professional environments.",
      recognition: null
    },
    {
      id: "experience-charity", published: true,
      stage: "03", organisation: "LE Charity Fund",
      theme: "Connecting Needs with Resources",
      statement: "Needs assessment, inclusive development and responsible resource coordination.",
      position: "Collaborator → Fund Representative",
      duration: "2022 – Present · Fund Representative since 2023",
      context: "",
      tools: ["Needs Assessment", "Beneficiary Outreach", "Community Partnership Coordination", "Programme Planning", "Outcome Monitoring"],
      skills: ["Resource Coordination", "Stakeholder Engagement", "Inclusive Communication", "Social Responsibility", "Programme Management"],
      photo: null,
      // Journey card thumbnail only (same file as the Beneficiary Engagement photo below)
      thumbnail: { src: "assets/images/journey/Charity Fund/Representative.jpeg", position: "52% 50%" },
      impact: "Personally helped connect 50+ individuals to educational, material and vocational support, contributed to three inclusive digital skills courses, and co-organised community events engaging 40–50 participants per programme.",
      impactMetrics: [
        { value: "50+", label: "Individuals personally connected to aid", note: "Individual contribution" },
        { value: "3", label: "Inclusive digital skills courses supported", note: "Programme coordination" },
        { value: "40–50", label: "Participants per community event", note: "Programme delivery" }
      ],
      progression: [
        { date: "2022", role: "Collaborator" },
        { date: "2023 – Present", role: "Fund Representative" }
      ],
      contributions: [
        { title: "Beneficiary Engagement", text: "Progressed from collaborator to fund representative in 2023, connecting individuals and families in need with educational funding, essential supplies and vocational training opportunities.",
          image: { src: "assets/images/journey/Charity Fund/Representative.jpeg", position: "50% 50%",
            alt: "Four people stand holding framed certificates in front of a programme banner reading “Ánh Sáng Tuổi Thơ”." } },
        { title: "Inclusive Digital Education", text: "Supported three training courses for visually impaired individuals, contributing to participant outreach, needs assessment, coordination with associations for the blind and post-training follow-up. The courses covered digital literacy, Microsoft Office, assistive software and AI-enabled tools for independent living.",
          image: { src: "assets/images/journey/Charity Fund/Digital Education 1.jpeg", position: "50% 45%",
            alt: "A group of around fifteen people stand together in a meeting room in front of a project banner bearing the LE logo." } },
        { title: "Vocational Training – Vụn Art", text: "Assisted in organising vocational craft workshops for autistic individuals, supporting inclusive skills development and access to potential livelihood opportunities.",
          image: { src: "assets/images/journey/Charity Fund/Vun Vocational training.jpeg", position: "50% 25%",
            alt: "In a workshop room with stocked shelves, a woman in a cream cardigan looks on as a seated participant works at a table." } },
        { title: "Community Programmes", text: "Co-organised Mid-Autumn Festival and New Year celebrations for 40–50 participants per event, contributing to funding support, programme development and event delivery.",
          image: { src: "assets/images/journey/Charity Fund/Community Programs.jpeg", position: "50% 50%",
            alt: "Blindfolded participants take part in an activity at a checked table while a woman with a microphone looks on." } }
      ],
      gallery: [],
      takeaway: "This experience taught me to approach resource allocation from the perspective of actual stakeholder needs rather than predefined solutions. By contributing to needs assessment, programme coordination and outcome monitoring, I developed a more responsible and outcome-oriented approach to decision-making, recognising the importance of long-term impact alongside immediate assistance.",
      recognition: null
    },
    {
      id: "experience-essca", published: true,
      stage: "04", organisation: "ESSCA School of Management — Budapest, Hungary",
      shortName: "ESSCA Budapest",
      theme: "Expanding International Business Perspectives",
      statement: "International market understanding, cross-cultural collaboration and European business exposure.",
      position: "International Exchange Student",
      duration: "September – December 2025",
      context: "",
      tools: ["Comparative Market Research", "Business Case Analysis", "Industry Visits", "International Group Projects"],
      skills: ["Cross-cultural Collaboration", "International Business Analysis", "Commercial Awareness", "Adaptability"],
      photo: null,
      // Journey card thumbnail only (same file as the first detail photo below)
      thumbnail: { src: "assets/images/journey/essca exchange/DSCF4922.jpg", position: "50% 50%" },
      // detail-window pair, shown between Tools & Skills and Impact
      photos: [
        { src: "assets/images/journey/essca exchange/DSCF4922.jpg", position: "50% 50%",
          alt: "Five students smile for a selfie on a riverside bridge, with a hillside castle and an old town behind them." },
        { src: "assets/images/journey/essca exchange/Essca.webp", position: "50% 60%",
          alt: "A large group of students pose on a boat deck, with the Hungarian Parliament Building across the river behind them." }
      ],
      impact: "Expanded my business understanding beyond Southeast Asia through international business education, exposure to European enterprises and learning within a multicultural academic environment.",
      contributions: [
        { title: "", text: "Developed an understanding of Central and Eastern European business environments through international business coursework and company-based learning." },
        { title: "", text: "Engaged with Hungarian family-owned businesses in the wine and packaging industries, exploring their business models, operational practices and approaches to business development." },
        { title: "", text: "Gained insights into how established businesses can leverage existing resources to diversify their offerings and respond to changing market opportunities." },
        { title: "", text: "Developed cross-cultural communication and adaptability through learning within an international academic environment." }
      ],
      gallery: [],
      takeaway: "Studying business in a different economic and cultural environment taught me to question the transferability of business practices across markets. It strengthened my ability to consider local market conditions, institutional differences and cultural contexts when evaluating international business opportunities.",
      recognition: null
    },
    {
      id: "experience-cbre", published: true,
      stage: "05", organisation: "CBRE Vietnam",
      theme: "Applying Commercial & Analytical Knowledge",
      statement: "Market research, property evaluation, commercial analysis and client advisory support.",
      position: "Industrial Leasing Intern",
      duration: "", // add the confirmed internship dates here
      context: "",
      tools: ["Microsoft Excel", "PowerPoint", "Market Research", "Property Benchmarking", "Site Inspections"],
      skills: ["Commercial Analysis", "Data Interpretation", "Market Intelligence", "Business Communication", "Client-oriented Problem-solving"],
      photo: null,
      // Journey card thumbnail only (same file as the first detail photo below)
      thumbnail: { src: "assets/images/journey/CBRE/IMG_6389.JPG", position: "50% 72%" },
      // detail-window pair (3:4 portrait frames), between Tools & Skills and Impact
      photos: [
        { src: "assets/images/journey/CBRE/IMG_6389.JPG", position: "50% 62%",
          alt: "A group of colleagues pose together at an evening event in front of a CBRE “Landlord Happy Hours” banner." },
        { src: "assets/images/journey/CBRE/IMG_6406.JPG", position: "50% 50%",
          alt: "A hand holds a green CBRE staff badge reading “Lai Hai Linh, Intern, Industrial Services” in front of a yellow armchair with a CBRE cushion." }
      ],
      photosShape: "portrait",
      impact: "Supported 10+ client requirements and evaluated 15 industrial properties across Northern and Central Vietnam, contributing to commercially relevant property recommendations for domestic and international clients.",
      impactMetrics: [
        { value: "83.3%", label: "Shortlist conversion rate on proposals I supported", note: "Proposals supported" },
        { value: "10+", label: "Client requirements supported", note: "Individual contribution" },
        { value: "15", label: "Industrial properties evaluated", note: "Northern & Central Vietnam" }
      ],
      contributions: [
        { title: "Market Research & Intelligence", text: "Conducted industrial real estate research across Northern and Central Vietnam, engaging with five major industrial developers, including Frasers, Viglacera, VRG/SIP, VSIP and DEEP C, to consolidate market and property intelligence." },
        { title: "Commercial Property Evaluation", text: "Assessed industrial properties against financial, operational and regulatory criteria, including rental costs, location, transport connectivity, infrastructure, labour availability and legal requirements." },
        { title: "Client Advisory & Analytical Support", text: "Developed property comparison tables, market reports, maps and commercial proposals for senior review, aligning property recommendations with the requirements of clients from China, Sweden, Vietnam, Japan and South Korea." },
        { title: "Industry & Stakeholder Engagement", text: "Participated in property site inspections and supported the delivery of industry events, including new industrial development presentations, client appreciation and networking events, and business engagement initiatives targeting Chinese clients." }
      ],
      gallery: [],
      takeaway: "My experience at CBRE strengthened my interest in the analytical side of business, particularly in transforming market information into commercially relevant recommendations. Evaluating properties against multiple business requirements developed my understanding of how financial, operational and strategic considerations interact in commercial decision-making, reinforcing my interest in commercial analysis and financial management.",
      recognition: null
    }
  ],

  /* ------------------------------------------------------------------ */
  capabilitiesSection: {
    label: "04 / Professional Development",
    heading: "Capability Compass",
    statement: "Six directions shaping the professional I am becoming.",
    centreTitle: "MY PROFESSIONAL COMPASS",
    centreSubtitle: "A Global Perspective. An Analytical Mindset."
  },
  /* Order = clockwise from the top of the compass. */
  capabilities: [
    {
      id: "ethical", name: "Ethical Global Citizens",
      principle: "Understand the need before allocating the resource.",
      practice: "Progressed from collaborator to representative at LE Charity Fund, personally connecting 50+ individuals to educational, material and vocational support. Contributed to beneficiary outreach, needs assessment, inclusive digital education and post-training follow-up.",
      evolved: "I have moved beyond viewing charitable contribution primarily as providing financial or material assistance. I now recognise that responsible resource allocation begins with understanding individual needs and considering whether the support provided enables greater independence in the long term.",
      next: "Develop a more systematic approach to evaluating social impact by tracking beneficiaries' progress and assessing whether programme outcomes address their original needs.",
      evidence: ["experience-charity"]
    },
    {
      id: "connected", name: "Connected",
      principle: "Connect different perspectives around a shared objective.",
      practice: "Facilitated international business communication involving six countries at LE Transformer, coordinated a 10-member team during Wishing Paws, and engaged with five major industrial developers at CBRE. These experiences involved working across different cultural, professional and organisational contexts. In academic work, I mapped and prioritised stakeholders for the Golden Lotus hotel strategy and contributed to a group macroeconomic analysis of Germany.",
      evolved: "I have come to understand that effective collaboration requires more than exchanging information or completing individual responsibilities. It involves recognising different stakeholder priorities, adapting communication accordingly and helping people work towards a shared outcome.",
      next: "Build sustained professional relationships through industry engagement, mentorship and consistent follow-up beyond individual projects or business interactions.",
      evidence: ["experience-le-transformer", "experience-sife-sat", "experience-cbre", "project-golden-lotus", "project-germany"]
    },
    {
      id: "adaptive", name: "Adaptive",
      principle: "Remain open to changing the approach when the context changes.",
      practice: "Studied at ESSCA Budapest within an international academic environment, explored European business practices through company visits, and undertook unfamiliar commercial research and client-facing responsibilities at CBRE. Adapted a commercial proposal for Austrian chocolate to Vietnamese market conditions, and examined how different economic structures in Vietnam and Canada respond to external disruptions.",
      evolved: "Moving between academic, international and professional environments has taught me not to rely on familiar approaches alone. I have become more willing to acknowledge gaps in my knowledge, learn from unfamiliar situations and adjust my approach to different cultural and business requirements.",
      next: "Strengthen my ability to respond to ambiguous business problems under time constraints by practising independent decision-making with incomplete information and unfamiliar requirements.",
      evidence: ["experience-essca", "experience-cbre", "project-austria-vietnam", "project-global-value-chain"]
    },
    {
      id: "digital", name: "Digitally Adept",
      principle: "Use technology to improve processes and inform decisions.",
      practice: "Contributed to implementing a digital document approval system at LE Transformer, configuring 50 employee accounts. Developed commercial comparison tables and analytical materials at CBRE, applied Excel-based regression modelling to German economic data, and used Similarweb, Semrush, Ubersuggest and Google PageSpeed Insights to evaluate LEGO's digital market presence.",
      evolved: "I have moved from using digital tools primarily for information organisation and task completion towards applying them to address operational inefficiencies, identify patterns and support analytical decisions. I increasingly recognise that the value of technology depends on how effectively it addresses the underlying business problem.",
      next: "Develop advanced Excel, Power BI and financial modelling capabilities by building applied business dashboards and financial analysis models using real-world datasets.",
      evidence: ["experience-le-transformer", "experience-cbre", "project-germany", "project-lego-digital"]
    },
    {
      id: "expert", name: "Expert",
      principle: "Build specialised expertise on an interdisciplinary foundation.",
      practice: "Developed a broad business foundation through Global Business education and coursework across economics, finance, entrepreneurship and management. Built a five-year forecast and dividend discount valuation of FPT Corporation, evaluated household consumption models with German economic data, explored international business environments at ESSCA and applied multidimensional commercial evaluation at CBRE.",
      evolved: "My academic journey has shifted from exploring different business disciplines independently towards understanding how they interact in business decision-making. I have recognised the value of my interdisciplinary background while identifying financial and commercial analysis as areas where I want to develop greater technical depth.",
      next: "Build specialised expertise in international financial management through further postgraduate education and applied practice in financial statement analysis, valuation, forecasting and investment appraisal.",
      evidence: ["project-fpt-valuation", "project-germany", "experience-essca", "experience-cbre"]
    },
    {
      id: "critical", name: "Critically Engaged",
      principle: "Question the assumptions before trusting the conclusion.",
      practice: "Compared baseline and COVID-adjusted regression models when examining Germany's consumption behaviour, testing the sensitivity of estimated results. Established and justified the growth, profitability and capital-cost assumptions behind a valuation of FPT Corporation, and assessed industrial properties against multiple commercial criteria at CBRE.",
      evolved: "I have learned that credible analysis requires more than collecting supporting evidence or producing statistically strong results. It requires questioning assumptions, considering alternative explanations and recognising the limitations of the available information before reaching a conclusion.",
      next: "Strengthen my analytical rigour through robustness testing, scenario analysis and sensitivity analysis, while developing greater confidence in independently defending recommendations against competing interpretations.",
      evidence: ["project-germany", "project-fpt-valuation", "experience-cbre"]
    }
  ],

  /* ------------------------------------------------------------------ */
  skillsSection: {
    label: "05 / Professional Toolkit",
    heading: "Skills & Tools",
    statement: "The methods, tools and professional skills I bring to business challenges."
  },
  toolkit: [
    { id: "toolkit-global", name: "Global Business & Commercial Analysis",
      items: ["International Market Research", "Market Entry Strategy", "Competitive Analysis", "Global Value Chain Analysis", "Business Environment Analysis", "Commercial Property Evaluation", "International Trade Operations", "Commercial Advisory Support"] },
    { id: "toolkit-finance", name: "Finance, Economics & Quantitative Methods",
      items: ["Financial Modelling", "Financial Forecasting", "Corporate Valuation", "CAPM and WACC", "Macroeconomic Analysis", "OLS Regression", "Statistical Diagnostics", "Comparative Data Analysis"] },
    { id: "toolkit-digital", name: "Digital Tools & Information Management",
      items: ["Microsoft Excel", "Microsoft PowerPoint", "Google Workspace", "Data Visualisation", "Digital Workflow Implementation", "Commercial Reporting", "Similarweb", "Semrush", "Ubersuggest", "Google PageSpeed Insights"] },
    { id: "toolkit-communication", name: "Communication & Project Execution",
      items: ["Cross-cultural Communication", "Business Interpreting", "Stakeholder Coordination", "Project Planning", "Risk Assessment", "Needs Assessment", "Public Speaking"] },
    { id: "toolkit-languages", name: "Languages",
      items: ["Vietnamese — Native", "English — IELTS 7.5", "Mandarin Chinese — HSK 4"] }
  ],
  /* Applied Skillset. group: "analytical" | "professional" (button groups,
     labels in appliedSkillGroups). evidence: project/experience ids. */
  appliedSkillGroups: [
    { id: "analytical", label: "Analytical & Business Skills" },
    { id: "professional", label: "Professional & Interpersonal Skills" }
  ],
  appliedSkills: [
    { id: "skill-property", group: "analytical", name: "Commercial Property Evaluation",
      application: "Assessing properties against financial, operational and regulatory business requirements.",
      exampleTitle: "CBRE Vietnam — Industrial Leasing",
      example: "Assessed industrial properties against financial, operational and regulatory criteria, including rental costs, location, transport connectivity, infrastructure, labour availability and legal requirements.",
      evidence: ["experience-cbre"] },
    { id: "skill-valuation", group: "analytical", name: "Financial Modelling & Valuation",
      application: "Developing financial forecasts, estimating capital costs and assessing equity valuation under stated financial assumptions.",
      exampleTitle: "Corporate Finance — FPT Financial Valuation",
      example: "Analysed FPT's financial performance from 2021 to 2025, built a five-year income statement forecast for 2026–2030, estimated the cost of equity with CAPM, calculated WACC and applied a two-stage dividend discount model to estimate intrinsic equity value.",
      evidence: ["project-fpt-valuation"] },
    { id: "skill-regression", group: "analytical", name: "Quantitative & Regression Analysis",
      application: "Using economic data, regression models and statistical diagnostics to evaluate economic relationships, assumptions and external shocks.",
      exampleTitle: "Macroeconomics for Decision Making — Germany",
      example: "Estimated household consumption functions with OLS regression on 20 years of German data (2006–2025), evaluated them through residual analysis and statistical diagnostics, and introduced a COVID-19 dummy variable to examine the effect of an external shock.",
      evidence: ["project-germany"] },
    { id: "skill-market-entry", group: "analytical", name: "International Market Entry Planning",
      application: "Evaluating international market opportunities, competitive positioning, commercial feasibility and distribution strategies.",
      exampleTitle: "ESSCA — Austria–Vietnam Market Entry Strategy",
      example: "Researched Austria's chocolate industry and Vietnam's market conditions, evaluated competing imports and positioning opportunities, assessed distribution channels and proposed a phased five-year market entry roadmap.",
      evidence: ["project-austria-vietnam"] },
    { id: "skill-global-trade", group: "analytical", name: "Global Trade Analysis",
      application: "Examining trade structures, global value chain participation, investment patterns and economic resilience.",
      exampleTitle: "Business in the Globalised Economy — Vietnam & Canada",
      example: "Investigated Vietnam's and Canada's participation in the smartphone global value chain, analysed trade, investment and economic indicators, and constructed an exploratory economic resilience index.",
      evidence: ["project-global-value-chain"] },
    { id: "skill-strategy-risk", group: "analytical", name: "Strategic Planning & Risk Assessment",
      application: "Developing business recommendations supported by stakeholder analysis, implementation planning and risk assessment.",
      exampleTitle: "Business Decision Making — Golden Lotus Hotel",
      example: "Evaluated culturally immersive guest experiences as a differentiation opportunity, mapped and prioritised stakeholders, developed strategic, tactical and operational recommendations, and assessed implementation risks with mitigation measures.",
      evidence: ["project-golden-lotus"] },
    { id: "skill-digital-intel", group: "analytical", name: "Digital Market Intelligence",
      application: "Using digital research tools to analyse audiences, competitors, search behaviour and online performance.",
      exampleTitle: "Digital Business Development — LEGO",
      example: "Analysed lego.com traffic, audiences and competitors, evaluated search behaviour and keyword opportunities, conducted on-page and technical SEO assessments with Similarweb, Semrush, Ubersuggest and Google PageSpeed Insights, and developed recommendations to improve digital visibility.",
      evidence: ["project-lego-digital"] },
    { id: "skill-workflow", group: "professional", name: "Digital Workflow Implementation",
      application: "Using digital tools to replace manual, paper-based business processes.",
      exampleTitle: "LE Transformer — Operations",
      example: "Contributed to implementing a digital document approval system, configuring 50 employee accounts and supporting the digitalisation of document preparation, contract generation and approval processes.",
      evidence: ["experience-le-transformer"] },
    { id: "skill-stakeholder", group: "professional", name: "Stakeholder Coordination",
      application: "Aligning people with different priorities around a shared objective.",
      exampleTitle: "SIFE — Wishing Paws · LE Transformer",
      example: "Coordinated a 10-member team during Wishing Paws and facilitated business communication with international partners from six countries at LE Transformer.",
      evidence: ["experience-sife-sat", "experience-le-transformer"] },
    { id: "skill-needs", group: "professional", name: "Needs Assessment",
      application: "Understanding stakeholder needs before allocating resources.",
      exampleTitle: "LE Charity Fund — Inclusive Digital Education",
      example: "Contributed to participant outreach, needs assessment, coordination with associations for the blind and post-training follow-up across three training courses for visually impaired individuals.",
      evidence: ["experience-charity"] }
  ],
  education: [
    { id: "edu-rmit", institution: "RMIT University Vietnam", award: "Bachelor of Business",
      detail: "Major in Global Business", dates: "Expected completion: January 2027",
      // alt "" = decorative: the institution name is printed right beside the logo
      logo: { src: "assets/images/skills/RMIT-Logo.png", alt: "" } },
    { id: "edu-essca", institution: "ESSCA School of Management — Budapest, Hungary", award: "International Exchange Programme",
      detail: "", dates: "September – December 2025", evidence: "experience-essca",
      logo: { src: "assets/images/skills/Essca Logo.png", alt: "" } }
  ],
  /* Research resources: set confirmed: true only for sources actually used.
     The block is hidden while none are confirmed. */
  researchResources: [
    { name: "World Bank", url: "https://data.worldbank.org/", confirmed: false, usedFor: "" },
    { name: "International Monetary Fund (IMF)", url: "https://www.imf.org/en/Data", confirmed: false, usedFor: "" },
    { name: "Deutsche Bundesbank", url: "https://www.bundesbank.de/en/statistics", confirmed: false, usedFor: "" },
    { name: "European Central Bank (ECB)", url: "https://data.ecb.europa.eu/", confirmed: false, usedFor: "" },
    { name: "Eurostat", url: "https://ec.europa.eu/eurostat", confirmed: false, usedFor: "" },
    { name: "Destatis — Federal Statistical Office of Germany", url: "https://www.destatis.de/EN/", confirmed: false, usedFor: "" }
  ],

  /* ------------------------------------------------------------------ */
  cta: {
    eyebrow: "Open to graduate & internship roles",
    title: "Let's connect",
    button: "Get in touch"
  },

  contact: {
    label: "06 / Contact",
    heading: "Let's connect.",
    tagline: "Turning global perspectives into meaningful business opportunities.",
    /* Fill these in to show the rows and buttons. Leave "" to hide them. */
    email: "laihailinh2903@gmail.com",                                  // row link + "Email me" button (mailto:)
    linkedin: "https://www.linkedin.com/in/hai-linh-lai-51ba4b311/",   // row link + "LinkedIn" button (new tab)
    linkedinLabel: "View my professional profile",                     // descriptive link text in the LinkedIn row (↗ added)
    location: "Hanoi, Vietnam",
    // Contact "Download CV" button: opens the dedicated CV page (cv.html: viewer + download).
    // The PDF path itself is set in cv.html (assets/documents/Lai_Hai_Linh_CV_2026.pdf).
    cvPage: "cv.html",
    // cv.href stays "" so the Hero's "View CV" button remains hidden (unchanged design)
    cv: { href: "", fileName: "" },
    // order: LinkedIn (aqua outline) · Download CV (teal, prominent) · Email me (teal)
    actionLabels: { cv: "Download CV", linkedin: "LinkedIn", email: "Email me" },
    interest: "I am currently exploring graduate and internship opportunities in business research, commercial analysis and business planning within internationally oriented organisations. I welcome opportunities to connect, collaborate and contribute to meaningful business outcomes."
  },

  footer: {
    text: "Beyond Borders — e-portfolio of Lai Hai Linh · Bachelor of Business (Global Business), RMIT University Vietnam."
  }
};
