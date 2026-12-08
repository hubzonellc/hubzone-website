/* Hub Zone Data Center — job data (copied by hand from PCRecruiter, 2026-11-27).
   Same shape as the future "jobs" table, so the page won't change when the
   real database replaces this file.
   Rule from Pedro (11/27): show every job whose PCR Status = Available/Open.
   Public fields only: client names, fees, guarantees, bill/pay rates, internal
   salary ranges and notes NEVER go here. Industry is OK to show.
   Pay shown only where Pedro's own job description states it.
   applyUrl = the job's secure PCR apply page; resumes go straight into PCR.
   status: "open" = shown on the site; anything else (e.g. "hold") = kept here but hidden.
   2026-12-08: HZ-1008 to HZ-1013 added from PCR (Pedro's new jobs). */
window.HZ_JOBS = [
  {
    id: "HZ-1001", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=KDM3BR4V7KVJSGGUSGSQJC73Z4XF6F6J4TXFHJTPYRJSMTZLDNUCFCWWILLFNKTUXJYYDZ6EXY5J2GF6YCMGG&action=detail",
    title: "Accounting Manager",  // renamed from Comptroller in PCR by Pedro (seen 2026-12-08)
    category: "Accounting & Finance",
    city: "San Juan", region: "PR",
    workType: "Full-time", workplace: "Hybrid",
    salaryText: "Commensurate with experience",
    experienceYears: "5+ years",
    benefits: ["Health coverage", "401(k)", "Education aid"],
    postedAt: "2026-10-13",
    industry: "Hedge fund",
    summary: "Lead accounting operations, financial reporting and internal controls for a growing hedge fund.",
    description: [
      { h: "The opportunity", p: ["Are you a strategic financial leader looking for an executive role in a hedge fund? As Accounting Manager, you will oversee financial operations, drive strategic financial planning and keep internal controls strong."] },
      { h: "Qualifications", list: [
        "Bachelor's degree in accounting, finance or a related field (Master's or CPA preferred)",
        "A track record of academic and professional excellence",
        "Advanced knowledge of accounting principles, fund accounting and financial reporting",
        "Strong leadership and analytical skills; manages complex operations and risk",
        "Sharp attention to detail in governance, budgeting and reporting",
        "Works independently, manages teams and meets critical deadlines"
      ]},
      { h: "Responsibilities", list: [
        "Direct daily, monthly and quarterly financial operations, the general ledger and financial statements",
        "Lead financial reporting, portfolio valuation oversight and valuation committee presentations",
        "Manage relationships with auditors, tax advisors and regulators for smooth annual audits and full compliance",
        "Manage cash flow, treasury and liquidity forecasting",
        "Build and maintain internal controls and compliance frameworks",
        "Partner with leadership on strategy, budgeting, forecasting and department projects"
      ]},
      { h: "About the company", p: ["A hedge fund with 17+ years managing assets for institutional clients, high-net-worth individuals and family offices, with a collaborative, client-first culture."] }
    ]
  },
  {
    id: "HZ-1002", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=7I5OXUIYL4YNUEYCFA2PUQGA2FFXMKK6772DN26V6NUMJ6RUNML6L5334DVH2SKRNO6NEOZUV262Y722IQ2CI&action=detail",
    title: "Finance Clerk",
    category: "Accounting & Finance",
    city: "Guaynabo", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "Competitive",
    experienceYears: "1+ years (entry-level welcome)",
    benefits: ["Health coverage", "401(k)", "Education aid", "Paid vacation"],
    postedAt: "2026-11-12",
    industry: "Insurance",
    summary: "Support accounting and treasury: journal entries, reconciliations, cash reporting and accounts payable.",
    description: [
      { h: "The role", p: ["Support the Accounting Operations and Treasury teams with routine accounting work, and help the Finance Department close and report on time. Keep records complete and follow established policies and internal controls, including SOX."] },
      { h: "General accounting", list: [
        "Help with monthly, quarterly and year-end close",
        "Prepare operating expense accruals and journal entries",
        "Prepare monthly bank and general ledger reconciliations",
        "Investigate and help resolve reconciling items",
        "Find ways to automate and improve accounting processes"
      ]},
      { h: "Financial reporting", list: [
        "Prepare and maintain the Daily Cash Report",
        "Help with month-over-month and actual-vs-budget variance analysis",
        "Maintain and present KPI dashboards"
      ]},
      { h: "Accounts payable", list: [
        "Record invoices accurately and on time",
        "Check documentation and approvals before payments",
        "Process approved payments and help resolve discrepancies"
      ]},
      { h: "Controls, audit and regulatory support", list: [
        "Follow internal controls, accounting policies and SOX requirements",
        "Help prepare NAIC quarterly and annual statement exhibits",
        "Provide schedules and support for audits and regulatory reviews"
      ]},
      { h: "What you bring", list: [
        "Bachelor's degree in accounting",
        "Entry-level or at least 1 year of general accounting experience",
        "Accuracy, organization and follow-through",
        "Clear written and verbal communication",
        "Confidentiality and professional judgment"
      ]}
    ]
  },
  {
    id: "HZ-1003", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=G4S4XLQVCMYTTYZR7FUL623ADLZJNMHJMO77PE6MMSYFWC7QMHSL6MPJUQUDEXMR62ZTHIP2KA2OX4RMD35KC&action=detail",
    title: "FP&A Manager",
    category: "Accounting & Finance",
    city: "San Juan", region: "PR",
    workType: "Full-time", workplace: "Remote",
    salaryText: "$110K–$125K base",
    experienceYears: "5+ years",
    benefits: [],
    postedAt: "2026-08-20",
    industry: "Insurance",
    summary: "High-visibility FP&A role at a fast-growing insurance company. Own the dashboards, models and KPIs leadership uses.",
    description: [
      { h: "Why this role stands out", list: [
        "Direct exposure to senior leadership and the board",
        "Real ownership of FP&A: build the dashboards, models and KPIs leaders actually use",
        "Influence strategic decisions, not just report on them",
        "Fast-growing, entrepreneurial brand with strong momentum",
        "Fully remote, with flexibility and trust"
      ]},
      { h: "Responsibilities", list: [
        "Own monthly, quarterly and annual financial reporting packages",
        "Build KPI dashboards across revenue, margin, channel and operations",
        "Develop models for budgeting, forecasting and scenario analysis",
        "Partner with leaders to turn operations into financial insight",
        "Deliver clear variance analysis and leadership-ready narratives",
        "Support ad hoc analysis for executives and board materials"
      ]},
      { h: "Qualifications", list: [
        "5+ years in FP&A, consulting, insurance, banking, PE/VC or high-growth CPG",
        "Bachelor's degree in accounting, finance or related field",
        "Advanced financial modeling skills",
        "Experience presenting to senior stakeholders",
        "Expert Excel or Google Sheets"
      ]}
    ]
  },
  {
    id: "HZ-1004", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=SCLR4WYHOSJO7VUAGMZ3B4PVLOKJLB7TB2NE3TD7T263ERN5YHGNGJA5G6UPW3FUQIEWCY6ADKNEKYBS6QCGG&action=detail",
    title: "Project Engineer (EIT/PE)",
    category: "Engineering",
    city: "San Juan", region: "PR",
    workType: "Full-time", workplace: "On-site",
    salaryText: "From $48K (EIT) / $60K (PE)",
    experienceYears: "Entry-level and up",
    benefits: [],
    postedAt: "2026-10-20",
    industry: "Engineering & environmental",
    summary: "Field inspections, project supervision, quality control and regulatory compliance on projects across Puerto Rico.",
    description: [
      { h: "The role", p: ["Lead field inspections, project supervision, quality control and regulatory compliance, and coordinate with contractors, clients and technical teams."] },
      { h: "Responsibilities", list: [
        "Inspect day-to-day project work against design specs and environmental guidelines",
        "Write detailed inspection reports and keep field documentation organized",
        "Make sure work follows local and federal regulations and safety standards",
        "Run stormwater and erosion-control inspections (SWPPP / NPDES)",
        "Issue Non-Conformance Reports and track fixes to completion",
        "Verify field quantities for billing and milestone sign-offs",
        "Join pre-construction, progress and final punch-list meetings"
      ]},
      { h: "Requirements", list: [
        "Bachelor's in Engineering (Civil, Environmental or related)",
        "Valid EIT or PE license",
        "Field inspection or construction oversight experience preferred",
        "Immediate availability",
        "Fluent in Spanish and English"
      ]},
      { h: "What we offer", list: [
        "Salary from $48K for EIT and $60K for PE",
        "Career growth and mentorship",
        "High-impact projects across Puerto Rico"
      ]}
    ]
  },
  {
    id: "HZ-1005", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=MBWVIT3ZDYRHL7AUGVAQI3Y7R6FDWF5NYALM6YTXXAP2MCZVAZREVRFMLYGLN4553WFBYI6IC3JR5DKOBAQM4&action=detail",
    title: "Sales Manager (Automotive)",
    category: "Sales",
    city: "Arecibo", region: "PR",
    workType: "Full-time", workplace: "On-site",
    salaryText: "Performance-based",
    experienceYears: "1+ years",
    benefits: [],
    postedAt: "2026-08-20",
    industry: "Automotive dealership",
    summary: "Lead and train a dealership sales team. Strong closing and customer service skills.",
    description: [
      { h: "The role", p: ["An energetic, competitive sales manager to lead an outstanding dealership team as sales volume grows."] },
      { h: "Responsibilities", list: [
        "Manage all areas of sales: wholesale, retail, purchasing and marketing",
        "Use internet and retail tools (e.g. vAuto)",
        "Forecast monthly and annual goals for sales, gross and key expenses",
        "Close deals and work with lenders",
        "Stay current on federal, state and local regulations",
        "Resolve customer issues quickly and professionally",
        "Train and lead the sales staff"
      ]},
      { h: "What you bring", list: ["Leadership and training skills", "Honesty and integrity", "Professional appearance and attitude", "Punctuality", "Strong communication"] },
      { h: "Pay and benefits", p: ["Competitive compensation and benefits. Pay is performance-based: the better you lead and produce, the more you earn."] }
    ]
  },
  {
    id: "HZ-1006", status: "replaced",  // hidden 2026-12-08: Pedro re-made this job in PCR with a real description -> HZ-1013. The old PCR record still has no description.
    applyUrl: "", // PCR apply link (Preview link without &src=PREVIEW)
    title: "Senior Accountant",
    category: "Accounting & Finance",
    city: "Carolina", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "Competitive",
    experienceYears: "4–7+ years",
    benefits: [],
    postedAt: "2026-08-10",
    industry: "Aviation (aircraft parts + MRO)",
    summary: "Lead core accounting for an aviation company: GAAP reporting, month-end close, inventory and job-cost accounting.",
    description: [
      { h: "The role", p: ["Lead core accounting operations for an aviation organization specializing in aircraft components and maintenance, repair and overhaul (MRO). You'll partner with the Controller and operations leads, own complex general ledger work, inventory valuation and job-cost analysis, and mentor junior accounting staff."] },
      { h: "Responsibilities", list: [
        "Prepare, review and approve complex journal entries and full-cycle balance sheet reconciliations (cash, AR, AP, inventory, WIP, accruals)",
        "Lead monthly, quarterly and annual close; prepare financial statements and management reports",
        "Oversee aviation inventory accounting: valuation, core exchanges, overhead allocations and write-downs",
        "Track and analyze MRO work-order costs (labor, materials, repairs) to measure job margins",
        "Run variance analyses, resolve physical-to-book inventory gaps, and lead cycle counts and physical inventory audits",
        "Keep GAAP compliance, support external audits, and help the Controller with budgeting, forecasting and process improvements",
        "Mentor and review the work of Staff Accountants"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's in Accounting or Finance; CPA or CMA (or in progress) preferred",
        "4–7+ years of progressive accounting experience, ideally in aviation, MRO, manufacturing or inventory-heavy industries",
        "Strong GAAP, cost accounting, inventory valuation and month-end close skills",
        "Advanced Excel and ERP accounting systems",
        "Strong analytical skills; works well with operations and leadership"
      ]}
    ]
  },
  {
    id: "HZ-1007", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=7TTHDF3EFV7FVXLMNTLHQTDWG65QA45SJGXL4ONP5MBINVHBMPTPJKOPUUZMNHAOGLOUKMKGWAVH36GAUJTEG&action=detail",
    title: "Staff Accountant",
    category: "Accounting & Finance",
    city: "Arecibo", region: "PR",
    workType: "Full-time", workplace: "Remote",
    salaryText: "Competitive",
    experienceYears: "1+ years",
    benefits: [],
    postedAt: "2026-07-14",
    industry: "Corporate accounting",
    summary: "Remote role managing core accounting: journal entries, reconciliations, AP/AR and month-end close.",
    description: [
      { h: "The role", p: ["Join a finance team to manage core accounting, keep the books compliant and support the organization's financial health."] },
      { h: "Responsibilities", list: [
        "Prepare journal entries, reconciliations and general ledger work (GAAP)",
        "Run accounts payable and receivable, including invoices and vendor communication",
        "Reconcile balance sheet accounts regularly",
        "Help with month-end and year-end close and audit support",
        "Support SOX internal controls",
        "Help with budgeting, cost analysis and reporting"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's in accounting, finance or related field",
        "Experience in corporate accounting",
        "Strong GAAP knowledge; familiar with SOX",
        "QuickBooks, Xero, Sage, PeopleSoft or similar (Paylocity a plus)",
        "Accurate data entry; 10-key and double-entry bookkeeping"
      ]}
    ]
  },
  {
    id: "HZ-1008", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=3DKIGFYW7NNCQJ5EL2EPREWMG4AXVL7U67LLR223LUEDV6EW46K26LIUUNK3HHXSMKRZ72Q7HOOJ77RDAOGQS&action=detail",
    title: "Accountant & Auditor",
    category: "Accounting & Finance",
    city: "San Juan", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "Competitive",
    experienceYears: "4+ years",
    benefits: [],
    postedAt: "2026-12-01",
    industry: "Consulting",
    summary: "Keep project accounting accurate: reconciliations, journal entries, month-end close and audit support.",
    description: [
      { h: "The role", p: ["Monitor the progress of projects, investigate variances, approve expenses, and make sure project billings go out to customers and payments are collected."] },
      { h: "Responsibilities", list: [
        "Apply company accounting policies and U.S. GAAP in daily work",
        "Prepare and maintain accurate accounting records, schedules and reconciliations",
        "Reconcile monthly balance sheet accounts with complete supporting documents",
        "Record journal entries and keep the general ledger accurate, including accruals and expense allocations",
        "Help with rollforward schedules (fixed assets, leases, prepaids, accruals)",
        "Support calculations for leases, rents, royalties and allowances with senior staff",
        "Work with Operations during month-end close",
        "Help with monthly, quarterly and year-end close",
        "Prepare financial analyses and ad hoc reports for management",
        "Support internal and external audits",
        "Suggest process improvements for efficiency and accuracy"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's degree in Accounting (required)",
        "At least 4 years of progressive accounting experience",
        "Solid understanding of U.S. GAAP",
        "Microsoft Office (Excel required; Word and PowerPoint preferred)",
        "ERP / accounting system experience (SAP preferred)",
        "Strong analytical, organizational and problem-solving skills",
        "Excellent reporting and reconciliation skills with high attention to detail",
        "Manages multiple priorities and meets deadlines",
        "Strong written and verbal communication; works well across departments"
      ]}
    ]
  },
  {
    id: "HZ-1009", status: "open",  // PCR says Full-Time; Pedro's description says remote, flexible, hourly. Shown as Contract + Remote.
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=4RCC6K3GO7TBRK6YMYGAZKWAHPATNYZU7NNHQJ3XNVWBFWSRRNAA2NWTZIPYOTRVARVQGEUPBPYJGEXLFPSYK&action=detail",
    title: "Auditor and Accounting Staff",
    category: "Accounting & Finance",
    city: "San Juan", region: "PR",
    workType: "Contract", workplace: "Remote",
    salaryText: "Competitive hourly rate",
    experienceYears: "Audit experience required",
    benefits: [],
    postedAt: "2026-12-05",
    industry: "AI technology",
    summary: "Remote, flexible role: use your audit expertise to write and review audit challenges that train AI models.",
    description: [
      { h: "The role", p: ["Our client, a Y Combinator-backed AI startup, is looking for audit and accounting experts to create and refine auditing challenges for training AI models. You will design and evaluate audit scenarios that test how well the AI applies auditing principles to real-world financial statement audits, internal controls and compliance work."] },
      { h: "Why apply", list: [
        "Competitive hourly pay for specialized audit expertise",
        "Work with a startup shaping the future of audit technology",
        "Remote and flexible: work on your own schedule"
      ]},
      { h: "Responsibilities", list: [
        "Write audit questions and case studies on audit planning, risk assessment, internal controls testing, substantive procedures, evidence, documentation, fraud detection and more",
        "Evaluate AI answers and give detailed feedback on accuracy and auditing standards",
        "Work with audit and technical experts to tune difficulty and quality"
      ]},
      { h: "Required", list: [
        "Bachelor's degree in Accounting, Finance or a related field",
        "Proven experience as an auditor or in audit operations; solid knowledge of GAAS and internal control frameworks",
        "Excellent analytical, writing and communication skills, with a keen eye for detail"
      ]},
      { h: "Preferred", list: [
        "Several years across different audit types (financial statement, internal, compliance, operational)",
        "Experience in audit training, professional standards or audit technology",
        "CPA, CIA or a master's in accounting is a plus",
        "Familiarity with AI or technology-driven audit tools is a plus"
      ]}
    ]
  },
  {
    id: "HZ-1010", status: "open",  // PCR has State = SOUTH CAROLINA, but Caguas is in Puerto Rico. Shown as PR.
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=AV4QKXGNTGBUDSIDUFRACXYKLB3BATTNLFATH2OSOQDMKVPHLBXOG3HU4FZOKGBKBTYXTORL3PVJSLDXI7U2W&action=detail",
    title: "Budget Senior Financial Analyst",
    category: "Accounting & Finance",
    city: "Caguas", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "Competitive",
    experienceYears: "0–2 years (energy or budgeting experience a plus)",
    benefits: [],
    postedAt: "2026-12-05",
    industry: "Engineering projects",
    summary: "Cost control for engineering projects: forecasting, variance tracking, invoices, contracts and reports for leadership.",
    description: [
      { h: "The role", p: ["Provide cost control support so projects stay financially accurate and accountable from start to finish: cost analysis, project coordination, forecasting, invoice tracking, contract management and reporting. You will also evaluate the financial impact of scope changes and trends, handle system approvals and deliver key metrics to leadership."] },
      { h: "Responsibilities", list: [
        "Provide cost control support across multiple engineering projects",
        "Keep detailed financial records, including project coding and variance tracking",
        "Explain the financial impact of scope changes, contract changes, cost trends, escalation, contingency and fees to project leaders",
        "Set up projects in internal systems and track all invoices, including retainage and milestone payments",
        "Check invoice rates against contract terms and financial policies",
        "Track actuals, commitments and variances; reconcile differences and support financial closeout",
        "Build monthly forecasts with Project Managers and flag risks and opportunities",
        "Prepare metrics, dashboards and financial reports; support quarterly accruals and budget reviews",
        "Help draft and manage contracts, work offers and change orders; keep documents audit-ready",
        "Work with operations, finance and procurement teams",
        "Handle ad hoc requests and special analyses",
        "Help improve cost control processes, tools and reporting"
      ]},
      { h: "Requirements", list: [
        "Bachelor's (BBA) in accounting, finance or data science",
        "0–2 years of experience; energy and budgeting/planning experience preferred",
        "Strong analytical skills and advanced Excel; Spotfire, Tableau or Power BI a plus",
        "Strong people and communication skills"
      ]}
    ]
  },
  {
    id: "HZ-1011", status: "open",
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=2HQ2SKG53ULTCTNXGGTBK3YOFRHJYIUN2XW5GJO6MSRLLF5CNNHJEWFYWW3UWRIUD2C5KM5QGJ3MT5H23RWJO&action=detail",
    title: "Finance Manager",
    category: "Accounting & Finance",
    city: "San Juan", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "Competitive",
    experienceYears: "10+ years",
    benefits: [],
    postedAt: "2026-12-01",
    industry: "Food service (multinational)",
    summary: "Report to the CFO and lead accounting, reporting, budgeting, compliance and controls for U.S. operations.",
    description: [
      { h: "The role", p: ["Reporting to the CFO, the Finance Manager oversees accounting, financial reporting, compliance and planning for the U.S. operations of a multinational company. You keep financial management accurate and on time, maintain strong internal controls, support strategic planning, and partner closely with Sales, Operations and Group Corporate Finance. Hands-on and detail-oriented, in a multi-entity environment."] },
      { h: "Accounting and financial operations", list: [
        "Lead the full accounting cycle: general ledger, AR, AP, reconciliations and cash management",
        "Run accurate month-end and year-end close",
        "Manage cash flow, weekly cash reporting and liquidity planning; follow up on collections and payables",
        "Keep accounting accurate under US GAAP"
      ]},
      { h: "Reporting and analysis", list: [
        "Prepare monthly, quarterly and annual financial statements",
        "Produce monthly reporting packages for corporate consolidation",
        "Run variance, trend and profitability analysis with clear insights for leadership",
        "Build KPIs and financial dashboards"
      ]},
      { h: "Budgeting, forecasting and FP&A", list: [
        "Lead the annual budget and re-forecasts",
        "Align financial plans with Sales, Operations and Corporate Finance",
        "Support scenario modeling, margin analysis and strategic evaluations"
      ]},
      { h: "Controls, compliance and risk", list: [
        "Build and maintain strong internal controls",
        "Ensure compliance with U.S. federal, state and local tax rules and corporate policies",
        "Work with external tax advisors on quarterly estimates and annual filings",
        "Manage insurance brokers and the annual insurance renewal",
        "Lead local audits and compliance requirements"
      ]},
      { h: "Systems and process", list: [
        "Own data integrity in the ERP",
        "Improve AR, AP, cash flow and reporting workflows",
        "Add automation and better reporting tools",
        "Support system upgrades and standard finance processes"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's in Accounting or Finance; CPA or CMA highly preferred",
        "10+ years in accounting, finance or controllership, ideally multi-entity or international",
        "Strong US GAAP, month-end close and FP&A experience",
        "ERP experience (SAP preferred) and advanced Excel / financial modeling",
        "Has built internal controls and managed external audits or tax advisors",
        "Strong analysis, business partnering and leadership presence",
        "High attention to detail and a continuous improvement mindset"
      ]}
    ]
  },
  {
    id: "HZ-1012", status: "open",  // PCR title says "AI trainee"; the description says AI Trainer (an experienced analyst). Shown as AI Trainer.
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=KVC4S3BR6WJ53JJTDWHFCQ3GFBVLYJTJOVU3PBI2YD5AT42ME2FTSCYPUARUB7T4XNWONMQHF7UXID67G54RA&action=detail",
    title: "FP&A Analyst – AI Trainer",
    category: "Accounting & Finance",
    city: "Miramar", region: "PR",
    workType: "Contract", workplace: "Remote",
    salaryText: "$40–50 per hour (bonus rates on some projects)",
    experienceYears: "Senior FP&A experience",
    benefits: [],
    postedAt: "2026-12-05",
    industry: "AI technology",
    summary: "Remote, flexible contract: use your FP&A expertise to test and improve AI chatbot answers. $40–50/hour.",
    description: [
      { h: "The role", p: ["We are looking for an experienced Senior FP&A Analyst to help train AI models. You will evaluate AI chatbot answers, check their reasoning and logic, and solve complex finance problems to improve model quality. Expert-level financial reasoning is a must."] },
      { h: "Why contract with us", list: [
        "Choose which projects you work on, and when",
        "Work on your own schedule, from home, on your own computer",
        "Paid hourly: $40–50 USD per hour, with bonus rates on some projects"
      ]},
      { h: "Responsibilities", list: [
        "Give AI chatbots varied, complex finance problems",
        "Evaluate AI answers for accuracy, reasoning quality and performance"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's degree required; a completed or in-progress master's preferred (financial accounting, investment banking, wealth management, insurance planning and related fields)",
        "Fluent English (native or bilingual)",
        "Strong attention to detail",
        "Strong in accounting, financial analysis, financial modeling and data analysis",
        "A master's, CPA or AI certification is a plus but not required"
      ]}
    ]
  },
  {
    id: "HZ-1013", status: "open",  // Pedro's fixed Senior Accountant (replaces HZ-1006). PCR says Little River, SC (its default); Carlos confirmed 2026-12-08 it is Carolina, PR.
    applyUrl: "https://www2.pcrecruiter.net/pcrbin/jobboard.aspx?b=FY7YRCIDMISKXZCSR76SEUMHZG2CPVMTHRWO2GUNNJRWZT6I4SVPSQWA34C643PRT6UC5Q3EG3ATQ26K6QCBA&action=detail",
    title: "Senior Accountant",
    category: "Accounting & Finance",
    city: "Carolina", region: "PR",
    workType: "Full-time", workplace: "",
    salaryText: "From $75,000 a year",
    experienceYears: "3+ years",
    benefits: ["Health, dental and vision insurance", "401(k) with matching", "Life insurance", "Paid time off and sick time", "Profit sharing", "Flexible spending account", "Employee assistance program"],
    postedAt: "2026-12-05",
    industry: "Insurance (MGA)",
    summary: "Own core accounting for a growing insurance group with multiple entities: close, reconciliations, trust accounts and audit support.",
    description: [
      { h: "The role", p: ["Oversee core accounting for a growing organization with multiple entities, including a managing general agency (MGA) and real estate holdings. Keep records accurate for every legal entity, run month-end and year-end close, support general ledger updates, reconcile premiums, refunds and claims, and prepare audit documentation. You will also improve workflows and support budgeting, forecasting and cash flow."] },
      { h: "Responsibilities", list: [
        "Record journal entries, accruals and intercompany transactions across entities in several states",
        "Manage month-end and year-end close, accurately and on time",
        "Do detailed balance sheet reconciliations and analysis",
        "Maintain schedules for prepaids, fixed assets, leases and other key accounts",
        "Keep accurate records of trust account activity, including cash transfers",
        "Document and improve workflows and reconciliation procedures",
        "Prepare audit support schedules and help external auditors",
        "Make sure credit card transactions are fully and accurately recorded in Sage Intacct",
        "Support property management tasks: invoicing, lease changes, check deposits",
        "Partner with AP, AR and revenue cycle teams",
        "Support budgeting, forecasting and cash flow for MGA operations"
      ]},
      { h: "Qualifications", list: [
        "Bachelor's degree in Accounting, Finance or a related field (CPA candidate)",
        "3+ years of progressive accounting experience, ideally with an MGA, insurer, broker or insurance finance team",
        "Strong understanding of GAAP/IFRS and insurance accounting",
        "Accounting systems such as QuickBooks, Sage, Oracle or SAP; advanced Excel desired",
        "High attention to detail; strong analytical and problem-solving skills",
        "Self-motivated in a fast-growing environment"
      ]}
    ]
  }
];
