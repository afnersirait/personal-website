"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
}

interface ProjectCategory {
  id: string;
  name: string;
  /** Same track colors as the career track; web work belongs to neither. */
  marker: string;
  projects: Project[];
}

const categories: ProjectCategory[] = [
  {
    id: "data",
    marker: "bg-data",
    name: "Data Analytics & Engineering",
    projects: [
      {
        title: "Real-Time Data Pipeline & Analytics",
        description:
          "End-to-end data pipeline processing millions of events daily. Features real-time ETL, data warehousing, automated ML model training, and interactive dashboards.",
        tags: ["Apache Kafka", "Spark", "Airflow", "BigQuery", "Python", "dbt"],
        github: "https://github.com/afnersirait/data-pipeline",
      },
      {
        title: "AI-Powered Business Intelligence",
        description:
          "Intelligent BI platform with natural language queries, automated insights generation, anomaly detection, and predictive forecasting using custom ML models.",
        tags: ["Python", "TensorFlow", "Power BI", "SQL", "scikit-learn"],
        github: "https://github.com/afnersirait/ai-bi-platform",
      },
      {
        title: "Customer Churn Prediction System",
        description:
          "Machine learning system predicting customer churn with 92% accuracy. Features automated feature engineering, model retraining pipeline, and explainable AI.",
        tags: ["Python", "XGBoost", "MLflow", "FastAPI", "PostgreSQL"],
        github: "https://github.com/afnersirait/churn-prediction",
      },
    ],
  },
  {
    id: "devops",
    marker: "bg-infra",
    name: "DevSecOps & Automation",
    projects: [
      {
        title: "Production-Grade Kubernetes Platform",
        description:
          "Self-healing Kubernetes cluster with auto-scaling, service mesh, centralized logging (ELK), monitoring (Prometheus/Grafana), and CI/CD pipeline using ArgoCD.",
        tags: ["Kubernetes", "Docker", "Terraform", "ArgoCD", "Prometheus"],
        github: "https://github.com/afnersirait/k8s-platform",
      },
      {
        title: "Enterprise CI/CD Pipeline with GitOps",
        description:
          "Complete CI/CD pipeline using Jenkins, ArgoCD, and GitHub Actions. Automated testing, security scanning, container builds, and deployment with rollback capabilities.",
        tags: ["Jenkins", "ArgoCD", "Kubernetes", "Docker", "GitHub Actions"],
        github: "https://github.com/afnersirait/cicd-pipeline",
      },
      {
        title: "DevSecOps Security Automation",
        description:
          "Automated security scanning pipeline for containers and infrastructure. Includes vulnerability scanning, compliance checks, secret management, and remediation workflows.",
        tags: ["Trivy", "SonarQube", "Vault", "OWASP", "Falco"],
        github: "https://github.com/afnersirait/devsecops",
      },
    ],
  },
  {
    id: "cloud",
    marker: "bg-infra",
    name: "Cloud & Infrastructure",
    projects: [
      {
        title: "Multi-Cloud Infrastructure Automation",
        description:
          "Automated infrastructure provisioning across AWS, Azure, and GCP using Terraform. Includes auto-scaling, disaster recovery, and cost optimization with monitoring.",
        tags: ["Terraform", "Ansible", "AWS", "Azure", "Prometheus", "Grafana"],
        github: "https://github.com/afnersirait/multi-cloud-infra",
      },
      {
        title: "Cloud Cost Optimization Platform",
        description:
          "Automated cloud cost analysis and optimization tool. Identifies unused resources, right-sizing opportunities, and implements auto-shutdown policies with detailed reports.",
        tags: ["Python", "AWS Cost Explorer", "Terraform", "Lambda"],
        github: "https://github.com/afnersirait/cost-optimizer",
      }
    ],
  },
  {
    id: "web",
    marker: "bg-muted",
    name: "Web Development",
    projects: [
      {
        title: "Personal Portfolio Website",
        description:
          "Modern portfolio website with AI chatbot, dark mode, smooth animations, and production-grade Kubernetes deployment. Features Google Gemini AI integration.",
        tags: ["Next.js", "TailwindCSS", "TypeScript", "Gemini AI", "Kubernetes"],
        github: "https://github.com/afnersirait/personal-website",
      },
      {
        title: "AI Content Generator",
        description:
          "AI-powered content generation platform with multi-model support (GPT-4, Claude, Gemini), content quality scoring, usage analytics, and A/B testing for prompts.",
        tags: ["React", "OpenAI", "LangChain", "FastAPI", "Docker"],
        github: "https://github.com/afnersirait/ai-content-generator",
      },
      {
        title: "E-Commerce Platform",
        description:
          "Full-featured e-commerce platform with product management, shopping cart, secure payment integration, and real-time inventory tracking.",
        tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
        github: "https://github.com/afnersirait/ecommerce-platform",
      },
    ],
  },
];

const filters = [{ id: "all", name: "All Projects" }, ...categories];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const shown = categories.filter((category) => activeCategory === "all" || category.id === activeCategory);

  return (
    <section id="portfolio" className="bg-surface py-16 lg:py-24">
      <div className="page">
        <h2 className="section-title">Portfolio</h2>
        <p className="mt-4 max-w-[40rem] text-lg text-muted">
          A selection of my projects showcasing expertise across DevSecOps, Data, Cloud, and Web Development.
        </p>

        <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveCategory(filter.id)}
              aria-pressed={activeCategory === filter.id}
              className={cn(
                "min-h-11 rounded-sm border px-4 text-left transition-colors",
                activeCategory === filter.id
                  ? "border-foreground bg-foreground font-medium text-background"
                  : "border-muted hover:border-foreground hover:bg-background active:bg-border"
              )}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-14">
          {shown.map((category) => (
            <div key={category.id} className="grid gap-x-12 gap-y-4 lg:grid-cols-[17rem_1fr]">
              <h3 className="text-3xl font-semibold leading-none lg:sticky lg:top-20 lg:self-start">
                <span className={cn("mb-3 block h-[11px] w-12", category.marker)} aria-hidden="true" />
                {category.name}
              </h3>
              <ul>
                {category.projects.map((project) => (
                  <li key={project.title} className="grid gap-x-10 gap-y-2 border-t py-6 md:grid-cols-[1fr_auto]">
                    <div className="max-w-[44rem]">
                      <h4 className="font-display text-2xl font-semibold leading-tight">{project.title}</h4>
                      <p className="mt-2 leading-relaxed">{project.description}</p>
                      <p className="mt-2 text-muted">{project.tags.join(", ")}</p>
                    </div>
                    <div className="flex gap-5 md:-mt-2 md:flex-col md:gap-0">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Code for ${project.title} on GitHub`}
                          className="text-link flex min-h-11 items-center"
                        >
                          Code
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Demo of ${project.title}`}
                          className="text-link flex min-h-11 items-center"
                        >
                          Demo
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
