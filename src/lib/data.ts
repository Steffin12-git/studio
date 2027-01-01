// All text on the site lives here. The chatbot reads it too, so never add
// client names, company figures or internal system details.

export const navLinks = [
  { name: 'Expertise', href: '#expertise' },
  { name: 'Work', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'AI', href: '#ai' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Steffin12-git' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/steffin-thomas-b85549260/' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/steffinthomas12/' },
  { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/steffinthomas12' },
];

// The file behind this link can be replaced in Google Drive without changing the link.
export const resumeUrl = 'https://drive.google.com/file/d/1t988bajZCKjp_GaFjn3eJLFHOpkf4vj8/view?usp=sharing';

export const email = 'steffinthomas12@gmail.com';

export const about = {
  role: 'AI Data Engineer',
  headline: 'Turning complex data into clear business advantage.',
  bio: 'Data engineer in Kerala, India, who designs and builds data pipelines and warehouses that collect, clean and deliver business data, so teams get numbers they can trust and AI tools get data they can use. Hands-on from first design to daily use in production.',
};

// The short answer to "Who is this, what do they do, and how can they help us?"
export const atAGlance = {
  about: [
    {
      title: 'Profile',
      text: [
        'Data Engineer with production experience in data pipelines, analytics, data architecture and AI integration. Built near real-time and scheduled pipelines on AWS, built and improved data models in BigQuery with dbt, added automated testing, and contributed to tools that connect AI assistants to live business data.',
        'Currently at eComSuite, a SaaS platform that gives Amazon sellers, agencies and brands their sales, advertising, inventory and finance analytics in one place.',
      ],
    },
    {
      title: 'Core work',
      text: [
        'Build the data systems behind sales and marketing analytics for Amazon sellers: data collection, quality checks, warehouse modelling, and delivery through Power BI dashboards, alerts and AI tools.',
        'Own the work from requirements and design to release and monitoring. Redesign slow processes to make them faster and cheaper to run.',
      ],
    },
  ],
  offers: [
    { title: 'Reliable data pipelines', text: 'Automated hourly and daily pipelines with built-in checks and recovery.' },
    { title: 'Trusted data models', text: 'Tested warehouse models that give every team the same numbers.' },
    { title: 'Business insight', text: 'Power BI dashboards, KPIs and alerts that support faster decisions.' },
    { title: 'Scalable architecture', text: 'Cloud platforms designed for growth, security and cost control.' },
    { title: 'AI integration', text: 'AI assistants connected to business data, with accuracy checks and cost tracking.' },
    { title: 'End-to-end ownership', text: 'Requirements, design, development, testing and release.' },
  ],
  facts: [
    { label: 'Current role', value: 'Data Engineer 1, eComSuite, Dec 2025 to present' },
    { label: 'Target roles', value: 'AI Data Engineer, Data Engineer, Data Analyst' },
    { label: 'Specialist skill', value: 'Data architecture: platform and warehouse design' },
    { label: 'Location', value: 'Kerala, India' },
    { label: 'Work style', value: 'Remote, open to hybrid' },
    { label: 'Education', value: 'Master of Computer Applications (MCA), MG University, 2024' },
    { label: 'Data tools', value: 'Python, SQL, BigQuery, dbt, PostgreSQL, Power\u00a0BI' },
    { label: 'Cloud and AI tools', value: 'AWS, RAG, MCP, LangGraph, Amazon Bedrock, Claude Code' },
    { label: 'Certification', value: 'Google Advanced Data Analytics' },
  ],
};

// Generic teaching diagrams. They show a common pattern, not an internal design.
// x and y are positions in percent. 'bad' marks the path for rejected data.
export type Diagram = {
  nodes: { id: string; label: string; x: number; y: number; bad?: boolean }[];
  edges: { from: string; to: string; bad?: boolean }[];
};

export type WorkChapter = {
  title: string;
  role: string;
  summary: string;
  metrics: { value: string; label: string }[];
  results: { title: string; text: string }[];
  decision: string;
  tools: string[];
  diagram: Diagram;
};

const ecomsuiteWork: WorkChapter[] = [
  {
    title: 'Near real-time data streaming',
    role: 'Live marketing data, ready to use within the hour',
    summary: 'Build automatic pipelines on AWS that turn a constant stream of marketing data into clean tables. Every record is checked, duplicates are removed, and the system recovers when something goes wrong.',
    metrics: [
      { value: 'Hourly', label: 'fresh data for decisions' },
      { value: 'Scalable', label: 'across cloud regions' },
      { value: 'Safe', label: 'to replay without duplicates' },
    ],
    results: [
      {
        title: 'Engineered for data that arrives late, twice or broken',
        text: 'Every event is checked and versioned, so late or repeated data does not distort the final numbers. Files can be replayed safely.',
      },
      {
        title: 'Built monitoring that speeds up every fix',
        text: 'Failed messages are kept for review. Each alert points to the likely cause and the right logs, so recovery is quick.',
      },
      {
        title: 'Built to run in more than one cloud region',
        text: 'Each region runs independently, so the system can grow without one location putting another at risk.',
      },
    ],
    decision: 'Keep problems small. A bad file is set aside, so the good data behind it can continue.',
    tools: ['Python', 'AWS Lambda', 'SQS', 'EventBridge', 'S3', 'Parquet', 'DuckDB', 'PostgreSQL'],
    diagram: {
      nodes: [
        { id: 'files', label: 'New files', x: 16, y: 50 },
        { id: 'queue', label: 'Queue', x: 40, y: 50 },
        { id: 'check', label: 'Check', x: 62, y: 50 },
        { id: 'db', label: 'Database', x: 85, y: 24 },
        { id: 'hold', label: 'Quarantine', x: 85, y: 76, bad: true },
      ],
      edges: [
        { from: 'files', to: 'queue' },
        { from: 'queue', to: 'check' },
        { from: 'check', to: 'db' },
        { from: 'check', to: 'hold', bad: true },
      ],
    },
  },
  {
    title: 'Warehouse modelling',
    role: 'The single source of truth behind the business',
    summary: 'Turn scattered raw data into one clear, tested warehouse that analysts, dashboards and applications can all trust. Lead contributor to the BigQuery and dbt codebase.',
    metrics: [
      { value: '200+', label: 'dbt models created or improved' },
      { value: '5', label: 'business domains connected' },
      { value: '130+', label: 'data quality tests' },
    ],
    results: [
      {
        title: 'Created one version of the truth',
        text: 'Marketing, sales and inventory data now share the same definitions, so teams spend time on decisions and not on whose number is right.',
      },
      {
        title: 'Made data quality automatic',
        text: 'More than 130 tests check keys, relationships and business rules, so problems surface before they reach a dashboard.',
      },
      {
        title: 'Designed models for speed and cost',
        text: 'The warehouse processes only new data and reads only what each question needs. Reports stay fast and cloud cost stays under control.',
      },
    ],
    decision: 'Build small, trusted parts with one clear purpose each. New questions are then answered from data that is already checked.',
    tools: ['BigQuery', 'SQL', 'dbt', 'Jinja', 'Data tests', 'Incremental models'],
    diagram: {
      nodes: [
        { id: 'ads', label: 'Marketing', x: 15, y: 20 },
        { id: 'sales', label: 'Sales', x: 15, y: 50 },
        { id: 'stock', label: 'Inventory', x: 15, y: 80 },
        { id: 'clean', label: 'Clean', x: 40, y: 50 },
        { id: 'join', label: 'Join, test', x: 63, y: 50 },
        { id: 'daily', label: 'Daily', x: 86, y: 30 },
        { id: 'range', label: 'Ranges', x: 86, y: 70 },
      ],
      edges: [
        { from: 'ads', to: 'clean' },
        { from: 'sales', to: 'clean' },
        { from: 'stock', to: 'clean' },
        { from: 'clean', to: 'join' },
        { from: 'join', to: 'daily' },
        { from: 'join', to: 'range' },
      ],
    },
  },
  {
    title: 'Analytics and Power BI',
    role: 'From raw numbers to clear decisions',
    summary: 'Work with business teams to find the real question behind a request, deliver the KPIs, Power BI dashboards and automatic alerts that answer it, and present the results.',
    metrics: [
      { value: 'Daily', label: 'automated business alerts' },
      { value: 'One', label: 'definition for every KPI' },
      { value: 'End to end', label: 'raw data to dashboard' },
    ],
    results: [
      {
        title: 'Turned reporting into early warning',
        text: 'Automated alerts bring attention to the changes that matter and leave out the noise, so teams can act the same day.',
      },
      {
        title: 'Gave managers a forward view',
        text: 'Trends and month-end projections show where performance is going while there is still time to change it.',
      },
      {
        title: 'Found the cause, not only the symptom',
        text: 'Traced conflicting numbers through every layer to the source and fixed the logic there, not only in the report.',
      },
    ],
    decision: 'Calculate ratios last, from complete totals. Every KPI stays correct for a day, a month or a whole year.',
    tools: ['SQL', 'BigQuery', 'dbt', 'Power BI', 'KPI design', 'Unit tests'],
    diagram: {
      nodes: [
        { id: 'tables', label: 'Clean tables', x: 17, y: 50 },
        { id: 'rules', label: 'KPI rules', x: 47, y: 50 },
        { id: 'dash', label: 'Dashboards', x: 80, y: 20 },
        { id: 'alerts', label: 'Daily alerts', x: 80, y: 50 },
        { id: 'noise', label: 'Filtered noise', x: 80, y: 80, bad: true },
      ],
      edges: [
        { from: 'tables', to: 'rules' },
        { from: 'rules', to: 'dash' },
        { from: 'rules', to: 'alerts' },
        { from: 'rules', to: 'noise', bad: true },
      ],
    },
  },
  {
    title: 'Serverless data platform',
    role: 'A platform that makes the next pipeline easy',
    summary: 'Designed and built a cloud platform that delivers data to live applications. Testing, monitoring and releases are automatic, and every new pipeline reuses the same proven pattern.',
    metrics: [
      { value: 'Settings', label: 'start each new pipeline, not new code' },
      { value: '10', label: 'pipelines on the platform' },
      { value: 'Zero', label: 'servers to manage' },
    ],
    results: [
      {
        title: 'Replaced repeated coding with simple configuration',
        text: 'A new pipeline starts from a query and a settings file. Code, checks and documentation are generated from a proven pattern.',
      },
      {
        title: 'Built it to scale with the data',
        text: 'Data moves in small, equal parts, so the platform stays stable while tables keep growing.',
      },
      {
        title: 'Protected users from failed loads',
        text: 'Every update is checked before it goes live. People see complete data or the previous version, not a half-finished page.',
      },
    ],
    decision: 'Invest in the platform first, then in each pipeline. Every new request becomes faster and safer than the last.',
    tools: ['Python', 'Dagster', 'AWS Lambda', 'AWS SAM', 'PostgreSQL', 'GitHub Actions', 'pytest'],
    diagram: {
      nodes: [
        { id: 'wh', label: 'Warehouse', x: 16, y: 50 },
        { id: 'job', label: 'Small batches', x: 43, y: 50 },
        { id: 'a', label: 'App A', x: 80, y: 20 },
        { id: 'b', label: 'App B', x: 80, y: 50 },
        { id: 'c', label: 'Last good copy', x: 80, y: 80, bad: true },
      ],
      edges: [
        { from: 'wh', to: 'job' },
        { from: 'job', to: 'a' },
        { from: 'job', to: 'b' },
        { from: 'job', to: 'c', bad: true },
      ],
    },
  },
  {
    title: 'Self-healing pipeline',
    role: 'Complex automation that looks after itself',
    summary: 'Designed, built and own a large automated system that collects data from external services, completes it and loads it. When a step fails, the system recovers without manual work.',
    metrics: [
      { value: 'Automated', label: 'from start to finish' },
      { value: '97%', label: 'less repeated database reading' },
      { value: '80%', label: 'fewer database connections' },
    ],
    results: [
      {
        title: 'Cut repeated full database reads by 97%',
        text: 'Redesigned a core data load to prepare shared data once and reuse it, which removed heavy repeated work from the database.',
      },
      {
        title: 'Cut database connections by 80%',
        text: 'Simplified a busy step that still does the same amount of work, which left more capacity for everything else.',
      },
      {
        title: 'Designed recovery into every stage',
        text: 'The system finds stuck work and retries it automatically.',
      },
    ],
    decision: 'Many small services, each with one job. Any of them can grow, fail or restart without touching the rest.',
    tools: ['Python', 'AWS Lambda', 'SQS', 'PostgreSQL', 'Asyncio', 'Secrets Manager', 'pytest'],
    diagram: {
      nodes: [
        { id: 'find', label: 'Find', x: 16, y: 32 },
        { id: 'split', label: 'Split', x: 40, y: 32 },
        { id: 'look', label: 'Look up', x: 64, y: 32 },
        { id: 'load', label: 'Load', x: 87, y: 32 },
        { id: 'retry', label: 'Recover', x: 52, y: 78, bad: true },
      ],
      edges: [
        { from: 'find', to: 'split' },
        { from: 'split', to: 'look' },
        { from: 'look', to: 'load' },
        { from: 'look', to: 'retry', bad: true },
        { from: 'load', to: 'retry', bad: true },
        { from: 'retry', to: 'split', bad: true },
      ],
    },
  },
  {
    title: 'Data access for AI',
    role: 'Giving AI the right data, safely',
    summary: 'Contribute to tools built on the Model Context Protocol (MCP) that let AI assistants answer business questions from live data, with accuracy and security built in.',
    metrics: [
      { value: '42%', label: 'shorter AI instructions' },
      { value: 'Tested code', label: 'does the calculations, not the AI' },
      { value: 'Read-only', label: 'access by design' },
    ],
    results: [
      {
        title: 'Made AI tool instructions 42% smaller',
        text: 'Shortened the instructions that are sent with every question, so the AI has less text to process each time.',
      },
      {
        title: 'Kept calculations out of the AI model',
        text: 'Tested code does the calculation and the AI explains the result, which lowers the risk of wrong numbers.',
      },
      {
        title: 'Simplified how AI finds data',
        text: 'Fewer, more capable tools help the AI choose the right data.',
      },
    ],
    decision: 'Let AI read and explain, never change. Teams get the speed of AI without risk to the data.',
    tools: ['Python', 'MCP', 'SQL', 'PostgreSQL', 'mypy', 'pytest'],
    diagram: {
      nodes: [
        { id: 'q', label: 'Question', x: 16, y: 50 },
        { id: 'ai', label: 'Assistant', x: 42, y: 50 },
        { id: 'tool', label: 'Data tools', x: 66, y: 50 },
        { id: 'sql', label: 'SQL', x: 88, y: 50 },
      ],
      edges: [
        { from: 'q', to: 'ai' },
        { from: 'ai', to: 'tool' },
        { from: 'tool', to: 'sql' },
      ],
    },
  },
  {
    title: 'RAG and LLM engineering',
    role: 'AI answers that people can trust',
    summary: 'Contribute to a live AI assistant that looks up trusted information before it answers, a method called retrieval-augmented generation (RAG). Focus on better answers, safety checks and clear cost control.',
    metrics: [
      { value: '3', label: 'quality stages per answer' },
      { value: 'Per answer', label: 'AI cost tracking' },
      { value: 'Off switch', label: 'for every new AI feature' },
    ],
    results: [
      {
        title: 'Improved what the AI knows before it answers',
        text: 'Better document search and duplicate removal give the AI the right information for each question.',
      },
      {
        title: 'Added guardrails that protect the user',
        text: 'Weak or empty responses are caught and regenerated before anyone sees them.',
      },
      {
        title: 'Made AI cost visible',
        text: 'Accurate cost tracking for each answer shows the team what AI usage really costs.',
      },
    ],
    decision: 'Release every new AI feature with an off switch. Improvements reach users when they are proven.',
    tools: ['Python', 'RAG', 'LangGraph', 'Amazon Bedrock', 'Prompt caching', 'Guardrails', 'pytest'],
    diagram: {
      nodes: [
        { id: 'q', label: 'Question', x: 14, y: 32 },
        { id: 'search', label: 'Search', x: 38, y: 32 },
        { id: 'write', label: 'Write', x: 61, y: 32 },
        { id: 'check', label: 'Check', x: 84, y: 32 },
        { id: 'again', label: 'Try again', x: 72, y: 78, bad: true },
      ],
      edges: [
        { from: 'q', to: 'search' },
        { from: 'search', to: 'write' },
        { from: 'write', to: 'check' },
        { from: 'check', to: 'again', bad: true },
        { from: 'again', to: 'write', bad: true },
      ],
    },
  },
];

// Personal contribution figures, rounded. No company figures.
export const highlights = [
  { value: '97%', label: 'less repeated database reading', note: 'Redesigned one key process to read the data once and reuse it, which keeps the system fast.' },
  { value: 'Hourly', label: 'fresh data for decisions', note: 'Live marketing activity turned into clean data that teams can use right away.' },
  { value: '1,200+', label: 'automated checks', note: 'Automated tests are designed to find problems before they reach the people who use the data.' },
  { value: '42%', label: 'shorter instructions sent to AI', note: 'AI gets the same business data with less text to process, which helps control cost.' },
];

// Target roles. Keywords match the terms in public job posts.
export const strengths = [
  {
    role: 'Data Engineer',
    promise: 'The right data, ready on time',
    definition: 'A data engineer builds the systems that move data from where it is created to where people need it.',
    text: 'Build pipelines that collect, check and deliver data automatically, both live and on a schedule, with recovery from failures and steady performance as data grows.',
    value: '80%',
    label: 'fewer database connections, with the same amount of work done',
    keywords: ['Python', 'SQL', 'ETL and ELT', 'Data pipelines', 'Near real-time streaming', 'Batch processing', 'Orchestration', 'Dagster', 'AWS Lambda', 'Data quality', 'CI/CD', 'Monitoring'],
    href: '#work-near-real-time-data-streaming',
  },
  {
    role: 'Data Analyst',
    promise: 'Clear answers that leaders can act on',
    definition: 'A data analyst studies data to explain what is happening in a business, why, and what to do next.',
    text: 'Turn business questions into trusted KPIs, Power BI dashboards and automated alerts, then explain what the numbers mean and what to do next.',
    value: '200+',
    label: 'data models (dbt) created or improved, so teams work from the same numbers',
    keywords: ['Power BI', 'DAX', 'SQL', 'Excel', 'KPI design', 'Dashboards', 'Business intelligence', 'Analytics engineering', 'Root cause analysis', 'Hypothesis testing', 'Data storytelling', 'Stakeholder management'],
    href: '#work-analytics-and-power-bi',
  },
  {
    role: 'Data Architect',
    promise: 'Platforms designed for growth',
    definition: 'A data architect plans how data is stored, connected and protected, so the whole system works well for years.',
    text: 'Design cloud data platforms and warehouse models that stay fast, secure and cost-efficient, and document the reasoning behind every major decision.',
    value: '10',
    label: 'live data pipelines running on one reusable platform',
    keywords: ['System design', 'Data modelling', 'Data warehousing', 'Dimensional modelling', 'BigQuery', 'dbt', 'AWS', 'Serverless', 'Event-driven architecture', 'Infrastructure as code', 'Scalability', 'Cost optimisation'],
    href: '#work-serverless-data-platform',
  },
  {
    role: 'AI Data Engineer',
    promise: 'AI powered by data it can trust',
    definition: 'An AI data engineer prepares company data so that AI tools can use it safely and give correct answers.',
    text: 'Connect AI assistants to live business data with accuracy, security and cost control built in. Well versed in modern AI platforms, which speeds up delivery.',
    value: '42%',
    label: 'shorter instructions sent to AI, for the same business data',
    keywords: ['Generative AI', 'LLM', 'RAG', 'MCP', 'AI agents', 'LangGraph', 'Amazon Bedrock', 'Claude Code', 'Prompt caching', 'Guardrails', 'Context engineering', 'AI cost control'],
    href: '#work-data-access-for-ai',
  },
];

export const aiWorkflow: { steps: { title: string; text: string }[]; diagram: Diagram } = {
  steps: [
    { title: 'Design before code', text: 'Define the goal, architecture and success criteria first. Document key decisions with their reasons.' },
    { title: 'Give AI the right context', text: 'Write clear project rules that teach AI tools how the data works, what it may cost and which standards to follow.' },
    { title: 'Deliver in parallel', text: 'Separate tasks run at the same time without affecting each other, which shortens the path from idea to release.' },
    { title: 'Verify automatically', text: 'Automatic tests confirm that the results match the original data.' },
    { title: 'Review and release', text: 'Every change gets an engineering review before production, for speed without loss of quality.' },
  ],
  diagram: {
    nodes: [
      { id: 'plan', label: 'Plan', x: 11, y: 46 },
      { id: 'a', label: 'Task A', x: 34, y: 14 },
      { id: 'b', label: 'Task B', x: 34, y: 46 },
      { id: 'c', label: 'Task C', x: 34, y: 78 },
      { id: 'check', label: 'Tests', x: 59, y: 46 },
      { id: 'review', label: 'Review', x: 84, y: 46 },
      { id: 'ship', label: 'Release', x: 84, y: 14 },
      { id: 'fix', label: 'Fix', x: 59, y: 86, bad: true },
    ],
    edges: [
      { from: 'plan', to: 'a' },
      { from: 'plan', to: 'b' },
      { from: 'plan', to: 'c' },
      { from: 'a', to: 'check' },
      { from: 'b', to: 'check' },
      { from: 'c', to: 'check' },
      { from: 'check', to: 'review' },
      { from: 'review', to: 'ship' },
      { from: 'check', to: 'fix', bad: true },
      { from: 'fix', to: 'c', bad: true },
    ],
  },
};

export const experienceData = [
  {
    company: 'eComSuite',
    role: 'Data Engineer 1',
    duration: 'Dec 2025 to present',
    description: 'Build and scale the data foundation of a SaaS analytics platform for Amazon sellers, with work across the data stack: architecture, near real-time ingestion, data modelling, analytics, dashboards and production AI.',
    highlights: [
      { title: 'Near real-time data engineering', text: 'Build and run AWS pipelines that turn live marketing data into clean data, ready to use.' },
      { title: 'Scalable data modelling', text: 'Built and improved dbt models in BigQuery, so marketing, sales and inventory teams share the same numbers.' },
      { title: 'Platform architecture', text: 'Architected a serverless data platform where new pipelines start from simple settings. The platform is in daily production use.' },
      { title: 'Performance optimisation', text: 'Redesigned key processes to cut repeated full database reads by 97% and database connections by 80%.' },
      { title: 'Data quality and reliability', text: 'Created automated tests across the platform, with monitoring, alerts and automatic recovery for critical pipelines.' },
      { title: 'Business intelligence', text: 'Deliver KPIs, Power BI dashboards and automatic alerts that help teams decide faster.' },
      { title: 'Production AI', text: 'Contribute to RAG and MCP tools that connect AI to trusted business data, with accuracy checks and cost tracking.' },
      { title: 'DevOps and automation', text: 'Automate testing and releases with CI/CD and infrastructure as code, so releases are consistent and lower risk.' },
      { title: 'Ownership and collaboration', text: 'Take work from first request to live release, together with product, engineering and business teams.' },
    ],
    work: ecomsuiteWork,
    teamWork: {
      title: 'Cross-functional AI work',
      text: 'Worked with a cross-functional team to plan and deploy AI agents, with human approval for important actions.',
    },
  },
  {
    company: 'Webyfy IoT Pvt. Ltd.',
    role: 'Frontend Developer',
    duration: 'Oct 2024 to Apr 2025',
    description: 'Developed responsive, data-driven web interfaces that made complex information easy to understand and use.',
    highlights: [
      { title: 'API integration', text: 'Connected front-end applications to APIs and handled complex data structures.' },
      { title: 'Reusable components', text: 'Built scalable UI components for clear, consistent user experiences.' },
    ],
    work: [] as WorkChapter[],
    teamWork: undefined,
  },
];

export const skillsData = [
  { category: 'Languages', atWork: ['Python', 'SQL'], inProjects: ['T-SQL', 'TypeScript', 'JavaScript', 'React', 'Next.js'] },
  { category: 'Warehousing and modelling', atWork: ['BigQuery (Google Cloud)', 'dbt', 'Dimensional modelling', 'Incremental models', 'Partitioning'], inProjects: ['Apache Spark (PySpark)', 'Databricks', 'Azure Synapse', 'Medallion architecture'] },
  { category: 'Pipelines and orchestration', atWork: ['Dagster', 'Event-driven architecture', 'Batch ETL', 'DuckDB', 'Parquet'], inProjects: ['Azure Data Factory'] },
  { category: 'Cloud and serverless', atWork: ['AWS Lambda', 'SQS', 'S3', 'EventBridge', 'Secrets Manager', 'AWS SAM', 'Infrastructure as code'], inProjects: ['Azure Data Lake'] },
  { category: 'Databases', atWork: ['PostgreSQL'], inProjects: ['SQL Server', 'MySQL', 'MongoDB', 'SQLite'] },
  { category: 'Data quality and CI/CD', atWork: ['pytest', 'dbt tests', 'GitHub Actions', 'Git', 'Monitoring and alerting'], inProjects: ['Hypothesis testing', 'Statsmodels'] },
  { category: 'AI and LLM platforms', atWork: ['RAG', 'MCP', 'LangGraph', 'Amazon Bedrock', 'Claude Code'], inProjects: ['Gemini', 'Genkit'] },
  { category: 'BI and machine learning', atWork: ['Power BI', 'KPI design'], inProjects: ['DAX', 'Tableau', 'Looker Studio', 'Excel', 'Pandas', 'Scikit-learn', 'XGBoost', 'PyCaret', 'FastAPI'] },
];

const olistDiagram: Diagram = {
  nodes: [
    { id: 'files', label: 'Files', x: 13, y: 22 },
    { id: 'mysql', label: 'MySQL', x: 13, y: 50 },
    { id: 'mongo', label: 'MongoDB', x: 13, y: 78 },
    { id: 'bronze', label: 'Bronze', x: 37, y: 50 },
    { id: 'silver', label: 'Silver', x: 57, y: 50 },
    { id: 'gold', label: 'Gold', x: 75, y: 50 },
    { id: 'bi', label: 'Power BI', x: 90, y: 22 },
  ],
  edges: [
    { from: 'files', to: 'bronze' },
    { from: 'mysql', to: 'bronze' },
    { from: 'mongo', to: 'silver' },
    { from: 'bronze', to: 'silver' },
    { from: 'silver', to: 'gold' },
    { from: 'gold', to: 'bi' },
  ],
};

const warehouseDiagram: Diagram = {
  nodes: [
    { id: 'crm', label: 'CRM files', x: 15, y: 28 },
    { id: 'erp', label: 'ERP files', x: 15, y: 72 },
    { id: 'load', label: 'Load procedure', x: 49, y: 50 },
    { id: 'bronze', label: 'SQL Server', x: 84, y: 50 },
  ],
  edges: [
    { from: 'crm', to: 'load' },
    { from: 'erp', to: 'load' },
    { from: 'load', to: 'bronze' },
  ],
};

export const projectsData = [
  {
    title: 'Azure E-Commerce Data Platform',
    metric: '3 data sources joined in one dashboard',
    summary: 'A complete Azure data platform for online shop data. It collects files and database records, cleans them in clear stages with PySpark and shows the KPIs in Power BI.',
    tags: ['Azure', 'PySpark', 'Power BI', 'ADF', 'Databricks', 'Synapse'],
    diagram: olistDiagram,
    githubUrl: 'https://github.com/Steffin12-git/Brazilian-E-Commerce-project',
    language: 'Azure',
    detailedDescription: `
### Project Overview
An end-to-end cloud data platform built on the Brazilian E-Commerce Public Dataset by Olist. It uses the Medallion Architecture (Bronze → Silver → Gold). Azure Data Factory loads files from GitHub and data from MySQL, Databricks cleans the data and joins a MongoDB dataset, Synapse Analytics prepares the business tables, and Power BI shows the results.

### Technologies & Tools Used
- **Cloud Platform:** Microsoft Azure
- **Storage:** Azure Data Lake Storage Gen2
- **Orchestration:** Azure Data Factory (ADF)
- **Processing:** Azure Databricks with Apache Spark (PySpark)
- **Data Warehouse:** Azure Synapse Analytics (Serverless SQL Pool)
- **Visualization:** Power BI
- **Databases:** MySQL & MongoDB
- **Version Control:** GitHub

### Medallion Architecture
- **Bronze Layer:** Raw data ingestion from sources into ADLS.
- **Silver Layer:** Cleaned, transformed, and enriched data from Databricks, stored in Parquet format.
- **Gold Layer:** Aggregated, business-ready tables and views created in Synapse for reporting.

### Data Pipeline Flow
1. **Data Ingestion (ADF):** Reads a file list from GitHub, then copies the CSV files and the MySQL data into the Bronze layer of ADLS.
2. **Data Transformation (Databricks):** PySpark notebooks connect to ADLS, perform data cleaning, join multiple datasets (including enrichment from MongoDB), and write the final clean data to the Silver layer.
3. **Data Modeling (Synapse Analytics):** A Serverless SQL Pool queries the Silver layer, creates views and aggregated tables, and saves the final business-ready data into the Gold layer.
4. **Visualization (Power BI):** Connects to the Synapse Serverless SQL Endpoint to load data from the Gold layer, creating dashboards for KPIs on sales, delivery, payments, and customer satisfaction.

### What Was Built
- A three-layer (Bronze, Silver, Gold) data platform on Azure.
- Dynamic data ingestion pipelines in Azure Data Factory.
- Secure sign-in between Azure services with Managed Identity.
- Data cleaning and joins with PySpark in Databricks.
- A serverless SQL warehouse in Synapse Analytics, connected to Power BI.
`
  },
  {
    title: 'Hospitality Revenue Analytics',
    metric: '62% of revenue comes from luxury hotels',
    summary: 'Power BI and SQL analysis of occupancy, room rates and revenue, with clear pricing and cancellation recommendations.',
    tags: ['Power BI', 'SQL', 'Excel'],
    thumbnail: '/images/projects/atliq-grands-dashboard.webp',
    githubUrl: 'https://github.com/Steffin12-git/hospitality-revenue-analysis',
    language: 'Power BI',
    dashboardImage: '/images/projects/atliq-grands-dashboard.webp',
    detailedDescription: `
### Problem Statement
AtliQ Grands, a fictional hotel chain used as a practice case, faced declining revenue and market share due to increased competition and inefficient decision-making. They needed a business intelligence solution to guide their strategy.

### Role & Tasks
Work completed:
- **Develop Key Metrics:** Established critical KPIs like ADR, RevPAR, Occupancy %, and Realisation %.
- **Build a Power BI Dashboard:** Created a dashboard to track performance against the project requirements.
- **Derive Actionable Insights:** Analyzed the data to find opportunities for revenue growth and operational improvement.

### Key Insights & Recommendations
- **Insight 1: Static Pricing:** Noticed that pricing was the same for weekdays and weekends.
  - **Action:** Recommended implementing a **dynamic pricing** strategy to increase revenue during high-demand weekend periods.

- **Insight 2: Cancellations Are Similar on Every Platform:** About 25% of bookings are cancelled, with little difference between platforms.
  - **Action:** Suggested one review of the cancellation policy for all booking channels, not action against a single platform.

- **Insight 3: Top Performing Cities:** Mumbai had the highest revenue and revenue per available room (RevPAR). Delhi had the highest occupancy.
  - **Action:** Advised using Mumbai for pricing and Delhi for occupancy as **benchmarks** for the other cities.

- **Insight 4: Revenue by Segment:** Luxury hotels generated 62% of revenue and make up 16 of the 25 properties, so revenue is in line with the number of hotels.
  - **Action:** Proposed testing **upselling offers** and package deals that encourage guests to choose higher room categories.
`
  },
  {
    title: 'EV Market Entry Strategy',
    metric: 'Sales forecast to 2030',
    summary: 'Market, competitor and state-level analysis of electric vehicle sales, turned into three launch recommendations.',
    tags: ['Power BI', 'Excel', 'DAX'],
    thumbnail: '/images/projects/ev-market-dashboard-3.webp',
    githubUrl: 'https://github.com/Steffin12-git/Automotive_project',
    language: 'Power BI',
    dashboardImage: [
        '/images/projects/ev-market-dashboard-1.webp',
        '/images/projects/ev-market-dashboard-2.webp',
        '/images/projects/ev-market-dashboard-3.webp'
    ],
    detailedDescription: `
### Problem Statement
AtliQ Motors, a fictional US car maker used as a practice case, is planning to launch its best-selling electric and hybrid vehicles in India. The task is to analyze the existing EV/Hybrid market in India, answer key research questions, and present the findings in a dashboard to support the company\'s expansion.

### Key Metrics & DAX Measures
- **Penetration Rate:** Calculated the proportion of electric vehicles sold relative to total vehicle sales.
- **CAGR (Compound Annual Growth Rate):** Computed the yearly growth rate in EV and total vehicle sales.
- **Top N/Bottom N Ranking:** Used RANKX and dynamic slicers to filter states or makers based on performance.
- **Forecasting:** Projected future sales for 2030 using CAGR assumptions.

### Primary Research Findings
- Identified top/bottom manufacturers and states by EV penetration using dynamic filters.
- Analyzed quarterly sales trends for the top 5 makers.
- Compared Delhi vs. Karnataka EV sales and penetration rates.
- Calculated CAGR for top manufacturers and states to identify high-growth areas.
- Uncovered seasonal sales trends for strategic planning.

### Secondary Research Insights & Recommendations
- **Customer Preferences:** Key drivers are cost savings, environmental impact, and smart features.
- **Government Incentives:** Higher incentives for 4-wheelers (FAME-II) than for 2-wheelers.
- **Infrastructure Correlation:** States with better charging infrastructure (Delhi, Karnataka) show higher EV penetration.
- **Ideal Manufacturing State:** Recommended **Tamil Nadu** due to its favorable policies, infrastructure, and skilled labor.

### Top 3 Strategic Recommendations
1. **Launch Strategy:** Use a dual EV/Hybrid launch model to reach more of the market.
2. **Manufacturing & Infrastructure:** Establish a manufacturing unit in Tamil Nadu and build out charging infrastructure in target markets.
3. **Product & Support:** Deliver high-quality vehicles with robust after-sales service and customer support.
`
  },
  {
    title: 'Bank Marketing Lead Scoring',
    metric: 'Built on 45,000+ customer records',
    summary: 'A machine learning model that shows which customers are most likely to say yes, so a bank can call them first. Supported by statistical tests and ready to use through an API.',
    tags: ['Python', 'XGBoost', 'Power BI', 'FastAPI', 'Statistics'],
    thumbnail: '/images/projects/bank-marketing-features.webp',
    githubUrl: 'https://github.com/Steffin12-git/Marketing-Campaign-Optimization',
    language: 'Python',
    dashboardImage: '/images/projects/bank-marketing-features.webp',
    detailedDescription: `
### Business Problem
The bank invests heavily in outbound calling campaigns, but conversion rates remain low (~12%). They struggle with inefficient targeting, a lack of customer prioritization, high agent workload, and no deployable predictive system.

### Phase 1 — Data Understanding & Profiling
**Key Insights:** The \`duration\` feature was removed to prevent data leakage. The \`balance\` feature was heavily right-skewed and transformed using a log function. Highly correlated features (\`pdays\`, \`poutcome\`, \`previous\`) were engineered into a single \`was_contacted_before\` feature.

### Phase 2 — Statistical Testing (Business-Driven)
- **Contact Type Comparison:** Customers contacted by mobile phone converted at 14.9%, against 13.4% by telephone (p = 0.015). This is existing data, so it shows a link and not a cause.
- **Chi-Square (Education):** Education level strongly influences subscription (p ≈ 1.63e-51), with Tertiary > Secondary > Primary.
- **t-Test (Balance):** Subscribers maintain ~35% higher account balances (p < 0.001), indicating financial capacity is a key driver.
- **ANOVA (Job Type & Call Duration):** Retired and unemployed groups engage longer, suggesting tailored call scripts for different segments.

### Phase 3 — Predictive Modeling
**Champion Model:** An XGBoost classifier (without the \`duration\` feature) was selected.
- **AUC:** 0.807 (Validation), 0.805 (Test)
- **Why AUC:** Only about 12% of customers subscribe, so simple accuracy would be misleading.
- **Top Predictors:** Previous campaign success, log-transformed balance, contact type, education, and housing loan status.

### Phase 4 — Power BI Dashboard
A multi-page dashboard was created to visualize:
- **Campaign Overview:** Customer profiles, reach, conversions, and seasonality.
- **Key Drivers:** Visual representations of all statistical test results.
- **Predictive Insights:** Probability distributions, segment opportunity matrices, and key driver charts.

### Phase 5 — FastAPI Deployment
An API was built to serve the model for real-time predictions.
- **/predict:** Scores a single customer via JSON input.
- **/predict_batch:** Scores a batch of customers from a CSV file.
- **Integration-Ready:** Designed for seamless use with Power BI, CRMs, or other internal tools.
`
  },
  {
    title: 'COVID-19 Data Pipeline and Dashboard',
    metric: 'Scheduled daily ETL from a public API',
    summary: 'A Python ETL pipeline built to collect public health data on a daily schedule, store its history and feed a global Power BI dashboard.',
    tags: ['Python', 'SQLite', 'Power BI'],
    thumbnail: '/images/projects/covid-pipeline-dashboard.webp',
    githubUrl: 'https://github.com/Steffin12-git/Live-Covid19-Project',
    language: 'Python',
    dashboardImage: '/images/projects/covid-pipeline-dashboard.webp',
    detailedDescription: `
### Project Overview
This project provides an automated daily COVID-19 tracking system. It uses public health data APIs and automates the full ETL workflow—from extraction to visualization—offering an interactive Power BI dashboard for global monitoring.

### Tech Stack & Automation
- **ETL:** Python, Pandas, SQLite
- **Visualization:** Microsoft Power BI
- **Automation:** Windows Task Scheduler with a .bat script to run the Python ETL job daily.

### Key Features
- **Automated Data Pipeline:** Fetches the latest global COVID-19 data from the disease.sh API every day.
- **Data Logging:** Stores historical data in an SQLite database to track trends over time.
- **Interactive Dashboard:** Visualizes key metrics such as cases, deaths, recoveries, and active cases by country.
- **Global Monitoring:** A world map provides a clear geographical overview of the pandemic\'s impact.
`
  },
  {
    title: 'SQL Server Data Warehouse',
    metric: '116,000+ records from 2 business systems',
    summary: 'The raw data layer of a sales data warehouse. One SQL procedure loads customer, product and sales files from two systems into SQL Server, times every step and reports errors.',
    tags: ['SQL Server', 'T-SQL', 'ETL', 'Data warehousing'],
    diagram: warehouseDiagram,
    githubUrl: 'https://github.com/Steffin12-git/SQL-Data-warehouse-project',
    language: 'SQL',
    detailedDescription: `
### Project Overview
A data warehouse project in SQL Server that brings sales data from a CRM system and an ERP system into one place. It uses the Medallion Architecture, where data moves through three layers: raw (Bronze), cleaned (Silver) and ready for reports (Gold).

### What Is Built
- **Database setup:** One script creates the database and a separate schema for each layer.
- **Raw data layer:** Six tables hold customer, product, sales, location and category data exactly as received.
- **Load procedure:** One stored procedure reloads all six tables, records the time each load takes and reports errors.
- **Documentation:** Architecture and data flow diagrams, plus the project requirements.

### Planned Next
- **Cleaned layer:** Fix data quality problems and use the same formats everywhere.
- **Reporting layer:** A star schema for customer, product and sales analysis.

### Tools Used
- SQL Server, T-SQL, draw.io and GitHub
`
  },
  {
    title: 'Employee Churn Prediction',
    metric: 'Churn risk model on 15,000 HR records',
    summary: 'A machine learning model that finds employees who may leave, with a dashboard that shows the risk by department.',
    tags: ['BigQuery', 'PyCaret', 'Looker Studio'],
    thumbnail: '/images/projects/employee-churn-dashboard.webp',
    githubUrl: 'https://github.com/Steffin12-git/Employee-Churn-Analysis',
    language: 'BigQuery',
    dashboardImage: '/images/projects/employee-churn-dashboard.webp',
    detailedDescription: `
### Problem Statement
High employee turnover leads to significant business challenges, including increased hiring costs, productivity loss, and lowered morale. This project\'s goal was to build a predictive model that proactively identifies employees at risk of leaving and provides actionable insights for retention strategies.

### Tech Stack & Workflow
- **Data Storage & Querying:** Google BigQuery
- **Modeling & Processing:** Python on Google Colab with PyCaret for AutoML.
- **Visualization:** Google Looker Studio for the final dashboard.
The workflow involved collecting and cleaning HR data in BigQuery, training multiple models using PyCaret\'s AutoML, selecting the best-performing model, and visualizing the predictions in a Looker Studio dashboard for HR teams.

### Model Performance & Selection
A **Random Forest Classifier** was chosen as the final model due to its superior performance.
- **Accuracy:** 98%
- **Precision:** 0.99
- **Recall:** 0.95
- **F1-Score:** 0.97
It gave the best balance of precision and recall among the models compared (AUC ≈ 0.99). The public dataset contains repeated records, so these scores may be optimistic. The next step is to remove the repeats and test again.

### Key Insights & Recommendations
- **Key Churn Drivers:** Job satisfaction, tenure, number of projects, and average monthly hours were the most predictive features for employee churn.
- **Proactive Retention:** The model flagged 7 high-risk employees as candidates for targeted "stay interviews."
- **Department Focus:** Of the 7 employees flagged, 2 were in **technical** and 2 in **management**. Support, sales and IT had 1 each.
- **Strategic Actions:** Recommendations included implementing employee recognition programs, creating clear career development paths, and offering retention incentives to at-risk employees.
`
  },
];

export type Project = (typeof projectsData)[number] & {
  thumbnail?: string;
  diagram?: Diagram;
  dashboardImage?: string | string[];
};

export const educationData = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'MACFAST College\nMG University',
    duration: 'Sep 2024',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Catholicate College\nMG University',
    duration: 'June 2022',
  },
];

export const certificationsData = [
    {
    title: 'Google Advanced Data Analytics',
    issuer: 'Google, on Coursera',
    date: '',
    credentialId: 'dd965140d7ce614f94db6602cbe936cf',
    link: 'https://coursera.org/share/dd965140d7ce614f94db6602cbe936cf',
    subCourses: [
      { title: 'Foundations of Data Science by Google', credentialId: '74A181Q36TFM', link: 'https://www.coursera.org/account/accomplishments/verify/74A181Q36TFM' },
      { title: 'Get Started with Python by Google', credentialId: 'RXQKAZHPG167', link: 'https://www.coursera.org/account/accomplishments/verify/RXQKAZHPG167' },
      { title: 'Go Beyond the Numbers: Translate Data into Insights', credentialId: 'D7D6E2PK7YJF', link: 'https://www.coursera.org/account/accomplishments/verify/D7D6E2PK7YJF' },
      { title: 'The Power of Statistics', credentialId: '', link: 'https://coursera.org/share/2714b2563d7ab4d1059e66e3a4623ef0' },
      { title: 'Regression Analysis: Simplify Complex Data Relationships', credentialId: '', link: 'https://coursera.org/share/0a78c617f413c83d4f3d8f380bdea313' },
      { title: 'The Nuts and Bolts of Machine Learning', credentialId: '', link: 'https://coursera.org/share/dd166fd02392a9e0ec6e5939efc3fa30' },
      { title: 'Google Advanced Data Analytics Capstone', credentialId: '', link: 'https://coursera.org/share/fc1af344bb9bdb16ce239ffad5e654df'},
    ]
  },
  {
    title: 'Data Visualization: Storytelling',
    issuer: 'LinkedIn Learning',
    date: '',
    credentialId: '4d359ab5c27883832a425b809216472c29e5b4be6074fa93db9b6388907612cc',
    link: 'https://www.linkedin.com/learning/certificates/4d359ab5c27883832a425b809216472c29e5b4be6074fa93db9b6388907612cc?trk=share_certificate',
    subCourses: []
  },
  {
    title: 'Data Science Foundations',
    issuer: 'Cisco Networking Academy',
    date: '',
    credentialId: '',
    link: 'https://www.credly.com/badges/5c310977-2322-4a27-a7ea-cd439edf6375/public_url',
    subCourses: []
  },
  {
    title: 'Tata – GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    date: '',
    credentialId: 'NuHRWm9P9qb79BuPH',
    link: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_Gh9rGJRanLRb9Tir8_1752503272153_completion_certificate.pdf',
    subCourses: []
  }
];
