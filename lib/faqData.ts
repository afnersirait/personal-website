// Prepared answers for the chat assistant. Facts come from this site and the
// resume in public/resume, so update them together.
export interface FAQItem {
  /** Whole words or phrases, lowercase, in English or Indonesian. Plurals and "-nya" are handled. */
  keywords: string[];
  /** Everyday words that only decide when no answer has a matching keyword. */
  hints?: string[];
  question: string;
  answer: string;
  category: string;
}

// When two answers match equally well, the first one wins.
export const faqData: FAQItem[] = [
  // Specific subjects
  {
    keywords: ["notice period", "salary", "compensation", "rate", "relocate", "relocation", "remote", "remotely", "hybrid", "onsite", "on-site", "night shift", "shift", "visa", "start date", "when can he start", "gaji", "relokasi", "pindah", "kapan bisa mulai", "wfh", "wfo"],
    question: "What about salary, notice period, or relocation?",
    answer: "That's best answered by Afner directly. Please email afnersirait@gmail.com or use the contact form on this website.",
    category: "contact"
  },
  {
    keywords: ["certification", "certificate", "certified", "credential", "sertifikat", "sertifikasi"],
    question: "What certifications does Afner have?",
    answer: "Afner's certifications:\n• AWS Cloud Practitioner\n• Microsoft Azure Fundamentals\n• Google Cloud Generative AI Specialist\n• Delinea Platform and Secret Server Associate\n\nThe Resume section has links to the first three.",
    category: "skills"
  },
  {
    keywords: ["achieve", "achieved", "achievement", "accomplishment", "accomplished", "result", "impact", "proud", "proudest", "highlight", "success", "strength", "improve", "improved", "why should we hire", "why hire", "pencapaian", "prestasi", "hasil kerja", "kelebihan"],
    question: "What are Afner's biggest results?",
    answer: "A few results from Afner's work:\n• 10x faster disk I/O on Windows VMs running on Proxmox\n• Production and disaster recovery environments kept highly available\n• The final phase of a VMware to Proxmox migration, led with zero downtime\n• 10+ data pipelines and 20+ data models used by multiple departments\n• 10+ GitLab CI/CD pipelines for cloud AI applications",
    category: "experience"
  },
  {
    keywords: ["hire", "available", "availability", "freelance", "opportunity", "opportunities", "vacancy", "interview", "rekrut", "lowongan", "tersedia", "tawaran"],
    hints: ["open to", "looking for"],
    question: "Is Afner available for opportunities?",
    answer: "Please reach out via email at afnersirait@gmail.com or through the contact form to discuss potential opportunities and availability.",
    category: "contact"
  },

  // About Afner
  {
    keywords: ["who is afner", "about afner", "introduce", "tell me about him", "who is he", "summary", "siapa", "perkenalkan"],
    hints: ["who", "afner", "about"],
    question: "Who is Afner Sirait?",
    answer: "Afner Sirait is a DevSecOps & Data Engineer with 4+ years of experience in cloud and on-premise infrastructure, data pipelines, and data architecture. He is an Electrical Engineering graduate from Universitas Gadjah Mada and currently works as a DevSecOps Engineer at Feedloop.ai.",
    category: "about"
  },
  {
    keywords: ["education", "educational", "university", "degree", "study", "studied", "school", "college", "graduate", "graduated", "gpa", "major", "ugm", "gadjah mada", "cum laude", "pendidikan", "kuliah", "kampus", "jurusan", "lulusan", "ipk"],
    question: "What is Afner's educational background?",
    answer: "Afner has a Bachelor of Engineering in Electrical Engineering from Universitas Gadjah Mada (2018 - 2022), specializing in Control & Instrumentation. He graduated Cum Laude with a GPA of 3.54 / 4.00.",
    category: "about"
  },
  {
    keywords: ["current job", "current role", "current position", "currently", "employer", "where does he work", "where does afner work", "where is he working", "feedloop", "job title", "kerja di mana", "kerja dimana", "bekerja di mana", "sekarang kerja", "posisi sekarang"],
    hints: ["work", "job", "company", "position", "role", "kerja", "pekerjaan"],
    question: "Where does Afner work?",
    answer: "Afner works at Feedloop.ai as a DevSecOps Engineer (since March 2026). Before that he was an AI & Data Analyst and a DevOps Engineer at the same company, starting in June 2025. The Resume section lists what he did in each role.",
    category: "about"
  },
  {
    keywords: ["based", "location", "located", "live", "lives", "city", "country", "where is he", "where is afner", "lokasi", "domisili", "tinggal", "kota"],
    question: "Where is Afner based?",
    answer: "Afner is based in Jakarta, Indonesia.",
    category: "about"
  },
  {
    keywords: ["speak", "speaks", "english", "japanese", "indonesian", "bahasa", "spoken language", "what languages", "bahasa inggris", "bahasa jepang"],
    hints: ["language"],
    question: "What languages does Afner speak?",
    answer: "Afner speaks Indonesian (native), English (professional working proficiency), and Japanese (elementary).",
    category: "about"
  },

  // Skills and experience
  {
    keywords: ["deloitte", "previous job", "previous company", "previous role", "before feedloop", "intern", "internship", "consulting", "consultant", "magang", "sebelumnya"],
    question: "What did Afner do at Deloitte?",
    answer: "Afner worked at Deloitte Consulting SEA as an AI & Data Analyst from January 2023 to June 2025, after an internship there in 2022. Highlights:\n• 15+ ETL stored procedures in SAP BW HANA, supporting 10+ critical banking dashboards\n• SAS Viya on Kubernetes, with 5+ automated CI/CD pipelines\n• A Customer-360 data pipeline, from ingestion to orchestration",
    category: "experience"
  },
  {
    keywords: ["skill", "expertise", "tech stack", "technology", "technologies", "specialize", "keahlian", "kemampuan", "teknologi"],
    hints: ["tool", "good at"],
    question: "What are Afner's technical skills?",
    answer: "Afner's main skills:\n• Infrastructure: Kubernetes, Docker, Linux, Windows Server, VMware, Proxmox\n• CI/CD: GitLab, Jenkins, Argo CD, Helm\n• Monitoring: Prometheus, Grafana, OpenSearch, Zabbix\n• Data: Microsoft Fabric, Azure Data Factory, Airflow, Spark, SAP HANA\n• Languages: SQL, Python, Bash, PowerShell",
    category: "skills"
  },
  {
    keywords: ["programming", "programming language", "coding", "code in", "python", "sql", "javascript", "typescript", "bash", "powershell", "pemrograman", "ngoding"],
    hints: ["code"],
    question: "What programming languages does Afner know?",
    answer: "Afner works with SQL, Python, Bash, and PowerShell, and also knows JavaScript, HTML, and CSS. This website is written in TypeScript.",
    category: "skills"
  },
  {
    keywords: ["devops", "devsecops", "kubernetes", "k8s", "docker", "container", "ci/cd", "cicd", "ci cd", "jenkins", "gitlab", "argocd", "argo cd", "helm", "github actions", "sre", "deployment", "infrastructure", "infrastruktur"],
    question: "What DevOps experience does Afner have?",
    answer: "Afner has run Kubernetes on Google Cloud and on-premise, and built 10+ GitLab CI/CD pipelines at Feedloop.ai and 5+ automated pipelines at Deloitte. He now looks after highly available production and disaster recovery environments. His tools include Docker, Helm, Argo CD, Jenkins, and GitLab.",
    category: "skills"
  },
  {
    keywords: ["cloud", "aws", "amazon", "azure", "gcp", "google cloud", "gke", "eks", "aks", "byteplus"],
    question: "Which cloud platforms has Afner used?",
    answer: "Afner has worked with Microsoft Azure, AWS, Google Cloud, and BytePlus. He is certified as an AWS Cloud Practitioner and in Microsoft Azure Fundamentals.",
    category: "skills"
  },
  {
    keywords: ["terraform", "ansible", "infrastructure as code", "iac"],
    question: "Has Afner used Terraform?",
    answer: "Afner uses Terraform and Ansible in personal projects, such as Multi-Cloud Infrastructure Automation in the Portfolio section. The code is on GitHub.",
    category: "skills"
  },
  {
    keywords: ["virtualization", "virtual machine", "vm", "vmware", "proxmox", "hypervisor", "linux", "windows", "server", "on-premise", "on premise", "on-prem", "migration", "high availability", "uptime", "disaster recovery", "migrasi"],
    question: "What infrastructure has Afner managed?",
    answer: "Afner manages on-premise servers, load balancers, and VMs, and keeps production and disaster recovery highly available. He led the final phase of a VMware to Proxmox migration and works with both Linux (Ubuntu, RHEL) and Windows Server.",
    category: "skills"
  },
  {
    keywords: ["security", "secure", "pam", "privileged access", "ssl", "tls", "certificate management", "keamanan"],
    question: "What security work has Afner done?",
    answer: "Afner implemented a privileged access management (PAM) system, built high availability to support it, and set up the SSL/TLS certificate architecture across load balancers, IIS, and Nginx.",
    category: "skills"
  },
  {
    keywords: ["monitoring", "observability", "logging", "prometheus", "grafana", "opensearch", "zabbix", "alerting"],
    question: "What monitoring tools has Afner used?",
    answer: "Afner has used Prometheus, Grafana, OpenSearch, and Zabbix. At Deloitte he implemented a logging and monitoring platform with Prometheus, Grafana, and OpenSearch.",
    category: "skills"
  },
  {
    keywords: ["data engineer", "data engineering", "data pipeline", "etl", "elt", "data model", "data modelling", "data modeling", "data architecture", "analytics", "warehouse", "lakehouse", "fabric", "data factory", "databricks", "airflow", "spark", "kafka", "dbt", "prefect", "power bi", "powerbi", "dashboard", "bi"],
    hints: ["data", "pipeline"],
    question: "What data engineering experience does Afner have?",
    answer: "At Feedloop.ai, Afner built 10+ end-to-end data pipelines and 20+ data models. At Deloitte he built ELT pipelines in Microsoft Fabric and ETL in SAP HANA for banking dashboards. His other tools include Azure Data Factory, Databricks, Airflow, Spark, and Prefect.",
    category: "skills"
  },
  {
    keywords: ["database", "postgresql", "postgres", "sql server", "mysql", "snowflake", "bigquery", "redshift", "clickhouse", "hana", "dba", "basis data"],
    question: "Which databases has Afner used?",
    answer: "Afner has worked with PostgreSQL, SQL Server, MySQL, SAP HANA, Snowflake, AWS Redshift, Google BigQuery, ClickHouse, and Microsoft Fabric. As an intern he migrated 20+ stored procedures from Redshift to Snowflake.",
    category: "skills"
  },
  {
    keywords: ["work experience", "career", "background", "karier", "karir"],
    hints: ["experience", "years", "how many years", "how long", "pengalaman", "berapa tahun", "berapa lama"],
    question: "How much experience does Afner have?",
    answer: "Afner has 4+ years of experience across DevSecOps, DevOps, and data roles at Feedloop.ai and Deloitte. The timeline at the top of this page shows when he worked on infrastructure and when on data.",
    category: "experience"
  },
  {
    keywords: ["project", "portfolio", "work sample", "github", "proyek", "portofolio"],
    question: "What projects has Afner worked on?",
    answer: "The Portfolio section lists Afner's personal projects in data, DevSecOps, cloud, and web development. Each one links to its code on GitHub.",
    category: "experience"
  },
  {
    keywords: ["client", "customer", "industry", "industries", "sector", "domain", "klien", "industri"],
    question: "Which industries has Afner worked with?",
    answer: "Afner has worked on projects for companies in telecommunications, logistics, financial services, banking, credit information, property, and consumer goods. Client names are not published here.",
    category: "experience"
  },

  // Contact
  {
    keywords: ["contact", "email", "reach", "get in touch", "linkedin", "phone", "call", "kontak", "hubungi", "menghubungi", "nomor", "telepon"],
    hints: ["message"],
    question: "How can I contact Afner?",
    answer: "You can contact Afner via:\n• Email: afnersirait@gmail.com\n• LinkedIn: linkedin.com/in/afnersirait\n• GitHub: github.com/afnersirait\n• Or use the contact form on this website!",
    category: "contact"
  },
  {
    keywords: ["resume", "cv", "curriculum vitae", "unduh"],
    hints: ["download"],
    question: "Can I download Afner's resume?",
    answer: "Yes! Use the 'Download Resume' button at the top of this page or in the Resume section.",
    category: "contact"
  },

  // Website
  {
    keywords: ["website built", "site built", "this website", "this site", "how was this built", "how is this built", "built with", "nextjs", "next.js", "vercel", "situs ini", "web ini"],
    hints: ["website", "site"],
    question: "What is this website built with?",
    answer: "This website is built with Next.js 14, TypeScript, and TailwindCSS, and hosted on Vercel. The repo also has Docker and Kubernetes files for hosting it elsewhere.",
    category: "website"
  },
  {
    keywords: ["section", "navigate", "sitemap", "where can i find"],
    question: "What sections are on this website?",
    answer: "The website has the following sections:\n• Home - Introduction and career timeline\n• About - Background\n• Resume - Work experience, education, skills, and certifications\n• Portfolio - Project showcase\n• Contact - Get in touch",
    category: "website"
  },
  {
    keywords: ["are you ai", "are you an ai", "are you a bot", "are you human", "are you real", "chatbot", "chatgpt", "gemini"],
    question: "Are you an AI?",
    answer: "No, I match your question to a list of prepared answers about Afner. For anything else, email him at afnersirait@gmail.com.",
    category: "website"
  },

  // General
  {
    keywords: [],
    hints: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening", "halo", "hai", "selamat pagi", "selamat siang", "selamat sore", "selamat malam"],
    question: "Hello!",
    answer: "Hi there! I'm Afner's assistant. I can help answer questions about Afner's background, skills, experience, and how to get in touch. What would you like to know?",
    category: "general"
  },
  {
    keywords: ["what can you do", "what can you help", "what can i ask", "bisa bantu apa", "bisa tanya apa"],
    hints: ["help", "bantu"],
    question: "What can you help me with?",
    answer: "I can help you with:\n• Afner's background and education\n• His skills, certifications, and results\n• His work experience and projects\n• How to contact him\n\nTry \"What has he achieved?\" or \"Which databases has he used?\"",
    category: "general"
  },
  {
    keywords: [],
    hints: ["thank", "thank you", "appreciate", "terima kasih", "makasih"],
    question: "Thank you!",
    answer: "You're welcome! Feel free to ask if you have any other questions about Afner. Have a great day! 😊",
    category: "general"
  }
];

// "certifications" and "certification", or "gajinya" and "gaji", count as the same word.
const stem = (word: string) => {
  if (word.length > 5 && word.endsWith("nya")) return word.slice(0, -3);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
};

// Lowercase words with a space on both sides, so only whole words can match.
const normalize = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem)
    .join(" ")} `;

// A keyword outweighs any hint, and a phrase outweighs a single word.
const KEYWORD_POINTS = 100;

const wordCount = (phrase: string) => phrase.trim().split(" ").length;

const index = faqData.map((faq) => ({
  faq,
  keywords: Array.from(new Set(faq.keywords.map(normalize))),
  hints: Array.from(new Set((faq.hints ?? []).map(normalize))),
}));

// Finds the prepared answer that fits a question best, or null when nothing matches.
export function findMatchingFAQ(userMessage: string): FAQItem | null {
  const message = normalize(userMessage);
  const points = (phrases: string[]) =>
    phrases.reduce((sum, phrase) => (message.includes(phrase) ? sum + wordCount(phrase) : sum), 0);

  let bestMatch: FAQItem | null = null;
  let bestScore = 0;

  for (const { faq, keywords, hints } of index) {
    const score = points(keywords) * KEYWORD_POINTS + points(hints);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  return bestMatch;
}

// Default response when no FAQ matches
export const defaultResponse = {
  question: "I'm not sure about that",
  answer: "I'm sorry, I don't have specific information about that. You can:\n• Try rephrasing your question\n• Contact Afner directly at afnersirait@gmail.com\n• Use the contact form on this website\n\nI can help with questions about Afner's background, skills, experience, and contact information.",
  category: "general"
};
