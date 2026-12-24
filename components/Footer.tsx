import { socialLinks } from "@/components/Hero";

const Footer = () => (
  <footer className="border-t">
    <div className="page flex flex-wrap items-start justify-between gap-x-12 gap-y-6 pb-24 pt-10">
      <div>
        <p className="max-w-[34rem] leading-relaxed text-muted">
          DevSecOps &amp; Data Engineer passionate about turning reliable data &amp; systems into value while ensuring
          seamless automation and system reliability.
        </p>
        <p className="mt-3 text-muted">© {new Date().getFullYear()} Afner Sirait.</p>
      </div>
      <ul className="flex gap-6">
        {socialLinks.map(({ name, href, external }) => (
          <li key={name}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="text-link inline-flex min-h-11 items-center"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
