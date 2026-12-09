import { motion } from "motion/react";
import { Code2, Server, Database, Wrench, CheckCircle2 } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    description: "Building modern and responsive user interfaces.",
    skills: [
      "React.js",
      "Angular",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Developing application logic and REST APIs.",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
    ],
  },
  {
    title: "Database",
    icon: Database,
    description: "Working with relational database technologies.",
    skills: ["MySQL", "SQL"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    description: "Development, testing and collaboration tools.",
    skills: ["Git", "GitHub", "Postman", "VS Code", "IntelliJ IDEA", "Maven"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-4 py-16
      sm:px-6 sm:py-20
      md:px-8 md:py-24
      lg:px-10 lg:py-28
      xl:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center
          sm:mb-12
          md:mb-14
          lg:mb-16"
        >
          <p
            className="mb-3 text-xs font-semibold uppercase
            tracking-[0.2em] text-cyan-400
            sm:text-sm sm:tracking-[0.3em]"
          >
            My technical expertise
          </p>

          <h2
            className="text-3xl font-bold leading-tight text-white
            sm:text-4xl
            md:text-5xl"
          >
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-2xl px-1
            text-sm leading-7 text-slate-400
            sm:mt-5 sm:text-base sm:leading-8"
          >
            Technologies and tools I use to develop, build and maintain web
            applications.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div
          className="grid grid-cols-1 gap-4
          sm:gap-5
          md:grid-cols-2 md:gap-6
          lg:gap-7
          xl:gap-8"
        >
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="min-w-0 rounded-2xl
                border border-white/10
                bg-white/[0.03]
                p-4 backdrop-blur-lg
                transition-all duration-300
                hover:border-cyan-400/30
                hover:bg-white/[0.05]
                sm:p-5
                md:p-6
                lg:p-7"
              >
                {/* Card Header */}
                <div
                  className="flex min-w-0 items-center gap-3
                  sm:gap-4"
                >
                  {/* Icon */}
                  <div
                    className="flex h-11 w-11 shrink-0
                    items-center justify-center rounded-xl
                    bg-gradient-to-br from-cyan-500/20
                    to-blue-600/20 text-cyan-400
                    sm:h-12 sm:w-12
                    md:h-14 md:w-14"
                  >
                    <Icon
                      size={24}
                      className="sm:h-[25px] sm:w-[25px]
                      md:h-[27px] md:w-[27px]"
                    />
                  </div>

                  {/* Title and Description */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="break-words text-base
                      font-bold leading-snug text-white
                      sm:text-lg
                      md:text-xl"
                    >
                      {group.title}
                    </h3>

                    <p
                      className="mt-1 text-xs leading-relaxed
                      text-slate-400
                      sm:text-sm"
                    >
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="my-5 h-px bg-white/10
                  sm:my-6
                  md:my-7"
                />

                {/* Skills */}
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex max-w-full
                      items-center gap-1.5
                      rounded-lg border border-white/10
                      bg-slate-900/70
                      px-2.5 py-2
                      text-xs leading-tight text-slate-300
                      transition-all duration-300
                      hover:border-cyan-400/40
                      hover:text-cyan-300
                      sm:gap-2 sm:px-3 sm:text-sm"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-cyan-400
                        sm:h-[15px] sm:w-[15px]"
                      />

                      <span className="break-words">{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;