import { motion } from "motion/react";

import {
  ExternalLink,
  Code2,
  Layers3,
  Database,
  LockKeyhole,
  Server,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "TaskFlow",
    category: "Full Stack Web Application",
    description:
      "A full stack task management system with role-based access, task approval workflows and notification APIs.",
    technologies: [
      "React",
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "Tailwind CSS",
    ],
    icon: Layers3,
    featured: true,
    github: "https://github.com/Krishna802/TaskFlow",
    demo: "",
  },
  {
    title: "RingPe CUG Dashboard",
    category: "Dashboard Application",
    description:
      "A dashboard project from my software development portfolio. Detailed features and my specific contributions can be added here.",
    technologies: [],
    icon: Database,
    github: "",
    demo: "",
  },
  {
    title: "Krus Pay",
    category: "Application Project",
    description:
      "A project from my development portfolio. Detailed functionality and implementation information can be added here.",
    technologies: [],
    icon: LockKeyhole,
    github: "",
    demo: "",
  },
  {
    title: "LSMS / HMS",
    category: "Management System",
    description:
      "A management system project included in my development portfolio. Project details can be expanded with verified features.",
    technologies: [],
    icon: Server,
    github: "",
    demo: "",
  },
  {
    title: "MLive",
    category: "Application Project",
    description:
      "An application project from my development portfolio. A detailed overview will be added after confirming the project scope.",
    technologies: [],
    icon: Code2,
    github: "",
    demo: "",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-28 xl:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-56 w-56 rounded-full bg-cyan-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-56 w-56 rounded-full bg-violet-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12 md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My recent work
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white min-[400px]:text-3xl sm:text-4xl md:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
            A selection of projects that reflect my development experience and
            technical interests.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-7 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className={`project-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border transition duration-300 hover:shadow-xl sm:rounded-3xl ${
                  project.featured
                    ? "project-card-featured md:col-span-2 xl:col-span-1"
                    : ""
                }`}
              >
                {/* Project Visual */}
                <div className="relative flex h-40 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/20 sm:h-48 md:h-52">
                  {/* Glow */}
                  <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl transition duration-500 group-hover:scale-150 sm:h-40 sm:w-40" />

                  {/* Project Icon */}
                  <div
                    className="
                    project-icon-box
                    relative flex h-16 w-16
                    items-center justify-center
                    rounded-2xl border
                    shadow-xl
                    transition duration-500
                    group-hover:scale-110
                    group-hover:rotate-3
                    sm:h-20 sm:w-20
                  "
                  >
                    <Icon
                      size={30}
                      className="
                      project-icon
                      sm:h-[38px] sm:w-[38px]
                    "
                    />
                  </div>

                  {/* Featured Badge */}

                  {project.featured && (
                    <span
                    className="
                    featured-project-badge
                    absolute right-3 top-3
                    rounded-full border
                    px-3 py-1.5
                    text-[11px] font-semibold
                    sm:right-4 sm:top-4 sm:text-xs
                  "
                    >
                      Featured
                    </span>
                  )}
                </div>

                {/* Project Details */}
                <div className="flex flex-1 flex-col p-4 sm:p-6 md:p-7">
                  {/* Category */}
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400 sm:text-xs">
                    {project.category}
                  </p>

                  {/* Title */}
                  <h3 className="mt-3 break-words text-lg font-bold text-white transition duration-300 group-hover:text-cyan-300 sm:text-xl">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 flex-1 break-words text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {project.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="max-w-full break-words rounded-md border border-white/10 bg-slate-900 px-2 py-1.5 text-[10px] text-slate-300 transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-300 sm:px-2.5 sm:text-xs"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Project Links */}
                  {(project.github || project.demo) && (
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-4 sm:mt-7 sm:pt-5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors duration-300 hover:text-cyan-400 sm:text-sm"
                        >
                          <FaGithub size={17} />
                          GitHub
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live demo`}
                          className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors duration-300 hover:text-cyan-400 sm:text-sm"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-9 px-2 text-center sm:mt-12"
        >
          <p className="text-xs leading-6 text-slate-500 sm:text-sm">
            More project details and demonstrations can be added as they are
            ready to showcase.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;