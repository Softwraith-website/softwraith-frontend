import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  Mail,
  Briefcase,
  CreditCard,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Logo from "../../components/ui/Logo";

const links = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/courses", icon: BookOpen, label: "Courses" },
  { to: "/admin/users", icon: Users, label: "Users" },
  { to: "/admin/enrollments", icon: GraduationCap, label: "Enrollments" },
  { to: "/admin/contacts", icon: Mail, label: "Contacts" },
  { to: "/admin/services", icon: Briefcase, label: "Services" },
  { to: "/admin/payments", icon: CreditCard, label: "Payments" },
];

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  isCollapsed,
  setIsCollapsed,
  onLogout,
}) {
  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden transition-opacity duration-200"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar shell */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-50 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col
          transform md:transform-none transition-all duration-300 ease-in-out shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          ${isCollapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Brand Header */}
        <div className={`${isCollapsed ? "px-2" : "px-4"} bg-white border-b border-gray-200 flex items-center justify-between shrink-0 h-16`}>
          <Link to="/" className="flex items-center">
            <Logo
              variant={isCollapsed ? "mark" : "full"}
              className={isCollapsed ? "h-9" : "h-11"}
            />
          </Link>
          
          <div className="flex items-center gap-1">
            {/* Collapse button for desktop */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white hidden md:block"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
            </button>
            {/* Close button for mobile */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded bg-slate-850 text-slate-400 hover:text-white md:hidden"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative
                 ${isActive
                   ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                   : "hover:bg-slate-800 hover:text-white text-slate-400"
                 }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="truncate">{label}</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-950 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50 border border-slate-800">
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="px-3 py-4 border-t border-slate-800 shrink-0">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                       text-slate-400 hover:bg-rose-950/40 hover:text-rose-400 transition-colors w-full group relative"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Logout</span>}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-950 text-rose-400 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50 border border-slate-800">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
