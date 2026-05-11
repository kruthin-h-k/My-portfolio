const experiences = [
  {
    period: "2024 — 2026 — [ 2 years ]",
    role: "UI Web Developer",
    company: "Swaragh Technologies",
    description:
      "2+ years of experience working on 20+ projects and handling 30+ AMC website projects. Focused on responsive design, smooth animations, page speed, interactivity, and delivering solutions that met client expectations.",
    technologies: ["HTML", "CSS", "JavaScript", "JQuery", "Figma"],
    current: true,
  },
  {
    period: "2022 — 2023 — [ 8 months ]",
    role: "Java Full Stack Course",
    company: "Jspiders",
    description:
      "Trained in Java Full Stack Development through an 8-month program at JSpiders.",
    technologies: [
      "Java",
      "Spring",
      "SpringBoot",
      "JDBC",
      "Hibernate",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    current: false,
  },

  {
    period: "2018 — 2022",
    role: "B.E. in Computer Science & Engineering",
    company: "Vemana Institute of Technology",
    description:
      "Graduated with a Bachelor's degree in Computer Science Engineering.",
    technologies: [],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-m
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200 text-lg"
          >
            From learning web development to building real-world digital
            experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="sm:text-sm md:text-lg text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="font-normal mt-2 sm:text-xl md:text-3xl pb-1 pt-2">
                      {exp.role}
                    </h3>
                    <p className="text-muted-foreground text-lg italic">
                      {exp.company}
                    </p>
                    <p className="text-s text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-s rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
