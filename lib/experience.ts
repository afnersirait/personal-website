// Work history, shared by the Resume section and the career track in the hero.
// `start` and `end` are "YYYY-MM"; leave `end` out for the current role.
// `end` is the last month worked, so "Oct 2025" is 2025-10.
// `trackStart` is for a role where work on one track began later than the role itself.
// `trackName` is for a role whose work on a track goes by another name.

export type Track = "infra" | "data";

export interface Experience {
  id: string;
  tracks: Track[];
  trackStart?: Partial<Record<Track, string>>;
  trackName?: Partial<Record<Track, string>>;
  start: string;
  end?: string;
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export const trackNames: Record<Track, string> = {
  infra: "Infra & DevOps",
  data: "Data",
};

export const trackLabel = (role: Experience, track: Track) => role.trackName?.[track] ?? trackNames[track];

export const experiences: Experience[] = [
  {
    id: "devsecops-feedloop",
    tracks: ["infra"],
    trackName: { infra: "Infra & DevSecOps" },
    start: "2026-03",
    title: "DevSecOps Engineer",
    company: "Feedloop.ai",
    period: "Mar 2026 - Now",
    description:
      "Responsible for managing and optimizing cloud infrastructure and deployment workflows, ensuring system reliability, scalability, and security. Supported development teams through automation and CI/CD implementation to streamline product delivery and operational efficiency.",
    achievements: [
      "Kept production and disaster recovery environments highly available across on-premise servers, load balancers, and VMs.",
      "Led the final phase of the VMware to Proxmox hypervisor migration with zero downtime.",
      "Improved disk I/O 10x on Windows VMs running on Proxmox.",
      "Built high availability for IIS, SQL Server, and RabbitMQ to support a privileged access management application.",
      "Implemented a privileged access management (PAM) system.",
      "Enhanced privileged access management for network access.",
      "Troubleshot and resolved infrastructure and application issues to maintain system performance and stability.",
      "Managed containerized applications using Docker and Kubernetes (GKE/EKS/AKS), ensuring high availability and scalability.",
      "Collaborated with development teams to optimize build, test, and release workflows, improving deployment velocity.",
      "Managed secrets and security policies, ensuring safe and compliant operations in production environments.",
      "Designed, implemented, and maintained CI/CD pipelines using modern automation tools to enhance deployment efficiency.",
    ],
  },
  {
    id: "data-feedloop",
    tracks: ["data"],
    start: "2025-09",
    end: "2026-02",
    title: "AI & Data Analyst",
    company: "Feedloop.ai",
    period: "Sep 2025 - Feb 2026",
    description:
      "Responsible for designing data architecture, developing data pipelines, building data models, and performing analytical workflows to support data-driven decision-making. Ensure data quality, security, and compliance across data processes and systems.",
    achievements: [
      "Built 10+ end-to-end data pipelines and 20+ data models used by multiple departments, speeding up data availability and executive reporting.",
      "Designed and implemented data architecture aligned with business requirements and best practices.",
      "Collected, cleaned, and analyzed datasets to generate actionable insights for product and business decision-making.",
      "Implemented and maintained data quality standards, ensuring integrity, security, and compliance with organizational and regulatory requirements.",
    ],
  },
  {
    id: "devops-feedloop",
    tracks: ["infra"],
    start: "2025-06",
    end: "2025-09",
    title: "DevOps Engineer",
    company: "Feedloop.ai",
    period: "Jun 2025 - Sep 2025",
    description:
      "Responsible for managing and optimizing cloud infrastructure and deployment workflows, ensuring system reliability, scalability, and security. Supported development teams through automation and CI/CD implementation to streamline product delivery and operational efficiency.",
    achievements: [
      "Architected 10+ GitLab CI/CD pipelines across multiple repositories, automating deployment and shortening time-to-market for cloud AI applications.",
      "Troubleshot and resolved infrastructure and application issues to maintain system performance and stability.",
      "Managed containerized applications using Docker and Kubernetes (GKE/EKS/AKS), ensuring high availability and scalability.",
      "Collaborated with development teams to optimize build, test, and release workflows, improving deployment velocity.",
      "Managed secrets and security policies, ensuring safe and compliant operations in production environments.",
    ],
  },
  {
    id: "deloitte",
    tracks: ["infra", "data"],
    trackStart: { infra: "2024-03" },
    start: "2023-01",
    end: "2025-06",
    title: "AI & Data Analyst",
    company: "Deloitte Consulting SEA",
    period: "Jan 2023 - Jun 2025",
    description:
      "Worked across multiple enterprise-level projects as a Data Engineer, Business Analyst, and DevOps Engineer. Involved in building large-scale data pipelines, developing ELT frameworks, designing analytical systems, and supporting cloud/on-premise infrastructure. Delivered solutions for major property, credit scoring, and banking companies in Indonesia.",
    achievements: [
      "Developed 15+ ETL stored procedures in SAP BW HANA, supporting 10+ critical banking dashboards.",
      "Deployed SAS Viya 4 on Kubernetes and built 5+ automated CI/CD pipelines, eliminating manual deployment errors and shortening release cycles.",
      "Conducted reverse engineering of the existing Customer-360 Dashboard pipeline built on Azure Synapse & Azure Data Factory.",
      "Designed target-state end-to-end data pipeline architecture to modernize the analytical ecosystem.",
      "Developed new end-to-end ELT pipelines in Microsoft Fabric utilizing multi-layer architecture: Bronze: Raw ingestion, Silver: Cleansed & standardized data, Gold: Data warehouse & data mart",
      "Built and implemented orchestration system & data quality framework to maintain data reliability.",
      "Conducted data transformation and pipeline testing for accuracy and performance validation.",
      "Performed data & system exploration for new scoring engine development.",
      "Analyzed business logic requirements for integration into the scoring engine.",
      "Designed Entity Relationship Diagram (ERD) for the new scoring engine database.",
      "Conducted data preparation, validation, and test execution to ensure correctness & business alignment.",
      "Configured servers based on new scoring engine specifications.",
      "Installed on-premise Kubernetes cluster including Container-D, Docker, ETCD, NFS, HA PostgreSQL+Patroni, and HA Proxy.",
      "Implemented logging & monitoring platform using Prometheus, Grafana & OpenSearch.",
      "Designed & implemented CI/CD pipelines using Jenkins, Docker, and GitLab.",
      "Provided troubleshooting support for Kubernetes and SAS Viya backend systems.",
      "Developed ETL pipelines in SAP HANA using Stored Procedures, Flow Graphs & Calculation Views to support business analytics dashboards.",
    ],
  },
  {
    id: "deloitte-intern",
    tracks: ["data"],
    start: "2022-05",
    end: "2022-07",
    title: "AI & Data Analyst Intern",
    company: "Deloitte Consulting SEA",
    period: "May 2022 - Jul 2022",
    description:
      "Supported data migration and validation activities for enterprise systems, focusing on database migration from on-premise to cloud environments. Learned and applied data analysis techniques using Excel, Python, and SQL.",
    achievements: [
      "Migrated and verified 20+ ETL stored procedures from AWS Redshift to Snowflake.",
      "Utilized Microsoft Excel and Python for data cleansing, preprocessing, and exploratory analysis.",
      "Performed data validation using SQL to compare and synchronize logic between on-premise SQL Server and Snowflake migrated databases.",
    ],
  },
];
