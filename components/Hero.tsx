import { Github, Linkedin, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import CareerTrack from "@/components/CareerTrack";
import ProfilePicture from "@/components/ProfilePicture";
import DownloadResumeButton from "@/components/DownloadResumeButton";

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/afnersirait", icon: Github, external: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/afnersirait/", icon: Linkedin, external: true },
  { name: "Email", href: "mailto:afnersirait@gmail.com", icon: Mail, external: false },
];

const Hero = () => (
  <section id="home" className="page pb-16 pt-24 sm:pt-28 lg:pb-20">
    <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10">
      <div>
        <h1 className="text-[4.25rem] font-semibold leading-[0.88] sm:text-8xl lg:text-[8.5rem]">
          Afner Sirait
        </h1>
        <p className="mt-4 font-display text-2xl font-medium sm:text-3xl">DevSecOps &amp; Data Engineer</p>
        <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted">
          4+ years of experience in Data and Software Engineering (DevSecOps, Data Architecture, ETL pipelines, &amp; Analytics).
          Engineering graduate from Universitas Gadjah Mada. Currently working as DevSecOps Engineer at Feedloop.ai.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#portfolio" className={buttonVariants()}>
            View My Work
          </a>
          <DownloadResumeButton variant="outline" />
          <ul className="-ml-3 flex items-center sm:ml-0">
            {socialLinks.map(({ name, href, icon: Icon, external }) => (
              <li key={name}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className={buttonVariants({ variant: "ghost", size: "icon" })}
                  aria-label={name}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ProfilePicture className="order-first h-64 w-full object-[50%_10%] sm:order-none sm:w-52 lg:h-[23rem] lg:w-[18.5rem]" />
    </div>

    <div className="mt-14 lg:mt-16">
      <CareerTrack />
    </div>
  </section>
);

export default Hero;
