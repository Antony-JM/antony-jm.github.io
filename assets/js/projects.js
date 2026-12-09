// Central source of truth for portfolio projects.
// Each project drives both the Work grid card and the dedicated detail page.
// `order` sets the display position on the site (lowest first);
// `featured: true` gives a project a highlighted, larger card.

export const PROJECTS = [
  {
    id: 1,
    order: 3,
    slug: "corporate-travel-optimisation",
    title: "Data-Driven Optimisation of Corporate Travel Spending",
    category: "Reports",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    tag: "SPSS · Excel",
    description:
      "A collaboration with Ortharize analysing corporate travel spend and building predictive forecasting models for cost-control.",
    overview:
      "A collaborative effort with Ortharize, a corporate travel agency dedicated to modernizing the travel industry through technology and cost-control strategies. Since corporate travel represents over 30% of total travel and expense spending for large organizations, the primary objective was to analyze complex spending data to help businesses make data-driven decisions and improve program efficiency. Using a mixed-methods research strategy, the project investigated historical trends, identified significant cost drivers, and developed predictive models to forecast future travel expenditures. The research used Multiple Regression and Time-Series Analysis to identify \"Flight Price\" and \"Hotel Fares\" as the most critical factors affecting total costs, and delivered actionable recommendations — real-time data integration and advanced booking strategies — to reduce organizational costs and enhance overall efficiency of corporate travel programs.",
    problem:
      "The corporate travel industry has historically struggled with antiquated technology and hefty booking fees, with approximately 78% of travel managers reporting that outdated platforms impede their program's performance. This lack of sophisticated control has forced many companies to use consumer travel sites, which lack the corporate-level data analytics and policy controls necessary to manage significant expenditures — often representing over 30% of an organization's total travel and expense spending.",
    approach: [
      "Secondary Research — conducted an extensive literature review and market analysis using academic journals and industry databases like Statista and Mintel to understand global trends and the impact of COVID-19.",
      "Quantitative Modeling — performed Descriptive Analysis to uncover spending patterns and Multiple Regression Analysis to identify specific cost drivers (such as flight and hotel fares) that impact total travel price.",
      "Predictive Forecasting — implemented Time-Series Analysis (using exponential smoothing) to project future flight prices and help organizations plan budgets more effectively during peak periods.",
      "Risk Assessment — developed a proactive risk mitigation plan that categorized potential threats into market, operational, and financial groups to prioritize responses.",
    ],
    debugging:
      "A significant challenge arose when access to primary data from the partner company, Ortharize, was delayed or unavailable. The Pivot — instead of stalling, the team shifted to a robust secondary data strategy: we identified and retrieved a surrogate dataset from Kaggle and combined it with variables drawn from various industry reports. The Result — by cleaning and merging these diverse data sources into a single sample dataset, we were still able to run high-quality predictive models and regression tests, ensuring the project met its objectives on schedule.",
    designDecisions: [
      "Variable Selection — for the regression model, specifically chose to focus on independent variables like \"Booking Class,\" \"Destination,\" and \"Miles of Travel\" to see their exact unit impact on the \"Total Price.\"",
      "Proactive vs. Reactive Risk — advocated for a proactive recovery approach in the conceptual model, identifying risks beforehand to protect employee well-being and firm profit rather than waiting for issues to arise.",
      "Model Optimization — tested multiple alpha values for the forecasting model, ultimately selecting alpha = 0.45 because it minimized the Mean Absolute Percentage Error (MAPE) to 20.061%, ensuring the highest level of accuracy for future cost projections.",
    ],
    tools: [
      "IBM SPSS Statistics 29.0",
      "Excel (DADM)",
      "Microsoft Teams",
      "Gantt Charts",
    ],
    skills: [
      "Multiple Regression Analysis",
      "Time-Series Forecasting",
      "Descriptive Analytics",
      "Quantitative Data Interpretation",
      "Market Research",
      "Risk Mitigation Planning",
      "Stakeholder Impact Analysis",
      "Team Leadership (Belbin)",
    ],
  },
  {
    id: 2,
    order: 1,
    featured: true,
    slug: "healthcare-kpi-analytics",
    title: "Healthcare KPI Dashboard",
    category: "Dashboards",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop",
    tag: "Tableau · PostgreSQL",
    description:
      "An interactive dashboard tracking core hospital quality and outcome metrics — 30-day Mortality, Readmissions and HAC — built on public CMS Hospital Compare data.",
    overview:
      "An interactive dashboard tracking core hospital quality and outcome metrics — 30-day Mortality, Readmissions, and Hospital-Acquired Conditions (HAC) — built on public CMS Hospital Compare data, giving a single view to compare hospital performance across states.",
    problem:
      "Hospitals are measured on standardized CMS quality metrics that affect patient outcomes, regulatory compliance, and Medicare reimbursement. These metrics are published across separate CMS datasets, making it hard to see a hospital's full quality picture in one place or compare performance across states at a glance.",
    approach: [
      "Sourced and modeled the data in PostgreSQL — pulled three CMS public datasets (Hospital General Information, Hospital Readmissions Reduction Program, HAC Reduction Program, and Complications and Deaths for mortality), loaded them into PostgreSQL, and built SQL views to clean, validate, and join them into a single reporting table.",
      "Handled real-world data quality issues — CMS represents missing data as text strings (e.g. \"Not Available\") inside otherwise-numeric fields, which breaks naive type casting. Used regex-based validation in SQL to safely cast scores to numeric only where valid, importing uncertain fields as text first rather than assuming a clean numeric load.",
      "Built the dashboard in Tableau — KPI summary cards, sortable and color-coded bar charts per metric, a reference line at the national readmission benchmark (1.0), and a visual flag distinguishing hospitals facing actual CMS payment reductions.",
      "Validated results against known benchmarks — cross-checked computed mortality rates against published clinical ranges (e.g. CABG ~2–3%, pneumonia and stroke higher) to confirm the pipeline produced trustworthy numbers, not just technically valid ones.",
    ],
    debugging:
      "While building the payment-reduction flag, my initial SQL logic returned zero \"true\" values — every hospital showed as not penalized, which didn't match expectations. Tracing it back, the raw CMS field stored the value as the full word \"Yes\" rather than the single letter I'd assumed, and a separate \"N/A\" category needed to be treated as missing data rather than collapsed into \"No.\" Fixing this meant the difference between a flag that looked like it worked and one that was actually correct — a reminder that validating against real distinct values beats assuming a column's format upfront.",
    designDecisions: [
      "Used a diverging color scale centered at the readmission benchmark (1.0) rather than a simple gradient, so hospitals performing better or worse than expected are immediately distinguishable, not just relatively ranked.",
      "Added a border indicator, not just color, on HAC bars for hospitals facing real CMS payment penalties — tying the visual directly to a financial consequence rather than an abstract score.",
      "Scoped out Length of Stay, since that metric is typically sourced from internal claims systems rather than public CMS reporting, and noted that gap explicitly rather than approximating it.",
    ],
    tools: ["Tableau", "PostgreSQL", "SQL"],
    skills: [
      "Data Modeling",
      "Data Validation",
      "Healthcare Analytics",
      "Dashboard Design",
    ],
  },
  {
    id: 3,
    order: 2,
    featured: true,
    slug: "surplus-stock-recovery",
    title: "Strategic Redesign of Surplus Stock Recovery Processes",
    category: "Reports",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1600&auto=format&fit=crop",
    tag: "Process · Strategy",
    description:
      "Aligning operational workflows with a \"follow the money\" principle to recover value from stock that wasn't moving through traditional channels — tripling quarterly surplus revenue from £50K to £150K.",
    overview:
      "Everything at NEXT is underpinned by a clear financial goal: the delivery of long-term, sustainable growth in Earnings Per Share. Achieving this requires healthy margins through efficient product sourcing and disciplined stock management. This project was a strategic initiative within the Online business — a channel that now accounts for a significant portion of total group sales — to ensure that surplus inventory was treated as working capital rather than stagnant assets. The objective was to align operational workflows with the company's \"follow the money\" principle by recovering value from stock that was not moving through traditional channels.",
    problem:
      "Prior to this initiative, the management of surplus stock was reactive and inefficient, resulting in stagnant quarterly revenue of approximately £50K. This represented \"trapped capital\" — stock that was physically present but not accurately reflected in the digital inventory files, making it unavailable for customer purchase. These operational bottlenecks directly hindered the company's objective to \"make a healthy margin\" and maximise the profitability of every unique item on the Online platform.",
    approach: [
      "Conducted a comprehensive process redesign of the surplus stock lifecycle — auditing existing inventory workflows to identify bottlenecks and implementing a new, more disciplined scanning and adjustment routine to ensure stock was accurately reflected and ready for sale.",
    ],
    debugging: null,
    designDecisions: [
      "Transitioned the workflow from a reactive model to a proactive scanning schedule, ensuring stock files were adjusted in real-time to maximize availability during peak demand.",
    ],
    result:
      "Tripled quarterly surplus stock revenue from £50K to £150K, generating over £400K in additional annualized revenue for the business.",
    tools: [],
    skills: [
      "Process Mapping",
      "Financial Analysis",
      "Inventory Management Strategy",
      "Change Management",
    ],
  },
  {
    id: 4,
    order: 5,
    slug: "legacy-to-modern-migration",
    title: "Legacy-to-Modern Platform Migration",
    category: "Dashboards",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
    tag: "Power BI · Snowflake",
    description:
      "A case study migrating an existing hospital quality KPI dashboard from Tableau to Power BI, including moving the underlying dataset from PostgreSQL to Snowflake.",
    overview:
      "A case study migrating an existing hospital quality KPI dashboard from Tableau to Power BI, including moving the underlying dataset from a local PostgreSQL database to Snowflake, a cloud-native data warehouse.",
    problem:
      "Organizations relying on older or siloed BI tools face growing maintenance costs and limited scalability. Migrating reporting to a new platform isn't a like-for-like rebuild — calculations, data models, and visual conventions don't translate directly between tools, and the underlying data architecture often needs to move in parallel.",
    approach: [
      "Audited my existing Tableau dashboard (built for the Healthcare KPI Dashboard project), documenting its data sources, calculated fields, and design choices before starting the rebuild.",
      "Migrated the underlying hospital_kpi_summary dataset from PostgreSQL to Snowflake, validating that row counts matched exactly between source and target.",
      "Rebuilt the data model and visuals in Power BI, translating Tableau-specific logic (LOD expressions, reference lines) into Power BI equivalents (DAX measures, analytics-pane constant lines).",
      "Validated the migration by comparing output values for a sample of states across both platforms to confirm consistency before treating the migration as complete.",
    ],
    debugging: null,
    designDecisions: [
      "Tableau's reference line feature has no direct equivalent in Power BI. Rebuilt the 1.0 readmission benchmark as a DAX measure (Benchmark = 1.0) and added it as a constant line via the Analytics pane — same visual effect through a different mechanism.",
      "Tableau LOD expressions and Power BI DAX use fundamentally different calculation engines. Where the original used an LOD to calculate average mortality independent of the view's filter context, Power BI required a DAX measure using CALCULATE and ALLEXCEPT to control filter context explicitly, rather than relying on Tableau's implicit dimension-scoping.",
      "Power BI has no native equivalent to Tableau's Border-by-field encoding (used to flag hospitals facing payment reductions). Replaced this with conditional formatting on the data labels combined with a small icon indicator — prioritizing functional parity over exact visual replication.",
      "Chose to validate the migration against specific, sampled states rather than attempting a full automated row-by-row comparison, given the project's scope — a deliberate tradeoff between migration speed and validation rigor that I'd revisit with an automated diff script if this were a production migration.",
      "Kept color logic consistent with the original Tableau dashboard (sequential gradient for mortality/HAC, diverging centered at 1.0 for readmissions) rather than defaulting to Power BI's standard theme palette, to preserve the same at-a-glance interpretation across both versions.",
    ],
    tools: ["Power BI", "Tableau", "Snowflake", "SQL"],
    skills: ["Data Migration", "DAX", "Data Validation"],
  },
  {
    id: 5,
    order: 6,
    slug: "sql-data-modeling",
    title: "SQL Data Modeling Project",
    category: "SQL",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
    tag: "PostgreSQL · SQL",
    description:
      "A SQL data modeling project turning raw, messy public CMS healthcare data into a clean, validated, reusable reporting schema in PostgreSQL.",
    overview:
      "A SQL data modeling project demonstrating the process of taking raw, messy public healthcare data and building a clean, validated, reusable reporting schema in PostgreSQL.",
    problem:
      "Raw operational data is rarely analysis-ready. CMS's public hospital quality datasets span multiple separate files, use inconsistent placeholder values for missing data, and require careful joins to become a single usable reporting source.",
    approach: [
      "Selected three real public CMS datasets (Hospital General Information, Hospital Readmissions Reduction Program, HAC Reduction Program, plus Complications and Deaths for mortality), each with different structures and over a dozen columns.",
      "Designed the schema by mapping how the datasets relate (all join on Facility ID to a central hospital reference table) before writing any SQL.",
      "Built clean, layered SQL views — one cleaning view per source dataset, then one combined reporting view joining all of them into a single analysis-ready table.",
      "Handled real data quality issues explicitly — CMS represents missing values as text strings like \"Not Available\" inside otherwise-numeric columns, which breaks naive type casting. Imported all uncertain fields as VARCHAR first, then used regex pattern matching to safely cast to NUMERIC only where the value was genuinely numeric.",
      "Documented and tested every design decision against the data itself rather than assuming column behavior — including catching and fixing a real bug where an assumed value format (\"Y\"/\"N\") didn't match the actual data (\"Yes\"/\"No\"/\"N/A\").",
    ],
    debugging: null,
    designDecisions: [
      "Imported all numeric-looking fields as VARCHAR rather than NUMERIC or INT at the table level, since CMS consistently embeds non-numeric placeholder text (e.g. \"Not Available\") inside fields that otherwise hold scores and counts. Casting was deferred to the view layer, where regex validation (~ '^[0-9.]+$') ensured only genuinely numeric values were converted, with everything else safely returned as NULL instead of throwing an import error.",
      "Built one clean view per source table rather than one large combined view immediately, isolating data-cleaning logic (type casting, filtering footnoted rows) from join logic. This made it possible to validate and debug each source independently before combining them — which is exactly how a real bug was caught: tracing a payment-reduction flag that returned no true values back to a single incorrect assumption in one isolated view, rather than hunting through one large, tangled query.",
      "Distinguished between FALSE and NULL when modeling the payment-reduction flag, since CMS records \"N/A\" (no data reported) separately from an explicit \"No.\" Collapsing both into FALSE would have been technically valid SQL but factually incorrect, since \"no data\" and \"confirmed no penalty\" are not the same claim.",
      "Used views rather than materialized views or physical tables for the reporting layer, since the underlying data updates periodically (CMS refreshes these datasets quarterly) and the dataset size doesn't yet justify the maintenance overhead of materialization — documented as a deliberate tradeoff rather than a default choice.",
      "Chose Facility ID as the consistent join key across all sources after first verifying its format matched exactly across tables (same length, same zero-padding) rather than assuming compatibility, since a silent mismatch here would cause joins to fail without any visible error.",
    ],
    tools: ["PostgreSQL", "SQL"],
    skills: [
      "Database Design",
      "Data Modeling",
      "Data Validation",
      "ER Diagrams",
    ],
  },
  {
    id: 6,
    order: 8,
    slug: "process-automation-tool",
    title: "Process Automation Tool",
    category: "Automation",
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1600&auto=format&fit=crop",
    tag: "Power Automate · Forms",
    description:
      "A lightweight workflow automation tool replacing a manual intake and tracking process with a structured form, automated routing, and a connected dashboard.",
    overview:
      "A lightweight workflow automation tool replacing a manual intake and tracking process with a structured form, automated routing, and a connected dashboard for visibility.",
    problem:
      "Manual intake processes handled through email or spreadsheets are slow, error-prone, and hard to monitor at scale. There's no single source of truth for status, volume, or turnaround time, and tracking requests requires manually checking multiple inboxes or files.",
    approach: [
      "Built a structured intake form (Microsoft Forms) replacing free-text email requests with defined fields: request type, priority, requester, department, and target date.",
      "Automated the workflow with Power Automate — new submissions trigger an acknowledgment email to the requester, a notification to the reviewing team, and an automatic write to a tracking data source.",
      "Connected a Power BI dashboard showing submission volume over time, status breakdown, requests by department and type, and turnaround time — giving visibility that didn't exist with the manual process.",
    ],
    debugging: null,
    designDecisions: [
      "Designed the form's \"Request Type\" field as a fixed dropdown (New Report, Modify Existing, Data Question) instead of free text, since the entire point of the dashboard depends on requests being categorizable — a free-text field would have produced inconsistent values that couldn't be reliably grouped or charted later.",
      "Split the automation into two distinct triggers — one firing on submission (acknowledgment + notification) and a separate one firing on status change (logging the resolution timestamp) — rather than a single flow handling the full lifecycle. This kept each flow simple to debug independently and meant a failure in the notification step couldn't silently prevent the timestamp from being logged.",
      "Used a single structured data store (Excel/SharePoint list) as the landing point for all flow outputs, rather than writing to multiple disconnected locations, so the Power BI dashboard could connect to one consistent source instead of merging fragmented data.",
      "Built turnaround time as a calculated field (date resolved minus date submitted) rather than asking requesters or reviewers to manually log duration — removing a step that depends on human follow-through and is therefore prone to being skipped or entered incorrectly.",
      "Prioritized notification reliability over notification volume — sending one consolidated email per event rather than multiple smaller alerts — to avoid the tool itself becoming another source of inbox noise it was meant to reduce.",
    ],
    tools: ["Power Automate", "Microsoft Forms", "Power BI"],
    skills: ["Workflow Automation", "Process Design"],
  },
  {
    id: 7,
    order: 4,
    slug: "ai-audit-translation-agent",
    title: "AI Translation Agent for Automotive Audits",
    category: "Automation",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop",
    tag: "Claude Code · AI Agents",
    description:
      "An automated translation agent built with Claude Code to localise Renault Group's Used Cars and Digital Quality Assessment audits into multiple languages.",
    overview:
      "Delivered at TNP India for Renault Group's Used Cars (UC) and Digital Quality Assessment (DQA) programmes. Working closely with business points of contact, I mapped the end-to-end audit workflow, identified manual translation as the key bottleneck, and engineered an automated translation agent using Claude Code to localise UC and DQA audits and audit grids across multiple target languages — accelerating international audit rollouts.",
    problem:
      "Audits and audit grids had to be made available in several languages before they could be rolled out internationally. Translating them manually was slow and created a bottleneck between audit design and deployment in each market.",
    approach: [
      "Workflow mapping — partnered with business POCs to map the end-to-end audit workflow and pinpoint where manual translation slowed delivery.",
      "Agent engineering — built an automated translation agent with Claude Code to localise UC and DQA audits and their audit grids into multiple target languages.",
      "Validation — validated Used Cars audit records and reported discrepancies back to the business to keep audit content accurate.",
    ],
    debugging: null,
    designDecisions: [],
    result:
      "Removed the manual translation bottleneck and accelerated international rollouts of Renault Group's UC and DQA audits.",
    tools: ["Claude Code"],
    skills: [
      "AI Agent Automation",
      "Workflow Mapping",
      "Requirements Gathering",
      "Data Validation",
    ],
  },
  {
    id: 8,
    order: 7,
    slug: "millennium-workflow-validation",
    title: "Cerner Millennium Clinical Workflow Validation",
    category: "Testing",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    tag: "Touchstone · Regression Automation",
    description:
      "Structured validation scenarios and automated regression assets for Oracle Cerner Millennium clinical solutions — recognised with the Project Eagle Award.",
    overview:
      "At Oracle Cerner I designed structured validation scenarios, boundary checks and automated regression assets for Millennium PowerChart, General Laboratory, Radiology, PharmNet and Scheduling solutions, supporting global delivery teams. My work on the General Laboratory workflow earned the Project Eagle Award.",
    problem:
      "Clinical workflows such as patient registration, order placement, allergies, diagnosis and clinical documentation must behave correctly across many interconnected Millennium solutions and build configurations. Regressions in these workflows directly affect clinicians, so they need thorough, repeatable validation.",
    approach: [
      "Automated front-end unit and regression tests for Millennium applications using Touchstone, covering registration, orders, allergies, diagnosis and clinical documentation.",
      "Validated configurations built in Bedrock, Core Code Builder, DCPTools, Order Catalog Tool, Order Sentence tools and PowerPlan.",
      "Reviewed DCW test data with consultants to understand requirements, expected outcomes and workflow dependencies.",
      "Investigated automation failures through manual reproduction, root-cause analysis and detailed documentation of findings.",
    ],
    debugging: null,
    designDecisions: [
      "Developed reusable automation approaches to work around Touchstone limitations, including HTML/JavaScript objects, and explored Eggplant through proof-of-concept work.",
    ],
    result:
      "Earned the Project Eagle Award for the General Laboratory workflow, and mentored interns to spread Millennium and automation skills across the team.",
    tools: ["Touchstone", "Eggplant", "Jira", "VersionOne"],
    skills: [
      "Test Automation",
      "Regression Testing",
      "Clinical Workflow Validation",
      "Root Cause Analysis",
    ],
  },
];

export const CATEGORIES = [
  "All",
  "Dashboards",
  "Reports",
  "SQL",
  "Automation",
  "Testing",
];

export const getProjectBySlug = (slug) =>
  PROJECTS.find((p) => p.slug === slug);
