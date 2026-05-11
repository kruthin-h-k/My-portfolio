import AnimatedBorderButton from "../components/AnimatedBorderButton";
import { DatabaseBackup, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const companyProjects = [
  {
    title: "Preflex Solutions Pvt Limited",
    description:
      "Developed a modern and responsive corporate website for a DevSecOps and software solutions company.",
    image: "/projects/Preflex-Solutions.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.preflexsol.com/",
    github: "#",
  },
  {
    title: "Questaero Systems",
    description:
      "Developed a responsive corporate website for Questaero Systems showcasing aerospace services and modern business solutions.",
    image: "/projects/Questaero-Systems.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.questaero.co.in/",
    github: "#",
  },
  {
    title: "Raghuram Hospitals",
    description:
      "Developed a responsive healthcare website for Raghuram Hospitals with patient-focused design, service information, and seamless user experience.",
    image: "/projects/Raghuram-Hospitals.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.raghuramhospitals.com/",
    github: "#",
  },
  {
    title: "Trio Apparels",
    description:
      "Developed a responsive business website for Trio Apparels showcasing garment manufacturing services, product collections, and company expertise with a modern user-friendly interface.",
    image: "/projects/Trio-Apparels.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.trioapparels.in/",
    github: "#",
  },
];

const recentReactProjects = [
  {
    title: "Agency AI",
    description:
      "Developed a modern digital marketing agency website featuring advertising, content marketing, social media services, team showcases, and interactive UI with smooth animations and responsive design.",
    image: "/projects/Agency-AI.png",
    tags: ["ReactJS", "Tailwind CSS"],
    link: "#",
    github: "#",
  },
  {
    title: "Modern Portfolio Website",
    description:
      "Developed a modern animated portfolio website showcasing projects, skills, experience, and contact information with responsive design, smooth animations, and interactive UI using ReactJS and Tailwind CSS.",
    image: "/projects/My-Portfolio.png",
    tags: ["ReactJS", "Tailwind CSS", "Framer Motion"],
    link: "#",
    github: "#",
  },
  {
    title: "Virtual Reality",
    description:
      "Developed a modern SaaS landing page for a VR development platform featuring interactive UI, pricing plans, collaboration tools, analytics dashboard, and responsive design with smooth animations.",
    image: "/projects/Virtual-Reality.png",
    tags: ["ReactJS", "Tailwind CSS"],
    link: "#",
    github: "#",
  },
];

const Projects = ({ showButton = true, projects = companyProjects }) => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* ================= COMPANY PROJECTS ================= */}
        <div className="text-center mx-auto mb-16">
          <span className="text-secondary-foreground text-m font-medium tracking-wider uppercase">
            Projects Delivered as a
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Web Developer at{" "}
            <span className="text-white italic font-serif">
              Swaragh Technologies
            </span>
          </h2>

          <p className="text-muted-foreground text-lg">
            A collection of 20+ projects developed over the last 2 years. <br />
            Delivered websites across diverse categories including Education,
            Corporate B2B, Healthcare, E-Commerce, Agriculture, Personal
            portfolios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group glass rounded-2xl overflow-hidden">
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.link}
                    target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary"
                  >
                    <MoveUpRight className="w-5 h-5" />
                  </a>

                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary"
                  >
                    <DatabaseBackup className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-2xl">{project.title}</h3>
                <p className="text-muted-foreground text-s">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-s rounded-lg bg-surface border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {showButton && (
          <div className="text-center mt-12">
            <Link to="/all-projects">
              <AnimatedBorderButton>
                View All 20+ Projects
                <MoveUpRight className="w-5 h-5" />
              </AnimatedBorderButton>
            </Link>
          </div>
        )}

        {/* ================= RECENT REACT PROJECTS ================= */}
        <div className="mt-32">
          <div className="text-center mx-auto mb-16">
            <span className="text-secondary-foreground text-m font-medium tracking-wider uppercase">
              Recent Works
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
              Built using{" "}
              <span className="text-white italic font-serif">ReactJs</span>
            </h2>

            <p className="text-muted-foreground text-lg">
              A collection of recently built React applications focused on
              component-based architecture and clean user experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {recentReactProjects.map((project, idx) => (
              <div
                key={idx}
                className="group glass rounded-2xl overflow-hidden"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                  {/* Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-white transition-all"
                    >
                      <MoveUpRight className="w-5 h-5" />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-white transition-all"
                    >
                      <DatabaseBackup className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="text-s text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-s rounded-lg bg-surface border text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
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

export default Projects;
