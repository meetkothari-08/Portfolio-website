// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
  name: "Meet Kothari",
  role: "Data · AI · Information Systems",
  location: "College Station, TX",
  email: "meet.kothari@tamu.edu",
  linkedin: "https://www.linkedin.com/in/meet-kothari08",
  github: "https://github.com/meetkothari-08",
  resume: "/MeetKothari-Resume.pdf",
};

export const categories = ["All", "AI / ML", "Data Engineering", "Analytics"];

export const projects = [
  {
    id: "self-healing",
    title: "Self-Healing Data Pipeline",
    tagline: "An AI agent that diagnoses broken pipelines and proposes sandbox-tested fixes",
    year: "2026",
    categories: ["Data Engineering", "AI / ML"],
    glyph: "heal",
    metric: { value: "84/84", label: "injected faults detected and root-caused" },
    summary:
      "Streams live Wikipedia edits through a pipeline guarded by quality checks. When a check fails, an LLM agent investigates like an on-call engineer, finds the root cause and opens a pull request with a fix tested in a sandbox; a person decides whether to merge. A chaos harness breaks the pipeline on purpose and scores every diagnosis against the known answer.",
    highlights: [
      "Built a streaming pipeline: validated events through Redpanda into an append-only Postgres warehouse with idempotent loading, modelled in dbt and orchestrated with Airflow.",
      "Detection on volume, freshness, schema, nulls and bot share plus dbt tests; failures become deduplicated incidents that close by themselves.",
      "LangGraph agent with 12 read-only tools under fixed call, token, cost and time limits. Its database role can only read and there is no merge code.",
      "Across 100 chaos trials: 84/84 faults detected, 0/16 false alarms, 84/84 root causes correct (vs 79 for a rule-based runbook and 38 for the same LLM without tools), and 91% of fixes accepted by the sandbox checks.",
      "Median 50 seconds from detection to a tested fix; a Streamlit dashboard shows pipeline health, agent runs and benchmark results.",
    ],
    stack: ["Python", "Redpanda", "PostgreSQL", "dbt", "Airflow", "LangGraph", "Claude API", "Streamlit", "Docker"],
    links: { code: "https://github.com/meetkothari-08/self-healing-pipeline" },
  },
  {
    id: "sec-delta",
    title: "SEC Filing Change Detection",
    tagline: "Daily pipeline that finds what changed in SEC filings versus each company's prior year",
    year: "2026",
    categories: ["Data Engineering", "AI / ML", "Analytics"],
    glyph: "diff",
    metric: { value: "93.9%", label: "change-type accuracy (controlled-edit benchmark)" },
    summary:
      "A 10-K runs to hundreds of pages and most of it repeats last year. This pipeline ingests SEC EDGAR filings, lines up every risk factor with its counterpart from the prior filing, and serves a ranked feed of what was added, removed or reworded, alongside XBRL financial changes and 8-K events. Inspired by the ‘Lazy Prices’ research on what investors miss in filing changes.",
    highlights: [
      "Built a bronze → silver → gold pipeline (EDGAR → DuckDB → dbt star schema with tests), orchestrated daily in Dagster; every stage is incremental and idempotent.",
      "Aligned 4,138 risk factors across 118 year-over-year pairs with sentence-transformer embeddings, classifying change type at 93.9% accuracy (macro F1 0.94) vs 75.1% for cosine similarity alone.",
      "Extracted the Risk Factors section from 149 of 150 10-Ks, and 96% of stored financials match the numbers printed in the filing; 150 filings parse in 73 seconds.",
      "LLM labels for category and materiality use structured output, Pydantic validation and an evidence check that every quote exists in the source text.",
      "Served through a Streamlit dashboard (daily feed, company view, leaderboard) and a watchlist digest, with Docker and CI.",
    ],
    stack: ["Python", "DuckDB", "dbt", "Dagster", "sentence-transformers", "Pydantic", "Streamlit", "Docker", "GitHub Actions"],
    links: { code: "https://github.com/meetkothari-08/sec-filing-change-detection" },
  },
  {
    id: "gigavolt",
    title: "Gigavolt",
    tagline: "Multi-model data platform and hybrid RAG engine for battery field service",
    year: "2026",
    categories: ["Data Engineering", "AI / ML"],
    glyph: "cluster",
    metric: { value: "46/46", label: "automated DB checks passing" },
    summary:
      "Turns messy ERP extracts, technical PDFs and battery telemetry into a question-answering system for field engineers. Each data type lands in the store built for it, and a local LLM answers with citations checked against the evidence it retrieved.",
    highlights: [
      "Built a Bronze → Silver lakehouse pipeline in SQL: 9,498 raw rows cleaned to 9,296 with 0 orphaned foreign keys; rebuild matches production on 99.993% of cells.",
      "Deployed a 3-node MariaDB Galera cluster on AWS EC2 that kept accepting writes through a node failure; ColumnStore ran analytics 64% faster than InnoDB.",
      "Hybrid RAG over MariaDB, MongoDB and ChromaDB: Recall@5 of 1.0 at ~2 ms, retrieval across all stores in ≈0.05 s, with citation validation.",
      "Audit triggers, an immutable audit log and a PII-masked view keep customer data out of prompts by construction.",
    ],
    stack: ["MariaDB Galera", "ColumnStore", "MongoDB", "ChromaDB", "Ollama", "AWS EC2", "Python", "GitHub Actions"],
    links: { code: "https://github.com/meetkothari-08/Project-Gigavolt" },
  },
  {
    id: "careerrec",
    title: "CareerRec",
    tagline: "AI career recommendation system with learning-to-rank and an LLM advisor",
    year: "2025",
    categories: ["AI / ML"],
    glyph: "rank",
    badge: "IEEE Published",
    metric: { value: "86%", label: "relevance across 100 test profiles (IEEE)" },
    summary:
      "Reads a free-text profile and recommends the best-fitting of 56 career paths, with calibrated match scores, a demand-weighted skill-gap analysis, course suggestions and a personalised LLM report.",
    highlights: [
      "Two-stage ranker: a PyTorch two-tower network and market-demand signals feed a LightGBM LambdaMART model (NDCG@5 0.966, top-1 accuracy 95%).",
      "Grounded recommendations in 1,200 job postings with a 337-skill taxonomy extractor; explanations via TreeSHAP.",
      "FastAPI service at ~10 ms per recommendation, React + TypeScript frontend, QLoRA fine-tuning pipeline for the advisor.",
      "Published at IEEE ICISE 2025; the open-source rebuild reaches 97% relevance@3 on held-out profiles.",
    ],
    stack: ["PyTorch", "LightGBM", "scikit-learn", "FastAPI", "React", "TypeScript", "MLflow", "QLoRA"],
    links: { code: "https://github.com/meetkothari-08/CareerRecommendation", paper: "https://ieeexplore.ieee.org/document/11188226" },
  },
  {
    id: "shelfie",
    title: "Shelfie",
    tagline: "End-to-end book recommender built on 1.15M real-world ratings",
    year: "2026",
    categories: ["AI / ML", "Analytics"],
    glyph: "galaxy",
    metric: { value: "4×", label: "NDCG@10 vs popularity baseline" },
    summary:
      "Takes the messy Book-Crossing dataset from raw CSVs to a usable product: a reproducible cleaning pipeline, five recommendation models behind one interface, leakage-free evaluation and an interactive Streamlit app.",
    highlights: [
      "Repaired corrupted rows and encoding, merged 271k ISBNs into 235k distinct works and filtered 1.15M ratings to 477k reliable interactions.",
      "Implemented five models, including implicit-feedback ALS written from scratch in NumPy/SciPy, compared with 95% confidence intervals.",
      "Discovered 16 genres without labels via t-SNE + k-means on item embeddings; popularity-aware re-ranking raised coverage by 32%.",
      "Shipped explained recs, group picks and a ‘novelty dial’, backed by 75 tests and CI.",
    ],
    stack: ["Python", "pandas", "NumPy", "SciPy", "scikit-learn", "Streamlit", "pytest"],
    links: {},
  },
  {
    id: "fraud",
    title: "Blockchain Fraud Detection",
    tagline: "Graph neural networks with explainable AI for suspicious transactions",
    year: "2025",
    categories: ["AI / ML"],
    glyph: "graph",
    badge: "IEEE Published",
    metric: { value: "89%", label: "F1-score on transaction graph" },
    summary:
      "A graph-based fraud detection framework that identifies suspicious transaction behaviour while making the model's decisions interpretable to analysts.",
    highlights: [
      "Modelled a transaction network with 10,000+ nodes, 12 node features and 8 edge features.",
      "Used GNNExplainer to surface the sub-graphs and features behind each fraud flag.",
      "Reached 84% precision and 89% F1; published at IEEE ICBDS 2025.",
    ],
    stack: ["Graph Neural Networks", "GNNExplainer", "Python"],
    links: { paper: "https://ieeexplore.ieee.org/document/11379815" },
  },
  {
    id: "instagram",
    title: "Instagram Engagement Analysis",
    tagline: "What actually drives engagement across 30,000 posts, in SQL and Power BI",
    year: "2025",
    categories: ["Analytics"],
    glyph: "pareto",
    metric: { value: "30K", label: "posts modelled and analysed" },
    summary:
      "An end-to-end analysis of 30,000 posts from 20 accounts: data validation, a star-schema model in SQL, 14 analysis queries across five business questions and a four-page Power BI dashboard.",
    highlights: [
      "Found that the top 10% of posts generate 34% of engagement, and viral posts convert 3.7× more of the same reach.",
      "Showed format and timing differences sit inside overlapping 95% confidence intervals, avoiding a misleading ‘post at 6 pm’ recommendation.",
      "Window functions, CTEs and weighted engagement rates that match exactly between SQL and DAX.",
    ],
    stack: ["SQL", "PostgreSQL", "DuckDB", "Power BI", "DAX"],
    links: { code: "https://github.com/meetkothari-08/SQL-Project" },
  },
  {
    id: "credit",
    title: "Credit Score Classifier",
    tagline: "Supervised model for automated credit-risk profiling",
    year: "2023",
    categories: ["AI / ML"],
    glyph: "tiers",
    metric: { value: "96%", label: "classification accuracy" },
    summary:
      "Classifies customers into four credit-score tiers so risk profiling is consistent and automated.",
    highlights: [
      "Trained a Random Forest on 8,000+ records across 12 features.",
      "Handled preprocessing, feature analysis and model evaluation end to end.",
    ],
    stack: ["Python", "scikit-learn", "pandas", "Random Forest"],
    links: {},
  },
];

export const experiences = [
  {
    role: "Repository Data Analyst",
    company: "Texas A&M University Libraries",
    period: "Sep 2026 — Present",
    place: "College Station, TX",
    points: [
      "Analyze and validate metadata across 71K+ research papers, dissertations and theses in OAKTrust, auditing 8,000 records to identify 12 types of errors and raising metadata completeness from 85% to 94%.",
      "Develop a two-layer metadata extraction pipeline combining OCR with AI-based verification, processing 20K+ records at 92% accuracy and cutting processing time from 3 minutes to 8 seconds per record.",
    ],
    tags: ["Metadata", "Data Quality", "OCR", "AI Verification"],
  },
  {
    role: "Data Science Intern",
    company: "MindCraft Software",
    period: "Jun 2025 — Nov 2025",
    place: "Mumbai, India",
    points: [
      "Built an end-to-end customer lifetime value model for 20,000+ insurance policies across 18 features, reaching R² of 0.92.",
      "Built a RAG-based retrieval system over 500 insurance policy documents using chunking, embeddings and semantic search, answering 86% of 200 test questions correctly with a 6.3-second average response.",
    ],
    tags: ["ML", "RAG", "LLMs", "Insurance"],
  },
  {
    role: "Technical Consultant Intern",
    company: "CocoonIT Services",
    period: "Jun 2024 — Aug 2024",
    place: "Mumbai, India",
    points: [
      "Translated business requirements from 4 clients into 30+ functional specifications for Microsoft Dynamics 365 Business Central.",
      "Mapped 3 end-to-end ERP processes across sales, purchasing and billing, executing 30+ functional test scenarios that uncovered 20+ gaps and defects.",
      "Recommended process improvements to resolve each issue, aligning system workflows with client operations.",
    ],
    tags: ["ERP", "Dynamics 365", "Process Analysis"],
  },
];

export const publications = [
  {
    venue: "IEEE ICISE 2025",
    title: "Design and Implementation of an AI-Based Career Advisor Using Cognitive Profiling and Skills Analytics",
    note: "Scopus-indexed IEEE proceedings · 86% recommendation relevance across 100 test profiles",
    project: "careerrec",
    link: "https://ieeexplore.ieee.org/document/11188226",
  },
  {
    venue: "IEEE ICBDS 2025",
    title: "Multi-Modal Machine Learning for Blockchain Fraud Detection: Integrating Graph Neural Networks with Explainable AI",
    note: "Hybrid GNN + XAI framework · 84% precision, 89% F1-score",
    project: "fraud",
    link: "https://ieeexplore.ieee.org/document/11379815",
  },
];

export const education = [
  {
    school: "Texas A&M University · Mays Business School",
    degree: "MS, Management Information Systems",
    period: "2026 — 2028",
    detail: "GPA 4.0 / 4.0",
    coursework: "Advanced Database Management · Advanced Systems Design & Analysis · Project Management",
  },
  {
    school: "D.J. Sanghvi College of Engineering",
    degree: "B.Tech, Computer Science & Engineering (Data Science)",
    period: "2022 — 2026",
    detail: "GPA 3.71 / 4.0",
    coursework: "Machine Learning · Data Visualization · Time Series · Statistics · Big Data Analytics",
  },
];

export const leadership = [
  {
    role: "Marketing Head",
    org: "DJS Speedsters",
    period: "Mar 2023 — Sep 2025",
    text: "Led a 15-member marketing team, secured two sponsorships totalling $12,700, and represented the team at FMAE MotoStudent, presenting the Cost Report.",
  },
  {
    role: "Publicity Head",
    org: "Society for Data Science (S4DS)",
    period: "Aug 2023 — May 2025",
    text: "Led publicity for major technical events, including the national-level DataHack hackathon, driving 1,300+ student registrations from across India.",
  },
];

export const skillGroups = [
  { label: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript", "Java", "C", "HTML/CSS"] },
  { label: "Machine Learning & AI", items: ["PyTorch", "scikit-learn", "LightGBM", "RAG", "LLMs", "Graph Neural Nets", "SHAP", "OpenCV"] },
  { label: "Data Engineering", items: ["PostgreSQL", "MariaDB", "MongoDB", "ChromaDB", "DuckDB", "Supabase", "pandas", "NumPy"] },
  { label: "Analytics & BI", items: ["Power BI", "Tableau", "DAX", "Excel", "Statistics"] },
  { label: "Apps & Cloud", items: ["React", "Next.js", "FastAPI", "Streamlit", "AWS", "Docker", "GitHub Actions"] },
  { label: "Business Systems", items: ["Dynamics 365 BC", "Process Mapping", "Requirements", "Project Coordination"] },
];

export const certifications = [
  { name: "AWS Academy Graduate — Cloud Foundations", url: "https://www.credly.com/badges/d320ede9-beca-4aa6-a9ec-1335aae121b8/public_url" },
  { name: "Accenture North America — Data Analytics & Visualization Job Simulation" },
];
