import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download, Sun, Moon } from "lucide-react";

// =========================================
// NAVIGATION LINKS
// =========================================

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  // { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // =========================================
  // ACTIVE SECTION DETECTION
  // =========================================

  useEffect(() => {
    let animationFrameId = null;

    const updateActiveSection = () => {
      const availableSections = navLinks
        .map((link) => ({
          id: link.href.slice(1),
          element: document.getElementById(link.href.slice(1)),
        }))
        .filter((section) => section.element);

      if (availableSections.length === 0) return;

      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;

      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );

      // -----------------------------------------
      // REACHED BOTTOM OF PAGE
      // -----------------------------------------

      if (scrollTop + viewportHeight >= documentHeight - 5) {
        setActiveSection((previous) => {
          const lastSection =
            availableSections[availableSections.length - 1].id;

          return previous === lastSection ? previous : lastSection;
        });

        return;
      }

      // -----------------------------------------
      // FIND CURRENT VISIBLE SECTION
      // -----------------------------------------

      const activationPoint = Math.min(180, viewportHeight * 0.3);

      let currentSection = availableSections[0].id;

      for (const section of availableSections) {
        const sectionTop = section.element.getBoundingClientRect().top;

        if (sectionTop <= activationPoint) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );
    };

    // -----------------------------------------
    // SCROLL HANDLER
    // -----------------------------------------

    const handleScroll = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrameId = null;
      });
    };

    // -----------------------------------------
    // INITIAL DETECTION
    // -----------------------------------------

    updateActiveSection();

    // -----------------------------------------
    // EVENT LISTENERS
    // -----------------------------------------

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    window.addEventListener("hashchange", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleScroll);

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  // =========================================
  // CLOSE MENU ON DESKTOP RESIZE
  // =========================================

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // =========================================
  // CLOSE MENU WITH ESCAPE KEY
  // =========================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =========================================
  // NAVIGATION HANDLER
  // =========================================

  const handleNavigation = (href) => {
    const sectionId = href.slice(1);

    setActiveSection(sectionId);
    setMenuOpen(false);
  };

  // =========================================
  // NAVIGATION LINK STYLES
  // =========================================

  const getLinkClass = (href) => {
    const isActive = activeSection === href.slice(1);

    return `
      relative rounded-lg
      px-2 py-2
      text-xs font-medium
      transition-all duration-300
      xl:px-3 xl:text-sm
      ${
        isActive
          ? "font-bold text-[var(--accent-color)]"
          : "text-[var(--text-secondary)] hover:text-[var(--accent-color)]"
      }
    `;
  };

  // =========================================
  // MOBILE LINK STYLES
  // =========================================

  const getMobileLinkClass = (href) => {
    const isActive = activeSection === href.slice(1);

    return `
      my-0.5 flex items-center
      rounded-xl px-4 py-3.5
      text-sm
      transition-all duration-200
      ${
        isActive
          ? "bg-[var(--bg-card)] font-semibold text-[var(--accent-color)]"
          : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--accent-color)]"
      }
    `;
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        fixed left-1/2 top-2 z-50
        w-[96%] max-w-7xl
        -translate-x-1/2
        rounded-2xl border
        shadow-xl backdrop-blur-2xl
        sm:top-3 sm:w-[95%]
        lg:top-5
      "
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
        boxShadow: "0 10px 30px var(--shadow-color)",
      }}
    >
      <nav
        aria-label="Main navigation"
        className="
          relative flex items-center justify-between
          gap-2 px-3 py-2.5
          sm:gap-3 sm:px-5 sm:py-3
          lg:px-4
          xl:px-6
        "
      >
        {/* =====================================
            LOGO + NAME
        ====================================== */}

        <a
          href="#home"
          onClick={() => handleNavigation("#home")}
          aria-label="Gopi Krishna homepage"
          className="
            flex min-w-0 shrink items-center
            gap-2 sm:gap-3
          "
        >
          <img
            src="/assets/gklogo.png"
            alt="GK Logo"
            className="
              h-6 w-6 shrink-0 object-contain
              sm:h-7 sm:w-7
              lg:h-8 lg:w-8
            "
          />

          <div className="flex min-w-0 flex-col">
            <span
              className="
                truncate text-xs font-bold
                tracking-wide
                text-[var(--text-primary)]
                sm:text-sm lg:text-base
              "
            >
              Gopi Krishna M
            </span>

            <span
              className="
                truncate text-[10px] font-medium
                text-[var(--accent-color)]
                sm:text-xs
              "
            >
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* =====================================
            DESKTOP NAVIGATION
        ====================================== */}

        <div
          className="
            hidden items-center gap-0
            lg:flex xl:gap-1 2xl:gap-2
          "
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavigation(link.href)}
              className={getLinkClass(link.href)}
              aria-current={
                activeSection === link.href.slice(1) ? "location" : undefined
              }
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* =====================================
            ACTION BUTTONS
        ====================================== */}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* RESUME DOWNLOAD */}

          <a
            href="/assets/Gopi_Krishna_Resume.pdf"
            download="Gopi_Krishna_Resume.pdf"
            aria-label="Download Resume"
            className="
              inline-flex items-center justify-center
              gap-1.5 rounded-xl
              bg-gradient-to-r from-cyan-500 to-blue-600
              px-2.5 py-2
              text-xs font-semibold text-white
              shadow-lg shadow-cyan-500/20
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-cyan-500/40
              min-[400px]:px-3
              sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm
            "
          >
            <Download size={15} className="shrink-0 sm:h-4 sm:w-4" />

            <span className="hidden min-[380px]:inline">Resume</span>
          </a>

          {/* THEME TOGGLE */}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl border
              text-[var(--accent-color)]
              transition-all duration-300
              hover:scale-105
              sm:h-10 sm:w-10
            "
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* MOBILE HAMBURGER BUTTON */}

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="
              relative z-[60]
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl
              text-[var(--text-primary)]
              transition-all duration-300
              hover:bg-[var(--bg-card)]
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-400
              lg:hidden
              sm:h-10 sm:w-10
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -45,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 45,
                  scale: 0.7,
                }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-center"
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* =====================================
          MOBILE NAVIGATION
      ====================================== */}

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className="
              absolute left-0 right-0 top-full
              z-50 mt-2
              overflow-hidden
              rounded-2xl border
              shadow-2xl
              lg:hidden
            "
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
              boxShadow: "0 15px 40px var(--shadow-color)",
            }}
          >
            <div
              className="
                flex max-h-[calc(100dvh-6rem)]
                flex-col overflow-y-auto
                overscroll-contain
                p-3 sm:p-4
              "
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleNavigation(link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={getMobileLinkClass(link.href)}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;