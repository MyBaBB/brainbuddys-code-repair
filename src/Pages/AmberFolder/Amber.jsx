import "./Amber.css";
import { Link } from "react-router-dom";
import AmberImg from "../../Images/Interface-crossEyedGirl.webp"; // Update image path if needed
import BlankBrain from "/BrainBuddy100px.png";
import ReactFavicons from "../../Components/ReactFavicon";
import Seo from "../../Components/Seo";

const Amber = () => {
  const skills = [
    "UI / UX Resurrection",
    "Figma / Wireframing",
    "Tailwind CSS",
    "Frontend Architecture",
    "User Research",
    "Design Systems",
    "Accessibility (a11y)",
    "Prototyping",
  ];

  return (
    <>
      <Seo
        title="Amber | Lead UI/UX Designer | Brain Buddy's"
        description="Meet Amber at Brain Buddy's—reviving lifeless interfaces with bold UI/UX design, accessible architecture, and custom frontend craft."
      />
      <ReactFavicons />
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center px-4 py-8 relative">
        {/* Background Glow Overlay */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-amber-500/10 blur-[120px] pointer-events-none rounded-full"></div>

        {/* Header / Navigation */}
        <header className="w-full max-w-4xl flex items-center justify-between mb-12 z-10">
          <Link
            to="/amainfrontpage"
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-400/50 transition-all text-amber-200 text-sm font-semibold shadow-lg group"
          >
            <span className="text-lg transition-transform group-hover:-translate-x-1">
              ←
            </span>
            <span>Back to Main Page</span>
          </Link>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Contact Button */}
            <a
              href="https://contact.mybabb.com/contactamber"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-xl bg-slate-900/90 border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:bg-amber-400/10 font-bold text-sm transition-all shadow-md active:scale-95"
            >
              Contact
            </a>

            {/* About Us Button */}
            <a
              href="https://about.us.mybabb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all shadow-md active:scale-95"
            >
              About Us
            </a>
          </div>
        </header>

        {/* Main Content Profile Card */}
        <main className="w-full max-w-4xl z-10 flex flex-col gap-12">
          {/* Profile Hero Box */}
          <section className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
            {/* Decorative Corner Accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>

            {/* Profile Image with Status Indicator */}
            <div className="relative group flex-shrink-0">
              <a href="https://contact.mybabb.com/contactamber">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-xl transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={AmberImg}
                    alt="Amber - Lead UI/UX Designer at Brain Buddy's Tech Support"
                    className="w-full h-full object-cover"
                  />
                </div>
              </a>
              <div className="absolute -bottom-3 -right-3 bg-slate-900 border border-slate-700 rounded-full px-3 py-1 flex items-center gap-2 shadow-lg">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Ready
                </span>
              </div>
            </div>

            {/* Profile Bio */}
            <div className="flex flex-col text-center md:text-left gap-3">
              <span className="text-amber-400 font-mono text-sm tracking-widest uppercase font-semibold">
                Lead UI/UX Designer & Interface Necromancer
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Amber
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-1">
                Putting clunky, lifeless layouts to rest—and bringing bold,
                user-centered interfaces back from the dead for Brain
                Buddy&apos;s Web Development Services. Obsessed with accessible
                design patterns, sharp wireframing, and seamless user journeys
                that actually survive real traffic.
              </p>

              {/* Brain Buddy Logo + Animated Pop-up Badge */}
              <div className="flex items-center justify-center md:justify-start mt-4">
                <a
                  href="https://mybabb.com/techsupportpage"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get BrainBuddy Tech Support & Code Repair"
                  className="group flex items-center gap-3 hover:opacity-95 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 rounded-xl"
                >
                  <div className="p-1 bg-slate-900/60 border border-slate-800 rounded-lg shrink-0 group-hover:border-amber-400/50 transition-colors">
                    <img
                      src={BlankBrain}
                      alt="BrainBuddy Tech Support Logo"
                      className="w-14 h-14 object-contain opacity-90"
                    />
                  </div>

                  {/* Pop-up Tooltip Badge inside the link */}
                  <div className="relative animate-bounce bg-amber-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-amber-300 flex items-center gap-1 group-hover:bg-amber-300 transition-colors">
                    <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-amber-400 group-hover:bg-amber-300 rotate-45 rounded-xs transition-colors"></span>
                    <span className="relative z-10 whitespace-nowrap">
                      Revive Your Site with BrainBuddy&apos;s
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </section>

          {/* Skills & Expertise Section */}
          <section id="skills" className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-slate-200 flex items-center gap-3">
              <span className="w-2 h-6 bg-amber-400 rounded-full"></span>
              Design & UX Expertise
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-amber-400/30 transition-all flex items-center justify-center text-center shadow-sm"
                >
                  <span className="text-slate-300 font-medium text-sm">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Landing Page Box */}
          <section className="bg-gradient-to-r from-slate-900 to-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex flex-col gap-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-amber-200">
                Looking for the main crypt?
              </h3>
              <p className="text-slate-400 text-sm">
                Explore all our features, services, and code-repair solutions
                over at mybabb.com.
              </p>
            </div>

            <a
              href="https://mybabb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/30 text-amber-300 font-mono text-sm font-semibold transition-all hover:border-amber-400/60"
            >
              Go to mybabb.com →
            </a>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-xs text-slate-500 border-t border-slate-800/60 pt-6 w-full max-w-4xl flex flex-col gap-2">
          <p>
            © {new Date().getFullYear()} Brain Buddy&apos;s Tech Support
            (brainbuddys.com). All rights reserved.
          </p>
          <p className="text-slate-600 text-[11px]">
            Brain Buddy&apos;s Tech Support is operated by Lead Developer Brett.
            Amber is a stylized brand persona representing UI/UX design
            workflows.
          </p>
        </footer>
      </div>
    </>
  );
};

export default Amber;