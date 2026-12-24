const tracks = [
  {
    title: "DevSecOps",
    description:
      "Ensuring smooth deployment, automation, security, and system reliability through CI/CD and scalable infrastructure.",
    rule: "border-infra",
  },
  {
    title: "Data Analytics",
    description:
      "Turning raw data into meaningful insights through analysis, visualization, and actionable reporting.",
    rule: "border-data",
  },
];

const habits = [
  {
    title: "Fast Performance",
    description: "Optimizing applications for speed and excellent user experience.",
  },
  {
    title: "Team Player",
    description: "Collaborating effectively with cross-functional teams to deliver results.",
  },
];

const About = () => (
  <section id="about" className="bg-surface py-16 lg:py-24">
    <div className="page">
      <h2 className="section-title">About Me</h2>
      <p className="mt-6 max-w-[46rem] font-display text-2xl font-medium leading-snug sm:text-[2rem]">
        I&apos;m a passionate engineer with a keen eye for reliable system &amp; data and a love for creating impactful
        solutions.
      </p>

      <div className="mt-10 grid gap-x-12 gap-y-5 leading-relaxed text-muted lg:grid-cols-2">
        <p>
          With over 3+ years of experience in Data and Software Engineering (DevSecOps, AI &amp; Data), I specialize in
          building modern, and reliable systems. My journey in tech started with a curiosity about how things work,
          which evolved into a passion for creating solutions that make a difference.
        </p>
        <p>
          I believe in continuous learning and staying up-to-date with the latest technologies and best practices. When
          I&apos;m not coding, you can find me exploring new data technology trends, contributing to open-source
          projects, or sharing knowledge with others.
        </p>
      </div>

      <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {tracks.map((track) => (
          <div key={track.title} className={`border-t-[11px] pt-5 ${track.rule}`}>
            <h3 className="text-4xl font-semibold leading-none sm:text-5xl">{track.title}</h3>
            <p className="mt-3 max-w-[30rem] text-lg leading-relaxed">{track.description}</p>
          </div>
        ))}
        {habits.map((habit) => (
          <div key={habit.title}>
            <h3 className="text-xl font-semibold">{habit.title}</h3>
            <p className="mt-1 max-w-[30rem] leading-relaxed text-muted">{habit.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
