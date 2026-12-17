import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { homePathFor } from "../lib/routes";

const links = {
  admin: [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/courses", label: "Courses" },
    { to: "/admin/students", label: "Students" },
    { to: "/admin/registrations", label: "Registrations" },
  ],
  student: [
    { to: "/student", label: "My courses" },
    { to: "/student/courses", label: "Browse courses" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "font-semibold text-blue-600" : "text-gray-600 hover:text-gray-900";

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top bar: always visible */}
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to={homePathFor(user.role)} className="text-lg font-bold">
            School System
          </Link>

          {/* Desktop links: hidden on phones */}
          <div className="hidden items-center gap-6 text-sm md:flex">
            {links[user.role].map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop user + logout: hidden on phones */}
          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs capitalize text-gray-500">{user.role}</p>
            </div>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>

          {/* Menu button: only on phones */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-lg border px-3 py-1.5 text-lg md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Dropdown menu: only on phones, only when open */}
        {menuOpen && (
          <div className="space-y-1 border-t py-3 md:hidden">
            {links[user.role].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 ${linkClass({ isActive })} ${isActive ? "bg-blue-50" : ""}`
                }
              >
                {l.label}
              </NavLink>
            ))}

            <div className="mt-3 flex items-center justify-between border-t px-3 pt-3">
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs capitalize text-gray-500">{user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}