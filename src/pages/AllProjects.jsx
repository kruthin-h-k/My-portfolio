import Projects from "../sections/Projects";
import AnimatedBorderButton from "../components/AnimatedBorderButton";
import { MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const allProjectsData = [
  {
    title: "Preflex Solutions Pvt Limited",
    description:
      "Developed a modern and responsive corporate website for a DevSecOps and software solutions company.",
    image: "/projects/Preflex-Solutions.png",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://www.preflexsol.com/",
    github: "#",
  },

  {
    title: "Questaero Systems",
    description:
      "Developed a responsive corporate website for Questaero Systems showcasing aerospace services and modern business solutions.",
    image: "/projects/Questaero-Systems.png",
    tags: ["HTML", "CSS", "JavaScript"],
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
  {
    title: "KGCS Infra",
    description:
      "Developed a responsive construction company website for KGCS Infra showcasing infrastructure services, projects, and business solutions with a modern user",
    image: "/projects/KGCS-Infra.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.srikgcsinfra.com/",
    github: "#",
  },
  {
    title: "Nazsals Makam",
    description:
      "Developed a responsive healthcare website showcasing traditional healing systems like Ayurveda, Yoga, Unani, Siddha, and Homeopathy with a clean and modern UI.",
    image: "/projects/Nazsals-Makam.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.nazsalsmakam.com/",
    github: "#",
  },
  {
    title: "Bristo Furnitures",
    description:
      "Developed a responsive furniture e-commerce website featuring premium home and office furniture collections with modern UI, product showcases, and seamless user experience across devices.",
    image: "/projects/Bristo-Furnitures.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://bristofurniture.com/",
    github: "#",
  },
  {
    title: "Orbi Seeds",
    description:
      "Developed a responsive agricultural website showcasing hybrid seed products, farming solutions, and research-driven agricultural services with a modern and user-friendly design.",
    image: "/projects/Orbi-Seeds.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://demo.swaragh.co.in/orbis-seeds-v1/",
    github: "#",
  },
  {
    title: "SIT Mysore",
    description:
      "Developed a responsive educational platform featuring course details, admissions information, campus updates, and student resources with a clean and user-friendly interface.",
    image: "/projects/SIT-Mysore.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.sitmysore.ac.in/",
    github: "#",
  },
  {
    title: "Elbow Academy",
    description:
      "Developed a modern and responsive educational platform with engaging animations, interactive UI, course information, student resources, and seamless user experience across all devices.",
    image: "/projects/Elbow-Academy.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.elbowacademy.ca/",
    github: "#",
  },
  {
    title: "Seshadripuram Evening PU College",
    description:
      "Developed a responsive educational institution website featuring academic programs, admissions details, campus updates, and student resources with a clean UI and seamless user experience.",
    image: "/projects/SEPUC.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.sepuc.ac.in/",
    github: "#",
  },
  {
    title: "Jnana Jyothi Evening Degree College",
    description:
      "Developed a modern educational website featuring academic information, admissions, campus activities, and student resources with a responsive design and user-friendly interface.",
    image: "/projects/JJEDC.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.jjedcynk.edu.in/",
    github: "#",
  },
  {
    title: "Reva PU College",
    description:
      "Developed a responsive college website showcasing academic programs, admissions, campus facilities, and student resources with a modern UI and smooth user experience.",
    image: "/projects/Reva-PU-College.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.revapucollege.edu.in/",
    github: "#",
  },
  {
    title: "Seshadripuram Institute of Management Studies",
    description:
      "Developed a modern and responsive MBA college website featuring academic programs, admissions details, placements, campus facilities, and interactive UI with a smooth user experience.",
    image: "/projects/Sims-BLR.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://simsblr.ac.in/best-mba-college-in-bangalore/",
    github: "#",
  },
  {
    title: "Isaacsons",
    description:
      "Developed a modern IT solutions and consulting website showcasing software services, DevOps expertise, technology partnerships, and business solutions with a responsive design and smooth user experience.",
    image: "/projects/Isaacsons.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://demo.swaragh.co.in/issacsons-v1/",
    github: "#",
  },
  {
    title: "Wooday P Krishna",
    description:
      "Developed a modern and responsive personal portfolio website showcasing achievements, publications, social initiatives, leadership roles, and educational contributions with engaging UI and smooth user experience.",
    image: "/projects/Wooday-P-Krishna.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://www.woodaypkrishna.in/",
    github: "#",
  },
  {
    title: "CK Nagaraja Rao",
    description:
      "Developed a responsive literary and biography website showcasing the life, works, awards, and achievements of a renowned writer with a clean design and engaging user experience.",
    image: "/projects/CK-Nagaraja-Rao.png",
    tags: ["HTML", "CSS", "JavaScript", "Jquery", "Figma"],
    link: "https://demo.swaragh.co.in/cknr-v1/",
    github: "#",
  },
];

const AllProjects = () => {
  return (
    <>
      <Projects showButton={false} projects={allProjectsData} />
      <div className="text-center mb-30">
        <Link to="/">
          <AnimatedBorderButton>
            Go to Home
            <MoveUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </Link>
      </div>
    </>
  );
};

export default AllProjects;
