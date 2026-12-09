import { motion } from "motion/react";
import { Award, BadgeCheck, Medal, Trophy, Sparkles } from "lucide-react";

const certifications = [
  "Full Stack Developer Internship – KodNest Technologies & JLC (Dandes Academy)",
  "Web Development Internship – YHills",
  "Salesforce Developer Internship – SmartInternz",
  "AWS Cloud & Data Engineering Internship – EduSkills",
  "Cisco Networking Academy – Switching, Routing & Wireless Essentials",
];

const achievements = [
  {
    title: "Honor Award",
    subtitle: "2022 and 2024",
    icon: Medal,
  },
  {
    title: "Leadership Award",
    subtitle: "",
    icon: Trophy,
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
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
      {/* Background Glow */}

      <div
        className="
          pointer-events-none absolute
          -left-32 top-0
          h-56 w-56 rounded-full
          bg-blue-600/10 blur-[100px]
          sm:-left-40 sm:h-80 sm:w-80
          sm:blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          -right-32 bottom-0
          h-56 w-56 rounded-full
          bg-violet-600/10 blur-[100px]
          sm:-right-40 sm:h-80 sm:w-80
          sm:blur-[120px]
        "
      />

      {/* Main Container */}

      <div
        className="
          relative z-10 mx-auto
          w-full max-w-7xl
          2xl:max-w-[1500px]
        "
      >
        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mx-auto mb-12
            max-w-3xl text-center
            sm:mb-16
            lg:mb-20
          "
        >
          <div
            className="
              mb-4 flex
              flex-wrap items-center
              justify-center gap-2
              sm:mb-5 sm:gap-3
            "
          >
            <span className="h-px w-6 bg-cyan-400 sm:w-8" />

            <span
              className="
                text-xs font-bold
                uppercase tracking-[0.16em]
                text-cyan-400
                sm:text-sm sm:tracking-[0.2em]
              "
            >
              Continuous Learning
            </span>

            <span className="h-px w-6 bg-cyan-400 sm:w-8" />
          </div>

          <h2
            className="
              text-3xl font-bold
              leading-tight tracking-tight
              sm:text-4xl
              md:text-5xl
              lg:text-5xl
            "
          >
            Certifications &{" "}
            <span
              className="
                bg-gradient-to-r
                from-blue-400 via-violet-400 to-cyan-400
                bg-clip-text text-transparent
              "
            >
              Achievements
            </span>
          </h2>

          <p
            className="
              mx-auto mt-4
              max-w-xl
              text-sm leading-7
              sm:mt-5 sm:text-base sm:leading-8
            "
            style={{ color: "var(--text-secondary)" }}
          >
            Internship, training and recognition highlights.
          </p>
        </motion.div>

        {/* Two Column Layout */}

        <div
          className="
            grid w-full
            grid-cols-1
            items-stretch
            gap-5
            sm:gap-6
            lg:grid-cols-[1.8fr_1fr]
            xl:grid-cols-[1.9fr_1fr]
            xl:gap-7
            2xl:gap-8
          "
        >
          {/* Certifications & Training Panel */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              min-w-0 w-full
              rounded-2xl border
              p-5
              sm:rounded-3xl sm:p-7
              md:p-8
              lg:p-6
              xl:p-8
            "
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {/* Panel Heading */}

            <h3
              className="
                mb-6 flex
                items-center gap-2.5
                text-lg font-bold
                leading-snug
                sm:mb-7 sm:gap-3 sm:text-xl
                md:text-2xl
              "
              style={{ color: "var(--text-primary)" }}
            >
              <Sparkles
                size={22}
                className="
                  certification-heading-icon
                  shrink-0
                  sm:h-6 sm:w-6
                "
              />
              Certifications & Training
            </h3>

            {/* Certification List */}

            <ul className="space-y-5 sm:space-y-6">
              {certifications.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  className="
                    group flex min-w-0
                    items-start gap-3
                    sm:gap-4
                  "
                >
                  <BadgeCheck
                    size={19}
                    className="
                      certification-list-icon
                      mt-0.5 shrink-0
                      transition-transform duration-300
                      group-hover:scale-110
                      sm:h-5 sm:w-5
                    "
                  />

                  <span
                    className="
                      min-w-0 flex-1
                      break-words
                      text-sm leading-6
                      transition-colors duration-300
                      group-hover:text-cyan-400
                      sm:text-base sm:leading-7
                    "
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Achievements Panel */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="
              min-w-0 w-full
              rounded-2xl border
              p-5
              sm:rounded-3xl sm:p-7
              md:p-8
              lg:p-6
              xl:p-8
            "
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {/* Panel Heading */}

            <h3
              className="
                mb-6 flex
                items-center gap-2.5
                text-lg font-bold
                leading-snug
                sm:mb-7 sm:gap-3 sm:text-xl
                md:text-2xl
              "
              style={{ color: "var(--text-primary)" }}
            >
              <Award
                size={22}
                className="
                  certification-heading-icon
                  shrink-0
                  sm:h-6 sm:w-6
                "
              />
              Achievements
            </h3>

            {/* Achievement List */}

            <ul className="space-y-6 sm:space-y-8">
              {achievements.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.15,
                    }}
                    className="
                      group flex
                      items-start gap-3
                      sm:gap-4
                    "
                  >
                    {/* Achievement Icon */}

                    <div className="achievement-icon-box">
                      <Icon
                        size={21}
                        className="
                          achievement-icon
                          transition-transform duration-300
                          group-hover:scale-110
                        "
                      />
                    </div>

                    {/* Achievement Details */}

                    <div className="min-w-0 pt-1">
                      <h4
                        className="
                          break-words
                          text-base font-bold
                          leading-snug
                          transition-colors duration-300
                          group-hover:text-cyan-400
                          sm:text-lg
                        "
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.title}
                      </h4>

                      {item.subtitle && (
                        <p
                          className="
                            mt-1
                            text-sm leading-6
                            sm:text-base
                          "
                          style={{
                            color: "var(--text-secondary)",
                          }}
                        >
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;