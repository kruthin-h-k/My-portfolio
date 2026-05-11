import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "UI/UX Design (Figma)",
    description:
      "Designing clean and modern user interfaces in Figma from scratch.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Code2,
    title: "Animations",
    description:
      "Adding smooth and meaningful animations to enhance user experience and interactivity.",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 ">
        <div className="grid lg:grid-cols-2 gap-16 items-center ">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-m font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            {/* <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building modern digital experiences with,
              <span className="font-serif italic font-normal text-white">
                {" "}
                creativity, performance, and purpose.
              </span>
            </h2> */}

            <div className="space-y-4 text-muted-foreground animate-fade-in animatation-delay-200 text-lg">
              <p>
                I’m Kruthin HK, a{" "}
                <span class="text-secondary-foreground font-normal">
                  {" "}
                  Frontend Developer with 2+ years of experience
                </span>{" "}
                building responsive and user-friendly web applications. At{" "}
                <span class="text-secondary-foreground font-normal">
                  Swaragh Technologies
                </span>
                , I worked on projects from design to development — creating{" "}
                <span class="text-secondary-foreground font-normal">
                  UI designs in Figma
                </span>{" "}
                and transforming them into modern, interactive, and
                high-performance websites.
              </p>
              <p>
                I’ve built{" "}
                <span class="text-secondary-foreground font-normal">
                  20+ projects
                </span>{" "}
                from scratch, focusing on clean code, responsive design, smooth
                animations, optimized user experiences, developer testing, and
                delivering solutions that made clients happy with the results.
              </p>
              <p>
                Beyond development, I’m a collaborative team player who takes
                ownership of tasks and approaches challenges with
                problem-solving and leadership qualities. Recently, I’ve been
                expanding my expertise in the{" "}
                <span class="text-secondary-foreground font-normal">
                  MERN stack
                </span>
                , working with ReactJS, Tailwind CSS, TypeScript, MongoDB, and
                modern frontend technologies to build scalable web applications.
              </p>
            </div>

            {/* <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to create digital experiences that are not just
                functional, but truly delightful — products that users love to
                use and developers love to maintain."
              </p>
            </div> */}
          </div>

          {/* Right Column -Highlights */}
          <div className="grid sm:grid-cols-2 gap-6 ">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms ` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
