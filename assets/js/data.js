/*
 * All portfolio content lives here. Edit this file to update the site;
 * every section (and the SQL playground) is rendered from it.
 */
window.PORTFOLIO = {
  name: "Vishnu Madhav Machineni",
  firstName: "Vishnu",
  title: "Data Engineering Enthusiast",
  location: "Trier, Germany",
  email: "vishnumachineni03@gmail.com",
  links: {
    github: "https://github.com/VISHNUMAC03",
    linkedin: "https://www.linkedin.com/in/vishnu-madhav-16ab6a1a2/"
  },
  availability: "Actively looking for full-time roles in data engineering",
  roles: [
    "Data Engineering Enthusiast",
    "ETL / ELT pipeline builder",
    "Big Data explorer",
    "Cloud data wrangler",
    "SQL optimiser"
  ],
  summary:
    "I'm a data engineering enthusiast who builds reliable data pipelines that turn raw, messy data into clean, analytics-ready tables. " +
    "With a B.Tech in Computer Science (Big Data), industry experience automating data workflows, APIs and SQL, " +
    "and an ongoing M.Sc. in Data Science at Universität Trier, I care about pipelines that are tested, observable and easy to trust.",

  stats: [
    { value: 10, suffix: "K+", label: "records automated per day" },
    { value: 5, suffix: "K+", label: "users served by my dashboards" },
    { value: 27, suffix: "", label: "months of industry experience" },
    { value: 6, suffix: "", label: "end-to-end data projects" }
  ],

  pipeline: [
    {
      id: "ingest", label: "Ingest", icon: "⇣",
      text: "Pull data from files, databases and REST APIs into a raw zone, untouched and versioned by run, so every load can be replayed.",
      tools: ["Python", "REST APIs", "Azure Data Factory", "AWS Glue"],
      example: "Sales platform: CSV exports plus a live exchange-rate API, landed per run in data/raw/<source>/<run_id>/."
    },
    {
      id: "store", label: "Store", icon: "▤",
      text: "Organise a data lake into raw, clean and curated zones on object storage, using columnar formats where it pays off.",
      tools: ["Amazon S3", "ADLS Gen2", "Parquet"],
      example: "Uber analytics: region-level trip data stored in S3 and catalogued for querying."
    },
    {
      id: "transform", label: "Transform", icon: "⚙",
      text: "Clean, cast, deduplicate and enrich data with pandas, Spark or SQL. Bad rows are quarantined with a reason, never silently dropped.",
      tools: ["pandas", "PySpark", "SQL", "AWS Glue"],
      example: "Sales platform: validation rules for types, duplicates, impossible dates and referential integrity, with rejected rows logged."
    },
    {
      id: "model", label: "Model", icon: "◇",
      text: "Model data into star schemas and reporting tables that analysts can query without reading pipeline code.",
      tools: ["Dimensional modelling", "SQL", "Star schemas"],
      example: "Sales platform: fct_sales with customer, product and date dimensions across staging, marts and reporting layers."
    },
    {
      id: "validate", label: "Validate", icon: "✓",
      text: "Automated data-quality checks run after every build. If a check fails, the run fails, before anyone sees a wrong number.",
      tools: ["SQL tests", "pytest", "Great Expectations"],
      example: "Sales platform: nine SQL tests for uniqueness, nulls, amounts, integrity, future dates and reconciliation."
    },
    {
      id: "serve", label: "Serve & Orchestrate", icon: "▶",
      text: "Schedule, log and containerise the pipeline, then serve dashboards and queryable tables to the business.",
      tools: ["Docker", "GitHub Actions", "Airflow", "QuickSight"],
      example: "Sales platform: one-command Docker Compose run, CI on every push, and an interactive dashboard."
    }
  ],

  skillCategories: {
    lang: "Languages",
    proc: "Big Data & Processing",
    cloud: "Cloud",
    wh: "Warehousing & Modelling",
    orch: "Orchestration & Streaming",
    ops: "DevOps & Infrastructure",
    dq: "Data Quality & Governance",
    db: "Databases",
    bi: "BI & Visualisation",
    int: "APIs & Integration"
  },
  skillLevels: {
    production: { label: "Used at work", hint: "Used in a professional role" },
    projects: { label: "Used in projects", hint: "Used hands-on in my projects or degree" },
    learning: { label: "Currently learning", hint: "Actively learning and building with it now" }
  },
  skills: [
    { name: "SQL", cat: "lang", level: "production", note: "Optimised queries and database routines to speed up reporting" },
    { name: "Python", cat: "lang", level: "projects", note: "pandas pipelines, orchestration, testing and APIs" },
    { name: "C / C++", cat: "lang", level: "production", note: "Automated workflows processing 10K+ records a day" },
    { name: "JavaScript / React", cat: "lang", level: "production", note: "Responsive dashboards for 5K+ users" },
    { name: "Scala", cat: "lang", level: "learning", note: "For Spark-native development" },

    { name: "Apache Spark / PySpark", cat: "proc", level: "projects", note: "Distributed processing from my Big Data specialisation" },
    { name: "pandas", cat: "proc", level: "projects", note: "Cleaning and validation layer of my sales platform" },
    { name: "Batch & disk-based processing", cat: "proc", level: "projects", note: "Processing data larger than memory" },
    { name: "Hadoop / HDFS", cat: "proc", level: "projects", note: "B.Tech Big Data coursework" },
    { name: "Market-basket analysis", cat: "proc", level: "projects", note: "Apriori, ECLAT and FP-Growth at scale" },

    { name: "Amazon S3", cat: "cloud", level: "projects", note: "Raw zone and data lake storage" },
    { name: "AWS Glue", cat: "cloud", level: "projects", note: "Crawlers and ETL for the Uber analytics project" },
    { name: "Amazon Athena", cat: "cloud", level: "projects", note: "Serverless SQL over S3" },
    { name: "Amazon QuickSight", cat: "cloud", level: "projects", note: "Dashboards for YouTube analytics" },
    { name: "Azure DevOps", cat: "cloud", level: "production", note: "CI, automated testing and deployments at BD" },
    { name: "Azure Data Factory", cat: "cloud", level: "projects", note: "Parameterised, config-driven ingestion pipeline for AdventureWorks" },
    { name: "Azure Data Lake Gen2", cat: "cloud", level: "projects", note: "Raw, clean and final zones of the AdventureWorks pipeline" },
    { name: "Databricks", cat: "cloud", level: "projects", note: "PySpark notebook for the AdventureWorks clean layer" },
    { name: "Azure Synapse Analytics", cat: "cloud", level: "projects", note: "Serverless SQL views and CETAS external tables over the lake" },
    { name: "AWS Lambda", cat: "cloud", level: "learning", note: "Event-driven ingestion" },
    { name: "Amazon Redshift", cat: "cloud", level: "learning", note: "Cloud data warehousing" },
    { name: "Google BigQuery", cat: "cloud", level: "learning", note: "Serverless warehouse" },

    { name: "Dimensional modelling", cat: "wh", level: "projects", note: "Star schema with facts and dimensions" },
    { name: "Data lake zones", cat: "wh", level: "projects", note: "Raw, clean and rejected zones per pipeline run" },
    { name: "Delta Lake / Lakehouse", cat: "wh", level: "learning", note: "ACID tables on the data lake" },
    { name: "Parquet & columnar formats", cat: "wh", level: "projects", note: "Clean and gold layers of the AdventureWorks pipeline" },
    { name: "dbt", cat: "wh", level: "projects", note: "Incremental models with per-model watermarks, checked against full rebuilds" },
    { name: "ClickHouse", cat: "wh", level: "projects", note: "Partitioned, clustered fact table with query_log as the cost ledger" },
    { name: "Warehouse cost optimisation", cat: "wh", level: "projects", note: "Measured four levers that cut bytes scanned per day by 97.7%" },

    { name: "Pipeline orchestration in Python", cat: "orch", level: "projects", note: "One entry point with logging and exit codes" },
    { name: "Config-driven pipelines", cat: "orch", level: "projects", note: "JSON-parameterised Lookup and ForEach ingestion" },
    { name: "Apache Airflow", cat: "orch", level: "learning", note: "DAG scheduling and retries" },
    { name: "Apache Kafka", cat: "orch", level: "projects", note: "Streamed 42M e-commerce events into ClickHouse, at-least-once" },
    { name: "Spark Structured Streaming", cat: "orch", level: "learning", note: "Near-real-time processing" },

    { name: "Git & GitHub", cat: "ops", level: "production", note: "Version control and team collaboration" },
    { name: "CI/CD", cat: "ops", level: "production", note: "Azure DevOps pipelines and GitHub Actions" },
    { name: "Docker & Compose", cat: "ops", level: "projects", note: "One-command, reproducible pipeline runs" },
    { name: "Linux & Bash", cat: "ops", level: "learning", note: "Shell scripting and servers" },

    { name: "Data validation rules", cat: "dq", level: "projects", note: "Schema, types, duplicates and business rules" },
    { name: "SQL data tests", cat: "dq", level: "projects", note: "Tests that return failing rows and fail the run" },
    { name: "pytest", cat: "dq", level: "projects", note: "Unit and end-to-end pipeline tests" },
    { name: "Great Expectations", cat: "dq", level: "learning", note: "Declarative data-quality suites" },
    { name: "Data lineage & cataloguing", cat: "dq", level: "learning", note: "Knowing where every number comes from" },

    { name: "Relational databases", cat: "db", level: "production", note: "Database management and query tuning" },
    { name: "PostgreSQL", cat: "db", level: "learning", note: "Open-source RDBMS" },
    { name: "MongoDB / NoSQL", cat: "db", level: "learning", note: "Document stores" },

    { name: "Data visualisation", cat: "bi", level: "projects", note: "Turning tables into decisions" },
    { name: "Plotly", cat: "bi", level: "projects", note: "Interactive charts" },
    { name: "Power BI", cat: "bi", level: "projects", note: "Interactive AdventureWorks sales dashboard with DAX measures" },
    { name: "Tableau", cat: "bi", level: "projects", note: "Published annotation-quality KPI dashboard on Tableau Public" },
    { name: "Grafana", cat: "bi", level: "projects", note: "Live streaming dashboard and a warehouse cost dashboard" },

    { name: "REST APIs", cat: "int", level: "production", note: "Built and maintained APIs connecting internal systems" },
    { name: "API ingestion", cat: "int", level: "projects", note: "Live exchange rates with an offline fallback" },
    { name: "SAP EWM", cat: "int", level: "learning", note: "Beginner understanding of Extended Warehouse Management" }
  ],

  experience: [
    {
      company: "GroupUP Solutions", role: "Junior Data Engineer", location: "Hyderabad, India",
      start: "Jun 2024", end: "Feb 2026",
      bullets: [
        "Automated data-processing workflows in Python and SQL, handling 10K+ records a day and cutting manual data entry and reconciliation.",
        "Built and maintained responsive websites and dashboards in ReactJS, used by 5K+ people across the organisation.",
        "Developed and maintained RESTful APIs that keep data flowing automatically between internal systems.",
        "Optimised SQL queries and database routines to speed up reporting and data retrieval.",
        "Owned ongoing maintenance: bug fixes, updates and performance monitoring."
      ],
      tags: ["Python", "SQL", "REST APIs", "ReactJS", "Automation"]
    },
    {
      company: "Becton, Dickinson and Company", role: "Software Developer", location: "Chandigarh, India",
      start: "Jun 2023", end: "Nov 2023",
      bullets: [
        "Used Azure DevOps across the software lifecycle: continuous integration, automated testing and streamlined deployments.",
        "Used Git for version control, keeping collaboration smooth and project history clear.",
        "Completed extensive training in core software-development technologies.",
        "Reviewed progress regularly with a mentor to deepen understanding of the stack."
      ],
      tags: ["Azure DevOps", "CI/CD", "Git", "Testing"]
    }
  ],

  education: [
    {
      degree: "Master of Science in Data Science", school: "Universität Trier", location: "Trier, Germany",
      start: "Apr 2026", end: "Present", detail: "EQF level 7"
    },
    {
      degree: "B.Tech in Computer Science Engineering (Big Data)", school: "University of Petroleum and Energy Studies",
      location: "Dehradun, India", start: "Aug 2020", end: "Apr 2024", detail: "EQF level 6 · Big Data specialisation"
    }
  ],

  // The project shown in the "Latest project" section under the hero.
  // Point `project` at another project id to feature something new.
  spotlight: {
    project: "warehouse-costs",
    date: "Nov 2026",
    headline: "640 GB → 15 GB scanned per day",
    pitch: "I built a streaming analytics stack on 42M real e-commerce events, set it up the expensive way on purpose, then fixed one thing at a time and measured every saving from the warehouse's own query log.",
    metrics: [
      { value: "−97.7%", label: "bytes scanned per day" },
      { value: "1.4%", label: "of the data a key dashboard panel now reads" },
      { value: "2.9%", label: "of a full rebuild's bytes for an incremental dbt run" },
      { value: "−62%", label: "modelled Snowflake-style bill" }
    ],
    insight: "Partitioning cut reads by up to 98% and saved $0 under time-based billing. Know how you're billed before you optimise."
  },

  projectFilters: { all: "All", de: "Data Engineering", aws: "AWS", azure: "Azure", analytics: "Analytics" },
  projects: [
    {
      id: "warehouse-costs", featured: true,
      title: "Warehouse Cost, Measured: Kafka → ClickHouse → dbt",
      year: "2026", status: "Complete", cats: ["de", "analytics"],
      summary: "A streaming analytics stack on 42M real e-commerce events, built the expensive way on purpose and then fixed one lever at a time, with every saving measured from the warehouse's own query log.",
      problem: "\"We cut our warehouse bill by X%\" posts rarely show their work. Dashboards refreshing when nobody looks, full table scans and hourly full rebuilds quietly burn money, and nobody can say which fix actually mattered.",
      built: [
        "A Kafka producer that replays a day of the Kaggle REES46 dataset as a live stream, and a consumer that loads micro-batches into ClickHouse at-least-once, keeping partition and offset so duplicates can be audited.",
        "dbt models on ClickHouse: a fact table partitioned by month and clustered by date and event type, plus sessions, products and daily rollups, all incremental with their own watermarks and checked against full rebuilds.",
        "Five Grafana dashboards: a live store view, three BI dashboards and a warehouse cost dashboard built on ClickHouse's query_log.",
        "costlab, a Python toolkit that replays every dashboard query on partitioned and unpartitioned layouts, benchmarks full vs incremental dbt runs and models a Snowflake-style bill (per-second billing, 60 s minimum, auto-suspend).",
        "Real problems fixed on the way: ClickHouse running out of memory on a 9M-session rebuild, and session IDs that recur days apart breaking a naive incremental model."
      ],
      outcome: "Bytes scanned per day fell from 640 GB to 15 GB (−97.7%) and the modelled bill from $206 to $79 a day. The twist: partitioning cut a panel's reads to 1.4% but saved $0 under time-based billing, so the lever that matters depends on how you're billed.",
      flow: ["Kaggle CSV", "Kafka", "ClickHouse", "dbt incremental", "Grafana", "costlab"],
      stack: ["Apache Kafka", "ClickHouse", "dbt", "Grafana", "Python", "Docker Compose", "SQL", "pytest"],
      links: [{ label: "Code on GitHub", url: "https://github.com/VISHNUMAC03/warehouse-cost-optimization" }]
    },
    {
      id: "sales-platform", featured: true,
      title: "Automated Sales Analytics Data Platform",
      year: "2026", status: "Complete", cats: ["de", "analytics"],
      summary: "An end-to-end platform that ingests sales files and a live currency API, validates every row, models a star schema in SQL and serves a dashboard, all in one Docker command.",
      problem: "Real sales exports arrive with duplicates, impossible dates, bad currencies and missing IDs. Reports built on them silently go wrong.",
      built: [
        "Ingestion of CSVs plus the Frankfurter exchange-rate API into a raw zone versioned per run, with optional S3 upload.",
        "A pandas validation layer covering schema, types, duplicates, missing values, business rules and referential integrity. Every rejected row is stored with its reason.",
        "A SQL warehouse with raw, staging, marts, reporting and meta schemas, and a fct_sales star schema with three dimensions.",
        "Nine SQL data-quality tests, including reconciliation of reporting totals to the fact table. Any failure fails the run.",
        "An interactive dashboard, Docker Compose packaging, and GitHub Actions CI with pytest on every push."
      ],
      outcome: "Bad data is caught before it reaches a chart, and anyone can reproduce the whole platform with one command.",
      flow: ["CSV + API", "Raw zone", "Validate", "SQL star schema", "SQL tests", "Dashboard"],
      stack: ["Python", "pandas", "SQL", "Docker", "GitHub Actions", "pytest", "REST API", "S3"],
      links: [{ label: "Code on GitHub", url: "https://github.com/VISHNUMAC03/sales-analytics-platform" }]
    },
    {
      id: "adventureworks", featured: true,
      title: "Azure End-to-End Data Engineering: AdventureWorks",
      year: "2026", status: "Complete", cats: ["de", "azure", "analytics"],
      summary: "An end-to-end Azure pipeline: Data Factory ingests ten AdventureWorks files from GitHub, Databricks cleans them with PySpark, Synapse serverless SQL serves a gold layer, and an interactive Power BI dashboard turns it into insights.",
      problem: "Raw sales files need ingesting, cleaning and modelling before anyone can trust a report on them, and hard-coding one copy activity per file does not scale.",
      built: [
        "A config-driven Data Factory pipeline: a Lookup reads a JSON control file and a ForEach feeds each entry into one parameterised copy activity, landing 10 files in the raw zone of ADLS Gen2.",
        "A PySpark notebook on Azure Databricks that types dates, derives columns and merges 2015–2017 sales into one table, writing Parquet to the clean zone through a Microsoft Entra service principal.",
        "A gold layer in Azure Synapse serverless SQL: OPENROWSET views over the Parquet files and a CETAS external table written back to the lake.",
        "A four-page interactive Power BI dashboard on a star schema, with DAX measures for revenue, profit margin, orders, customers and return rate.",
        "Published the source dataset: 10 related CSV tables with 56K sales order lines (2015–2017), 18K customers, products, returns and territories, documented with an ER diagram."
      ],
      outcome: "New tables are onboarded with one JSON entry, and the dashboard shows $24.9M revenue at a 42% margin, with bikes bringing 95% of it.",
      flow: ["GitHub", "Data Factory", "ADLS raw", "Databricks", "ADLS clean", "Synapse", "Power BI"],
      stack: ["Azure Data Factory", "ADLS Gen2", "Azure Databricks", "PySpark", "Synapse serverless SQL", "Power BI", "DAX", "Microsoft Entra ID"],
      links: [
        { label: "Code on GitHub", url: "https://github.com/VISHNUMAC03/azure-adventureworks-data-engineering" },
        { label: "Power BI dashboard", url: "https://github.com/VISHNUMAC03/azure-adventureworks-data-engineering#4-reporting-interactive-power-bi-dashboard" },
        { label: "Dataset on GitHub", url: "https://github.com/VISHNUMAC03/AWDataset" }
      ]
    },
    {
      id: "annotation-quality", featured: false,
      title: "Annotation Quality Analysis",
      year: "2026", status: "Complete", cats: ["analytics"],
      summary: "Measures the quality of human annotation data the way an AI evaluation team does: inter-rater reliability, golden-set accuracy, vendor drift and label bias, with an interactive Tableau Public dashboard.",
      problem: "Labelled training and evaluation data is only as good as the people who label it, and weak raters, unclear guidelines or a drifting vendor stay hidden in a pile of labels.",
      built: [
        "Cohen's kappa, Fleiss' kappa and Krippendorff's alpha implemented from first principles and verified against scikit-learn and the krippendorff library.",
        "Golden-set accuracy per annotator, vendor and week, plus agreement with the majority label to monitor drift over time.",
        "Bias checks per locale and per annotator, and escalation rules that write plain-language findings when values cross thresholds.",
        "Tidy CSV extracts and a five-sheet Tableau Public dashboard, an HTML quality report, and a pytest suite."
      ],
      outcome: "The analysis flags a weak annotator (69.4% golden accuracy), a hard locale (alpha 0.454) and a vendor whose agreement fell from 89.2% to 83.6%.",
      flow: ["Ratings", "Reliability metrics", "Golden-set QA", "Drift & bias", "Escalation", "Tableau"],
      stack: ["Python", "pandas", "NumPy", "pytest", "Tableau", "Krippendorff's alpha", "Cohen's kappa"],
      links: [
        { label: "Code on GitHub", url: "https://github.com/VISHNUMAC03/annotation-quality-analysis" },
        { label: "Tableau dashboard", url: "https://public.tableau.com/app/profile/vishnu.madhav/viz/AnnotationQualityAnalysis/AnnotationQuality-KPIOverview" }
      ]
    },
    {
      id: "uber", featured: false,
      title: "Uber Data Analytics on AWS",
      year: "2023", status: "Complete", cats: ["de", "aws", "analytics"],
      summary: "Region-level analysis of taxi trip data on AWS to optimise fleet management and support the move to electric vehicles.",
      problem: "Fleet decisions were made without a region-by-region view of demand, routes and vehicle use.",
      built: [
        "Stored trip data in Amazon S3 and catalogued and transformed it with AWS Glue.",
        "Queried the data with Amazon Athena for region-specific analysis.",
        "Designed route-optimisation strategies and analysis supporting the transition to EVs."
      ],
      outcome: "Leaner fleet operations and data-backed input for route efficiency and profitability.",
      flow: ["Trip data", "S3", "Glue", "Athena", "Insights"],
      stack: ["Amazon S3", "AWS Glue", "Amazon Athena", "SQL", "Python"],
      links: [] // PLACEHOLDER (Vishnu): add { label: "Code on GitHub", url: "..." } if this repo is public
    },
    {
      id: "youtube", featured: false,
      title: "YouTube Data Analysis",
      year: "2023", status: "Complete", cats: ["de", "aws", "analytics"],
      summary: "An end-to-end framework for ingesting, processing and visualising YouTube data on AWS.",
      problem: "Raw YouTube statistics are scattered across regions and formats, so content strategy is guesswork.",
      built: [
        "An end-to-end cloud pipeline for data ingestion, processing and visualisation.",
        "Efficient querying with Amazon Athena.",
        "Dashboards in Amazon QuickSight for audience and engagement insights."
      ],
      outcome: "Actionable insights for content strategy, and hands-on experience integrating multiple AWS services.",
      flow: ["YouTube data", "S3", "Processing", "Athena", "QuickSight"],
      stack: ["AWS", "Amazon Athena", "Amazon QuickSight", "S3", "SQL"],
      links: [] // PLACEHOLDER (Vishnu): add a repo or dashboard link if you have one
    },
    {
      id: "basket", featured: false,
      title: "ECLAT vs FP-Growth vs Apriori",
      year: "2022", status: "Complete", cats: ["analytics"],
      summary: "A comparative study of frequent-itemset mining algorithms for stockpile management, using market-basket analysis.",
      problem: "Small and medium businesses rarely use the market-basket analytics that large retailers rely on.",
      built: [
        "Analysed how widely frequent-itemset mining is used across major global enterprises.",
        "Compared ECLAT, Apriori and FP-Growth on execution time and scalability.",
        "Ran training, validation and testing with tuned data loading and optimisation techniques."
      ],
      outcome: "A practical case for bringing these models to SMEs, not just retailers like Amazon and Walmart.",
      flow: ["Transactions", "Itemset mining", "Benchmark", "Recommendations"],
      stack: ["Python", "Apriori", "ECLAT", "FP-Growth", "Data analysis"],
      links: [] // PLACEHOLDER (Vishnu): add a paper, notebook or repo link if you have one
    }
  ],

  awards: [
    { title: "1st prize, Spandan Group Dance Competition", place: "UPES", date: "Feb 2023" },
    { title: "3rd prize, Uurja Inter-school Dance Competition", place: "UPES", date: "Oct 2023" },
    { title: "2nd prize, Spandan Group Dance Competition", place: "UPES", date: "Feb 2024" }
  ],
  leadership: {
    title: "Core Member & Recruitment Head, Lazarus Dance Crew",
    dates: "Oct 2022 – Apr 2024",
    text: "Led recruitment for the university dance crew and performed in competitive group events. The same teamwork, rehearsal discipline and stage nerves carry straight into on-call data work."
  },
  languages: [
    { name: "Telugu", level: "Native", pct: 100 },
    { name: "English", level: "C1 writing · B2", pct: 85 },
    { name: "Hindi", level: "B1–B2", pct: 60 },
    { name: "German", level: "A1 · learning", pct: 20 }
  ],
  lookingFor: [
    "Data Engineer",
    "Big Data Engineer",
    "Analytics Engineer",
    "ETL / Data Pipeline Developer"
  ]
};
