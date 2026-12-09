import { motion } from "motion/react";
import { Briefcase, CalendarDays, MapPin, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    role: "Associate Software Engineer – Frontend Developer",
    company: "Sabado Technologies Pvt. Ltd.",
    location: "Bangalore, Karnataka",
    duration: "March 2025 – July 2026",
    type: "Full-time",
    description:
      "Worked on web application development, focusing on frontend implementation and application functionality.",
    responsibilities: [
      "Developed responsive user interfaces using React.js and Angular.",
      "Built reusable components using JavaScript, TypeScript, HTML and CSS.",
      "Integrated REST APIs and worked on frontend debugging.",
      "Worked with role-based interfaces and application workflows.",
      "Gained working experience with Java, Spring Boot, Spring Data JPA and MySQL.",
      "Used Git, GitHub and Postman during development and testing.",
    ],
    technologies: [
      "React.js",
      "Angular",
      "JavaScript",
      "TypeScript",
      "Java",
      "Spring Boot",
      "MySQL",
      "Git",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-28 xl:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-56 w-56 rounded-full bg-cyan-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-56 w-56 rounded-full bg-blue-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="relative mx-auto w-full max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12 md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My career journey
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white min-[400px]:text-3xl sm:text-4xl md:text-5xl">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
            My professional journey, responsibilities and technologies I have
            worked with.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent sm:left-[27px]" />

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              className="relative min-w-0 pl-12 sm:pl-20"
            >
              {/* Timeline Icon */}
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900 text-cyan-400 shadow-lg shadow-cyan-500/10 sm:left-2 sm:h-12 sm:w-12">
                <Briefcase size={18} className="sm:h-5 sm:w-5" />
              </div>

              {/* Experience Card */}
              <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05] sm:rounded-3xl sm:p-6 md:p-8">
                {/* Employment Type */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-medium text-cyan-300 sm:text-xs">
                    {experience.type}
                  </span>
                </div>

                {/* Role */}
                <h3 className="mt-4 break-words text-lg font-bold leading-snug text-white min-[400px]:text-xl sm:text-2xl md:text-3xl">
                  {experience.role}
                </h3>

                {/* Company */}
                <p className="mt-2 break-words text-base font-semibold leading-7 text-cyan-400 sm:text-lg">
                  {experience.company}
                </p>

                {/* Date and Location */}
                <div className="mt-4 flex flex-col gap-3 text-xs text-slate-400 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:gap-x-6 sm:mt-5 sm:text-sm">
                  <span className="flex min-w-0 items-start gap-2">
                    <CalendarDays
                      size={16}
                      className="mt-0.5 shrink-0 text-cyan-400"
                    />
                    <span className="break-words">{experience.duration}</span>
                  </span>

                  <span className="flex min-w-0 items-start gap-2">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-cyan-400"
                    />
                    <span className="break-words">{experience.location}</span>
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <h4 className="mb-3 mt-6 text-sm font-semibold text-white sm:mb-4 sm:mt-7 sm:text-base">
                  Key Responsibilities
                </h4>

                <ul className="space-y-3 sm:space-y-3.5">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex min-w-0 items-start gap-2.5 text-xs leading-6 text-slate-400 sm:gap-3 sm:text-sm sm:leading-7"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-cyan-400 sm:h-[17px] sm:w-[17px]"
                      />

                      <span className="min-w-0 break-words">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <h4 className="mb-3 mt-6 text-sm font-semibold text-white sm:mb-4 sm:mt-7 sm:text-base">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-slate-900 px-2.5 py-2 text-[11px] text-slate-300 transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-300 sm:px-3 sm:text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;