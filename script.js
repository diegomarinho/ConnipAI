const revealElements = document.querySelectorAll(".reveal");
const year = document.getElementById("year");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
const form = document.querySelector(".lead-form");
const formNote = document.getElementById("form-note");
const formName = document.getElementById("field-name");
const formEmail = document.getElementById("field-email");
const formCompany = document.getElementById("field-company");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorCompany = document.getElementById("error-company");
const hpField = document.querySelector(".hp-field");
const riskScoreEl = document.getElementById("risk-score");
const feedEl = document.getElementById("ops-feed");
const counters = document.querySelectorAll("[data-number]");
const alertLine = document.getElementById("alert-line");
const alertDot = document.getElementById("alert-dot");
const langButtons = document.querySelectorAll(".lang-btn");
const commandCenter = document.getElementById("command-center");
const demoModeEl = document.getElementById("demo-mode");
const demoToggle = document.getElementById("demo-toggle");
const themeToggle = document.getElementById("theme-toggle");
const scrollProgress = document.getElementById("scroll-progress");
const navLinks = Array.from(document.querySelectorAll("#main-nav a[href^='#']"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const riskLevelBadge = document.getElementById("risk-level-badge");
const a11yContrastBtn = document.getElementById("a11y-contrast");
const a11yFontBtn = document.getElementById("a11y-font");
const a11yMotionBtn = document.getElementById("a11y-motion");
const cookieBanner = document.getElementById("cookie-banner");
const cookieAcceptBtn = document.getElementById("cookie-accept");
const cookieDeclineBtn = document.getElementById("cookie-decline");
const roiCalcBtn = document.getElementById("roi-calc");
const roiTeamsInput = document.getElementById("roi-teams");
const roiIncidentsInput = document.getElementById("roi-incidents");
const roiMttrInput = document.getElementById("roi-mttr");
const roiHoursOutput = document.getElementById("roi-hours");
const roiSavingsOutput = document.getElementById("roi-savings");
const roiNextMttrOutput = document.getElementById("roi-next-mttr");
const openCalendarBtn = document.getElementById("open-calendar");
const openCalendarInlineBtn = document.getElementById("open-calendar-inline");
const calendarModal = document.getElementById("calendar-modal");
const closeCalendarBtn = document.getElementById("close-calendar");
const calendarEmbed = document.getElementById("calendar-embed");
const utmSource = document.getElementById("utm-source");
const utmMedium = document.getElementById("utm-medium");
const utmCampaign = document.getElementById("utm-campaign");
const utmContent = document.getElementById("utm-content");
const utmTerm = document.getElementById("utm-term");
const expVariantField = document.getElementById("exp-variant");
const heroEyebrow = document.querySelector("[data-i18n='hero.eyebrow']");
const heroTitleAEl = document.querySelector("[data-i18n='hero.titleA']");
const heroTitleBEl = document.querySelector("[data-i18n='hero.titleB']");
const heroLeadEl = document.querySelector("[data-i18n='hero.lead']");
const heroPrimaryCta = document.querySelector("[data-track='hero_primary_cta']");
const navDemoCta = document.querySelector("[data-track='nav_demo']");
const staggerGroups = document.querySelectorAll(".stagger-group");
const isPortalClone = document.body?.classList.contains("portal-clone");

const translations = {
  "en-US": {
    "nav.platform": "Features",
    "nav.capabilities": "Solutions",
    "nav.framework": "Framework",
    "nav.executives": "Company",
    "nav.portal": "Portal",
    "nav.contact": "Contact",
    "nav.demo": "Book demo",
    "status.label": "System Status",
    "status.value": "Operational v4.2",
    "theme.dark": "Dark mode",
    "theme.light": "Light mode",
    "cookie.text": "We use analytics cookies to improve experience and measure landing performance.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline",
    "hero.eyebrow": "Meet Connip",
    "hero.titleA": "The Control Layer for",
    "hero.titleB": "Enterprise AI Agents",
    "hero.lead": "Your company does not need one more disconnected copilot. It needs operational control, structured governance, and measurable intelligence to scale autonomous systems safely.",
    "hero.ctaPrimary": "See It In Action",
    "hero.ctaCalendar": "Book Demo",
    "hero.ctaSecondary": "Explore platform",
    "ticker.item1": "[AGENTS_ONLINE] 12,482",
    "ticker.item2": "[SYSTEM_LOAD] 34.2%",
    "ticker.item3": "[REMEDIATIONS] 2,109 / HR",
    "ticker.item4": "[RISK_SCORE] LOW (0.12)",
    "hero.proof1": "Global visibility across agents and sub-agents",
    "hero.proof2": "Real-time operational scoring",
    "hero.proof3": "Structured multi-agent governance",
    "hero.metricTeams": "Active Teams",
    "hero.metricResolved": "Resolved Incidents",
    "hero.metricCompliance": "Policy Compliance",
    "cc.search": "Search agents...",
    "cc.tabOverview": "Overview",
    "cc.tabAgents": "Agents",
    "cc.tabSubAgents": "Sub-Agents",
    "cc.tabTeams": "Teams",
    "cc.globalCompany": "Global Company",
    "cc.kpiTotal": "Total Agents",
    "cc.kpiSub": "Sub-Agents",
    "cc.kpiTeams": "Agent Teams",
    "cc.kpiOnline": "Online Agents",
    "cc.mapTitle": "Map of Agents",
    "cc.subagentsTitle": "Top Sub-Agents",
    "cc.activityTitle": "Recent Team Activities",
    "cc.live": "Live",
    "cc.modeLabel": "Mode",
    "cc.modeNormal": "Normal",
    "cc.modeHigh": "High risk",
    "cc.modeRemediation": "Remediation",
    "cc.autoOn": "Auto Demo ON",
    "cc.autoOff": "Auto Demo OFF",
    "cc.riskLow": "Low",
    "cc.riskMedium": "Medium",
    "cc.riskHigh": "High",
    "cc.alertsTitle": "General Alerts",
    "cc.alertsPeriod": "Last 6 months",
    "cc.alertOpen": "Open",
    "cc.alertProgress": "In progress",
    "cc.alertResolved": "Resolved",
    "trust.title": "Built for enterprise AI operations",
    "trust.case1Title": "Global Banking Group",
    "trust.case1Text": "Reduced MTTR by 38% across autonomous incident flows.",
    "trust.case2Title": "Insurance AI Ops",
    "trust.case2Text": "Increased policy compliance with centralized score monitoring.",
    "trust.case3Title": "Regional Retail Support",
    "trust.case3Text": "Stabilized multi-agent workflows under peak customer demand.",
    "roi.eyebrow": "ROI Calculator",
    "roi.title": "Estimate operational gains before rollout",
    "roi.lead": "Model projected impact based on teams, incidents, and current MTTR.",
    "roi.f1": "Active autonomous teams",
    "roi.f2": "Monthly incidents",
    "roi.f3": "Current MTTR (hours)",
    "roi.calculate": "Calculate ROI",
    "roi.resultsTitle": "Projected outcomes",
    "roi.r1": "Hours saved / month",
    "roi.r2": "Estimated annual savings (USD)",
    "roi.r3": "Expected MTTR after Connip",
    "testi.eyebrow": "Customer stories",
    "testi.title": "Short executive recaps from AI Ops leaders",
    "testi.play": "Play recap",
    "testi.c1Title": "CTO, Financial Services",
    "testi.c1Text": "\"Connip gave us one control plane for 60+ agents and clear risk ownership.\"",
    "testi.c2Title": "Head of AI Governance",
    "testi.c2Text": "\"Scoring and auditability changed how we approve autonomous workflows.\"",
    "testi.c3Title": "Director of Support Operations",
    "testi.c3Text": "\"We reduced escalations and gained confidence in multi-agent incidents.\"",
    "problem.eyebrow": "Analysis",
    "problem.phase": "Analysis Phase // 02",
    "problem.title": "AI Adoption Without Orchestration Leads to Chaos",
    "problem.card1Title": "Shadow Automations",
    "problem.card1Text": "Autonomous scripts running without centralized monitoring or security protocols.",
    "problem.card2Title": "Spreadsheet Governance",
    "problem.card2Text": "Manual tracking of agent capabilities, costs, and versions that scale poorly.",
    "problem.card3Title": "No Visibility",
    "problem.card3Text": "Lack of cross-regional insight into multi-agent workflows and performance data.",
    "problem.errorCode": "ERROR_STATE_DETECTED",
    "problem.errorText": "CRITICAL: Unmanaged Ecosystem",
    "position.eyebrow": "Command Layer",
    "position.title": "The Command Layer for Autonomy",
    "position.card1": "Governance and security layer for tracking every token, intent, and action across your organization.",
    "position.card2": "Granular cost attribution and optimization for multi-agent workloads to prevent runaway inference costs.",
    "position.card3": "Real-time orchestration of autonomous teams with manual intervention and policy overrides.",
    "cap.eyebrow": "Capabilities",
    "cap.title": "Operational Intelligence for the AI Era",
    "cap.card1Title": "Agent Visibility",
    "cap.card1Text": "Global segmentation by region, unit, or environment for complete oversight.",
    "cap.card2Title": "Operational Scoring",
    "cap.card2Text": "Dynamic risk indicators based on latency, incident velocity, and response accuracy.",
    "cap.card3Title": "Agent Teams",
    "cap.card3Text": "Cluster agents into specialized teams with hierarchical reporting and monitoring.",
    "cap.card4Title": "Operational Feed",
    "cap.card4Text": "Unified live event stream for policy updates, automated scans, and remediations.",
    "cap.card5Title": "Structured Multi-Agent Governance",
    "cap.card5Text": "From pilot to enterprise: accountability, operating standards, and continuous control.",
    "cap.card6Title": "Executive-Ready Insights",
    "cap.card6Text": "Decision-ready views for CTOs, governance leaders, risk, and operations.",
    "framework.eyebrow": "Control Protocol",
    "framework.title": "A deployment framework for governed autonomy",
    "framework.lead": "Connip structures AI operations in progressive phases, from discovery to autonomous maturity.",
    "framework.p1Title": "Discover",
    "framework.p1Text": "Map existing agents, owners, business units, and unmanaged automations.",
    "framework.p2Title": "Govern",
    "framework.p2Text": "Apply policy controls, risk scoring, and compliance checkpoints by domain.",
    "framework.p3Title": "Optimize",
    "framework.p3Text": "Track latency, incident velocity, and cost attribution with FinOps precision.",
    "framework.p4Title": "Scale",
    "framework.p4Text": "Expand to multi-region agent teams with auditability and executive visibility.",
    "framework.blueprintTitle": "Enterprise Architecture Blueprint",
    "framework.layer1Title": "Control Plane",
    "framework.layer1Text": "Governance · Risk Engine · Policy Runtime",
    "framework.layer2Title": "Operations Plane",
    "framework.layer2Text": "Live Feed · Team Scoring · Incident Response",
    "framework.layer3Title": "Execution Plane",
    "framework.layer3Text": "Agents · Sub-Agents · Autonomous Workflows",
    "compare.eyebrow": "Before vs After",
    "compare.title": "What changes when Connip becomes your control layer",
    "compare.col1": "Dimension",
    "compare.col2": "Without Connip",
    "compare.col3": "With Connip",
    "compare.r1d": "Visibility",
    "compare.r1w": "Silo dashboards and spreadsheets",
    "compare.r1c": "Global, segmented operational map",
    "compare.r2d": "Governance",
    "compare.r2w": "Manual and inconsistent policy execution",
    "compare.r2c": "Policy-driven orchestration with audit trails",
    "compare.r3d": "Incident Response",
    "compare.r3w": "Reactive and fragmented remediation",
    "compare.r3c": "Live feed with structured response workflows",
    "compare.r4d": "Executive Decisioning",
    "compare.r4w": "No unified confidence score",
    "compare.r4c": "Risk and performance scoring in real time",
    "resources.eyebrow": "Executive Resources",
    "resources.title": "Briefings and assets to accelerate enterprise adoption",
    "resources.c1Title": "AI Governance Brief",
    "resources.c1Text": "A practical guide for policy, accountability, and risk operations.",
    "resources.c2Title": "Multi-Agent Operating Model",
    "resources.c2Text": "Reference model for structuring teams, ownership, and scoring cadence.",
    "resources.c3Title": "Executive Demo Deck",
    "resources.c3Text": "A strategic walkthrough for CTO, Risk, and Operations leadership.",
    "resources.cta": "Get brief",
    "signal.eyebrow": "Signal Room",
    "signal.title": "A visual layer for escalation, policy overrides, and stream quality",
    "signal.panel1Title": "Incident Escalation Timeline",
    "signal.panel2Title": "Policy Override Console",
    "signal.panel3Title": "Autonomy Integrity Matrix",
    "signal.live": "LIVE_STREAM_ACTIVE",
    "signal.secure": "SECURE_CHANNEL",
    "signal.integrity": "INTEGRITY_OK",
    "signal.t1Stage": "Detection",
    "signal.t1Text": "Critical anomaly flagged in South Region routing cluster.",
    "signal.t2Stage": "Triage",
    "signal.t2Text": "Policy engine auto-routes remediation to Team Beta.",
    "signal.t3Stage": "Override",
    "signal.t3Text": "Human-in-the-loop approves temporary model rollback.",
    "signal.t4Stage": "Recovery",
    "signal.t4Text": "Risk score normalized and compliance trace sealed.",
    "enterprise.eyebrow": "Designed for the Global Enterprise",
    "enterprise.title": "Verticalized orchestration by leadership function",
    "enterprise.ribbon1": "Portal Grid",
    "enterprise.ribbon2": "Analysis Layer // 02",
    "enterprise.ribbon3": "Live Organization Map",
    "enterprise.c1Tag": "IT Leadership",
    "enterprise.c1Title": "CTOs Scaling AI",
    "enterprise.c1Text": "Manage fragmented agent deployments across business units with unified oversight.",
    "enterprise.c2Tag": "Operational Excellence",
    "enterprise.c2Title": "Multi-Agent Operations",
    "enterprise.c2Text": "Coordinate high-volume tasks in finance, supply chain, and logistics environments.",
    "enterprise.c3Tag": "Compliance",
    "enterprise.c3Title": "AI Governance",
    "enterprise.c3Text": "Enforce data residency and regulatory controls across autonomous interactions.",
    "exec.eyebrow": "Why this matters",
    "exec.title": "Enterprise AI now requires control, not only capability",
    "exec.cardTitle": "Value for leadership",
    "exec.item1": "Cross-unit operational control",
    "exec.item2": "Governance with audit-ready accountability",
    "exec.item3": "Risk mitigation with trusted scoring",
    "exec.item4": "Coordination across people and autonomous systems",
    "exec.metricVisibility": "Operational Visibility",
    "exec.metricCompliance": "Policy Compliance",
    "exec.metricStability": "Autonomous Flow Stability",
    "ideal.eyebrow": "Ideal for",
    "ideal.title": "Organizations treating AI as a governed digital workforce",
    "ideal.item1": "CTOs scaling AI across business units",
    "ideal.item2": "Enterprises with multi-agent operations",
    "ideal.item3": "AI governance and compliance initiatives",
    "ideal.item4": "DevOps and autonomous workflows tied to SLA",
    "ideal.item5": "Customer support teams powered by AI agents",
    "ideal.item6": "Organizations focused on AI risk and cost control",
    "future.eyebrow": "Unified Human + AI Workforce",
    "future.kicker": "Future of Work",
    "future.lead": "The future belongs to companies that can manage the transition from silos to ecosystem orchestration. Connip provides the governance layer where human oversight meets autonomous efficiency.",
    "future.b1": "Seamless human-in-the-loop escalation",
    "future.b2": "Dynamic agent team reconfiguration",
    "future.panelTitle": "Coordination Outcomes",
    "future.panel1": "Escalation latency",
    "future.panel2": "Cross-team handoffs",
    "future.panel3": "Audit-ready decisions",
    "faq.title": "Common questions",
    "faq.q1": "Does Connip replace my current tools?",
    "faq.a1": "No. Connip works as an orchestration and control layer on top of your existing stack.",
    "faq.q2": "How fast can we get started?",
    "faq.a2": "Enterprise teams usually launch a pilot in a few weeks.",
    "faq.q3": "Can it support multiple business units?",
    "faq.a3": "Yes. It is designed for segmentation by region, business unit, squad, and autonomous team.",
    "faq.q4": "How does Connip handle security and auditability?",
    "faq.a4": "Connip centralizes operational events, policy updates, and remediation trails for governance and audit reviews.",
    "faq.q5": "Does Connip integrate with existing enterprise stacks?",
    "faq.a5": "Yes. Connip is designed to sit on top of existing tooling, workflows, and organizational structures.",
    "cta.eyebrow": "From experimentation to orchestration",
    "cta.title": "Ready to Transform Your AI Workforce?",
    "cta.text": "Join the world\'s most innovative enterprises scaling AI with precision and control. Get a personalized demo of the Connip orchestration layer today.",
    "form.name": "Name",
    "form.email": "Work email",
    "form.company": "Company",
    "form.namePlaceholder": "Your name",
    "form.emailPlaceholder": "you@company.com",
    "form.companyPlaceholder": "Your company",
    "form.submit": "Schedule Briefing",
    "form.success": "Thank you. Our team will contact you shortly.",
    "form.errorName": "Please enter your full name.",
    "form.errorEmail": "Please enter a valid work email.",
    "form.errorCompany": "Please enter your company name.",
    "form.errorGeneric": "Could not send your request. Please try again.",
    "form.errorFast": "Please wait a few seconds before submitting.",
    "form.submitting": "Sending your request...",
    "calendar.title": "Schedule your Connip demo",
    "calendar.lead": "Pick a time with our product specialists.",
    "a11y.title": "Accessibility",
    "a11y.contrast": "High contrast",
    "a11y.font": "Large text",
    "a11y.motion": "Reduce motion",
    "footer.tagline": "Connip - Multi-Agent Orchestration Platform",
    "footer.preludeText": "The orchestration and governance platform for organizations operating multi-agent ecosystems.",
    "footer.pill1": "Platform Directory",
    "footer.pill2": "Company Nodes",
    "footer.pill3": "Legal & Security",
    "footer.platform": "Platform",
    "footer.company": "Company",
    "footer.link1": "Visibility",
    "footer.link2": "Governance",
    "footer.link3": "Risk Scoring",
    "footer.link4": "About Us",
    "footer.link5": "Blog",
    "footer.link6": "Contact",
    "footer.security": "Security",
    "footer.status": "Status",
    "footer.privacy": "PRIVACY_POLICY",
    "footer.terms": "TERMS_OF_SERVICE",
    "footer.rights": "COPYRIGHT 2024 CONNIP SYSTEMS INC. ALL RIGHTS RESERVED."
  },
  es: {
    "nav.platform": "Features",
    "nav.capabilities": "Solutions",
    "nav.framework": "Framework",
    "nav.executives": "Company",
    "nav.portal": "Portal",
    "nav.contact": "Contacto",
    "nav.demo": "Agendar demo",
    "status.label": "Estado del sistema",
    "status.value": "Operativo v4.2",
    "theme.dark": "Modo oscuro",
    "theme.light": "Modo claro",
    "cookie.text": "Usamos cookies de analitica para mejorar la experiencia y medir el rendimiento del portal.",
    "cookie.accept": "Aceptar",
    "cookie.decline": "Rechazar",
    "hero.eyebrow": "Conoce Connip",
    "hero.titleA": "La capa de control para",
    "hero.titleB": "AI Agents empresariales",
    "hero.lead": "Tu empresa no necesita otro copiloto desconectado. Necesita control operativo, gobernanza estructurada e inteligencia medible para escalar sistemas autonomos con seguridad.",
    "hero.ctaPrimary": "Agendar demo ejecutiva",
    "hero.ctaCalendar": "Agendar ahora",
    "hero.ctaSecondary": "Explorar plataforma",
    "ticker.item1": "[AGENTS_ONLINE] 12,482",
    "ticker.item2": "[SYSTEM_LOAD] 34.2%",
    "ticker.item3": "[REMEDIATIONS] 2,109 / HR",
    "ticker.item4": "[RISK_SCORE] LOW (0.12)",
    "hero.proof1": "Visibilidad global de agents y sub-agents",
    "hero.proof2": "Scoring operativo en tiempo real",
    "hero.proof3": "Gobernanza multi-agent estructurada",
    "hero.metricTeams": "Equipos activos",
    "hero.metricResolved": "Incidentes resueltos",
    "hero.metricCompliance": "Cumplimiento de politicas",
    "cc.search": "Buscar agents...",
    "cc.tabOverview": "Resumen",
    "cc.tabAgents": "Agents",
    "cc.tabSubAgents": "Sub-Agents",
    "cc.tabTeams": "Equipos",
    "cc.globalCompany": "Compania global",
    "cc.kpiTotal": "Total Agents",
    "cc.kpiSub": "Sub-Agents",
    "cc.kpiTeams": "Equipos de agents",
    "cc.kpiOnline": "Agents online",
    "cc.mapTitle": "Mapa de agents",
    "cc.subagentsTitle": "Top Sub-Agents",
    "cc.activityTitle": "Actividad reciente de equipos",
    "cc.live": "En vivo",
    "cc.modeLabel": "Modo",
    "cc.modeNormal": "Normal",
    "cc.modeHigh": "Riesgo alto",
    "cc.modeRemediation": "Remediacion",
    "cc.autoOn": "Auto Demo ON",
    "cc.autoOff": "Auto Demo OFF",
    "cc.riskLow": "Bajo",
    "cc.riskMedium": "Medio",
    "cc.riskHigh": "Alto",
    "cc.alertsTitle": "Alertas generales",
    "cc.alertsPeriod": "Ultimos 6 meses",
    "cc.alertOpen": "Abiertas",
    "cc.alertProgress": "En progreso",
    "cc.alertResolved": "Resueltas",
    "trust.title": "Construido para operaciones enterprise de AI",
    "trust.case1Title": "Grupo bancario global",
    "trust.case1Text": "Redujo el MTTR en 38% en flujos autonomos de incidentes.",
    "trust.case2Title": "AI Ops de seguros",
    "trust.case2Text": "Aumento del cumplimiento con monitoreo centralizado de score.",
    "trust.case3Title": "Soporte retail regional",
    "trust.case3Text": "Estabilizo flujos multi-agent en picos de demanda.",
    "roi.eyebrow": "Calculadora de ROI",
    "roi.title": "Estima ganancias operativas antes del despliegue",
    "roi.lead": "Modela impacto proyectado por equipos, incidentes y MTTR actual.",
    "roi.f1": "Equipos autonomos activos",
    "roi.f2": "Incidentes mensuales",
    "roi.f3": "MTTR actual (horas)",
    "roi.calculate": "Calcular ROI",
    "roi.resultsTitle": "Resultados proyectados",
    "roi.r1": "Horas ahorradas / mes",
    "roi.r2": "Ahorro anual estimado (USD)",
    "roi.r3": "MTTR esperado con Connip",
    "testi.eyebrow": "Historias de clientes",
    "testi.title": "Recaps ejecutivos breves de lideres de AI Ops",
    "testi.play": "Reproducir recap",
    "testi.c1Title": "CTO, Servicios financieros",
    "testi.c1Text": "\"Connip nos dio un plano de control para mas de 60 agents con ownership de riesgo claro.\"",
    "testi.c2Title": "Head de AI Governance",
    "testi.c2Text": "\"Scoring y auditabilidad cambiaron como aprobamos flujos autonomos.\"",
    "testi.c3Title": "Director de operaciones de soporte",
    "testi.c3Text": "\"Reducimos escalaciones y ganamos confianza en incidentes multi-agent.\"",
    "problem.eyebrow": "Problema actual",
    "problem.phase": "Analysis Phase // 02",
    "problem.title": "La adopcion de AI se acelero. La gobernanza no.",
    "problem.card1Title": "Silos operativos",
    "problem.card1Text": "Los equipos gestionan agents en hojas y herramientas desconectadas. La visibilidad global desaparece.",
    "problem.card2Title": "Automatizaciones sombra",
    "problem.card2Text": "Aparecen automatizaciones sin estandar de riesgo, sin auditoria y sin ownership claro.",
    "problem.card3Title": "Sin score confiable",
    "problem.card3Text": "Sin indicadores en tiempo real, las decisiones se vuelven adivinanza en eventos criticos.",
    "problem.errorCode": "ERROR_STATE_DETECTED",
    "problem.errorText": "CRITICAL: Ecosistema sin gestion",
    "position.eyebrow": "Que es Connip",
    "position.title": "Orquestacion y gobernanza para ecosistemas autonomos",
    "position.card1": "Consolida senales de riesgo, incidentes y respuesta operativa en una sola capa.",
    "position.card2": "Conecta carga, eficiencia y costo para escalar agents con previsibilidad economica.",
    "position.card3": "Coordina agents, sub-agents y equipos autonomos con ownership explicito.",
    "cap.eyebrow": "Lo que entregamos",
    "cap.title": "Capacidades para pasar de experimentacion a operacion enterprise",
    "cap.card1Title": "Visibilidad completa de agents",
    "cap.card1Text": "Mapeo global por region, unidad de negocio y squad con score de performance y riesgo.",
    "cap.card2Title": "Scoring operativo en tiempo real",
    "cap.card2Text": "Indicadores dinamicos por alertas criticas, carga de procesamiento y velocidad de remediacion.",
    "cap.card3Title": "Equipos inteligentes de agents",
    "cap.card3Text": "Monitorea agents online, equipos activos, indices de performance y clasificacion de riesgo.",
    "cap.card4Title": "Feed operativo en vivo",
    "cap.card4Text": "Sigue incidentes, actualizaciones de politica, escaneos automaticos y resolucion de alertas.",
    "cap.card5Title": "Gobernanza multi-agent estructurada",
    "cap.card5Text": "De piloto a enterprise: accountability, estandares operativos y control continuo.",
    "cap.card6Title": "Insights para ejecutivos",
    "cap.card6Text": "Vistas listas para decision para CTOs, gobernanza, riesgo y operaciones.",
    "framework.eyebrow": "Protocolo de control",
    "framework.title": "Un framework de despliegue para autonomia gobernada",
    "framework.lead": "Connip estructura operaciones AI en fases progresivas, de discovery a madurez autonoma.",
    "framework.p1Title": "Discover",
    "framework.p1Text": "Mapea agents existentes, owners, unidades de negocio y automatizaciones no gestionadas.",
    "framework.p2Title": "Govern",
    "framework.p2Text": "Aplica controles de politica, scoring de riesgo y checkpoints de compliance por dominio.",
    "framework.p3Title": "Optimize",
    "framework.p3Text": "Monitorea latencia, velocidad de incidentes y atribucion de costos con precision FinOps.",
    "framework.p4Title": "Scale",
    "framework.p4Text": "Expande equipos multi-region con auditabilidad y visibilidad ejecutiva.",
    "framework.blueprintTitle": "Blueprint de arquitectura enterprise",
    "framework.layer1Title": "Control Plane",
    "framework.layer1Text": "Governance · Motor de riesgo · Runtime de politicas",
    "framework.layer2Title": "Operations Plane",
    "framework.layer2Text": "Feed en vivo · Scoring de equipos · Respuesta a incidentes",
    "framework.layer3Title": "Execution Plane",
    "framework.layer3Text": "Agents · Sub-Agents · Workflows autonomos",
    "compare.eyebrow": "Antes vs Despues",
    "compare.title": "Que cambia cuando Connip se convierte en tu capa de control",
    "compare.col1": "Dimension",
    "compare.col2": "Sin Connip",
    "compare.col3": "Con Connip",
    "compare.r1d": "Visibilidad",
    "compare.r1w": "Dashboards en silos y hojas de calculo",
    "compare.r1c": "Mapa operativo global segmentado",
    "compare.r2d": "Gobernanza",
    "compare.r2w": "Ejecucion manual e inconsistente de politicas",
    "compare.r2c": "Orquestacion guiada por politicas y auditoria",
    "compare.r3d": "Respuesta a incidentes",
    "compare.r3w": "Remediacion reactiva y fragmentada",
    "compare.r3c": "Feed en vivo con workflows estructurados",
    "compare.r4d": "Decision ejecutiva",
    "compare.r4w": "Sin score unificado de confianza",
    "compare.r4c": "Scoring de riesgo y performance en tiempo real",
    "resources.eyebrow": "Recursos ejecutivos",
    "resources.title": "Briefings y activos para acelerar adopcion enterprise",
    "resources.c1Title": "AI Governance Brief",
    "resources.c1Text": "Guia practica para politica, accountability y operaciones de riesgo.",
    "resources.c2Title": "Modelo operativo multi-agent",
    "resources.c2Text": "Modelo de referencia para estructurar equipos, ownership y cadencia de scoring.",
    "resources.c3Title": "Deck ejecutivo de demo",
    "resources.c3Text": "Recorrido estrategico para liderazgo de CTO, Riesgo y Operaciones.",
    "resources.cta": "Obtener brief",
    "signal.eyebrow": "Signal Room",
    "signal.title": "Una capa visual para escalamiento, overrides de politica y calidad de stream",
    "signal.panel1Title": "Timeline de escalamiento de incidentes",
    "signal.panel2Title": "Consola de override de politicas",
    "signal.panel3Title": "Matriz de integridad autonoma",
    "signal.live": "LIVE_STREAM_ACTIVE",
    "signal.secure": "SECURE_CHANNEL",
    "signal.integrity": "INTEGRITY_OK",
    "signal.t1Stage": "Deteccion",
    "signal.t1Text": "Anomalia critica detectada en el cluster de enrutamiento South Region.",
    "signal.t2Stage": "Triage",
    "signal.t2Text": "El motor de politicas enruta automaticamente la remediacion a Team Beta.",
    "signal.t3Stage": "Override",
    "signal.t3Text": "Human-in-the-loop aprueba rollback temporal del modelo.",
    "signal.t4Stage": "Recuperacion",
    "signal.t4Text": "Risk score normalizado y traza de compliance sellada.",
    "enterprise.eyebrow": "Disenado para la empresa global",
    "enterprise.title": "Orquestacion vertical por funcion de liderazgo",
    "enterprise.ribbon1": "Grid del portal",
    "enterprise.ribbon2": "Capa de analisis // 02",
    "enterprise.ribbon3": "Mapa organizacional en vivo",
    "enterprise.c1Tag": "Liderazgo IT",
    "enterprise.c1Title": "CTOs escalando AI",
    "enterprise.c1Text": "Gestiona despliegues fragmentados entre unidades con oversight unificado.",
    "enterprise.c2Tag": "Excelencia operacional",
    "enterprise.c2Title": "Operaciones multi-agent",
    "enterprise.c2Text": "Coordina tareas de alto volumen en finanzas, supply chain y logistica.",
    "enterprise.c3Tag": "Compliance",
    "enterprise.c3Title": "AI Governance",
    "enterprise.c3Text": "Aplica residencia de datos y controles regulatorios en interacciones autonomas.",
    "exec.eyebrow": "Por que importa",
    "exec.title": "AI empresarial ahora exige control, no solo capacidad",
    "exec.cardTitle": "Valor para liderazgo",
    "exec.item1": "Control operativo entre unidades",
    "exec.item2": "Gobernanza con accountability auditable",
    "exec.item3": "Mitigacion de riesgo con scoring confiable",
    "exec.item4": "Coordinacion entre personas y sistemas autonomos",
    "exec.metricVisibility": "Visibilidad operativa",
    "exec.metricCompliance": "Cumplimiento de politicas",
    "exec.metricStability": "Estabilidad del flujo autonomo",
    "ideal.eyebrow": "Ideal para",
    "ideal.title": "Organizaciones que tratan AI como fuerza laboral digital gobernada",
    "ideal.item1": "CTOs escalando AI entre unidades de negocio",
    "ideal.item2": "Empresas con operaciones multi-agent",
    "ideal.item3": "Iniciativas de gobernanza y compliance de AI",
    "ideal.item4": "DevOps y flujos autonomos ligados a SLA",
    "ideal.item5": "Equipos de soporte impulsados por AI agents",
    "ideal.item6": "Organizaciones enfocadas en riesgo y costo de AI",
    "future.eyebrow": "El cambio es claro",
    "future.kicker": "Future of Work",
    "future.lead": "La ventaja competitiva sera de quien orqueste este ecosistema con precision. Connip esta construido para ese futuro.",
    "future.b1": "Escalamiento human-in-the-loop sin friccion",
    "future.b2": "Reconfiguracion dinamica de equipos de agents",
    "future.panelTitle": "Resultados de coordinacion",
    "future.panel1": "Latencia de escalamiento",
    "future.panel2": "Handoffs entre equipos",
    "future.panel3": "Decisiones auditables",
    "faq.title": "Preguntas comunes",
    "faq.q1": "Connip reemplaza mis herramientas actuales?",
    "faq.a1": "No. Connip funciona como capa de orquestacion y control sobre tu stack actual.",
    "faq.q2": "Que tan rapido podemos iniciar?",
    "faq.a2": "Los equipos enterprise suelen lanzar un piloto en pocas semanas.",
    "faq.q3": "Soporta multiples unidades de negocio?",
    "faq.a3": "Si. Esta disenado para segmentacion por region, unidad de negocio, squad y equipo autonomo.",
    "faq.q4": "Como gestiona Connip la seguridad y la auditabilidad?",
    "faq.a4": "Connip centraliza eventos operativos, actualizaciones de politica y trazas de remediacion para gobernanza y auditoria.",
    "faq.q5": "Connip se integra con stacks enterprise existentes?",
    "faq.a5": "Si. Connip esta disenado para operar sobre herramientas, flujos y estructuras organizacionales existentes.",
    "cta.eyebrow": "De experimentacion a orquestacion",
    "cta.title": "Lleva tu operacion de AI a nivel enterprise",
    "cta.text": "Si estas escalando agents autonomos y necesitas estructura, riesgo controlado y coordinacion, conversemos.",
    "form.name": "Nombre",
    "form.email": "Email corporativo",
    "form.company": "Empresa",
    "form.namePlaceholder": "Tu nombre",
    "form.emailPlaceholder": "tu@empresa.com",
    "form.companyPlaceholder": "Tu empresa",
    "form.submit": "Solicitar demo",
    "form.success": "Gracias. Nuestro equipo te contactara pronto.",
    "form.errorName": "Ingresa tu nombre completo.",
    "form.errorEmail": "Ingresa un email corporativo valido.",
    "form.errorCompany": "Ingresa el nombre de tu empresa.",
    "form.errorGeneric": "No fue posible enviar tu solicitud. Intenta nuevamente.",
    "form.errorFast": "Espera unos segundos antes de enviar.",
    "form.submitting": "Enviando solicitud...",
    "calendar.title": "Agenda tu demo de Connip",
    "calendar.lead": "Elige un horario con nuestros especialistas.",
    "a11y.title": "Accesibilidad",
    "a11y.contrast": "Alto contraste",
    "a11y.font": "Texto grande",
    "a11y.motion": "Reducir movimiento",
    "footer.tagline": "Connip - Plataforma de orquestacion multi-agent",
    "footer.preludeText": "La plataforma de orquestacion y gobernanza para organizaciones con ecosistemas multi-agent.",
    "footer.pill1": "Directorio de plataforma",
    "footer.pill2": "Nodos de compania",
    "footer.pill3": "Legal y seguridad",
    "footer.platform": "Plataforma",
    "footer.company": "Compania",
    "footer.link1": "Visibilidad",
    "footer.link2": "Governance",
    "footer.link3": "Risk Scoring",
    "footer.link4": "Sobre nosotros",
    "footer.link5": "Blog",
    "footer.link6": "Contacto",
    "footer.security": "Seguridad",
    "footer.status": "Estado",
    "footer.privacy": "PRIVACY_POLICY",
    "footer.terms": "TERMS_OF_SERVICE",
    "footer.rights": "COPYRIGHT 2024 CONNIP SYSTEMS INC. ALL RIGHTS RESERVED."
  },
  "pt-BR": {
    "nav.platform": "Features",
    "nav.capabilities": "Solutions",
    "nav.framework": "Framework",
    "nav.executives": "Company",
    "nav.portal": "Portal",
    "nav.contact": "Contato",
    "nav.demo": "Agendar demo",
    "status.label": "Status do sistema",
    "status.value": "Operacional v4.2",
    "theme.dark": "Modo escuro",
    "theme.light": "Modo claro",
    "cookie.text": "Usamos cookies de analitica para melhorar a experiencia e medir a performance da landing.",
    "cookie.accept": "Aceitar",
    "cookie.decline": "Recusar",
    "hero.eyebrow": "Conheca o Connip",
    "hero.titleA": "A camada de controle para",
    "hero.titleB": "AI Agents enterprise",
    "hero.lead": "Sua empresa nao precisa de mais um copiloto desconectado. Precisa de controle operacional, governanca estruturada e inteligencia mensuravel para escalar sistemas autonomos com seguranca.",
    "hero.ctaPrimary": "Agendar demo executiva",
    "hero.ctaCalendar": "Agendar agora",
    "hero.ctaSecondary": "Explorar plataforma",
    "ticker.item1": "[AGENTS_ONLINE] 12,482",
    "ticker.item2": "[SYSTEM_LOAD] 34.2%",
    "ticker.item3": "[REMEDIATIONS] 2,109 / HR",
    "ticker.item4": "[RISK_SCORE] LOW (0.12)",
    "hero.proof1": "Visibilidade global de agents e sub-agents",
    "hero.proof2": "Scoring operacional em tempo real",
    "hero.proof3": "Governanca multi-agent estruturada",
    "hero.metricTeams": "Times ativos",
    "hero.metricResolved": "Incidentes resolvidos",
    "hero.metricCompliance": "Compliance de politicas",
    "cc.search": "Buscar agents...",
    "cc.tabOverview": "Visao geral",
    "cc.tabAgents": "Agents",
    "cc.tabSubAgents": "Sub-Agents",
    "cc.tabTeams": "Times",
    "cc.globalCompany": "Empresa global",
    "cc.kpiTotal": "Total de agents",
    "cc.kpiSub": "Sub-Agents",
    "cc.kpiTeams": "Times de agents",
    "cc.kpiOnline": "Agents online",
    "cc.mapTitle": "Mapa de agents",
    "cc.subagentsTitle": "Top Sub-Agents",
    "cc.activityTitle": "Atividades recentes dos times",
    "cc.live": "Ao vivo",
    "cc.modeLabel": "Modo",
    "cc.modeNormal": "Normal",
    "cc.modeHigh": "Risco alto",
    "cc.modeRemediation": "Remediacao",
    "cc.autoOn": "Auto Demo ON",
    "cc.autoOff": "Auto Demo OFF",
    "cc.riskLow": "Baixo",
    "cc.riskMedium": "Medio",
    "cc.riskHigh": "Alto",
    "cc.alertsTitle": "Alertas gerais",
    "cc.alertsPeriod": "Ultimos 6 meses",
    "cc.alertOpen": "Abertos",
    "cc.alertProgress": "Em progresso",
    "cc.alertResolved": "Resolvidos",
    "trust.title": "Construido para operacoes enterprise de AI",
    "trust.case1Title": "Grupo bancario global",
    "trust.case1Text": "Reduziu o MTTR em 38% nos fluxos autonomos de incidentes.",
    "trust.case2Title": "AI Ops de seguros",
    "trust.case2Text": "Aumentou o compliance com monitoramento centralizado de score.",
    "trust.case3Title": "Suporte varejo regional",
    "trust.case3Text": "Estabilizou fluxos multi-agent durante picos de demanda.",
    "roi.eyebrow": "Calculadora de ROI",
    "roi.title": "Estime ganhos operacionais antes do rollout",
    "roi.lead": "Modele impacto projetado por times, incidentes e MTTR atual.",
    "roi.f1": "Times autonomos ativos",
    "roi.f2": "Incidentes mensais",
    "roi.f3": "MTTR atual (horas)",
    "roi.calculate": "Calcular ROI",
    "roi.resultsTitle": "Resultados projetados",
    "roi.r1": "Horas economizadas / mes",
    "roi.r2": "Economia anual estimada (USD)",
    "roi.r3": "MTTR esperado com Connip",
    "testi.eyebrow": "Historias de clientes",
    "testi.title": "Recaps executivos curtos de lideres de AI Ops",
    "testi.play": "Reproduzir recap",
    "testi.c1Title": "CTO, Servicos financeiros",
    "testi.c1Text": "\"O Connip nos deu um plano de controle para mais de 60 agents com ownership de risco claro.\"",
    "testi.c2Title": "Head de AI Governance",
    "testi.c2Text": "\"Scoring e auditabilidade mudaram como aprovamos fluxos autonomos.\"",
    "testi.c3Title": "Diretor de operacoes de suporte",
    "testi.c3Text": "\"Reduzimos escalacoes e ganhamos confianca em incidentes multi-agent.\"",
    "problem.eyebrow": "Problema atual",
    "problem.phase": "Analysis Phase // 02",
    "problem.title": "A adocao de AI acelerou. A governanca nao.",
    "problem.card1Title": "Silos operacionais",
    "problem.card1Text": "Times gerenciam agents em planilhas e ferramentas desconectadas. A visibilidade global some.",
    "problem.card2Title": "Shadow automations",
    "problem.card2Text": "Automacoes surgem sem padrao de risco, sem trilha de auditoria e sem ownership claro.",
    "problem.card3Title": "Sem score confiavel",
    "problem.card3Text": "Sem indicadores em tempo real, a tomada de decisao vira adivinhacao em eventos criticos.",
    "problem.errorCode": "ERROR_STATE_DETECTED",
    "problem.errorText": "CRITICAL: Ecossistema nao gerenciado",
    "position.eyebrow": "O que e Connip",
    "position.title": "Orquestracao e governanca para ecossistemas autonomos",
    "position.card1": "Consolide sinais de risco, incidentes e resposta operacional em uma unica camada.",
    "position.card2": "Conecte carga, eficiencia e custo para escalar agents com previsibilidade economica.",
    "position.card3": "Coordene agents, sub-agents e times autonomos com ownership explicito.",
    "cap.eyebrow": "O que entregamos",
    "cap.title": "Capacidades para sair da experimentacao e operar em escala enterprise",
    "cap.card1Title": "Visibilidade completa de agents",
    "cap.card1Text": "Mapeamento global por regiao, unidade de negocio e squad com score de performance e risco.",
    "cap.card2Title": "Scoring operacional em tempo real",
    "cap.card2Text": "Indicadores dinamicos por alertas criticos, carga de processamento e velocidade de remediacao.",
    "cap.card3Title": "Times inteligentes de agents",
    "cap.card3Text": "Monitore agents online, times ativos, indices de performance e classificacao de risco.",
    "cap.card4Title": "Feed operacional ao vivo",
    "cap.card4Text": "Acompanhe incidentes, updates de politica, scans automatizados e resolucao de alertas em tempo real.",
    "cap.card5Title": "Governanca multi-agent estruturada",
    "cap.card5Text": "Do piloto ao enterprise: accountability, padroes operacionais e controle continuo.",
    "cap.card6Title": "Insights para executivos",
    "cap.card6Text": "Visoes prontas para decisao para CTOs, liderancas de governanca, risco e operacoes.",
    "framework.eyebrow": "Protocolo de controle",
    "framework.title": "Um framework de implantacao para autonomia governada",
    "framework.lead": "Connip estrutura operacoes de AI em fases progressivas, de discovery a maturidade autonoma.",
    "framework.p1Title": "Discover",
    "framework.p1Text": "Mapeie agents existentes, owners, unidades de negocio e automacoes nao gerenciadas.",
    "framework.p2Title": "Govern",
    "framework.p2Text": "Aplique controles de politica, scoring de risco e checkpoints de compliance por dominio.",
    "framework.p3Title": "Optimize",
    "framework.p3Text": "Monitore latencia, velocidade de incidentes e atribuicao de custos com precisao FinOps.",
    "framework.p4Title": "Scale",
    "framework.p4Text": "Expanda times multi-regiao com auditabilidade e visibilidade executiva.",
    "framework.blueprintTitle": "Blueprint de arquitetura enterprise",
    "framework.layer1Title": "Control Plane",
    "framework.layer1Text": "Governance · Motor de risco · Runtime de politicas",
    "framework.layer2Title": "Operations Plane",
    "framework.layer2Text": "Feed ao vivo · Scoring de times · Resposta a incidentes",
    "framework.layer3Title": "Execution Plane",
    "framework.layer3Text": "Agents · Sub-Agents · Workflows autonomos",
    "compare.eyebrow": "Antes vs Depois",
    "compare.title": "O que muda quando Connip vira sua camada de controle",
    "compare.col1": "Dimensao",
    "compare.col2": "Sem Connip",
    "compare.col3": "Com Connip",
    "compare.r1d": "Visibilidade",
    "compare.r1w": "Dashboards em silos e planilhas",
    "compare.r1c": "Mapa operacional global segmentado",
    "compare.r2d": "Governanca",
    "compare.r2w": "Execucao manual e inconsistente de politicas",
    "compare.r2c": "Orquestracao guiada por politicas com auditoria",
    "compare.r3d": "Resposta a incidentes",
    "compare.r3w": "Remediacao reativa e fragmentada",
    "compare.r3c": "Feed ao vivo com workflows estruturados",
    "compare.r4d": "Decisao executiva",
    "compare.r4w": "Sem score unificado de confianca",
    "compare.r4c": "Scoring de risco e performance em tempo real",
    "resources.eyebrow": "Recursos executivos",
    "resources.title": "Briefings e ativos para acelerar adocao enterprise",
    "resources.c1Title": "AI Governance Brief",
    "resources.c1Text": "Guia pratico para politica, accountability e operacoes de risco.",
    "resources.c2Title": "Modelo operacional multi-agent",
    "resources.c2Text": "Modelo de referencia para estruturar times, ownership e cadencia de scoring.",
    "resources.c3Title": "Deck executivo de demo",
    "resources.c3Text": "Visao estrategica para lideranca de CTO, Risco e Operacoes.",
    "resources.cta": "Obter brief",
    "signal.eyebrow": "Signal Room",
    "signal.title": "Uma camada visual para escalonamento, overrides de politica e qualidade do stream",
    "signal.panel1Title": "Timeline de escalonamento de incidentes",
    "signal.panel2Title": "Console de override de politicas",
    "signal.panel3Title": "Matriz de integridade autonoma",
    "signal.live": "LIVE_STREAM_ACTIVE",
    "signal.secure": "SECURE_CHANNEL",
    "signal.integrity": "INTEGRITY_OK",
    "signal.t1Stage": "Deteccao",
    "signal.t1Text": "Anomalia critica sinalizada no cluster de roteamento South Region.",
    "signal.t2Stage": "Triage",
    "signal.t2Text": "O motor de politicas roteia automaticamente a remediacao para Team Beta.",
    "signal.t3Stage": "Override",
    "signal.t3Text": "Human-in-the-loop aprova rollback temporario do modelo.",
    "signal.t4Stage": "Recuperacao",
    "signal.t4Text": "Risk score normalizado e trilha de compliance selada.",
    "enterprise.eyebrow": "Desenhado para a empresa global",
    "enterprise.title": "Orquestracao verticalizada por funcao de lideranca",
    "enterprise.ribbon1": "Grid do portal",
    "enterprise.ribbon2": "Camada de analise // 02",
    "enterprise.ribbon3": "Mapa organizacional ao vivo",
    "enterprise.c1Tag": "Lideranca de TI",
    "enterprise.c1Title": "CTOs escalando AI",
    "enterprise.c1Text": "Gerencie deployments fragmentados entre unidades com oversight unificado.",
    "enterprise.c2Tag": "Excelencia operacional",
    "enterprise.c2Title": "Operacoes multi-agent",
    "enterprise.c2Text": "Coordene tarefas de alto volume em financas, supply chain e logistica.",
    "enterprise.c3Tag": "Compliance",
    "enterprise.c3Title": "AI Governance",
    "enterprise.c3Text": "Aplique residencia de dados e controles regulatorios em interacoes autonomas.",
    "exec.eyebrow": "Por que isso importa",
    "exec.title": "AI enterprise agora exige controle, nao apenas capacidade",
    "exec.cardTitle": "Valor para lideranca",
    "exec.item1": "Controle operacional entre unidades",
    "exec.item2": "Governanca com accountability auditavel",
    "exec.item3": "Mitigacao de risco com scoring confiavel",
    "exec.item4": "Coordenacao entre pessoas e sistemas autonomos",
    "exec.metricVisibility": "Visibilidade operacional",
    "exec.metricCompliance": "Compliance de politicas",
    "exec.metricStability": "Estabilidade do fluxo autonomo",
    "ideal.eyebrow": "Ideal para",
    "ideal.title": "Organizacoes que tratam AI como digital workforce governada",
    "ideal.item1": "CTOs escalando AI entre business units",
    "ideal.item2": "Empresas com operacoes multi-agent",
    "ideal.item3": "Iniciativas de governanca e compliance de AI",
    "ideal.item4": "DevOps e fluxos autonomos ligados a SLA",
    "ideal.item5": "Times de suporte impulsionados por AI agents",
    "ideal.item6": "Organizacoes focadas em risco e controle de custo de AI",
    "future.eyebrow": "A mudanca e clara",
    "future.kicker": "Future of Work",
    "future.lead": "A vantagem competitiva sera de quem orquestrar esse ecossistema com precisao. Connip foi construido para esse futuro.",
    "future.b1": "Escalonamento human-in-the-loop sem friccao",
    "future.b2": "Reconfiguracao dinamica de times de agents",
    "future.panelTitle": "Resultados de coordenacao",
    "future.panel1": "Latencia de escalonamento",
    "future.panel2": "Handoffs entre times",
    "future.panel3": "Decisoes auditaveis",
    "faq.title": "Perguntas comuns",
    "faq.q1": "Connip substitui minhas ferramentas atuais?",
    "faq.a1": "Nao. Connip atua como camada de orquestracao e controle sobre seu stack existente.",
    "faq.q2": "Em quanto tempo podemos comecar?",
    "faq.a2": "Times enterprise normalmente iniciam um piloto em poucas semanas.",
    "faq.q3": "Suporta multiplas unidades de negocio?",
    "faq.a3": "Sim. E projetado para segmentacao por regiao, unidade de negocio, squad e time autonomo.",
    "faq.q4": "Como o Connip trata seguranca e auditabilidade?",
    "faq.a4": "O Connip centraliza eventos operacionais, atualizacoes de politica e trilhas de remediacao para governanca e auditoria.",
    "faq.q5": "O Connip integra com stacks enterprise existentes?",
    "faq.a5": "Sim. O Connip foi projetado para operar sobre ferramentas, fluxos e estruturas organizacionais existentes.",
    "cta.eyebrow": "Da experimentacao para a orquestracao",
    "cta.title": "Leve sua operacao de AI para nivel enterprise",
    "cta.text": "Se voce esta escalando agents autonomos e precisa de estrutura, risco controlado e coordenacao, vamos conversar.",
    "form.name": "Nome",
    "form.email": "Email corporativo",
    "form.company": "Empresa",
    "form.namePlaceholder": "Seu nome",
    "form.emailPlaceholder": "voce@empresa.com",
    "form.companyPlaceholder": "Sua empresa",
    "form.submit": "Solicitar demo",
    "form.success": "Obrigado. Nosso time entrara em contato em breve.",
    "form.errorName": "Informe seu nome completo.",
    "form.errorEmail": "Informe um email corporativo valido.",
    "form.errorCompany": "Informe o nome da sua empresa.",
    "form.errorGeneric": "Nao foi possivel enviar sua solicitacao. Tente novamente.",
    "form.errorFast": "Aguarde alguns segundos antes de enviar.",
    "form.submitting": "Enviando solicitacao...",
    "calendar.title": "Agende sua demo do Connip",
    "calendar.lead": "Escolha um horario com nossos especialistas.",
    "a11y.title": "Acessibilidade",
    "a11y.contrast": "Alto contraste",
    "a11y.font": "Texto grande",
    "a11y.motion": "Reduzir movimento",
    "footer.tagline": "Connip - Plataforma de orquestracao multi-agent",
    "footer.preludeText": "A plataforma de orquestracao e governanca para organizacoes operando ecossistemas multi-agent.",
    "footer.pill1": "Diretorio da plataforma",
    "footer.pill2": "Nos da empresa",
    "footer.pill3": "Legal e seguranca",
    "footer.platform": "Plataforma",
    "footer.company": "Empresa",
    "footer.link1": "Visibilidade",
    "footer.link2": "Governance",
    "footer.link3": "Risk Scoring",
    "footer.link4": "Sobre nos",
    "footer.link5": "Blog",
    "footer.link6": "Contato",
    "footer.security": "Seguranca",
    "footer.status": "Status",
    "footer.privacy": "PRIVACY_POLICY",
    "footer.terms": "TERMS_OF_SERVICE",
    "footer.rights": "COPYRIGHT 2024 CONNIP SYSTEMS INC. ALL RIGHTS RESERVED."
  }
};

const feedEventsByLang = {
  "en-US": [
    "Critical vulnerabilities remediated - Team Alpha",
    "New incident alert - CorpTech Team",
    "Scan completed - FinSecure Group",
    "Policy updated - HealthNet Squad",
    "Queue saturation normalized - South Region",
    "Cost anomaly flagged - Central BU",
    "Agent rollback executed - Support Ops"
  ],
  es: [
    "Vulnerabilidades criticas remediadas - Team Alpha",
    "Nueva alerta de incidente - CorpTech Team",
    "Escaneo completado - FinSecure Group",
    "Politica actualizada - HealthNet Squad",
    "Saturacion de cola normalizada - South Region",
    "Anomalia de costo detectada - Central BU",
    "Rollback de agent ejecutado - Support Ops"
  ],
  "pt-BR": [
    "Vulnerabilidades criticas remediadas - Team Alpha",
    "Novo alerta de incidente - CorpTech Team",
    "Scan concluido - FinSecure Group",
    "Politica atualizada - HealthNet Squad",
    "Saturacao de fila normalizada - South Region",
    "Anomalia de custo sinalizada - Central BU",
    "Rollback de agent executado - Support Ops"
  ]
};

const scenarioEventsByLang = {
  "en-US": {
    high: ["Critical escalation triggered - Risk Committee", "Policy breach detected - CorpTech Team"],
    remediation: ["Remediation workflow completed - Team Beta", "Risk score stabilized - Governance Ops"],
    normal: ["Baseline scan validated - Global Company"]
  },
  es: {
    high: ["Escalamiento critico activado - Comite de riesgo", "Incumplimiento de politica detectado - CorpTech Team"],
    remediation: ["Flujo de remediacion completado - Team Beta", "Score de riesgo estabilizado - Governance Ops"],
    normal: ["Escaneo base validado - Global Company"]
  },
  "pt-BR": {
    high: ["Escalonamento critico acionado - Comite de risco", "Violacao de politica detectada - CorpTech Team"],
    remediation: ["Fluxo de remediacao concluido - Team Beta", "Score de risco estabilizado - Governance Ops"],
    normal: ["Scan baseline validado - Global Company"]
  }
};

let currentLang = "en-US";
let feedMinute = 1;

const demoScenarios = [
  {
    id: "normal",
    modeKey: "cc.modeNormal",
    riskRange: [4.8, 5.9],
    riskThresholds: [5.4, 6.7],
    chartTarget: [52, 74, 58, 66, 61, 49, 57],
    barRange: [34, 66],
    subRange: [56, 72]
  },
  {
    id: "high",
    modeKey: "cc.modeHigh",
    riskRange: [7.3, 8.8],
    riskThresholds: [6.1, 7.6],
    chartTarget: [68, 94, 86, 101, 92, 106, 98],
    barRange: [58, 90],
    subRange: [72, 92]
  },
  {
    id: "remediation",
    modeKey: "cc.modeRemediation",
    riskRange: [5.1, 6.4],
    riskThresholds: [5.6, 6.8],
    chartTarget: [64, 82, 71, 60, 52, 44, 37],
    barRange: [40, 74],
    subRange: [58, 78]
  }
];

let scenarioIndex = 0;
let activeScenario = demoScenarios[scenarioIndex];
let autoDemoEnabled = true;
let pointerInsideCenter = false;
let cameraDriftTick = 0;
const queryParams = new URLSearchParams(window.location.search);
const segmentParam = (queryParams.get("segment") || "").toLowerCase();
const liteMode = queryParams.get("lite") === "1";
const languageParam = (queryParams.get("lang") || "").trim();
const leadEndpoint = queryParams.get("leadEndpoint") || window.CONNIP_LEAD_ENDPOINT || "/api/lead";
const leadFallbackEndpoint = queryParams.get("leadFallbackEndpoint") || window.CONNIP_LEAD_FALLBACK_ENDPOINT || "";
const calendarUrl = queryParams.get("calendarUrl") || window.CONNIP_CALENDAR_URL || "https://cal.com/connip/demo";
const replayScriptSrc = queryParams.get("replaySrc") || window.CONNIP_ANALYTICS_REPLAY_SRC || "";
const heatmapScriptSrc = queryParams.get("heatmapSrc") || window.CONNIP_HEATMAP_SRC || "";
let analyticsConsent = "unknown";
let formInitTs = Date.now();
let heroVariant = "control";

const scenarioCameraPreset = {
  normal: { mx: 51, my: 42, rx: 1.2, ry: -1.1, zoom: 1.008 },
  high: { mx: 64, my: 34, rx: 2.4, ry: -2.8, zoom: 1.02 },
  remediation: { mx: 38, my: 58, rx: -1.7, ry: 1.9, zoom: 1.012 }
};

const segmentVariants = {
  cto: {
    "en-US": {
      eyebrow: "For CTOs scaling AI",
      titleA: "Control every AI team with",
      titleB: "enterprise reliability",
      lead: "Connip gives CTOs real-time control over risk, performance, and governance across business units."
    },
    es: {
      eyebrow: "Para CTOs que escalan AI",
      titleA: "Controla cada equipo AI con",
      titleB: "confiabilidad enterprise",
      lead: "Connip da a CTOs control en tiempo real de riesgo, performance y gobernanza entre unidades."
    },
    "pt-BR": {
      eyebrow: "Para CTOs escalando AI",
      titleA: "Controle cada time de AI com",
      titleB: "confiabilidade enterprise",
      lead: "Connip oferece controle em tempo real de risco, performance e governanca entre unidades."
    }
  },
  risk: {
    "en-US": {
      eyebrow: "For risk and governance leaders",
      titleA: "Reduce AI exposure with",
      titleB: "auditable orchestration",
      lead: "Standardize policy, scoring, and accountability to operate autonomous agents safely."
    },
    es: {
      eyebrow: "Para lideres de riesgo y gobernanza",
      titleA: "Reduce exposicion AI con",
      titleB: "orquestacion auditable",
      lead: "Estandariza politica, scoring y accountability para operar agents autonomos con seguridad."
    },
    "pt-BR": {
      eyebrow: "Para liderancas de risco e governanca",
      titleA: "Reduza exposicao de AI com",
      titleB: "orquestracao auditavel",
      lead: "Padronize politica, scoring e accountability para operar agents autonomos com seguranca."
    }
  },
  ops: {
    "en-US": {
      eyebrow: "For AI operations teams",
      titleA: "Move faster with",
      titleB: "live AI command center",
      lead: "Monitor incidents, remediation, and performance in one operational cockpit for autonomous workflows."
    },
    es: {
      eyebrow: "Para equipos de AI operations",
      titleA: "Acelera con",
      titleB: "command center AI en vivo",
      lead: "Monitorea incidentes, remediacion y performance en un solo cockpit operativo."
    },
    "pt-BR": {
      eyebrow: "Para times de AI operations",
      titleA: "Acelere com",
      titleB: "command center AI ao vivo",
      lead: "Monitore incidentes, remediacao e performance em um unico cockpit operacional."
    }
  }
};

const heroABVariants = {
  control: {
    "en-US": {
      titleA: "The Control Layer for",
      titleB: "Enterprise AI Agents",
      lead: "Your company does not need one more disconnected copilot. It needs operational control, structured governance, and measurable intelligence to scale autonomous systems safely."
    },
    es: {
      titleA: "La capa de control para",
      titleB: "AI Agents empresariales",
      lead: "Tu empresa no necesita otro copiloto desconectado. Necesita control operativo, gobernanza estructurada e inteligencia medible para escalar sistemas autonomos con seguridad."
    },
    "pt-BR": {
      titleA: "A camada de controle para",
      titleB: "AI Agents enterprise",
      lead: "Sua empresa nao precisa de mais um copiloto desconectado. Precisa de controle operacional, governanca estruturada e inteligencia mensuravel para escalar sistemas autonomos com seguranca."
    }
  },
  value: {
    "en-US": {
      titleA: "Reduce AI risk and MTTR with",
      titleB: "one enterprise command layer",
      lead: "Connip unifies scoring, remediation, and governance to help executive teams operate autonomous agents with confidence."
    },
    es: {
      titleA: "Reduce riesgo AI y MTTR con",
      titleB: "una capa de comando enterprise",
      lead: "Connip unifica scoring, remediacion y gobernanza para operar agents autonomos con confianza."
    },
    "pt-BR": {
      titleA: "Reduza risco de AI e MTTR com",
      titleB: "uma camada de comando enterprise",
      lead: "Connip unifica scoring, remediacao e governanca para operar agents autonomos com confianca."
    }
  }
};

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (nav.contains(target) || menuToggle.contains(target)) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

const safeSetStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (_error) {
    // ignore storage errors
  }
};

const safeGetStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (_error) {
    return null;
  }
};

analyticsConsent = safeGetStorage("connip-consent") || "unknown";

const trackEvent = (eventName, params = {}) => {
  const isConsentEvent = eventName.startsWith("cookie_");
  if (!isConsentEvent && analyticsConsent !== "granted") return;

  const payload = {
    event: eventName,
    page: "connip_landing",
    timestamp: Date.now(),
    ...params
  };

  if (window.dataLayer && typeof window.dataLayer.push === "function") {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (typeof window.plausible === "function") {
    window.plausible(eventName, { props: params });
  }
};

const assignHeroVariant = () => {
  if (isPortalClone) {
    heroVariant = "control";
    return heroVariant;
  }

  const forced = (queryParams.get("ab") || "").toLowerCase();
  if (forced === "control" || forced === "value") {
    heroVariant = forced;
    safeSetStorage("connip-ab-hero", heroVariant);
    return heroVariant;
  }

  const stored = safeGetStorage("connip-ab-hero");
  if (stored === "control" || stored === "value") {
    heroVariant = stored;
    return heroVariant;
  }

  heroVariant = Math.random() < 0.5 ? "control" : "value";
  safeSetStorage("connip-ab-hero", heroVariant);
  return heroVariant;
};

const applyHeroABVariant = () => {
  if (!["control", "value"].includes(heroVariant)) return;
  const copy = heroABVariants[heroVariant]?.[currentLang] || heroABVariants[heroVariant]?.["en-US"];
  if (!copy) return;

  if (heroTitleAEl) heroTitleAEl.textContent = copy.titleA;
  if (heroTitleBEl) heroTitleBEl.textContent = copy.titleB;
  if (heroLeadEl) heroLeadEl.textContent = copy.lead;
};

const persistUtmParams = () => {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  keys.forEach((key) => {
    const valueFromUrl = queryParams.get(key);
    if (valueFromUrl) {
      safeSetStorage(`connip-${key}`, valueFromUrl);
    }
  });
};

const getPersistedUtm = (key) => safeGetStorage(`connip-${key}`) || "";

const populateFormContextFields = () => {
  if (utmSource) utmSource.value = getPersistedUtm("utm_source");
  if (utmMedium) utmMedium.value = getPersistedUtm("utm_medium");
  if (utmCampaign) utmCampaign.value = getPersistedUtm("utm_campaign");
  if (utmContent) utmContent.value = getPersistedUtm("utm_content");
  if (utmTerm) utmTerm.value = getPersistedUtm("utm_term");
  if (expVariantField) expVariantField.value = heroVariant;
};

const setFieldError = (field, message, errorElement) => {
  if (!field || !errorElement) return;
  errorElement.textContent = message || "";
  field.setAttribute("aria-invalid", message ? "true" : "false");
};

const validateLeadForm = () => {
  const dict = translations[currentLang] || translations["en-US"];
  let isValid = true;

  const nameValue = (formName?.value || "").trim();
  const emailValue = (formEmail?.value || "").trim();
  const companyValue = (formCompany?.value || "").trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const nameError = nameValue.length < 2 ? dict["form.errorName"] : "";
  const emailError = !emailRegex.test(emailValue) ? dict["form.errorEmail"] : "";
  const companyError = companyValue.length < 2 ? dict["form.errorCompany"] : "";

  setFieldError(formName, nameError, errorName);
  setFieldError(formEmail, emailError, errorEmail);
  setFieldError(formCompany, companyError, errorCompany);

  if (nameError || emailError || companyError) {
    isValid = false;
  }

  return isValid;
};

const scoreLeadQuality = ({ email, company, segment, source }) => {
  let score = 0;
  const lowerEmail = (email || "").toLowerCase();
  const freeProviders = ["@gmail.", "@yahoo.", "@hotmail.", "@outlook."];

  if (!freeProviders.some((provider) => lowerEmail.includes(provider))) {
    score += 35;
  } else {
    score += 12;
  }

  if ((company || "").trim().length >= 4) score += 20;
  if (["cto", "risk", "ops"].includes(segment)) score += 20;
  if ((source || "").toLowerCase().includes("linkedin")) score += 10;
  if ((source || "").toLowerCase().includes("google")) score += 8;

  const tier = score >= 70 ? "sql" : score >= 45 ? "mql" : "lead";
  return { score, tier };
};

const openCalendar = () => {
  if (!calendarModal) return;
  if (calendarEmbed && !calendarEmbed.dataset.loaded) {
    calendarEmbed.src = calendarUrl;
    calendarEmbed.dataset.loaded = "1";
  }
  calendarModal.classList.add("open");
  calendarModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeCalendar = () => {
  if (!calendarModal) return;
  calendarModal.classList.remove("open");
  calendarModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

document.querySelectorAll("[data-track]").forEach((element) => {
  element.addEventListener("click", () => {
    const eventName = element.getAttribute("data-track");
    if (!eventName) return;
    trackEvent(eventName, { lang: currentLang });
  });
});

if (heroPrimaryCta) {
  heroPrimaryCta.addEventListener("click", () => {
    trackEvent("funnel_cta_click", { step: "hero_primary", variant: heroVariant, lang: currentLang });
  });
}

if (navDemoCta) {
  navDemoCta.addEventListener("click", () => {
    trackEvent("funnel_cta_click", { step: "nav_demo", variant: heroVariant, lang: currentLang });
  });
}

const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const doc = document.documentElement;
  const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
  const ratio = clamp(window.scrollY / scrollable, 0, 1);
  scrollProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
};

const setActiveNavSection = () => {
  if (!sections.length || !navLinks.length) return;

  const offset = window.scrollY + 140;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (offset >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const isActive = href === `#${currentId}`;
    link.classList.toggle("active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  });
};

const applyScenarioVisual = (scenario) => {
  if (!commandCenter || !scenario) return;
  commandCenter.dataset.demoState = scenario.id;
  commandCenter.classList.remove("state-normal", "state-high", "state-remediation");
  commandCenter.classList.add(`state-${scenario.id}`);
};

const initStaggerOrchestration = () => {
  staggerGroups.forEach((group) => {
    const items = group.querySelectorAll(".stagger-item");
    if (!items.length) return;
    items.forEach((item, index) => {
      item.style.setProperty("--stagger", `${index * 85}ms`);
    });
  });
};

const initSectionParticles = () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || document.body.classList.contains("a11y-motion-off")) return;

  const targetIds = ["framework", "comparison", "signal-room", "resources"];

  targetIds.forEach((id) => {
    const section = document.getElementById(id);
    if (!section) return;
    if (section.querySelector(".particle-layer")) return;

    const layer = document.createElement("div");
    layer.className = "particle-layer";
    const count = id === "signal-room" ? 34 : 26;

    for (let index = 0; index < count; index += 1) {
      const dot = document.createElement("span");
      dot.className = "particle-dot";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty("--size", `${2 + Math.random() * 3.2}px`);
      dot.style.setProperty("--dur", `${5.5 + Math.random() * 5.8}s`);
      dot.style.setProperty("--delay", `${Math.random() * 2.6}s`);
      dot.style.setProperty("--jx", `${(Math.random() - 0.5) * 8}px`);
      dot.style.setProperty("--jy", `${(Math.random() - 0.5) * 10}px`);
      layer.appendChild(dot);
    }

    section.appendChild(layer);

    let rafId = 0;
    const updateDrift = (clientX, clientY) => {
      const rect = section.getBoundingClientRect();
      const px = clamp((clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((clientY - rect.top) / rect.height, 0, 1);
      const driftX = (px - 0.5) * 10;
      const driftY = (py - 0.5) * 12;
      layer.style.setProperty("--rx", `${driftX.toFixed(2)}px`);
      layer.style.setProperty("--ry", `${driftY.toFixed(2)}px`);
    };

    section.addEventListener("mousemove", (event) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateDrift(event.clientX, event.clientY));
    });

    section.addEventListener("mouseleave", () => {
      layer.style.setProperty("--rx", "0px");
      layer.style.setProperty("--ry", "0px");
    });
  });
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const getScenarioCamera = (scenarioId) => scenarioCameraPreset[scenarioId] || scenarioCameraPreset.normal;

const setCameraVars = (camera, smooth = true) => {
  if (!commandCenter || !camera) return;

  if (smooth) {
    commandCenter.classList.add("camera-smooth");
  } else {
    commandCenter.classList.remove("camera-smooth");
  }

  commandCenter.style.setProperty("--mx", `${clamp(camera.mx, 0, 100)}%`);
  commandCenter.style.setProperty("--my", `${clamp(camera.my, 0, 100)}%`);
  commandCenter.style.setProperty("--rx", `${camera.rx.toFixed(2)}deg`);
  commandCenter.style.setProperty("--ry", `${camera.ry.toFixed(2)}deg`);
  commandCenter.style.setProperty("--zoom", `${camera.zoom.toFixed(3)}`);
};

const applyScenarioCamera = (smooth = true) => {
  if (!autoDemoEnabled || pointerInsideCenter) return;
  const camera = getScenarioCamera(activeScenario.id);
  setCameraVars(camera, smooth);
};

const updateModeLabel = () => {
  if (!demoModeEl || !activeScenario) return;
  const dict = translations[currentLang] || translations["en-US"];
  const key = activeScenario.modeKey;
  demoModeEl.textContent = dict[key] || translations["en-US"][key] || "Normal";
};

const updateDemoToggleLabel = () => {
  if (!demoToggle) return;
  const dict = translations[currentLang] || translations["en-US"];
  const key = autoDemoEnabled ? "cc.autoOn" : "cc.autoOff";
  demoToggle.textContent = dict[key] || translations["en-US"][key] || "Auto Demo ON";
  demoToggle.classList.toggle("on", autoDemoEnabled);
  demoToggle.classList.toggle("off", !autoDemoEnabled);
  demoToggle.setAttribute("aria-pressed", String(autoDemoEnabled));
};

const setAutoDemo = (enabled) => {
  autoDemoEnabled = enabled;
  updateDemoToggleLabel();

  if (!commandCenter) return;

  if (autoDemoEnabled && !pointerInsideCenter) {
    commandCenter.classList.add("auto-pilot");
    applyScenarioCamera(true);
  } else {
    commandCenter.classList.remove("auto-pilot");
  }
};

const updateThemeLabel = () => {
  if (!themeToggle) return;
  const dict = translations[currentLang] || translations["en-US"];
  const isDark = document.body.classList.contains("theme-dark");
  const key = isDark ? "theme.dark" : "theme.light";
  themeToggle.textContent = dict[key] || translations["en-US"][key] || "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
};

const applyTheme = (theme, track = false) => {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.body.classList.toggle("theme-light", nextTheme === "light");
  document.body.classList.toggle("theme-dark", nextTheme === "dark");
  safeSetStorage("connip-theme", nextTheme);
  updateThemeLabel();

  if (track) {
    trackEvent("theme_changed", { theme: nextTheme, lang: currentLang });
  }
};

const setA11yState = (key, enabled, { save = true, track = false } = {}) => {
  const classMap = {
    contrast: "a11y-contrast",
    font: "a11y-font-large",
    motion: "a11y-motion-off"
  };

  const buttonMap = {
    contrast: a11yContrastBtn,
    font: a11yFontBtn,
    motion: a11yMotionBtn
  };

  const className = classMap[key];
  const button = buttonMap[key];
  if (!className || !button) return;

  document.body.classList.toggle(className, enabled);
  button.setAttribute("aria-pressed", String(enabled));

  if (save) {
    safeSetStorage(`connip-a11y-${key}`, enabled ? "1" : "0");
  }

  if (track) {
    trackEvent("a11y_changed", { setting: key, enabled: String(enabled), lang: currentLang });
  }

  if (key === "motion") {
    if (enabled) {
      setAutoDemo(false);
      setCameraVars({ mx: 50, my: 50, rx: 0, ry: 0, zoom: 1 }, false);
    }
  }
};

const applySegmentVariant = () => {
  if (isPortalClone) return;
  if (!["cto", "risk", "ops"].includes(segmentParam)) return;
  const langCopy = segmentVariants[segmentParam]?.[currentLang] || segmentVariants[segmentParam]?.["en-US"];
  if (!langCopy) return;

  if (heroEyebrow) heroEyebrow.textContent = langCopy.eyebrow;
  if (heroTitleAEl) heroTitleAEl.textContent = langCopy.titleA;
  if (heroTitleBEl) heroTitleBEl.textContent = langCopy.titleB;
  if (heroLeadEl) heroLeadEl.textContent = langCopy.lead;
};

const initRoiCalculator = () => {
  if (!roiCalcBtn || !roiTeamsInput || !roiIncidentsInput || !roiMttrInput) return;

  const calc = () => {
    const teams = Math.max(1, Number(roiTeamsInput.value || 0));
    const incidents = Math.max(1, Number(roiIncidentsInput.value || 0));
    const mttr = Math.max(1, Number(roiMttrInput.value || 0));

    const reductionRate = 0.32;
    const nextMttr = mttr * (1 - reductionRate);
    const savedHours = incidents * (mttr - nextMttr);
    const annualSavings = savedHours * 12 * (95 + teams * 2.6);

    if (roiHoursOutput) roiHoursOutput.textContent = Math.round(savedHours).toLocaleString("en-US");
    if (roiSavingsOutput) roiSavingsOutput.textContent = `$${Math.round(annualSavings).toLocaleString("en-US")}`;
    if (roiNextMttrOutput) roiNextMttrOutput.textContent = `${nextMttr.toFixed(1)}h`;

    trackEvent("roi_calculated", { teams: String(teams), incidents: String(incidents), mttr: String(mttr), lang: currentLang });
  };

  roiCalcBtn.addEventListener("click", calc);
  calc();
};

const loadExternalScriptOnce = (src, id) => {
  if (!src) return;
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  script.id = id;
  document.head.appendChild(script);
};

const initConsentBoundIntegrations = () => {
  if (analyticsConsent !== "granted") return;
  loadExternalScriptOnce(replayScriptSrc, "connip-replay-script");
  loadExternalScriptOnce(heatmapScriptSrc, "connip-heatmap-script");
};

const applyModuleFlags = () => {
  if (liteMode) return;
  const raw = queryParams.get("modules");
  if (!raw) return;

  const enabled = new Set(
    raw
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
  );

  document.querySelectorAll("[data-module]").forEach((section) => {
    const moduleId = (section.getAttribute("data-module") || "").toLowerCase();
    if (!moduleId) return;
    if (!enabled.has(moduleId)) {
      section.style.display = "none";
    }
  });
};

const updateCookieBannerState = () => {
  if (!cookieBanner) return;
  cookieBanner.classList.toggle("show", analyticsConsent === "unknown");
};

const setConsent = (value) => {
  analyticsConsent = value;
  safeSetStorage("connip-consent", value);
  updateCookieBannerState();
  initConsentBoundIntegrations();
};

const initCookieBanner = () => {
  if (!cookieBanner || liteMode) return;
  updateCookieBannerState();

  if (cookieAcceptBtn) {
    cookieAcceptBtn.addEventListener("click", () => setConsent("granted"));
  }

  if (cookieDeclineBtn) {
    cookieDeclineBtn.addEventListener("click", () => setConsent("denied"));
  }
};

const initWebVitals = () => {
  if (typeof PerformanceObserver === "undefined") return;

  let clsValue = 0;

  try {
    const lcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const last = entries[entries.length - 1];
      if (!last) return;
      trackEvent("web_vital_lcp", { value: String(Math.round(last.startTime)), lang: currentLang });
    });
    lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });

    const clsObserver = new PerformanceObserver((entryList) => {
      entryList.getEntries().forEach((entry) => {
        if (entry.hadRecentInput) return;
        clsValue += entry.value;
      });
    });
    clsObserver.observe({ type: "layout-shift", buffered: true });

    const inpObserver = new PerformanceObserver((entryList) => {
      const events = entryList.getEntries();
      const interaction = events.filter((entry) => entry.interactionId && entry.duration).sort((a, b) => b.duration - a.duration)[0];
      if (!interaction) return;
      trackEvent("web_vital_inp", { value: String(Math.round(interaction.duration)), lang: currentLang });
    });
    inpObserver.observe({ type: "event", buffered: true, durationThreshold: 40 });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "hidden") return;
      trackEvent("web_vital_cls", { value: clsValue.toFixed(4), lang: currentLang });
    });
  } catch (_error) {
    // browser without support
  }
};

const applyLiteMode = () => {
  if (!liteMode) return;
  document.body.classList.add("lite-mode");
  setAutoDemo(false);
  setA11yState("motion", true, { save: false, track: false });
};

const deferNonCriticalHydration = (task) => {
  if (liteMode) return;

  const schedule = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(task, { timeout: 1800 });
    } else {
      setTimeout(task, 220);
    }
  };

  if (!commandCenter) {
    schedule();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        schedule();
        obs.disconnect();
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(commandCenter);
};

const applyNextScenario = () => {
  scenarioIndex = (scenarioIndex + 1) % demoScenarios.length;
  activeScenario = demoScenarios[scenarioIndex];
  applyScenarioVisual(activeScenario);
  updateModeLabel();
  applyScenarioCamera(true);
};

const setupCommandCenterParallax = () => {
  if (!commandCenter) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    setCameraVars({ mx: 50, my: 50, rx: 0, ry: 0, zoom: 1 }, false);
    return;
  }

  let rafId = 0;

  const updateTilt = (x, y) => {
    if (document.body.classList.contains("a11y-motion-off")) return;
    const rect = commandCenter.getBoundingClientRect();
    const px = clamp((x - rect.left) / rect.width, 0, 1);
    const py = clamp((y - rect.top) / rect.height, 0, 1);
    const rotateY = (px - 0.5) * 8;
    const rotateX = (0.5 - py) * 8;
    const distanceToCenter = Math.hypot(px - 0.5, py - 0.5);
    const zoom = 1.012 + (0.18 - distanceToCenter) * 0.028;

    setCameraVars(
      {
        mx: px * 100,
        my: py * 100,
        rx: rotateX,
        ry: rotateY,
        zoom
      },
      false
    );
  };

  if (autoDemoEnabled) {
    commandCenter.classList.add("auto-pilot");
    applyScenarioCamera(false);
  }

  const driftInterval = setInterval(() => {
    if (document.body.classList.contains("a11y-motion-off")) return;
    if (!autoDemoEnabled || pointerInsideCenter) return;
    cameraDriftTick += 0.17;

    const base = getScenarioCamera(activeScenario.id);
    const camera = {
      mx: base.mx + Math.sin(cameraDriftTick) * 3.4,
      my: base.my + Math.cos(cameraDriftTick * 0.92) * 2.7,
      rx: base.rx + Math.sin(cameraDriftTick * 0.8) * 0.7,
      ry: base.ry + Math.cos(cameraDriftTick * 1.12) * 0.95,
      zoom: base.zoom + Math.sin(cameraDriftTick * 0.6) * 0.004
    };

    setCameraVars(camera, false);
  }, 140);

  window.addEventListener("beforeunload", () => {
    clearInterval(driftInterval);
  });

  commandCenter.addEventListener("mouseenter", () => {
    pointerInsideCenter = true;
    commandCenter.classList.remove("auto-pilot");
    commandCenter.classList.remove("camera-smooth");
  });

  commandCenter.addEventListener("mousemove", (event) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => updateTilt(event.clientX, event.clientY));
  });

  commandCenter.addEventListener("mouseleave", () => {
    pointerInsideCenter = false;
    if (autoDemoEnabled) {
      commandCenter.classList.add("auto-pilot");
      applyScenarioCamera(true);
    }
  });
};

if (isPortalClone) {
  revealElements.forEach((element) => element.classList.add("in-view"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

const countTo = (element, endValue) => {
  const duration = 1300;
  const start = performance.now();

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * endValue);
    element.textContent = value.toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.number || 0);
      countTo(el, target);
      observer.unobserve(el);
    });
  },
  { threshold: 0.3 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const tinyBars = document.querySelectorAll(".tiny-bars span");
const subBars = document.querySelectorAll(".sub-row i");

const animateBars = () => {
  const [barMin, barMax] = activeScenario.barRange;
  const [subMin, subMax] = activeScenario.subRange;

  tinyBars.forEach((bar) => {
    const next = barMin + Math.floor(Math.random() * (barMax - barMin + 1));
    bar.style.setProperty("--h", `${next}%`);
  });

  subBars.forEach((bar) => {
    const next = subMin + Math.floor(Math.random() * (subMax - subMin + 1));
    bar.style.setProperty("--w", `${next}%`);
  });
};

const updateFeed = () => {
  if (!feedEl) return;

  const baseEvents = feedEventsByLang[currentLang] || feedEventsByLang["en-US"];
  const scenarioEventsPack = scenarioEventsByLang[currentLang] || scenarioEventsByLang["en-US"];
  const scenarioEvents = scenarioEventsPack[activeScenario.id] || [];
  const events = [...scenarioEvents, ...baseEvents];
  const item = document.createElement("li");
  const description = document.createElement("span");
  const time = document.createElement("time");

  description.textContent = events[Math.floor(Math.random() * events.length)];
  time.textContent = `${feedMinute} min`;
  feedMinute = feedMinute >= 9 ? 1 : feedMinute + 1;

  item.append(description, time);
  feedEl.prepend(item);

  while (feedEl.children.length > 4) {
    feedEl.removeChild(feedEl.lastElementChild);
  }
};

const updateRiskScore = () => {
  if (!riskScoreEl) return;
  const [min, max] = activeScenario.riskRange;
  const value = min + Math.random() * (max - min);
  riskScoreEl.textContent = value.toFixed(1);

  const [lowThreshold, mediumThreshold] = activeScenario.riskThresholds;
  let level = "low";
  if (value >= mediumThreshold) {
    level = "high";
  } else if (value >= lowThreshold) {
    level = "medium";
  }

  if (riskLevelBadge) {
    const dict = translations[currentLang] || translations["en-US"];
    const labelKey = level === "high" ? "cc.riskHigh" : level === "medium" ? "cc.riskMedium" : "cc.riskLow";
    riskLevelBadge.textContent = dict[labelKey] || translations["en-US"][labelKey];
    riskLevelBadge.classList.remove("medium", "high");
    if (level !== "low") riskLevelBadge.classList.add(level);
  }

  if (commandCenter) {
    commandCenter.dataset.riskLevel = level;
  }
};

const setAlertChart = (values) => {
  if (!alertLine || !alertDot) return;
  const points = values.map((value, index) => `${20 + index * 90},${142 - value}`).join(" ");
  alertLine.setAttribute("points", points);
  const lastX = 20 + (values.length - 1) * 90;
  const lastY = 142 - values[values.length - 1];
  alertDot.setAttribute("cx", String(lastX));
  alertDot.setAttribute("cy", String(lastY));
};

let chartValues = [48, 81, 57, 74, 66, 43, 69];

const updateChart = () => {
  chartValues = chartValues.map((value, index) => {
    const target = activeScenario.chartTarget[index] ?? value;
    const drift = Math.floor(Math.random() * 9) - 4;
    const approach = value + (target - value) * 0.28 + drift;
    return Math.max(24, Math.min(112, Math.round(approach)));
  });
  setAlertChart(chartValues);
};

const applyLanguage = (lang) => {
  const dict = translations[lang] || translations["en-US"];
  currentLang = translations[lang] ? lang : "en-US";

  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (!key || !dict[key]) return;
    element.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (!key || !dict[key]) return;
    element.setAttribute("placeholder", dict[key]);
  });

  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === currentLang;
    button.classList.toggle("active", isActive);
  });

  updateModeLabel();
  updateDemoToggleLabel();
  updateThemeLabel();
  applyHeroABVariant();
  applySegmentVariant();
  safeSetStorage("connip-lang", currentLang);
};

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextLang = button.dataset.lang || "en-US";
    applyLanguage(nextLang);
  });
});

if (demoToggle) {
  demoToggle.addEventListener("click", () => {
    const next = !autoDemoEnabled;
    setAutoDemo(next);
    trackEvent("demo_autopilot_changed", { enabled: String(next), lang: currentLang });
  });
}

if (openCalendarBtn) {
  openCalendarBtn.addEventListener("click", () => {
    openCalendar();
    trackEvent("calendar_open", { lang: currentLang });
  });
}

if (openCalendarInlineBtn) {
  openCalendarInlineBtn.addEventListener("click", () => {
    openCalendar();
    trackEvent("calendar_open", { lang: currentLang, source: "cta" });
  });
}

if (closeCalendarBtn) {
  closeCalendarBtn.addEventListener("click", closeCalendar);
}

if (calendarModal) {
  calendarModal.addEventListener("click", (event) => {
    if (event.target === calendarModal) closeCalendar();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && calendarModal.classList.contains("open")) {
      closeCalendar();
    }
  });
}

[formName, formEmail, formCompany].forEach((field) => {
  if (!field) return;
  field.addEventListener("blur", () => {
    validateLeadForm();
  });
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("theme-dark");
    applyTheme(isDark ? "light" : "dark", true);
  });
}

if (a11yContrastBtn) {
  a11yContrastBtn.addEventListener("click", () => {
    const enabled = a11yContrastBtn.getAttribute("aria-pressed") !== "true";
    setA11yState("contrast", enabled, { save: true, track: true });
  });
}

if (a11yFontBtn) {
  a11yFontBtn.addEventListener("click", () => {
    const enabled = a11yFontBtn.getAttribute("aria-pressed") !== "true";
    setA11yState("font", enabled, { save: true, track: true });
  });
}

if (a11yMotionBtn) {
  a11yMotionBtn.addEventListener("click", () => {
    const enabled = a11yMotionBtn.getAttribute("aria-pressed") !== "true";
    setA11yState("motion", enabled, { save: true, track: true });
  });
}

window.addEventListener("scroll", () => {
  updateScrollProgress();
  setActiveNavSection();
});

window.addEventListener("resize", () => {
  updateScrollProgress();
  setActiveNavSection();
});

let scenarioLoopId = 0;
let telemetryLoopId = 0;
let heavyRuntimeInitialized = false;

const startLiveLoops = () => {
  if (scenarioLoopId || telemetryLoopId || liteMode) return;

  scenarioLoopId = window.setInterval(() => {
    if (!autoDemoEnabled) return;
    applyNextScenario();
  }, 11000);

  telemetryLoopId = window.setInterval(() => {
    if (!autoDemoEnabled) return;
    updateFeed();
    updateRiskScore();
    updateChart();
    animateBars();
  }, 3600);
};

const initHeavyRuntime = () => {
  if (heavyRuntimeInitialized || liteMode) return;
  heavyRuntimeInitialized = true;
  setupCommandCenterParallax();
  startLiveLoops();
  updateRiskScore();
  updateChart();
  animateBars();
  updateFeed();
};

const detectInitialLanguage = () => {
  if (languageParam && translations[languageParam]) return languageParam;

  const path = window.location.pathname.toLowerCase();
  if (path.startsWith("/es")) return "es";
  if (path.startsWith("/pt-br")) return "pt-BR";
  if (path.startsWith("/en")) return "en-US";

  const bodyLang = document.body.dataset.initialLang;
  if (bodyLang && translations[bodyLang]) return bodyLang;

  const stored = safeGetStorage("connip-lang");
  if (stored && translations[stored]) return stored;

  const browser = navigator.language || "en-US";
  if (browser.toLowerCase().startsWith("pt")) return "pt-BR";
  if (browser.toLowerCase().startsWith("es")) return "es";
  return "en-US";
};

const initialLanguage = detectInitialLanguage();
const storedTheme = safeGetStorage("connip-theme");
const initialTheme = storedTheme === "light" ? "light" : "dark";

assignHeroVariant();
persistUtmParams();
initStaggerOrchestration();
initSectionParticles();

applyTheme(initialTheme, false);
applyLiteMode();
applyModuleFlags();
applyScenarioVisual(activeScenario);
applyLanguage(initialLanguage);
setAlertChart(chartValues);
setA11yState("contrast", safeGetStorage("connip-a11y-contrast") === "1", { save: false });
setA11yState("font", safeGetStorage("connip-a11y-font") === "1", { save: false });
setA11yState("motion", safeGetStorage("connip-a11y-motion") === "1", { save: false });
updateScrollProgress();
setActiveNavSection();
initCookieBanner();
initConsentBoundIntegrations();
initRoiCalculator();
initWebVitals();
populateFormContextFields();
formInitTs = Date.now();

if (["cto", "risk", "ops"].includes(segmentParam)) {
  trackEvent("hero_variant_applied", { segment: segmentParam, lang: initialLanguage });
}

trackEvent("hero_ab_exposed", { variant: heroVariant, lang: initialLanguage });

deferNonCriticalHydration(initHeavyRuntime);

if (liteMode) {
  updateRiskScore();
  updateChart();
}

if (form && formNote) {
  let started = false;
  form.addEventListener("focusin", () => {
    if (started) return;
    started = true;
    trackEvent("funnel_form_started", { lang: currentLang, variant: heroVariant });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const dict = translations[currentLang] || translations["en-US"];

    if (!validateLeadForm()) {
      trackEvent("form_submit_invalid", { lang: currentLang, variant: heroVariant });
      formNote.textContent = dict["form.errorGeneric"];
      return;
    }

    const elapsed = Date.now() - formInitTs;
    if (elapsed < 3000) {
      formNote.textContent = dict["form.errorFast"];
      trackEvent("form_submit_blocked_fast", { lang: currentLang, elapsed: String(elapsed) });
      return;
    }

    if (hpField && hpField.value.trim() !== "") {
      trackEvent("form_submit_blocked_honeypot", { lang: currentLang });
      return;
    }

    formNote.textContent = dict["form.submitting"];

    const payload = {
      name: (formName?.value || "").trim(),
      email: (formEmail?.value || "").trim(),
      company: (formCompany?.value || "").trim(),
      lang: currentLang,
      variant: heroVariant,
      segment: segmentParam || "default",
      source: utmSource?.value || "",
      medium: utmMedium?.value || "",
      campaign: utmCampaign?.value || "",
      content: utmContent?.value || "",
      term: utmTerm?.value || "",
      page: window.location.href,
      submittedAt: new Date().toISOString()
    };

    const quality = scoreLeadQuality({
      email: payload.email,
      company: payload.company,
      segment: payload.segment,
      source: payload.source
    });
    payload.leadScore = quality.score;
    payload.leadTier = quality.tier;

    try {
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Lead endpoint failed: ${response.status}`);
      }

      formNote.textContent = dict["form.success"];
      trackEvent("form_submit_success", { lang: currentLang, variant: heroVariant, endpoint: leadEndpoint });
      form.reset();
      populateFormContextFields();
      formInitTs = Date.now();
    } catch (_error) {
      if (leadFallbackEndpoint) {
        try {
          const fallbackResponse = await fetch(leadFallbackEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ ...payload, fallback: true })
          });

          if (fallbackResponse.ok) {
            formNote.textContent = dict["form.success"];
            trackEvent("form_submit_success_fallback", {
              lang: currentLang,
              variant: heroVariant,
              endpoint: leadFallbackEndpoint,
              leadTier: quality.tier
            });
            form.reset();
            populateFormContextFields();
            formInitTs = Date.now();
            return;
          }
        } catch (_fallbackError) {
          // keep generic error path
        }
      }

      formNote.textContent = dict["form.errorGeneric"];
      trackEvent("form_submit_error", {
        lang: currentLang,
        variant: heroVariant,
        leadTier: quality.tier
      });
    }
  });
}
