import { motion } from "motion/react";
import { Code2, Laptop, Lightbulb, Rocket, ArrowUpRight } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive and reusable interfaces with React.js, Angular and modern web technologies.",
  },
  {
    icon: Laptop,
    title: "Full Stack Development",
    description:
      "Working with Java, Spring Boot, REST APIs and MySQL to develop application features.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Focused on writing clean code, debugging issues and continuously improving development skills.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description:
      "Exploring modern tools, frameworks and development practices to build better applications.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="
        relative w-full overflow-hidden
        px-4 py-20
        sm:px-6 sm:py-24
        md:px-8 md:py-28
        lg:px-10 lg:py-32
        xl:px-16
        2xl:px-20
      "
    >
      {/* Background Effects */}

      <div
        className="
          pointer-events-none absolute
          -left-20 top-20
          h-52 w-52 rounded-full
          bg-cyan-500/[0.05] blur-[100px]
          sm:h-72 sm:w-72
        "
      />

      <div
        className="
          pointer-events-none absolute
          -bottom-20 right-0
          h-56 w-56 rounded-full
          bg-violet-600/[0.05] blur-[110px]
          sm:h-80 sm:w-80
        "
      />

      {/* Main Container */}

      <div className="relative z-10 mx-auto w-full max-w-7xl 2xl:max-w-[1500px]">
        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="
            mx-auto mb-12
            max-w-3xl
            text-center
            sm:mb-16
            lg:mb-20
          "
        >
          <p
            className="
              mb-3
              text-xs font-semibold
              uppercase tracking-[0.2em]
              text-cyan-400
              sm:text-sm sm:tracking-[0.3em]
            "
          >
            Get to know me
          </p>

          <h2
            className="
              text-3xl font-bold
              leading-tight text-white
              sm:text-4xl
              md:text-5xl
              lg:text-5xl
            "
          >
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p
            className="
              mx-auto mt-4
              max-w-2xl
              text-sm leading-7
              text-slate-400
              sm:mt-5 sm:text-base sm:leading-8
            "
          >
            A little about my background, interests and approach to software
            development.
          </p>
        </motion.div>

        {/* Main Content Grid */}

        <div
          className="
            grid w-full
            grid-cols-1
            items-start
            gap-10
            sm:gap-12
            lg:grid-cols-2
            lg:gap-10
            xl:gap-16
            2xl:gap-20
          "
        >
          {/* About Content */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 w-full"
          >
            <h3
              className="
                text-2xl font-bold
                leading-snug text-white
                sm:text-3xl
                lg:text-2xl
                xl:text-3xl
                2xl:text-4xl
              "
            >
              Turning ideas into
              <span className="text-cyan-400"> web experiences.</span>
            </h3>

            <p
              className="
                mt-5
                text-sm leading-7
                text-slate-400
                sm:mt-6 sm:text-base sm:leading-8
              "
            >
              I'm Gopi Krishna M, a Full Stack Developer with a background in
              Computer Science Engineering and professional experience in
              software development.
            </p>

            <p
              className="
                mt-4
                text-sm leading-7
                text-slate-400
                sm:mt-5 sm:text-base sm:leading-8
              "
            >
              I work with frontend technologies such as React.js, Angular,
              JavaScript, TypeScript, HTML and CSS. I also have working
              knowledge of Java, Spring Boot, REST APIs and MySQL.
            </p>

            <p
              className="
                mt-4
                text-sm leading-7
                text-slate-400
                sm:mt-5 sm:text-base sm:leading-8
              "
            >
              I enjoy developing user-friendly applications, creating reusable
              components, integrating APIs and solving development problems. I
              continuously work on strengthening my technical skills through
              practical projects and learning.
            </p>

            {/* Explore Projects Link */}

            <a
              href="#projects"
              className="
                mt-7 inline-flex
                items-center gap-2
                text-sm font-semibold
                text-cyan-400
                transition-all duration-300
                hover:gap-4 hover:text-cyan-300
                sm:mt-8 sm:text-base
              "
            >
              Explore My Work
              <ArrowUpRight size={19} className="shrink-0" />
            </a>
          </motion.div>

          {/* Highlight Cards */}

          <div
            className="
              grid w-full min-w-0
              grid-cols-1
              gap-4
              min-[480px]:grid-cols-2
              sm:gap-5
            "
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -6,
                  }}
                  className="
                    group flex h-full
                    min-w-0 flex-col
                    rounded-xl
                    border border-white/10
                    bg-white/[0.03]
                    p-5
                    transition-all duration-300
                    hover:border-cyan-400/40
                    hover:bg-white/[0.06]
                    sm:rounded-2xl sm:p-5
                    md:p-6
                    lg:p-5
                    xl:p-6
                  "
                >
                  {/* Icon */}

                  <div
                    className="
                      mb-4 flex
                      h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-cyan-400/10
                      text-cyan-400
                      transition-all duration-300
                      group-hover:bg-cyan-400/20
                      group-hover:scale-105
                      sm:mb-5 sm:h-12 sm:w-12
                    "
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  {/* Card Title */}

                  <h4
                    className="
                      text-base font-semibold
                      leading-snug text-white
                      sm:text-lg
                    "
                  >
                    {item.title}
                  </h4>

                  {/* Card Description */}

                  <p
                    className="
                      mt-3
                      text-xs leading-6
                      text-slate-400
                      sm:text-sm sm:leading-7
                    "
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;