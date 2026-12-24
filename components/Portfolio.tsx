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
          "End-to-end pipeline on simulated user events: Kafka ingestion, Spark streaming, dbt models for the warehouse, and a weekly ML training job in Airflow.",
        tags: ["Apache Kafka", "Spark", "Airflow", "BigQuery", "Python", "dbt"],
        github: "https://github.com/afnersirait/data-pipeline",
      },
      {
        title: "AI-Powered Business Intelligence",
        description:
          "BI app that turns plain-English questions into SQL, with automated insights, anomaly detection, and time-series forecasting behind a React dashboard.",
        tags: ["Python", "FastAPI", "scikit-learn", "Prophet", "SQL", "React"],
        github: "https://github.com/afnersirait/ai-bi-platform",
      },
      {
        title: "Customer Churn Prediction System",
        description:
          "Machine learning system that predicts customer churn, trained on synthetic data. Features automated feature engineering, a retraining pipeline, and SHAP explanations.",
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
        title: "Kubernetes Platform",
        description:
          "Kubernetes platform setup for AWS EKS with auto-scaling, an Istio service mesh, centralized logging (Elasticsearch, Fluentd, Kibana), Prometheus/Grafana monitoring, and GitOps deployment using ArgoCD.",
        tags: ["Kubernetes", "Docker", "Terraform", "ArgoCD", "Prometheus"],
        github: "https://github.com/afnersirait/k8s-platform",
      },
      {
        title: "CI/CD Pipeline with GitOps",
        description:
          "Complete CI/CD pipeline for a sample app using Jenkins, ArgoCD, and GitHub Actions. Automated testing, security scanning, container builds, and deployment with rollback capabilities.",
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
          "Automated infrastructure provisioning across AWS, Azure, and GCP using Terraform. Includes auto-scaling, database backups with Ansible, cost reports, and Prometheus monitoring.",
        tags: ["Terraform", "Ansible", "AWS", "Azure", "Prometheus", "Grafana"],
        github: "https://github.com/afnersirait/multi-cloud-infra",
      },
      {
        title: "Cloud Cost Optimization Platform",
        description:
          "Automated AWS cost analysis and optimization tool. Identifies unused resources, right-sizing opportunities, and implements auto-shutdown policies with detailed reports.",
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
          "This website: a career timeline drawn to scale, an assistant with prepared answers, dark mode, and a contact form with bot protection. Hosted on Vercel, with Docker and Kubernetes files in the repo.",
        tags: ["Next.js", "TailwindCSS", "TypeScript", "Vercel", "Docker"],
        github: "https://github.com/afnersirait/personal-website",
      },
      {
        title: "AI Content Generator",
        description:
          "Web app that writes blog posts, marketing copy, emails, and social posts with GPT-4, with controls for tone, length, and keywords.",
        tags: ["React", "OpenAI", "FastAPI", "Docker"],
        github: "https://github.com/afnersirait/ai-content-generator",
      },
      {
        title: "E-Commerce Platform",
        description:
          "E-commerce platform with product management, shopping cart, Stripe payments, and stock that updates with every order.",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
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
