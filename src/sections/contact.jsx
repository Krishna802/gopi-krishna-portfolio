import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9652678828",
    link: "tel:+919652678828",
  },
  {
    icon: Mail,
    label: "Email",
    value: "gopikrishna802002@gmail.com",
    link: "mailto:gopikrishna802002@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bangalore, Karnataka, India",
    link: null,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "gk-gopi-krishna802",
    link: "https://linkedin.com/in/gk-gopi-krishna802",
    external: true,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/Krishna802",
    link: "https://github.com/Krishna802",
    external: true,
  },
];

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto = `mailto:gopikrishna802002@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-28 xl:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-56 w-56 rounded-full bg-blue-600/10 blur-[100px] sm:-left-40 sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:-right-40 sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-12 md:mb-14"
        >
          <div className="mb-4 flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="h-px w-5 bg-cyan-400 sm:w-7" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400 sm:text-sm sm:tracking-[0.2em]">
              Get in touch
            </span>

            <span className="h-px w-5 bg-cyan-400 sm:w-7" />
          </div>

          <h2 className="text-2xl font-bold leading-tight tracking-tight min-[400px]:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:mt-5 sm:text-base sm:leading-8"
            style={{ color: "var(--text-secondary)" }}
          >
            Have an opportunity, project idea or a role that fits my skills? I
            would be glad to connect.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-7 xl:gap-8">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 rounded-2xl border p-5 sm:rounded-3xl sm:p-7 md:p-8"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "0 22px 70px var(--shadow-color)",
              backdropFilter: "blur(18px)",
            }}
          >
            <h3
              className="text-xl font-bold sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Contact Details
            </h3>

            <p
              className="mt-2 text-sm leading-7 sm:mt-3"
              style={{ color: "var(--text-secondary)" }}
            >
              Reach out through any of the channels below.
            </p>

            {/* Contact List */}
            <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-6">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                    className="group flex min-w-0 items-center gap-3 sm:gap-4"
                  >
                    {/* Icon */}
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/10 sm:h-12 sm:w-12"
                      style={{
                        backgroundColor: "rgba(88,166,255,0.10)",
                        borderColor: "var(--border-color)",
                        color: "var(--accent-color)",
                      }}
                    >
                      <Icon size={18} className="sm:h-5 sm:w-5" />
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <p
                        className="text-xs font-bold sm:text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.label}
                      </p>

                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          className="mt-1 block break-all text-xs leading-6 transition-colors duration-300 hover:text-cyan-400 sm:text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="mt-1 break-words text-xs leading-6 sm:text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Send Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 rounded-2xl border p-5 sm:rounded-3xl sm:p-7 md:p-8"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "0 22px 70px var(--shadow-color)",
              backdropFilter: "blur(18px)",
            }}
          >
            <h3
              className="mb-6 text-xl font-bold sm:mb-7 sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Send a Message
            </h3>

            {/* Form Fields */}
            <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              {/* Name */}
              <div className="mb-5 flex min-w-0 flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 sm:px-4"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Email */}
              <div className="mb-5 flex min-w-0 flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-semibold sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 sm:px-4"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Subject */}
              <div className="mb-5 flex min-w-0 flex-col gap-2 sm:col-span-2">
                <label
                  htmlFor="contact-subject"
                  className="text-xs font-semibold sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 sm:px-4"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Message */}
              <div className="mb-5 flex min-w-0 flex-col gap-2 sm:col-span-2 sm:mb-6">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message..."
                  required
                  rows={5}
                  className="min-h-32 w-full min-w-0 resize-y rounded-xl border px-3.5 py-3 text-sm leading-6 outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 sm:min-h-36 sm:px-4"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20 active:scale-[0.98] sm:w-auto sm:min-w-48 sm:gap-3 sm:px-6"
            >
              <Send size={17} />
              Open Email App
            </button>

            {/* Form Note */}
            <p
              className="mt-4 text-xs leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              This form opens your device's email application. It does not send
              data to a website or server.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;