import darkSaasLandingPage from "@/assets/images/dark-saas-landing-page.png";
import lightSaasLandingPage from "@/assets/images/light-saas-landing-page.png";
import aiStartupLandingPage from "@/assets/images/ai-startup-landing-page.png";
import revengeSystem from "@/assets/images/revenge-system.png";
import getGrip from "@/assets/images/Get-a-grip.png";
import passwordProject from "@/assets/images/PasswordProject.png";
import mazeProject from "@/assets/images/MazeProject.png";
import shroomifyProject from "@/assets/images/Shroomify.png";

import Image from "next/image";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import grainImage from "@/assets/images/grain.jpg";
const portfolioProjects = [
  {
    company: "Acme Corp",
    year: "2022",
    title: "Dark Saas Landing Page",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://youtu.be/4k7IdSLxh6w",
    image: darkSaasLandingPage,
  },
  {
    company: "Innovative Co",
    year: "2021",
    title: "Light Saas Landing Page",
    results: [
      { title: "Boosted sales by 20%" },
      { title: "Expanded customer reach by 35%" },
      { title: "Increased brand awareness by 15%" },
    ],
    link: "https://youtu.be/7hi5zwO75yc",
    image: lightSaasLandingPage,
  },
  {
    company: "Quantum Dynamics",
    year: "2023",
    title: "AI Startup Landing Page",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://youtu.be/Z7I5uSRHMHg",
    image: aiStartupLandingPage,
  },
  ////
  {
    company: "McMaster University",
    year: "2022",
    title: "Revenge Of The Recycling System",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: revengeSystem,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "Get A Grip",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: getGrip,
  },

  {
    company: "McMaster University",
    year: "2023",
    title: "Password Resilience Analyzer",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: passwordProject,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "Maze Solving Algorithm",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: mazeProject,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "Shroomify - Mushroom Identification App",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: shroomifyProject,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "StatementIQ – Intelligent insights from bank statements",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: shroomifyProject,
  },
  {
    company: "Carleton University",
    year: "2023",
    title: "Netflix Data Analyzer — Data Analysis Application",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: aiStartupLandingPage,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "Rescue Mission — Drone Command Software",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: aiStartupLandingPage,
  },
  {
    company: "McMaster University",
    year: "2023",
    title: "Personal Portfolio",
    results: [
      { title: "Enhanced user experience by 40%" },
      { title: "Improved site speed by 50%" },
      { title: "Increased mobile traffic by 35%" },
    ],
    link: "https://www.notion.so/Hi-I-m-Farid-Bastoros-d269edd5cf14412986cdc6c99d348694?source=copy_link",
    image: aiStartupLandingPage,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="pb-16 lg:py-24">
      <div className="container">
        <div className="flex justify-center">
          <p className="uppercase font-semibold tracking-widest font-sans bg-gradient-to-r from-emerald-300 to-sky-400 text-center bg-clip-text text-transparent">
            Real-World Results
          </p>
        </div>
        <h2 className="font-serif text-3xl text-center mt-6 md:text-5xl">
          Featured Projects
        </h2>
        <p className="text-white/60 text-center mt-4 md:text-lg max-w-md mx-auto lg:text-xl">
          See how I transformed concepts into engaging digital experiences.
        </p>
      </div>
      <div className="flex flex-col mt-10 md:mt-20 gap-20 px-10 ">
        {" "}
        {/*px-10*/}
        {portfolioProjects.map((project, projectIndex) => (
          <div
            key={project.title}
            className="bg-gray-800 rounded-3xl z-0 overflow-hidden after:z-10  after:content-[''] after:absolute after:inset-0 after:outline-2 afte:outline after:-outline-offset-2 after:rounded-3xl after:outline-white/20 px-8 pt-8 md:pt-12 md:px-10 lg:pt-16 lg:px-20 after:pointer-events-none outline outline-white/20 sticky"
            style={{
              top: `calc(64px + ${projectIndex * 100}px`,
            }}
          >
            <div
              className="absolute inset-0 opacity-5 -z-10"
              style={{
                backgroundImage: `url(${grainImage.src})`,
              }}
            ></div>
            <div className="lg:grid lg: grid-cols-2 lg:gap-16">
              <div className="lg:pb-16">
                <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm bg-clip-text text-transparent">
                  <span>{project.company}</span>
                  <span>&bull;</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="font-serif text-2xl mt-2 md:text-4xl md:mt-5">
                  {project.title}
                </h3>
                <hr className="border-white/5 border-t-2 mt-4 md:mt-5" />
                <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                  {project.results.map((result) => (
                    <li className="flex gap-2 text-sm md:text-base text-white/50">
                      <span>
                        <CheckCircleIcon className="size-5 md:size-6" />
                      </span>
                      <span>{result.title}</span>
                    </li>
                  ))}
                </ul>
                <a href={project.link} className="">
                  <button className="flex justify-center items-center bg-white text-gray-950 h-12 w-full md:w-auto md:px-6 rounded-xl font-semibold gap-2 mt-8">
                    <span>Visit Live Site</span>

                    <ArrowUpRightIcon className="size-4" />
                  </button>
                </a>
              </div>
              <div className="relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="mt-8 -mb-4 md:-md-0 lg:mt-0 lg:absolute lg:h-full lg:w-auto lg:max-w-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
