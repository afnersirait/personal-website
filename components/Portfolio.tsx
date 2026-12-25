import { cn } from "@/lib/utils";

interface Project {
  title: string;
  description: string;
  github: string;
}

interface FeaturedProject extends Project {
  /** Same track colors as the career track. */
  marker: "bg-infra" | "bg-data";
  tags: string[];
}

// The four projects closest to the work Afner does: DevSecOps, infrastructure, and data engineering.
const featured: FeaturedProject[] = [
  {
    title: "Kubernetes Platform",
    marker: "bg-infra",
    description:
      "Kubernetes platform setup for AWS EKS with auto-scaling, an Istio service mesh, centralized logging (Elasticsearch, Fluentd, Kibana), Prometheus/Grafana monitoring, and GitOps deployment using ArgoCD.",
    tags: ["Kubernetes", "Docker", "Terraform", "ArgoCD", "Prometheus"],
    github: "https://github.com/afnersirait/k8s-platform",
  },
  {
    title: "CI/CD Pipeline with GitOps",
    marker: "bg-infra",
    description:
      "Complete CI/CD pipeline for a sample app using Jenkins, ArgoCD, and GitHub Actions. Automated testing, security scanning, container builds, and deployment with rollback capabilities.",
    tags: ["Jenkins", "ArgoCD", "Kubernetes", "Docker", "GitHub Actions"],
    github: "https://github.com/afnersirait/cicd-pipeline",
  },
  {
    title: "Real-Time Data Pipeline & Analytics",
    marker: "bg-data",
    description:
      "End-to-end pipeline on simulated user events: Kafka ingestion, Spark streaming, dbt models for the warehouse, and a weekly ML training job in Airflow.",
    tags: ["Apache Kafka", "Spark", "Airflow", "BigQuery", "Python", "dbt"],
    github: "https://github.com/afnersirait/data-pipeline",
  },
  {
    title: "Multi-Cloud Infrastructure Automation",
    marker: "bg-infra",
    description:
      "Automated infrastructure provisioning across AWS, Azure, and GCP using Terraform. Includes auto-scaling, database backups with Ansible, cost reports, and Prometheus monitoring.",
    tags: ["Terraform", "Ansible", "AWS", "Azure", "Prometheus", "Grafana"],
    github: "https://github.com/afnersirait/multi-cloud-infra",
  },
];

const more: Project[] = [
  {
    title: "DevSecOps Security Automation",
    description: "Scans containers and infrastructure, with compliance checks and secret management.",
    github: "https://github.com/afnersirait/devsecops",
  },
  {
    title: "Cloud Cost Optimization Platform",
    description: "Finds unused AWS resources and right-sizing opportunities, with auto-shutdown policies.",
    github: "https://github.com/afnersirait/cost-optimizer",
  },
  {
    title: "AI-Powered Business Intelligence",
    description: "Turns plain-English questions into SQL, with anomaly detection and forecasting.",
    github: "https://github.com/afnersirait/ai-bi-platform",
  },
  {
    title: "Customer Churn Prediction System",
    description: "Predicts customer churn with SHAP explanations, trained on synthetic data.",
    github: "https://github.com/afnersirait/churn-prediction",
  },
  {
    title: "Personal Portfolio Website",
    description: "This website, built with Next.js and TypeScript, with a chat that has prepared answers.",
    github: "https://github.com/afnersirait/personal-website",
  },
  {
    title: "AI Content Generator",
    description: "Writes blog posts, marketing copy, emails, and social posts with GPT-4.",
    github: "https://github.com/afnersirait/ai-content-generator",
  },
  {
    title: "E-Commerce Platform",
    description: "Product management, shopping cart, Stripe payments, and stock that updates with every order.",
    github: "https://github.com/afnersirait/ecommerce-platform",
  },
];

const CodeLink = ({ project, className }: { project: Project; className?: string }) => (
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Code for ${project.title} on GitHub`}
    className={cn("text-link flex min-h-11 w-fit items-center", className)}
  >
    Code
  </a>
);

const Portfolio = () => (
  <section id="portfolio" className="bg-surface py-16 lg:py-24">
    <div className="page">
      <h2 className="section-title">Portfolio</h2>
      <p className="mt-4 max-w-[40rem] text-lg text-muted">
        A selection of my projects showcasing expertise across DevSecOps, Data, Cloud, and Web Development.
      </p>

      <ul className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
        {featured.map((project) => (
          <li key={project.title} className="flex flex-col">
            <span className={cn("block h-[11px]", project.marker)} aria-hidden="true" />
            <h3 className="mt-5 text-3xl font-semibold leading-tight">{project.title}</h3>
            <p className="mt-3 leading-relaxed">{project.description}</p>
            <p className="mb-1 mt-3 text-muted">{project.tags.join(", ")}</p>
            <CodeLink project={project} className="mt-auto" />
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-3xl font-semibold leading-none">More projects</h3>
      <ul className="mt-6">
        {more.map((project) => (
          <li
            key={project.title}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 border-t py-3 lg:grid-cols-[21rem_1fr_auto]"
          >
            <h4 className="font-medium leading-snug">{project.title}</h4>
            <p className="col-start-1 leading-relaxed text-muted lg:col-start-2">{project.description}</p>
            <CodeLink project={project} className="col-start-2 row-span-2 row-start-1 lg:col-start-3 lg:row-span-1" />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Portfolio;
