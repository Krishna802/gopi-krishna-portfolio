import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { ArrowRight, Download, Mail, UserPlus } from "lucide-react";

import { FaReact, FaAngular, FaJava } from "react-icons/fa";
import { SiSpring } from "react-icons/si";

const technologies = [
  {
    name: "React",
    icon: FaReact,
    position: "top-[12%] left-[-2%] sm:top-8 sm:-left-8",
  },
  {
    name: "Angular",
    icon: FaAngular,
    position: "top-[12%] right-[-2%] sm:top-28 sm:-right-12",
  },
  {
    name: "Java",
    icon: FaJava,
    position: "bottom-[12%] left-[-2%] sm:bottom-28 sm:-left-12",
  },
  {
    name: "Spring Boot",
    icon: SiSpring,
    position: "bottom-[12%] right-[-2%] sm:bottom-8 sm:-right-8",
  },
];

const roles = [
  "Full Stack Developer",
  "React Developer",
  "Angular Developer",
  "Java Developer",
  "Frontend Developer",
];

function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Animated typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && typedText === currentRole) {
      delay = 1500;
    }

    if (isDeleting && typedText === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          currentRole.substring(0, typedText.length + (isDeleting ? -1 : 1)),
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="
        relative flex min-h-screen w-full items-center
        overflow-hidden
        px-4 py-24
        sm:px-6 sm:py-28
        md:px-8
        lg:px-10 lg:py-32
        xl:px-16
        2xl:px-20
      "
    >
      {/* Background Effects */}

      <div
        className="
        pointer-events-none absolute
        left-[10%] top-20
        h-48 w-48 rounded-full
        bg-cyan-500/10 blur-[100px]
        sm:h-72 sm:w-72 sm:blur-[120px]
      "
      />

      <div
        className="
        pointer-events-none absolute
        bottom-10 right-[10%]
        h-56 w-56 rounded-full
        bg-violet-600/10 blur-[100px]
        sm:h-80 sm:w-80 sm:blur-[130px]
      "
      />

      {/* Main Container */}

      <div
        className="
        relative z-10 mx-auto grid w-full
        max-w-7xl items-center
        gap-12
        md:gap-14
        lg:grid-cols-2 lg:gap-10
        xl:gap-16
        2xl:max-w-[1500px] 2xl:gap-24
      "
      >
        {/* LEFT CONTENT */}

        <div
          className="
          min-w-0 w-full
          text-center
          lg:text-left
        "
        >
          {/* Greeting */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="
              mb-3
              text-base text-slate-400
              sm:text-lg
              lg:text-xl
            "
          >
            Hello, I'm
          </motion.p>

          {/* Name */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              break-words
              text-[clamp(2.25rem,6vw,4rem)]
              font-extrabold
              leading-tight tracking-tight
            "
          >
            Gopi Krishna
          </motion.h1>

          {/* Professional Headline */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="
              mt-3 flex flex-wrap
              items-center justify-center
              gap-x-2 gap-y-1
              text-[10px] font-bold
              uppercase tracking-wide
              text-cyan-400
              min-[400px]:text-xs
              sm:text-sm
              lg:justify-start lg:text-sm
              xl:text-base
            "
          >
            <span>Full Stack Developer</span>
            <span className="text-slate-500">|</span>
            <span>React.js</span>
            <span className="text-slate-500">|</span>
            <span>Angular</span>
            <span className="text-slate-500">|</span>
            <span>Java</span>
            <span className="text-slate-500">|</span>
            <span>Spring Boot</span>
          </motion.p>

          {/* Animated Role */}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="
              mt-5 min-h-[36px]
              text-lg font-semibold
              sm:text-2xl
              lg:text-xl
              xl:text-2xl
            "
          >
            <span className="text-[var(--text-primary)]">I'm a </span>

            <span className="text-[var(--accent-color)]">{typedText}</span>

            <span className="animate-pulse text-[var(--accent-color)]">|</span>
          </motion.h2>

          {/* Description */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-7
              text-slate-400
              sm:text-base sm:leading-8
              lg:mx-0
              xl:text-lg
            "
          >
            I build responsive and user-friendly web applications using modern
            frontend technologies and Java-based backend tools. Passionate about
            creating clean interfaces and practical software solutions.
          </motion.p>

          {/* Action Buttons */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="
              mt-8 flex w-full
              flex-col items-stretch
              justify-center gap-3
              min-[480px]:flex-row
              min-[480px]:flex-wrap
              min-[480px]:items-center
              sm:mt-9 sm:gap-4
              lg:justify-start
            "
          >
            {/* Download Resume */}

            <a
              href="/assets/Gopi_Krishna_Resume.pdf"
              download
              className="
                inline-flex w-full
                items-center justify-center gap-2
                rounded-xl
                bg-gradient-to-r from-cyan-500 to-blue-600
                px-5 py-3
                text-sm font-semibold text-white
                shadow-lg shadow-cyan-500/20
                transition duration-300
                hover:-translate-y-1
                hover:shadow-cyan-500/40
                min-[480px]:w-auto
                sm:px-6 sm:py-3.5 sm:text-base
              "
            >
              <Download size={19} />
              Download Resume
            </a>

            {/* Contact Me */}

            <a
              href="#contact"
              className="
                inline-flex w-full
                items-center justify-center gap-2
                rounded-xl
                border border-white/15
                bg-white/5
                px-5 py-3
                text-sm font-semibold text-white
                transition duration-300
                hover:-translate-y-1
                hover:border-cyan-400/50
                hover:text-cyan-300
                min-[480px]:w-auto
                sm:px-6 sm:py-3.5 sm:text-base
              "
            >
              <Mail size={19} />
              Contact Me
              <ArrowRight size={17} />
            </a>

            {/* Let's Connect */}

            <a
              href="https://forms.gle/ymDqXDFYkbGf83VU7"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex w-full
                items-center justify-center gap-2
                rounded-xl
                border border-emerald-400/30
                bg-emerald-400/10
                px-5 py-3
                text-sm font-semibold text-emerald-300
                transition duration-300
                hover:-translate-y-1
                hover:border-emerald-400
                hover:bg-emerald-400/20
                min-[480px]:w-auto
                sm:px-6 sm:py-3.5 sm:text-base
              "
            >
              <UserPlus size={19} />
              Let's Connect
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT VISUAL */}

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="
            relative mx-auto flex
            aspect-square
            w-[min(86vw,420px)]
            items-center justify-center
            lg:w-full lg:max-w-[440px]
            xl:max-w-[500px]
            2xl:max-w-[540px]
          "
        >
          {/* Decorative Circles */}

          <div
            className="
            absolute inset-[16%]
            rounded-full border
            border-cyan-400/30
          "
          />

          <div
            className="
            absolute inset-[3%]
            rounded-full border
            border-violet-400/30
          "
          />

          {/* Outer Orbiting Balls */}

          <motion.div
            className="pointer-events-none absolute inset-[3%]"
            animate={{ rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Cyan Ball */}

            <div
              className="
              absolute -top-1 left-1/2
              h-3 w-3 -translate-x-1/2
              rounded-full bg-cyan-400
              shadow-lg shadow-cyan-400/80
              sm:h-4 sm:w-4
            "
            />

            {/* Violet Ball */}

            <div
              className="
              absolute bottom-[8%] right-[2%]
              h-2.5 w-2.5 rounded-full
              bg-violet-500
              shadow-lg shadow-violet-500/80
              sm:h-3 sm:w-3
            "
            />

            {/* Blue Ball */}

            <div
              className="
              absolute bottom-[8%] left-[2%]
              h-2.5 w-2.5 rounded-full
              bg-blue-500
              shadow-lg shadow-blue-500/80
              sm:h-3 sm:w-3
            "
            />
          </motion.div>

          {/* Inner Orbiting Ball */}

          <motion.div
            className="pointer-events-none absolute inset-[16%]"
            animate={{ rotate: -360 }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div
              className="
              absolute top-1/2 -right-1
              h-2.5 w-2.5 -translate-y-1/2
              rounded-full bg-pink-400
              shadow-lg shadow-pink-400/80
              sm:h-3 sm:w-3
            "
            />

            <div
              className="
              absolute bottom-[5%] left-1/4
              h-2 w-2 rounded-full
              bg-cyan-300
              shadow-lg shadow-cyan-300/80
            "
            />
          </motion.div>

          {/* Main Profile Image */}

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative z-10
              flex items-center justify-center
              h-[76%] w-[76%]
            "
          >
            <div
              className="
              h-full w-full
              overflow-hidden rounded-full
              border-[3px] border-cyan-400
              shadow-2xl shadow-cyan-500/30
              sm:border-4
            "
            >
              <img
                src="/assets/gk1.png"
                alt="Gopi Krishna M"
                loading="eager"
                className="
                  h-full w-full
                  rounded-full
                  object-cover object-center
                "
              />
            </div>
          </motion.div>

          {/* Floating Technology Cards */}

          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
                className={`
                  absolute z-20
                  flex items-center gap-1.5
                  whitespace-nowrap
                  rounded-lg border
                  px-2.5 py-2
                  text-[10px] font-medium
                  shadow-xl backdrop-blur-lg
                  sm:gap-2 sm:rounded-xl
                  sm:px-4 sm:py-3
                  sm:text-sm
                  ${tech.position}
                `}
              >
                <Icon
                  size={17}
                  className="shrink-0 text-[var(--accent-color)] sm:h-5 sm:w-5"
                />

                {tech.name}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;