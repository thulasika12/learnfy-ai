import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiFileText,
  FiUpload,
  FiMessageCircle,
  FiFileText as FiSummary,
  FiHelpCircle,
  FiUsers,
  FiUser,
  FiSettings,
  FiShield,
  FiCalendar,
  FiLayers,
} from "react-icons/fi";
import { useAuth } from "../hooks/useAuth";

const studentLinks = [
  { to: "/dashboard", label: "Dashboard", icon: FiHome },
  { to: "/notes", label: "Notes", icon: FiFileText },
  { to: "/notes/upload", label: "Upload Note", icon: FiUpload },
  { to: "/ai/chat", label: "AI Doubt Solver", icon: FiMessageCircle },
  { to: "/ai/summary", label: "AI Summarizer", icon: FiSummary },
  { to: "/ai/quiz", label: "Quiz Generator", icon: FiHelpCircle },
  { to: "/ai/planner", label: "Study Planner", icon: FiCalendar },
  { to: "/ai/flashcards", label: "Flashcards", icon: FiLayers },
  { to: "/groups", label: "Study Groups", icon: FiUsers },
];

const teacherLinks = [
  { to: "/teacher/dashboard", label: "Dashboard", icon: FiHome },
  { to: "/notes", label: "Notes & Resources", icon: FiFileText },
  { to: "/notes/upload", label: "Upload Material", icon: FiUpload },
  { to: "/ai/chat", label: "AI Assistant", icon: FiMessageCircle },
  { to: "/groups", label: "Study Groups", icon: FiUsers },
];

const adminLinks = [
  { to: "/admin/dashboard", label: "Admin Dashboard", icon: FiShield },
  { to: "/notes", label: "All Notes", icon: FiFileText },
];

const commonLinks = [
  { to: "/profile", label: "Profile", icon: FiUser },
  { to: "/settings", label: "Settings", icon: FiSettings },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { user } = useAuth();

  let links = studentLinks;
  if (user?.role === "teacher") links = teacherLinks;
  if (user?.role === "admin") links = adminLinks;

  const NavItems = () => (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={onClose}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
          }
        >
          <link.icon size={18} />
          {link.label}
        </NavLink>
      ))}
      <div className="border-t border-slate-100 my-3" />
      {commonLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={onClose}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
          }
        >
          <link.icon size={18} />
          {link.label}
        </NavLink>
      ))}
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16 border-r border-slate-100 bg-white/60 backdrop-blur-md p-4 gap-1 overflow-y-auto">
        <NavItems />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-white p-4 flex flex-col gap-1 shadow-xl">
            <div className="flex items-center gap-2 mb-4 px-2">
              <img src="/images/logo.png" alt="Learnfy AI" className="w-8 h-8 rounded-lg" />
              <span className="font-bold text-slate-800">Learnfy AI</span>
            </div>
            <NavItems />
          </aside>
        </div>
      )}
    </>
  );
}
