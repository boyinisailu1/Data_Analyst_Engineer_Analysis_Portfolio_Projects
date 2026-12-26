/* Centralized Portfolio Content — Edit this single file to update the site */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.DATA = {
  profile: {
    name: "Sailu Boyini",
    headline: "Data Analyst | SQL, Python, MySQL & Power BI",
    location: "Bengaluru, India",
    phone: "+91 8341180618",
    showPhonePublicly: true, // Set false to hide phone number on public GitHub Pages
    email: "boyinisayilu@gmail.com",
    linkedin: "https://www.linkedin.com/in/boyinisailu/",
    github: "https://github.com/boyinisailu1",
    resumePdf: null,
    heroDescription:
      "Turning raw healthcare, agricultural, and sales datasets into automated ETL workflows, structured SQL analysis, and interactive Power BI dashboards.",
    summary:
      "Data Analyst with hands-on experience in SQL, Python, Pandas, MySQL, and Power BI. Experienced in data cleaning, validation, ETL workflows, data transformation, and KPI reporting through internship experience at Springer Capital and end-to-end analytics projects involving healthcare, agricultural, and sales datasets. Skilled in analyzing structured data, writing SQL queries, and transforming raw data into actionable insights. Eager to contribute to data ingestion, analytics engineering, and scalable data solutions."
  },

  impactMetrics: [
    {
      id: "agri-records",
      label: "Agricultural Records Analyzed",
      targetValue: 102676,
      prefix: "",
      suffix: ""
    },
    {
      id: "hospital-records",
      label: "Hospital Patient Records Cleaned",
      targetValue: 5000,
      prefix: "",
      suffix: "+"
    },
    {
      id: "sales-records",
      label: "Sales Records Analyzed",
      targetValue: 1000,
      prefix: "",
      suffix: "+"
    },
    {
      id: "powerbi-dashboards",
      label: "Interactive Power BI Dashboards",
      targetValue: 3,
      prefix: "",
      suffix: ""
    },
    {
      id: "columns-standardized",
      label: "Patient Data Columns Standardized",
      targetValue: 24,
      prefix: "",
      suffix: ""
    }
  ],

  skills: [
    {
      category: "Data Analysis & Databases",
      items: [
        { name: "SQL", filterKey: "MySQL" },
        { name: "Joins & Aggregations", filterKey: "MySQL" },
        { name: "CTEs", filterKey: "MySQL" },
        { name: "Window Functions", filterKey: "MySQL" },
        { name: "Subqueries", filterKey: "MySQL" },
        { name: "Data Cleaning & Validation", filterKey: null },
        { name: "Exploratory Data Analysis (EDA)", filterKey: "Python" },
        { name: "Excel (Pivot Tables, Lookups, Formulas)", filterKey: "MS Excel" }
      ]
    },
    {
      category: "BI, ETL & Visualization",
      items: [
        { name: "Power BI", filterKey: "Power BI" },
        { name: "DAX", filterKey: "Power BI" },
        { name: "Power Query", filterKey: "Power BI" },
        { name: "ETL Pipelines", filterKey: null },
        { name: "KPI Reporting", filterKey: "Power BI" },
        { name: "Dashboard Design", filterKey: "Power BI" }
      ]
    },
    {
      category: "Programming",
      items: [
        { name: "Python", filterKey: "Python" },
        { name: "Pandas", filterKey: "Python" },
        { name: "NumPy", filterKey: "Python" },
        { name: "Matplotlib", filterKey: "Python" },
        { name: "Seaborn", filterKey: "Python" },
        { name: "API Integration", filterKey: null },
        { name: "OOP", filterKey: null }
      ]
    },
    {
      category: "Gen AI & Tools",
      items: [
        { name: "Git / GitHub", filterKey: null },
        { name: "LLMs", filterKey: null },
        { name: "Prompt Engineering", filterKey: null },
        { name: "n8n Automation", filterKey: null },
        { name: "Microsoft Teams", filterKey: null }
      ]
    }
  ],

  experience: [
    {
      id: "springer-capital",
      role: "Data Analyst Intern",
      company: "Springer Capital",
      companyUrl: "https://springer.capital/",
      period: "Aug 2026 – Nov 2026",
      bullets: [
        "Automated end-to-end ETL workflows using Power Query, MS Excel, and MySQL to clean, standardize, and validate 5,000+ hospital patient records across 24 columns, eliminating duplicate entries and improving reporting reliability.",
        "Executed complex MySQL queries (joins, filtering, and aggregations) to investigate data discrepancies and analyze patient admissions, disease patterns, length of stay, and hospital resource utilization.",
        "Engineered DAX measures to track critical healthcare KPIs—including Average Length of Stay (ALOS), bed occupancy, ICU utilization, and readmission rates—to identify performance variations and resource gaps.",
        "Developed and maintained 3 interactive Power BI dashboards (Executive Overview, Resource & Capacity Analysis, and Clinical Patient Insights) while automating recurring reporting workflows and documentation to support capacity planning and reduce manual effort."
      ],
      tools: ["Power Query", "MS Excel", "MySQL", "DAX", "Power BI"]
    }
  ],

  projects: [
    {
      id: "agriculture-yield",
      title: "Agriculture Crop Yield Analysis",
      year: 2026,
      recordsCount: 102676,
      recordsLabel: "102,676 records",
      domain: "Agriculture Analytics",
      tools: ["MS Excel", "MySQL", "Power BI"],
      githubUrl: "https://github.com/boyinisailu1/Agriculture-Yield-Farming-Insights-Analysis",
      shortSummary:
        "Evaluated state-wise and seasonal crop yield variations alongside NPK nutrients, rainfall, temperature, and fertilizer usage using MySQL CTEs and window functions.",
      contextNote: "",
      caseStudy: {
        problem:
          "Compare state-wise and seasonal crop performance across 102,676 agricultural records and examine how soil nutrients and climate factors relate to yield variation.",
        dataScope:
          "102,676 structured agricultural records covering state, season, crop yield, NPK nutrients, rainfall, temperature, and fertilizer usage.",
        etlAndMethodology: [
          "Prepared and validated source records in MS Excel and MySQL prior to analytical querying.",
          "Used MySQL queries, Common Table Expressions (CTEs), and window functions to compare state-wise and seasonal crop performance.",
          "Evaluated relationships between crop yield, NPK nutrients, rainfall, temperature, and fertilizer usage to highlight productivity patterns.",
          "Built visual reporting in Power BI to communicate crop performance comparisons clearly."
        ],
        kpisTracked: [
          "State-wise Crop Yield Comparisons",
          "Seasonal Crop Performance Variations",
          "NPK Nutrient & Fertilizer Usage Patterns",
          "Rainfall & Temperature Yield Relationships"
        ],
        findings: [], // TODO: Add 3–5 verified quantitative findings from your GitHub repo output
        codeSnippets: [], // TODO: Add { label: "SQL CTE Query", language: "sql", code: "..." }
        images: [
          {
            src: "../assets/images/projects/agriculture-crop-production-dashboard.png",
            alt: "Power BI crop production insights dashboard showing agricultural records, crop yields by state and season, and top crop types.",
            caption: "Crop Production Insights dashboard"
          },
          {
            src: "../assets/images/projects/agriculture-weather-overview-dashboard.png",
            alt: "Power BI weather overview dashboard showing rainfall, temperature, humidity, crop yield, seasonal distribution, and a regional map.",
            caption: "Weather Overview dashboard"
          }
        ]
      }
    },
    {
      id: "healthcare-ops",
      title: "Healthcare Operations & KPI Performance Analytics",
      year: 2026,
      recordsCount: 5000,
      recordsLabel: "5,000+ records",
      domain: "Healthcare Operations",
      tools: ["MS Excel", "MySQL", "Power BI"],
      githubUrl: "https://github.com/boyinisailu1/Hospital-Data-Analytics-Resource-Utilization-Dashboard",
      shortSummary:
        "Analyzed 5,000+ hospital patient records with DAX KPI measures (ALOS, Bed/ICU Occupancy, Readmission Rates) across 3 interactive Power BI dashboards.",
      contextNote:
        "Shares scope with the hospital analytics stack used during the Springer Capital internship—replace this note with exact anonymized/public dataset origin details.",
      caseStudy: {
        problem:
          "Monitor hospital admissions, disease patterns, department workload, and bed/ICU resource capacity through standardized operational KPIs.",
        dataScope:
          "5,000+ hospital patient records spanning 24 standardized columns covering demographics, admissions, clinical indicators, and resource availability.",
        etlAndMethodology: [
          "Cleaned and structured 5,000+ patient records across MS Excel, Power Query, and MySQL.",
          "Engineered DAX measures to compute Average Length of Stay (ALOS), bed/ICU occupancy, and readmission rates.",
          "Designed 3 interactive Power BI dashboards: Executive Overview, Resource & Capacity Analysis, and Clinical Patient Insights."
        ],
        kpisTracked: [
          "Average Length of Stay (ALOS)",
          "Bed Occupancy Rate",
          "ICU Utilization Rate",
          "Readmission Rate",
          "Department Workload & Patient Demographics"
        ],
        findings: [], // TODO: Add verified aggregate findings (never expose raw patient records)
        codeSnippets: [], // TODO: Add { label: "DAX Measure", language: "dax", code: "..." }
        images: [
          {
            src: "../assets/images/projects/hospital-executive-overview.png",
            alt: "Power BI hospital executive overview dashboard with patient visits, age, length of stay, readmission rate, monthly trends, admission types, severity, and department visits.",
            caption: "Executive Overview dashboard"
          },
          {
            src: "../assets/images/projects/hospital-resource-capacity-analysis.png",
            alt: "Power BI hospital resource and capacity analysis dashboard with bed availability and occupancy, ICU capacity, oxygen consumption, and critical resource demand.",
            caption: "Resource & Capacity Analysis dashboard"
          },
          {
            src: "../assets/images/projects/hospital-clinical-patient-insights.png",
            alt: "Power BI clinical and patient insights dashboard showing disease visits, patient severity by age group, readmission rate by department, and average length of stay.",
            caption: "Clinical & Patient Insights dashboard"
          }
        ]
      }
    },
    {
      id: "sales-profitability",
      title: "Sales Performance & Profitability Analysis",
      year: 2026,
      recordsCount: 1000,
      recordsLabel: "1,000+ records",
      domain: "Sales & Profitability",
      tools: ["MS Excel", "Python"],
      githubUrl: "https://github.com/boyinisailu1/Sales-Performance-Profitability-Analysis",
      shortSummary:
        "Cleaned and explored 1,000+ sales records using MS Excel and Python (Pandas, Matplotlib) to evaluate revenue, costs, profitability, product mix, and regional trends.",
      contextNote: "",
      caseStudy: {
        problem:
          "Analyze commercial sales records to understand revenue drivers, cost structure, profitability, product performance, and regional variations.",
        dataScope:
          "1,000+ sales transaction records covering revenue, costs, profitability, product categories, and regional segments.",
        etlAndMethodology: [
          "Cleaned and inspected raw transactional data using MS Excel and Python (Pandas).",
          "Performed exploratory analysis across revenue, cost, profitability, product categories, and geographic regions.",
          "Created clear analytical charts using Matplotlib to summarize performance patterns."
        ],
        kpisTracked: [
          "Revenue & Cost Breakdown",
          "Profitability Analysis",
          "Product Performance Ranking",
          "Regional Sales Trends"
        ],
        findings: [], // TODO: Add verified numerical takeaways from your Python notebook
        codeSnippets: [], // TODO: Add { label: "Pandas EDA Snippet", language: "python", code: "..." }
        images: [] // TODO: Add Matplotlib chart exports
      }
    }
  ],

  certifications: [
    {
      title: "Data Analysis with Gen AI",
      issuer: "Besant Technologies",
      year: "2026",
      verifyUrl: null
    },
    {
      title: "Automate Data Analysis and Reporting with n8n",
      issuer: "LinkedIn Learning",
      year: "2026",
      verifyUrl: null
    },
    {
      title: "Advanced MySQL for Data Analysis",
      issuer: "LinkedIn Learning",
      year: "2026",
      verifyUrl: null
    },
    {
      title: "Forage Academy Excel Skills Job Simulation",
      issuer: "Forage",
      year: "2026",
      verifyUrl: "https://www.theforage.com/simulations/forage/sponsored-content-excel-skills-jf8r/completed"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) in Information Technology",
      institution: "ACE Engineering College, Hyderabad",
      year: "2026",
      scoreLabel: "CGPA: 7.79 / 10"
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Telangana Minority Residential Junior College Boys-1 MBNR",
      year: "2022",
      scoreLabel: "CGPA: 7.26 / 10"
    },
    {
      degree: "Secondary School Certificate (10th)",
      institution: "Telangana Minority Residential School",
      year: "2020",
      scoreLabel: "CGPA: 10.00 / 10"
    }
  ]
};