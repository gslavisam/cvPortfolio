/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExperienceItem, Project, ShowcaseProject, SystemProfile, TimelineStep } from './types';

export const systemProfile: SystemProfile = {
  name: 'Slaviša Milinković',
  email: 'smilinkovic@outlook.com',
  secondaryEmail: 'gslavisam@gmail.com',
  phone: '+381 64 848 3777',
  location: 'Beograd, Srbija',
  locationEn: 'Belgrade, Serbia',
  linkedinUrl: 'https://www.linkedin.com/in/smilinkovic/',
  githubUrl: 'https://github.com/gslavisam',
  cvPdfUrl: '/assets/aistudio/cv_Slavisa_Milinkovic_BA_AI_dbb22594.pdf',
  title: 'Senior Business Analyst | AI Solutions & PMO Automation',
  titleSr: 'Senior poslovni analitičar | AI rešenja i automatizacija PMO procesa',
  titleEn: 'Senior Business Analyst | AI Solutions & PMO Automation',
  bio: 'Preko 25 godina iskustva u konfiguraciji, implementaciji i optimizaciji enterprise sistema (ERP, MES, DWH), arhitekturi podataka i kontrolisanim, proverljivim AI tokovima rada.',
  bioEn: 'Over 25 years of experience configuring, implementing, and optimizing enterprise applications (ERP, MES, DWH), data architecture, and human-governed, deterministic-first AI workflows.',
  fullBio: 'Senior poslovni analitičar i IT specijalista sa više od 25 godina iskustva u konfiguraciji, implementaciji i optimizaciji enterprise aplikativnih rešenja (ERP, MES, DWH). Spaja duboko poznavanje poslovnih procesa i PMO-a sa praktičnim inženjeringom AI rešenja: vodi dizajn determinističkih, ljudski kontrolisanih AI tokova za inženjering zahteva i automatizaciju PMO-a u Magni i učestvuje u razvoju proizvoda Semantra za semantičko mapiranje podataka.',
  fullBioEn: 'Senior Business Analyst with 25+ years of experience in the configuration, implementation, and optimization of enterprise applications (ERP, MES, DWH). Combines deep business-process and PMO expertise with hands-on AI solution engineering: leads the design of human-governed, deterministic-first AI workflows for requirements engineering and PMO automation at Magna, and co-builds Semantra, a semantic data-mapping product.',
  skills: [
    {
      category: 'Strategic, Business Analysis & Delivery',
      categorySr: 'Strateške veštine, poslovna analiza i upravljanje isporukom',
      subtitleSr: 'PMO automatizacija, zahtevi, enterprise i data upravljanje',
      subtitleEn: 'PMO automation, requirements, enterprise & data governance',
      list: [
        'Enterprise Architecture',
        'Data Architecture',
        'Requirements Engineering (IEEE 29148)',
        'Requirements Traceability & SoR',
        'PMO Automation & RAG Reporting',
        'MDM & Canonical Data Models',
        'COBIT / ITIL / ISO 27000',
        'SAP',
        'Workday',
        'OneStream',
        'Odoo ERP',
        'Jira & Confluence',
        'Agile / Scrum / Kanban',
        'UML / BPMN 2.0 / DDD',
        'Spec Driven Development'
      ]
    },
    {
      category: 'Data, AI & Solution Engineering (Hands-on)',
      categorySr: 'Podaci, AI i praktičan razvoj rešenja',
      subtitleSr: 'DWH modeliranje, kontrolisani AI agenti i razvoj aplikacija',
      subtitleEn: 'DWH modeling, governed AI agents & full-stack solution development',
      list: [
        'DWH Architecture',
        'Data Vault 2.0',
        'Star Schema & Snowflake Schema',
        'Databricks',
        'PySpark',
        'dbt',
        'Azure Data Factory & Synapse',
        'Advanced SQL',
        'Oracle / PostgreSQL / MS SQL Server',
        'Talend / SSIS / Kettle',
        'Power BI / DAX / QlikView',
        'Python',
        'FastAPI / SQLAlchemy / Pydantic v2',
        'React / TypeScript / Streamlit',
        'pgvector / SQLite',
        'LangChain / LangGraph / CrewAI',
        'Deterministic-First AI & HITL',
        'Semantic & Schema Mapping',
        'Citation Grounding & Structured Outputs',
        'SLM Fine-Tuning (PEFT / LoRA)',
        'GitHub Copilot / Copilot Studio',
        'AutoGluon / TimeGPT / scikit-learn'
      ]
    }
  ]
};

export const projects: Project[] = [
  {
    id: 'magna',
    title: 'Magna Systems, DWH & AI PMO Automation',
    company: 'Magna International',
    role: 'Senior Business Analyst',
    period: '2021 - Danas',
    description: 'Enterprise integracije (SAP, Workday, OneStream), DWH arhitektura (Databricks, Azure Synapse) i ljudski kontrolisana AI/PMO automatizacija.',
    longDescription: 'Na poziciji Senior poslovnog analitičara u kompaniji Magna vodim analizu poslovnih zahteva za kompleksna softverska rešenja, dizajniram strategije integracije podataka i DWH arhitekturu (Databricks, Azure Synapse, Star Schema), vodim integracije platformi Workday i OneStream i podržavam SAP ekstrakciju podataka. U okviru OKR inicijative za AI PMO slučajeve upotrebe vodio sam dizajn i izradu BA AI Workbench i AI UC PMO alata sa determinističkim, ljudski kontrolisanim AI tokovima. Podržavao sam i ML projekte u proizvodnji (KNN, Random Forest, K-means, regresija, neuronske mreže — obuka).',
    techStack: ['Enterprise Architecture', 'Data Architecture', 'DWH', 'Databricks', 'PySpark', 'Star Schema', 'Azure Synapse', 'SAP', 'Workday', 'OneStream', 'Python', 'FastAPI', 'LangGraph', 'pgvector', 'React', 'TypeScript'],
    metrics: [
      { label: 'Integrisani sistemi', value: 'SAP, Workday & OneStream', icon: 'Settings' },
      { label: 'AI PMO primena', value: '104 zahteva / 14 konflikata', icon: 'Cpu' },
      { label: 'Data & Analitika', value: 'Databricks & Azure Synapse', icon: 'Database' }
    ],
    accentColor: '#6366f1'
  },
  {
    id: 'enterprise_dwh',
    title: 'MD&Profy EA/DA & S-TIM ICT DWH / Odoo',
    company: 'MD&Profy / S-TIM ICT',
    role: 'IT PM, EA/DA Architect & Strategic Advisor',
    period: '2012 - 2022',
    description: 'EA i sistem planiranja za SMATSA-u, EA/DA arhitektura za SAP AG i banke, DWH i Data Mart rešenja (Star/Snowflake Schema, Data Vault 2.0) i Odoo ERP.',
    longDescription: 'U MD&Profy-ju sam za SMATSA-u vodio poslovnu i sistemsku analizu za velike sisteme planiranja, budžetiranja i upravljanja imovinom (Enterprise Architecture i reverzni inženjering procesa, bez DWH-a), dok sam za međunarodne klijente (SAP AG, ING Bank, AKBank, KKB, AHB) dizajnirao Enterprise i Data Architecture i unapređivao COBIT zrelost. Kroz S-TIM ICT sam vodio ERP/WMS/Odoo implementacije, dizajnirao DWH ulazne tokove velikog obima (Data Martovi, Power BI, QlikView, Pentaho), radio ETL integracije (Informix, Oracle, MS SQL, PostgreSQL preko Talend, Kettle i SSIS) i savetovao UNDP i javni sektor.',
    techStack: ['Enterprise Architecture', 'Data Architecture', 'Planning & Budgeting', 'DWH', 'Star Schema', 'Snowflake Schema', 'Data Vault 2.0', 'Odoo ERP', 'UML / BPMN', 'Oracle / PostgreSQL', 'Talend / SSIS / Kettle', 'COBIT / ITIL', 'ISO 27000'],
    metrics: [
      { label: 'DWH modeliranje', value: 'Star Schema & Data Vault', icon: 'Database' },
      { label: 'EA & BA (SMATSA)', value: 'Planiranje & Imovina', icon: 'GraduationCap' },
      { label: 'ERP & Savetovanje', value: 'Odoo, WMS & UNDP', icon: 'Settings' }
    ],
    accentColor: '#22d3ee'
  },
  {
    id: 'semantra',
    title: 'Semantra — Semantic Schema Mapping & Trust Layer',
    company: 'Product Initiative (gslavisam / Semantra)',
    role: 'Co-builder & Technical Product Contributor',
    period: 'Aktivno',
    description: 'Akcelerator migracije podataka za proverljivo, merljivo semantičko mapiranje izvornih i ciljnih šema uz kanonske modele i ljudsku kontrolu.',
    longDescription: 'Semantra je deterministički orijentisana radna okolina za semantičku integraciju i upravljanje podacima (V1.3 Workbench). Uključuje dva režima rada (Standard Integration za tabelarne šeme i Contract Reverse Engineering), više-signalno ocenjivanje kandidata, Trust Review sa ljudskom verifikacijom (Human-in-the-Loop), automatsko generisanje transformacionog koda (SQL, dbt, PySpark) i specijalizovane studije arhitekture (Schema Drift, Type Coercion, Entity Resolution, Transactional Outbox, Multi-Protocol, MCP Gateway).',
    techStack: ['Python', 'FastAPI', 'Pydantic', 'Streamlit', 'React', 'TypeScript', 'Canonical Data Models', 'Multi-Signal Scoring', 'HITL', 'dbt', 'PySpark', 'SQL'],
    metrics: [
      { label: 'Režimi rada', value: 'Standard & Contract RE', icon: 'Star' },
      { label: 'Pipeline', value: '6 koraka sa HITL', icon: 'Zap' },
      { label: 'Generisan kod', value: 'SQL, dbt, PySpark', icon: 'FileText' }
    ],
    accentColor: '#10b981'
  }
];

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'semantra',
    rank: 1,
    tier: 'flagship',
    title: 'Semantra',
    subtitleSr: 'Glavni projekat · Semantic Schema Mapping & Governance',
    subtitleEn: 'Flagship · Semantic Schema Mapping & Governance',
    descriptionSr: 'Akcelerator za migraciju podataka i proverljivo, merljivo semantičko mapiranje između izvornih i ciljnih šema. V1.3 Workbench nudi standardnu integraciju, reverzni inženjering ugovora, Trust Review sa ljudskom kontrolom, SAP kalibrisan profil i automatsko generisanje transformacionog koda.',
    descriptionEn: 'Data migration accelerator for explainable, measurable semantic mapping between source and target schemas. V1.3 Workbench covers standard schema integration, contract reverse engineering, HITL Trust Review, SAP calibrated scoring profile, and automated transformation code output.',
    tech: ['Python', 'FastAPI', 'Pydantic', 'Streamlit', 'TypeScript', 'React', 'Canonical Models', 'HITL'],
    language: 'Python / TypeScript',
    githubUrl: 'https://github.com/gslavisam/Semantra',
    secondaryGithubUrl: 'https://github.com/gslavisam/semantra_ai',
    secondaryGithubLabel: 'semantra_ai',
    liveUrl: 'https://semantra.ai.studio/',
    screenshotUrl: '/assets/aistudio/image_d568e10d.png',
    accent: 'emerald',
    highlightsSr: [
      '6-step pipeline: Ingest Setup → Trust Review → Active Decisions → Code Output → BA Report → HITL Execution',
      'Architecture Studios: Schema Drift, Type Coercion, Entity Resolution, Transactional Outbox, Multi-Protocol, MCP Gateway',
      'Režimi: Source-to-Target Schema Match i Source-to-Concept (Concept-First)'
    ],
    highlightsEn: [
      '6-step pipeline: Ingest Setup → Trust Review → Active Decisions → Code Output → BA Report → HITL Execution',
      'Architecture Studios: Schema Drift, Type Coercion, Entity Resolution, Transactional Outbox, Multi-Protocol, MCP Gateway',
      'Modes: Source-to-Target Schema Match and Source-to-Concept (Concept-First)'
    ]
  },
  {
    id: 'market-pulse',
    rank: 2,
    tier: 'flagship',
    title: 'Market Pulse AI (f_crypto_pulse_ai & f_trade_ovw)',
    subtitleSr: 'Tržišna analitika · Multi-Asset Signal & Forecast Platforma',
    subtitleEn: 'Market Analytics · Multi-Asset Signals & Trend Forecasting',
    descriptionSr: 'Kombinovani ekosistem za praćenje i analizu tržišta: Python platforma za više klasa imovine sa cenama uživo, tehničkim indikatorima, AI analizom i 7-dnevnim prognozama (f_crypto_pulse_ai), uz živi web kontrolni panel sa automatizovanom analizom signala (f_trade_ovw).',
    descriptionEn: 'Multi-asset market analytics platform with live prices, technical indicators, AI-powered analysis, and 7-day forecasts (f_crypto_pulse_ai in Python), paired with a live TypeScript dashboard for automated signal analysis and trend forecasting (f_trade_ovw).',
    tech: ['Python', 'TypeScript', 'Technical Indicators', 'Signal Analysis', 'AI Forecasting', 'Vercel'],
    language: 'Python / TypeScript',
    githubUrl: 'https://github.com/gslavisam/f_crypto_pulse_ai',
    secondaryGithubUrl: 'https://github.com/gslavisam/f_trade_ovw',
    secondaryGithubLabel: 'f_trade_ovw',
    liveUrl: 'https://ftradeovw.vercel.app/',
    accent: 'cyan',
    highlightsSr: [
      'Cene uživo, tehnički indikatori i automatizovana analiza signala',
      'AI procene i 7-dnevne prognoze trendova + dokumentacija za paper trading'
    ],
    highlightsEn: [
      'Live prices, technical indicators, and automated signal analysis',
      'AI-powered insights, 7-day trend forecasts, and paper-trading documentation'
    ]
  },
  {
    id: 'smartpm-studio',
    rank: 3,
    tier: 'flagship',
    title: 'SmartPM Studio',
    subtitleSr: 'Kanban tabla sa autonomnim AI projekt menadžerom',
    subtitleEn: 'Kanban Board with Autonomous AI Project Manager',
    descriptionSr: 'Web aplikacija za upravljanje projektima koja kombinuje Kanban tablu sa AI asistencijom za planiranje, praćenje zadataka i pregled napretka.',
    descriptionEn: 'Project management web application combining a Kanban board with AI-assisted planning, task tracking, and progress oversight.',
    tech: ['TypeScript', 'Kanban', 'AI Project Management'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/SmartPM_studio',
    liveUrl: 'https://smartpm.ai.studio/',
    accent: 'purple'
  },
  {
    id: 'sah',
    rank: 4,
    tier: 'featured',
    title: 'Šah',
    subtitleSr: 'Interaktivna šahovska aplikacija',
    subtitleEn: 'Interactive Chess Web App',
    descriptionSr: 'Web aplikacija za igranje i analizu šaha sa Stockfish integracijom i multi-provider AI fallback mehanizmom za komentare i pomoć tokom partije.',
    descriptionEn: 'Interactive chess web application integrating Stockfish analysis with multi-provider AI fallback support.',
    tech: ['TypeScript', 'Stockfish', 'Multi-Provider AI', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/sah',
    liveUrl: 'https://sah-eta.vercel.app/',
    accent: 'indigo'
  },
  {
    id: 'srbnews',
    rank: 5,
    tier: 'featured',
    title: 'Serbian News (srbnews)',
    subtitleSr: 'RSS agregator srpskih novinskih agencija',
    subtitleEn: 'RSS Aggregator for Serbian News Agencies',
    descriptionSr: 'Agregacija RSS vesti srpskih novinskih agencija na jednom mestu, obogaćena podrškom za AI obradu (uključujući NVIDIA NIM provajdera).',
    descriptionEn: 'Fast RSS news aggregator covering Serbian news agencies, enhanced with AI provider support (including NVIDIA NIM).',
    tech: ['TypeScript', 'RSS', 'NVIDIA NIM AI', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/srbnews',
    liveUrl: 'https://srbnews.vercel.app/',
    accent: 'amber'
  },
  {
    id: 'nutriapp',
    rank: 6,
    tier: 'featured',
    title: 'NutriApp',
    subtitleSr: 'Pametni planer ishrane i asistent za recepte',
    subtitleEn: 'Smart Dietary Planner & Recipe Assistant',
    descriptionSr: 'Inteligentni planer ishrane i personalizovani asistent za recepte sa konsolidovanom serverskom API logikom i živim web izdanjem.',
    descriptionEn: 'Smart dietary planner and personalized recipe assistant powered by AI models with consolidated serverless API logic.',
    tech: ['TypeScript', 'Serverless API', 'AI Models', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/NutriApp',
    liveUrl: 'https://nutri-zdravo.vercel.app/',
    accent: 'emerald'
  },
  {
    id: 'rubikscube',
    rank: 7,
    tier: 'featured',
    title: 'Rubikova kocka',
    subtitleSr: 'Interaktivna Rubikova kocka',
    subtitleEn: "Interactive Rubik's Cube",
    descriptionSr: 'Interaktivna web verzija Rubikove kocke sa preglednim prikazom JSON stanja kocke i direktnom kontrolom poteza.',
    descriptionEn: "Interactive web Rubik's Cube with a dedicated JSON state inspection panel and responsive controls.",
    tech: ['HTML', 'JavaScript', 'State Visualization', 'Vercel'],
    language: 'HTML',
    githubUrl: 'https://github.com/gslavisam/Rubik-s-Cube',
    liveUrl: 'https://rubikova.vercel.app/',
    accent: 'rose'
  },
  {
    id: 'cv-online',
    rank: 8,
    tier: 'featured',
    title: 'Online CV (cvPortfolio)',
    subtitleSr: 'Zvanični digitalni CV',
    subtitleEn: 'Official Online CV',
    descriptionSr: 'Zvanična web verzija radne biografije i portfolija objavljena na Vercel-u.',
    descriptionEn: 'Official web version of Slaviša’s resume and digital CV deployed on Vercel.',
    tech: ['TypeScript', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/cvPortfolio',
    liveUrl: 'https://cv-slavisam.vercel.app/',
    accent: 'cyan'
  },
  // More notable repos from GitHub screenshot
  {
    id: 'ai-uc-pmo-toolkit',
    rank: 9,
    tier: 'more',
    title: 'ai-uc-pmo-toolkit',
    subtitleSr: 'PMO & BA automatizacija',
    subtitleEn: 'PMO & BA Automation',
    descriptionSr: 'Istraživanje AI slučajeva upotrebe, procena pristupa i planiranje implementacije za veću efikasnost PMO i BA timova.',
    descriptionEn: 'AI Use Cases research, approach assessment, and implementation planning for PMO & Business Analysis efficiency.',
    tech: ['Python', 'PMO', 'BA'],
    language: 'Python',
    githubUrl: 'https://github.com/gslavisam/ai-uc-pmo-toolkit',
    accent: 'indigo'
  },
  {
    id: 'b2b-systems-analyst-toolkit',
    rank: 10,
    tier: 'more',
    title: 'b2b-systems-analyst-toolkit',
    subtitleSr: 'BA automatizacija',
    subtitleEn: 'BA Automation Showcase',
    descriptionSr: 'Kolekcija malih, testabilnih alata koji rešavaju tipične probleme isporuke, podataka i kontrole u poslovnoj analizi.',
    descriptionEn: 'BA automation showcase turning common delivery, data, and control problems into small, testable tools.',
    tech: ['Python', 'Data Control', 'Automation'],
    language: 'Python',
    githubUrl: 'https://github.com/gslavisam/b2b-systems-analyst-toolkit',
    accent: 'cyan'
  },
  {
    id: 'ai-ba-smb',
    rank: 11,
    tier: 'more',
    title: 'ai-ba-smb',
    subtitleSr: 'Deterministička analiza prodaje i zaliha',
    subtitleEn: 'Private-First SMB Analytics',
    descriptionSr: 'Reflex aplikacija za analizu prodaje i zaliha malih i srednjih preduzeća sa determinističkim KPI-jevima, detekcijom anomalija i CrewAI rezimeima.',
    descriptionEn: 'Private-first Reflex app for SMB sales and inventory analysis with deterministic KPIs, anomaly detection, and CrewAI summaries.',
    tech: ['Python', 'Reflex', 'CrewAI'],
    language: 'Python',
    githubUrl: 'https://github.com/gslavisam/ai-ba-smb',
    accent: 'emerald'
  },
  {
    id: 'rth-analyzer',
    rank: 12,
    tier: 'more',
    title: 'RTH-Analyzer',
    subtitleSr: 'Analiza Regular Trading Hours podataka',
    subtitleEn: 'Regular Trading Hours Analytics',
    descriptionSr: 'Alat za analizu, vizuelizaciju i obradu RTH (Regular Trading Hours) podataka i metrika performansi, uz PWA podršku.',
    descriptionEn: 'Tool for analyzing, visualizing, and processing Regular Trading Hours (RTH) data and performance metrics with PWA support.',
    tech: ['TypeScript', 'PWA', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/RTH-Analyzer',
    liveUrl: 'https://rth-analyzer.vercel.app',
    accent: 'amber'
  },
  {
    id: 'financial-agent',
    rank: 13,
    tier: 'more',
    title: 'financial_agent',
    subtitleSr: 'Agregacija tržišnih podataka',
    subtitleEn: 'Market Data Collector',
    descriptionSr: 'Python aplikacija za prikupljanje i agregaciju tržišnih podataka iz više izvora.',
    descriptionEn: 'Python application for collecting and aggregating market data from multiple sources.',
    tech: ['Python', 'Data Aggregation'],
    language: 'Python',
    githubUrl: 'https://github.com/gslavisam/financial_agent',
    accent: 'cyan'
  },
  {
    id: 'harmonix-ai',
    rank: 14,
    tier: 'more',
    title: 'Harmonix_AI',
    subtitleSr: 'AI asistent za harmoniju',
    subtitleEn: 'AI Chord Progression Assistant',
    descriptionSr: 'AI asistent za analizu progresije akorada iz notacije ili ručnog unosa, uz harmonijske uvide i generisanje walking bass linija.',
    descriptionEn: 'AI assistant for chord progression analysis from notation or manual input, with harmonic insights and walking bass generation.',
    tech: ['Python', 'Music AI'],
    language: 'Python',
    githubUrl: 'https://github.com/gslavisam/Harmonix_AI',
    accent: 'purple'
  },
  {
    id: 'kickoff3d',
    rank: 15,
    tier: 'more',
    title: 'KickOff3D',
    subtitleSr: '3D web projekat',
    subtitleEn: '3D Web App',
    descriptionSr: 'Interaktivni TypeScript 3D web projekat objavljen na Vercel-u.',
    descriptionEn: 'Interactive TypeScript 3D web application deployed on Vercel.',
    tech: ['TypeScript', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/KickOff3D',
    liveUrl: 'https://kick-off3d.vercel.app',
    accent: 'rose'
  },
  {
    id: 'affiliatehub',
    rank: 16,
    tier: 'more',
    title: 'affiliatehub',
    subtitleSr: 'Responsive affiliate web aplikacija',
    subtitleEn: 'Conversion-Focused Web App',
    descriptionSr: 'Moderna, responzivna web aplikacija za promociju digitalnih affiliate programa sa Google Analytics 4 integracijom.',
    descriptionEn: 'Modern, responsive web application for promoting digital affiliate programs with GA4 integration.',
    tech: ['TypeScript', 'GA4', 'Vercel'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/gslavisam/affiliatehub',
    liveUrl: 'https://affiliatehub-rho.vercel.app',
    accent: 'indigo'
  }
];

export const experienceHistory: ExperienceItem[] = [
  {
    id: 'magna',
    company: 'Magna',
    roleSr: 'Senior Business Analyst',
    roleEn: 'Senior Business Analyst',
    period: '2021 – Danas',
    location: 'Beograd, Srbija',
    pillar: 'leadership',
    bulletsSr: [
      'Vođenje prikupljanja i analize poslovnih zahteva i izrada Statements of Requirements (SoR).',
      'Dizajn arhitekture podataka i strategija integracije za DWH, analitiku i izveštavanje; ekstrakcija SAP podataka.',
      'Orkestracija Workday i OneStream integracionih projekata od planiranja do puštanja u rad.',
      'AI PMO Use Cases (OKR): BA AI Workbench (IEEE 29148, trasabilnost, SoR, analiza uticaja) i AI UC PMO (5 kontrolisanih PMO tokova rada).',
      'Spend Harmonization reverzni inženjering: 104 zahteva, 14 konflikata i 18 otvorenih pitanja sa izvornim referencama.',
      'Podrška ML projektima u proizvodnji (obuka): KNN, Random Forest, K-means, regresija i neuronske mreže.'
    ],
    bulletsEn: [
      'Lead requirements gathering and analysis across business and IT departments, translating needs into Statements of Requirements.',
      'Design data architecture and integration strategies for DWH, analytics, and reporting; SAP data extraction.',
      'Orchestrated Workday and OneStream integration projects from planning through deployment.',
      'AI PMO Use Cases (OKR): BA AI Workbench (IEEE 29148, traceability, SoR, impact analysis) and AI UC PMO (5 governed workflows).',
      'Spend Harmonization reverse engineering: 104 requirements, 14 conflicts, and 18 open questions grounded in source evidence.',
      'Supported automotive ML projects (training): KNN, Random Forest, K-means, regression, and neural networks.'
    ]
  },
  {
    id: 'semantra-exp',
    company: 'Semantra (samostalna proizvodna inicijativa)',
    roleSr: 'Ko-autor i tehnički doprinos proizvodu',
    roleEn: 'Product Initiative (team-led, independent of Magna)',
    period: 'Aktivno',
    pillar: 'ai',
    bulletsSr: [
      'Deo malog tima koji razvija Semantra — proverljiv proizvod za semantičko mapiranje šema i upravljanje podacima (uključujući Mapping Agent prototip).',
      'Mapiranje ka kanonskim modelima podataka, AI asistirane odluke uz ljudski pregled i automatsko generisanje transformacione logike (SQL, dbt, PySpark).',
      'Tehnički razvoj (Python, FastAPI, Pydantic, Streamlit) i pozicioniranje proizvoda za enterprise sagovornike.'
    ],
    bulletsEn: [
      'Part of a small team building Semantra, an explainable semantic schema-mapping and data governance product (including a Mapping Agent prototype).',
      'Semantic schema mapping against canonical data models, AI-assisted mapping decisions with human review, and automated generation of SQL, dbt, and PySpark transformation logic.',
      'Contribute to technical development (Python, FastAPI, Pydantic, Streamlit) and product positioning for enterprise stakeholders.'
    ]
  },
  {
    id: 'mdprofy-smatsa',
    company: 'MD&Profy (klijent: SMATSA)',
    roleSr: 'Business Analyst',
    roleEn: 'Business Analyst',
    period: '2018 – 2021',
    location: 'Beograd, Srbija',
    pillar: 'leadership',
    bulletsSr: [
      'End-to-end poslovna i sistemska analiza za velike sisteme planiranja, budžetiranja i upravljanja imovinom (Enterprise Architecture, bez DWH-a).',
      'Arhitektonska dekompozicija i reverzni inženjering nasleđenih procesa i aplikacija radi dizajna optimizovanog pejzaža.',
      'Automatsko profilisanje nasleđenih podataka u Python-u za prelazak iz As-Is u To-Be arhitekturu.',
      'Uspostavljanje okvira upravljanja arhitekturom, gap analiza i strateška mapa puta.'
    ],
    bulletsEn: [
      'Led end-to-end business and systems analysis for large-scale Planning & Budgeting and Asset Management systems (Enterprise Architecture, no DWH).',
      'Architectural decomposition and reverse engineering of legacy processes and applications to design an optimized landscape.',
      'Automated legacy data profiling in Python to streamline the As-Is to To-Be transition.',
      'Established an architecture governance framework, gap analysis, and strategic IT roadmap.'
    ]
  },
  {
    id: 'mdprofy-ea',
    company: 'MD&Profy (međunarodni klijenti)',
    roleSr: 'EA & DA Architect',
    roleEn: 'EA & DA Architect',
    period: '2015 – 2018',
    location: 'Beograd, Srbija',
    pillar: 'integration',
    bulletsSr: [
      'Dizajn Enterprise i Data Architecture za SAP AG, ING Bank, AKBank, KKB (Turska) i AHB (UAE).',
      'SAP AG: razvoj informacionog modela i metoda upravljanja kvalitetom metapodataka.',
      'Podizanje zrelosti COBIT informacione arhitekture za bankarske klijente i automatizacija standarda podataka.',
      'Izrada inventara metapodataka za jedinstveno praćenje veza između podataka, aplikacija i infrastrukture.'
    ],
    bulletsEn: [
      'Designed Enterprise and Data Architecture for SAP AG, ING Bank, AKBank, KKB (Turkey), and AHB (UAE).',
      'SAP AG: developed the Information Model and metadata quality governance methods.',
      'Raised COBIT Information Architecture maturity for banking clients through automated data standards.',
      'Engineered metadata inventories enabling single-point tracking across data, application, and infrastructure layers.'
    ]
  },
  {
    id: 'stim-ict',
    company: 'S-TIM ICT',
    roleSr: 'IT Project Manager & Strategic Advisor',
    roleEn: 'IT Project Manager & Strategic Advisor',
    period: '2012 – 2022',
    location: 'Beograd, Srbija',
    pillar: 'integration',
    bulletsSr: [
      'Samostalno vođenje celokupnog ciklusa ERP, WMS i Odoo implementacija za državne organe i korporacije (Core Distribution, Beohemija).',
      'Projektovanje DWH ulaznih tokova velikog obima; izrada Data Martova i izveštavanja u Power BI, QlikView i Pentaho.',
      'Integracija podataka (Informix, Oracle, MS SQL, PostgreSQL) pomoću Talend, Kettle i SSIS alata.',
      'Strateško savetovanje za UNDP i javni sektor (ISO 27000, ITIL, COBIT) i specifikacija operativno-analitičkog podsistema za Poresku policiju.'
    ],
    bulletsEn: [
      'Independently led full-cycle ERP, WMS, and Odoo implementations for government ministries and corporations (Core Distribution, Beohemija).',
      'Designed high-volume DWH input flows; built Data Marts and reporting in Power BI, QlikView, and Pentaho.',
      'Consolidated data across Informix, Oracle, MS SQL, and PostgreSQL using Talend, Kettle, and SSIS.',
      'Advised UNDP and public-sector clients on IT strategy and security (ISO 27000, ITIL, COBIT); specified the Tax Police Operational Analysis sub-system.'
    ]
  },
  {
    id: 'earlier',
    company: 'Ranije pozicije',
    roleSr: 'IT menadžment i upravljanje kvalitetom',
    roleEn: 'IT Management & Quality',
    period: '2000 – 2012',
    location: 'Beograd, Srbija',
    pillar: 'leadership',
    bulletsSr: [
      'Centro-Štampa (IT Executive, 2010–2012): tim od 25 ljudi, podrška za ~2.500 korisnika, OPEX/CAPEX budžeti, POS i konsolidacija serverske sale.',
      'Centroproizvod (IT Manager, 2004–2010): ERP, WMS, SharePoint, MS SQL Analysis Services i Data Martovi (Prodaja, Finansije, Proizvodnja, Logistika).',
      'Jasmin (IT Specialist, 2002–2004): uvođenje poslovnog softvera u centrali i 30 maloprodajnih objekata.',
      'ZPB (Quality Specialist, 2000–2002): član tima za implementaciju ISO 9000 standarda.'
    ],
    bulletsEn: [
      'Centro-Štampa (IT Executive, 2010–2012): led a team of 25 supporting ~2,500 users; OPEX/CAPEX budgets; accounting, POS & server-room consolidation.',
      'Centroproizvod (IT Manager, 2004–2010): ERP, WMS, SharePoint, MS SQL Analysis Services & Data Marts (Sales, Finance, Production, Logistics).',
      'Jasmin (IT Specialist, 2002–2004): project manager for business software rollout across HQ and 30 retail stores.',
      'ZPB (Quality Specialist, 2000–2002): key team member in ISO 9000 implementation.'
    ]
  }
];

export const initialTimelineSteps: TimelineStep[] = [
  {
    id: 1,
    title: 'Pregled 25+ godina IT iskustva',
    titleEn: 'Reviewing 25+ years of IT experience',
    status: 'completed',
    actionType: 'search',
    description: 'Verifikovana radna biografija, obrazovanje i ključne uloge.',
    descriptionEn: 'Verified career history, education, and leadership roles.',
    timestamp: '08:12:05',
    outputLog: [
      '🔍 Profil: Slaviša Milinković (smilinkovic@outlook.com | gslavisam@gmail.com)',
      '👉 Obrazovanje: M.Sc. industrijskog inženjerstva, Mašinski fakultet Beograd (1993–1999)',
      '👉 Ranije uloge: ZPB (2000–2002), Jasmin (2002–2004), Centroproizvod (2004–2010), Centro-Štampa (2010–2012)',
      '👉 S-TIM ICT (2012–2022): ERP, WMS, Odoo, DWH & Data Martovi, UNDP, Poreska policija',
      '👉 MD&Profy (2015–2018): EA & DA za SAP AG, ING Bank, AKBank, KKB, AHB',
      '👉 MD&Profy (2018–2021): SMATSA — EA i sistemi planiranja i budžetiranja',
      '🟢 Trenutna uloga: Senior Business Analyst u Magna International (2021–Danas)'
    ],
    outputLogEn: [
      '🔍 Profile: Slaviša Milinković (smilinkovic@outlook.com | gslavisam@gmail.com)',
      '👉 Education: M.Sc. in Industrial Engineering, Faculty of Mechanical Engineering Belgrade (1993–1999)',
      '👉 Earlier roles: ZPB (2000–2002), Jasmin (2002–2004), Centroproizvod (2004–2010), Centro-Štampa (2010–2012)',
      '👉 S-TIM ICT (2012–2022): ERP, WMS, Odoo, DWH & Data Marts, UNDP, Tax Police',
      '👉 MD&Profy (2015–2018): EA & DA for SAP AG, ING Bank, AKBank, KKB, AHB',
      '👉 MD&Profy (2018–2021): SMATSA — EA, Planning & Budgeting and Asset Management',
      '🟢 Current role: Senior Business Analyst at Magna International (2021–Present)'
    ]
  },
  {
    id: 2,
    title: 'Arhitektura podataka i enterprise integracije',
    titleEn: 'Data Architecture & Enterprise Integrations',
    status: 'completed',
    actionType: 'click',
    description: 'SAP, Workday, OneStream, Odoo, DWH šeme i Data Vault 2.0.',
    descriptionEn: 'SAP, Workday, OneStream, Odoo, DWH schemas, and Data Vault 2.0.',
    timestamp: '08:12:12',
    outputLog: [
      '🌐 Mapiranje enterprise sistema i integracionih slojeva...',
      '📈 Magna: Workday i OneStream integracije, SAP ekstrakcija, Databricks i Azure Synapse.',
      '💼 MD&Profy: Enterprise & Data Architecture za SAP AG, ING Bank, AKBank, KKB i AHB.',
      '🏢 S-TIM ICT: DWH (Star Schema, Snowflake Schema, Data Vault 2.0), Odoo ERP i WMS.',
      '🔗 Upravljanje: COBIT, ITIL, ISO 27000, UML, BPMN 2.0 i DDD.',
      '🟢 Kompletan pregled arhitektonskog iskustva.'
    ],
    outputLogEn: [
      '🌐 Mapping enterprise systems and integration layers...',
      '📈 Magna: Workday & OneStream integrations, SAP extraction, Databricks & Azure Synapse.',
      '💼 MD&Profy: Enterprise & Data Architecture for SAP AG, ING Bank, AKBank, KKB, and AHB.',
      '🏢 S-TIM ICT: DWH (Star Schema, Snowflake Schema, Data Vault 2.0), Odoo ERP & WMS.',
      '🔗 Governance: COBIT, ITIL, ISO 27000, UML, BPMN 2.0 & DDD.',
      '🟢 Complete architecture experience mapped.'
    ]
  },
  {
    id: 3,
    title: 'AI rešenja, Semantra i PMO automatizacija',
    titleEn: 'AI Solutions, Semantra & PMO Automation',
    status: 'completed',
    actionType: 'code',
    description: 'Deterministički AI tokovi, BA AI Workbench i Semantra V1.3.',
    descriptionEn: 'Deterministic-first AI workflows, BA AI Workbench, and Semantra V1.3.',
    timestamp: '08:12:20',
    outputLog: [
      '🤖 AI PMO Use Cases (Magna OKR): BA AI Workbench & AI UC PMO (5 kontrolisanih tokova).',
      '📊 Spend Harmonization: 104 zahteva, 14 konflikata, 18 otvorenih pitanja uz trasabilnost.',
      '🛠️ Semantra V1.3: Multi-signal mapiranje šema + Trust Review (HITL) + kod (SQL, dbt, PySpark).',
      '🐍 Inženjering: Python, FastAPI, Pydantic v2, React, TypeScript, Databricks, PySpark, pgvector.',
      '🟢 Fokus na objašnjivim, proverljivim odlukama bez „black-box“ rizika.'
    ],
    outputLogEn: [
      '🤖 AI PMO Use Cases (Magna OKR): BA AI Workbench & AI UC PMO (5 governed workflows).',
      '📊 Spend Harmonization: 104 requirements, 14 conflicts, 18 open questions with traceability.',
      '🛠️ Semantra V1.3: Multi-signal schema mapping + HITL Trust Review + SQL, dbt, PySpark code output.',
      '🐍 Engineering: Python, FastAPI, Pydantic v2, React, TypeScript, Databricks, PySpark, pgvector.',
      '🟢 Focused on explainable, audit-ready decisions without black-box opacity.'
    ],
    codeFiles: [
      {
        name: 'ml_pipeline_pyspark.py',
        language: 'python',
        content: `from pyspark.sql import SparkSession\nfrom pyspark.ml.regression import RandomForestRegressor\nfrom pyspark.ml.feature import VectorAssembler\n\ndef train_manufacturing_model(data_path):\n    # Databricks / PySpark primer za obuku ML modela\n    spark = SparkSession.builder.appName("ManufacturingMLTraining").getOrCreate()\n    df = spark.read.csv(data_path, header=True, inferSchema=True)\n\n    feature_cols = ['temp', 'pressure', 'force_kn', 'cycle_time_s']\n    assembler = VectorAssembler(inputCols=feature_cols, outputCol="features")\n    df_assembled = assembler.transform(df)\n\n    rf = RandomForestRegressor(featuresCol="features", labelCol="quality_index", numTrees=100)\n    model = rf.fit(df_assembled)\n\n    return model.featureImportances`
      }
    ]
  },
  {
    id: 4,
    title: 'Objavljeni projekti (Live & GitHub)',
    titleEn: 'Published Projects (Live & GitHub)',
    status: 'running',
    actionType: 'render',
    description: '18 GitHub repozitorijuma i aktivne live aplikacije.',
    descriptionEn: '18 GitHub repositories and live deployed applications.',
    timestamp: '08:12:28',
    outputLog: [
      '🥇 Semantra — semantra.ai.studio',
      '🥈 Market Pulse AI (f_crypto_pulse_ai & f_trade_ovw) — ftradeovw.vercel.app',
      '🥉 SmartPM Studio — smartpm.ai.studio',
      '📄 Online CV — cv-slavisam.vercel.app',
      '♟️ Šah — sah-eta.vercel.app',
      '📰 Serbian News — srbnews.vercel.app',
      '🥗 NutriApp — nutri-zdravo.vercel.app',
      '🧩 Rubikova kocka — rubikova.vercel.app'
    ],
    outputLogEn: [
      '🥇 Semantra — semantra.ai.studio',
      '🥈 Market Pulse AI (f_crypto_pulse_ai & f_trade_ovw) — ftradeovw.vercel.app',
      '🥉 SmartPM Studio — smartpm.ai.studio',
      '📄 Online CV — cv-slavisam.vercel.app',
      '♟️ Chess (Šah) — sah-eta.vercel.app',
      '📰 Serbian News — srbnews.vercel.app',
      '🥗 NutriApp — nutri-zdravo.vercel.app',
      '🧩 Rubik’s Cube — rubikova.vercel.app'
    ]
  }
];
