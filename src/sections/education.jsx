import { motion } from "motion/react";
import { GraduationCap, CalendarDays, MapPin, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering",
    institution: "GATES Institute of Technology",
    location: "Gooty, Andhra Pradesh",
    duration: "2021 – 2024",
    score: "7.91 CGPA",
  },
  {
    degree: "Diploma",
    specialization: "Electronics and Communication Engineering",
    institution: "Brindavan Institute of Technology & Science",
    location: "Andhra Pradesh",
    duration: "2018 – 2021",
    score: "9.4 CGPA",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    specialization: "Secondary Education",
    institution: "SSC",
    location: "Andhra Pradesh",
    duration: "2017 – 2018",
    score: "8.7 CGPA",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-28 xl:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-56 w-56 rounded-full bg-cyan-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-56 w-56 rounded-full bg-blue-500/5 blur-[100px] sm:h-72 sm:w-72" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12 md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Academic background
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white min-[400px]:text-3xl sm:text-4xl md:text-5xl">
            My <span className="text-cyan-400">Education</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
            My academic journey and educational qualifications.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-7">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -6 }}
              className={`group min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05] sm:rounded-3xl sm:p-7 md:p-8 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Card Top */}
              <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                {/* Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                  <GraduationCap size={22} className="sm:h-7 sm:w-7" />
                </div>

                {/* Duration Badge */}
                <span className="max-w-full rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-medium text-cyan-300 sm:px-4 sm:text-xs">
                  {item.duration}
                </span>
              </div>

              {/* Degree */}
              <h3 className="mt-5 break-words text-lg font-bold leading-snug text-white sm:mt-6 sm:text-xl md:text-2xl">
                {item.degree}
              </h3>

              {/* Specialization */}
              <p className="mt-2 text-sm font-medium leading-6 text-cyan-400 sm:text-base">
                {item.specialization}
              </p>

              {/* Institution */}
              <p className="mt-4 break-words text-sm leading-6 text-slate-300 sm:text-base">
                {item.institution}
              </p>

              {/* Location and Duration */}
              <div className="mt-4 flex flex-col gap-3 text-xs text-slate-400 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:gap-x-5 sm:text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <MapPin size={15} className="shrink-0 text-cyan-400" />
                  <span className="break-words">{item.location}</span>
                </span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={15} className="shrink-0 text-cyan-400" />
                  {item.duration}
                </span>
              </div>

              {/* Score */}
              <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2.5 sm:mt-6 sm:px-4 sm:py-3">
                <Award
                  size={17}
                  className="shrink-0 text-cyan-400 sm:h-[18px] sm:w-[18px]"
                />

                <span className="text-xs font-semibold text-white sm:text-sm">
                  {item.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;