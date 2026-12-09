import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full overflow-hidden border-t border-white/10 bg-slate-950 px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 sm:gap-6 md:flex-row">
        {/* Logo */}
        <a
          href="#home"
          aria-label="Back to homepage"
          className="flex shrink-0 items-center justify-center"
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
        </a>

        {/* Copyright */}
        <p className="text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
          © {new Date().getFullYear()} Gopi Krishna M. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 sm:gap-5">
          <a
            href="https://github.com/Krishna802"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-cyan-400"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://linkedin.com/in/gk-gopi-krishna802"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:text-cyan-400"
          >
            <FaLinkedin size={20} />
          </a>

          {/* Back To Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>

      {/* Bottom Credit */}
      <div className="mx-auto mt-6 flex max-w-7xl flex-wrap items-center justify-center gap-1.5 border-t border-white/5 pt-5 text-center text-[11px] leading-relaxed text-slate-600 sm:mt-7 sm:pt-6 sm:text-xs">
        <span>Built with React, Tailwind CSS and Motion</span>

        <Heart size={12} className="shrink-0 fill-cyan-400 text-cyan-400" />
      </div>
    </footer>
  );
}

export default Footer;