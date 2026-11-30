import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

// 👇 PASTE YOUR WEB3FORMS ACCESS KEY HERE
const WEB3FORMS_ACCESS_KEY = "112b403c-b71d-42b2-b87e-d6a178c16fa4";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: "Manoj Kumar Portfolio",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <footer id="contact" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-black/10 dark:border-white/10">
          {/* Left Contact Info */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold">
                INITIATE CONVERSATION
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-2">
                Let’s Build Reliable Software Together.
              </h2>
              <p className="text-base opacity-80 leading-relaxed mt-4 max-w-lg">
                Currently seeking entry-level MERN Stack Developer roles where I
                can contribute to React frontends, Node/Express APIs, and
                MongoDB data workflows.
              </p>

              <div className="space-y-3.5 pt-6 font-mono text-xs">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 hover:text-[#FF4D1C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF4D1C]" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-3 hover:text-[#FF4D1C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF4D1C]" />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="flex items-center gap-3 opacity-80">
                  <MapPin className="w-4 h-4 text-[#FF4D1C]" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-6">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-black/20 dark:border-white/20 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-black/20 dark:border-white/20 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Quick Message Form */}
          <div className="lg:col-span-6">
            <RevealOnScroll delay={120}>
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#13151B] space-y-5"
              >
                <div className="font-mono text-xs uppercase tracking-wider opacity-70">
                  Direct Message Dispatch
                </div>

                {status === "success" ? (
                  <div className="p-6 border border-[#FF4D1C] bg-[#FF4D1C]/10 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF4D1C] uppercase">
                      <CheckCircle2 className="w-4 h-4" /> Message Sent
                      Successfully
                    </div>
                    <p className="text-sm opacity-90">
                      Thank you! Your message has been delivered directly to
                      Manoj’s inbox.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-2 font-mono text-xs underline opacity-75 hover:opacity-100"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    {status === "error" && (
                      <div className="p-3.5 border border-red-500/50 bg-red-500/10 flex items-center gap-2 text-xs text-red-600 dark:text-red-400 font-mono">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>
                          Failed to send. Please check your connection or email
                          directly.
                        </span>
                      </div>
                    )}

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5 opacity-75">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Recruiter / Engineering Lead"
                        className="w-full px-3.5 py-2.5 bg-transparent border border-black/20 dark:border-white/20 font-sans text-sm focus:outline-none focus:border-[#FF4D1C]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5 opacity-75">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 bg-transparent border border-black/20 dark:border-white/20 font-sans text-sm focus:outline-none focus:border-[#FF4D1C]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider mb-1.5 opacity-75">
                        Role or Project Brief
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Hi Manoj, we'd love to discuss an entry-level MERN Stack opportunity..."
                        className="w-full px-3.5 py-2.5 bg-transparent border border-black/20 dark:border-white/20 font-sans text-sm focus:outline-none focus:border-[#FF4D1C]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#111111] dark:bg-white text-[#F7F6F2] dark:text-[#0C0D10] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#FF4D1C] dark:hover:bg-[#FF4D1C] dark:hover:text-white transition-colors disabled:opacity-50"
                    >
                      {status === "submitting" ? "Sending..." : "Send Message"}
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </form>
            </RevealOnScroll>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs opacity-65">
          <span>
            © {new Date().getFullYear()} MANOJ KUMAR. ALL RIGHTS RESERVED.
          </span>
        </div>
      </div>
    </footer>
  );
}
