import DownloadResumeButton from "@/components/DownloadResumeButton";
import { experiences, trackLabel } from "@/lib/experience";

const education = [
  {
    degree: "Bachelor of Engineering in Electrical Engineering",
    institution: "Universitas Gadjah Mada",
    period: "2018 - 2022",
    description: "Graduated with Cum Laude. Focus on Control and Instrumentation engineering, AI&Data Analytics Engineering.",
  },
];

const skills = {
  "DevOps": ["Kubernetes", "Docker", "containerd", "Helm", "Argo CD", "Jenkins", "GitLab", "GitHub", "Azure DevOps", "OpenLens"],
  "Infrastructure": ["Linux (Ubuntu, RHEL)", "Windows Server", "VMware", "Proxmox", "Active Directory", "DNS", "IIS", "Nginx", "Privileged access management (PAM)"],
  "Cloud": ["Microsoft Azure", "AWS", "Google Cloud", "BytePlus"],
  "Monitoring": ["Prometheus", "Grafana", "OpenSearch", "Zabbix"],
  "Data Engineering": ["Microsoft Fabric", "Azure Data Factory", "Azure Databricks", "Apache Airflow", "Apache Spark", "Prefect", "dltHub", "AWS Glue", "AWS Lambda", "Power BI"],
  "Databases": ["PostgreSQL", "SQL Server", "MySQL", "SAP HANA", "SAP BW", "Snowflake", "AWS Redshift", "Google BigQuery", "ClickHouse"],
  "Messaging": ["RabbitMQ", "Kafka"],
  "Programming": ["SQL", "Python", "Bash", "PowerShell", "JavaScript", "HTML", "CSS"],
};

const certifications = [
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "N8RS8SX19B111L32",
    url: "https://www.credly.com/badges/bf33cee5-063a-4f51-bbcb-29919df3b878/public_url",
  },
  {
    name: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    date: "2024",
    credentialId: "F41F857AAA68D8EA",
    url: "https://learn.microsoft.com/en-us/users/siraitafner-5892/credentials/f41f857aaa68d8ea?ref=https%3A%2F%2Fwww.linkedin.com%2F",
  },
  {
    name: "Google Cloud Generative AI Specialist",
    issuer: "Google",
    date: "2024",
    url: "https://partner.skills.google/paths/422",
  },
  {
    name: "Artificial Intelligence Algorithms Models and Limitations",
    issuer: "Coursera",
    date: "2020",
    credentialId: "DG8NEDPGE3ET",
    url: "https://www.coursera.org/account/accomplishments/certificate/DG8NEDPGE3ET",
  },
];

const languages = [
  { name: "English", proficiency: "Professional Working Proficiency" },
  { name: "Indonesian (Bahasa Indonesia)", proficiency: "Native or Bilingual Proficiency" },
  { name: "Japanese (Nihongo - 日本語)", proficiency: "Elementary Proficiency" },
];

// Roles with more than six points open with the first four; the rest sit behind a native <details>.
const MAX_OPEN = 6;
const VISIBLE_WHEN_LONG = 4;

const Achievements = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
    {items.map((item) => (
      <li key={item} className="pl-1">
        {item}
      </li>
    ))}
  </ul>
);

const Resume = () => (
  <section id="resume" className="page py-16 lg:py-24">
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div>
        <h2 className="section-title">Resume</h2>
        <p className="mt-4 text-lg text-muted">My professional journey, education, and technical expertise.</p>
      </div>
      <DownloadResumeButton variant="outline" />
    </div>

    <h3 className="mt-14 text-3xl font-semibold">Work Experience</h3>
    <ol className="mt-5">
      {experiences.map((role) => {
        const cut = role.achievements.length > MAX_OPEN ? VISIBLE_WHEN_LONG : MAX_OPEN;
        const visible = role.achievements.slice(0, cut);
        const hidden = role.achievements.slice(cut);
        return (
          <li
            key={role.id}
            id={role.id}
            className="grid gap-x-12 gap-y-4 border-t py-8 md:grid-cols-[13rem_1fr] lg:grid-cols-[17rem_1fr]"
          >
            <div className="text-muted">
              <p className="tabular-nums">{role.period}</p>
              <p>{role.company}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 text-sm font-medium">
                {role.tracks.map((track) => (
                  <li key={track} className={`flex items-center gap-2 ${track === "infra" ? "text-infra" : "text-data"}`}>
                    <span className="h-[11px] w-5 bg-current" aria-hidden="true" />
                    {trackLabel(role, track)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="max-w-[44rem]">
              <h4 className="font-display text-3xl font-semibold leading-none">{role.title}</h4>
              <p className="mb-5 mt-3 leading-relaxed text-muted">{role.description}</p>
              <Achievements items={visible} />
              {hidden.length > 0 && (
                <details className="group mt-2">
                  <summary className="flex min-h-11 w-fit list-none items-center font-medium underline decoration-1 underline-offset-4 hover:decoration-2">
                    <span className="group-open:hidden">Show {hidden.length} more</span>
                    <span className="hidden group-open:inline">Show fewer</span>
                  </summary>
                  <Achievements items={hidden} />
                </details>
              )}
            </div>
          </li>
        );
      })}
    </ol>

    <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.35fr]">
      <div className="space-y-14">
        <div>
          <h3 className="text-3xl font-semibold">Education</h3>
          {education.map((edu) => (
            <div key={edu.degree} className="mt-5 border-t pt-4">
              <h4 className="text-lg font-medium leading-snug">{edu.degree}</h4>
              <p className="tabular-nums text-muted">
                {edu.institution}, {edu.period}
              </p>
              <p className="mt-3 leading-relaxed">{edu.description}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-3xl font-semibold">Languages</h3>
          <dl className="mt-5">
            {languages.map((language) => (
              <div key={language.name} className="border-t py-3">
                <dt className="font-medium">{language.name}</dt>
                <dd className="text-muted">{language.proficiency}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="space-y-14">
        <div>
          <h3 className="text-3xl font-semibold">Skills &amp; Technologies</h3>
          <dl className="mt-5">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="grid gap-x-6 border-t py-3 sm:grid-cols-[11rem_1fr]">
                <dt className="text-muted">{category}</dt>
                <dd className="font-medium leading-relaxed">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-3xl font-semibold">Certifications</h3>
          <ul className="mt-5">
            {certifications.map((cert) => (
              <li key={cert.name} className="grid items-center gap-x-6 border-t py-3 sm:grid-cols-[1fr_auto]">
                <div>
                  <h4 className="font-medium leading-snug">{cert.name}</h4>
                  <p className="text-muted">
                    {cert.issuer}, {cert.date}
                    {cert.credentialId && <span className="block text-sm">ID: {cert.credentialId}</span>}
                  </p>
                </div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${cert.name}`}
                  className="text-link flex min-h-11 w-fit items-center"
                >
                  View certificate
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Resume;
