import { Link, Outlet } from "react-router-dom";
import { motion } from "framer-motion";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-slate-50">
      {/* Left branding panel */}
      <div className="hidden md:flex flex-col justify-between bg-brand-gradient text-white p-12 relative overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 6 }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/10"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 8 }}
        />

        <Link to="/" className="flex items-center gap-2 z-10">
          <img src="/images/logo.png" alt="Learnfy AI" className="w-10 h-10 rounded-lg" />
          <span className="font-extrabold text-xl">Learnfy AI</span>
        </Link>

        <div className="z-10">
          <h1 className="text-4xl font-extrabold leading-tight mb-4">
            Learn Smarter with<br /> AI-Powered Study Support
          </h1>
          <p className="text-white/80 max-w-md">
            Share notes, resolve doubts instantly, generate quizzes, and build a personalized
            study plan — all powered by AI.
          </p>
        </div>

        <p className="text-white/60 text-sm z-10">Learn • Connect • Grow</p>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="md:hidden flex items-center gap-2 mb-8 justify-center">
            <img src="/images/logo.png" alt="Learnfy AI" className="w-9 h-9 rounded-lg" />
            <span className="font-extrabold text-lg text-slate-800">Learnfy AI</span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
