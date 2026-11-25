import "./Sidebar.css";

import {
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  MessageSquare,
  Wallet,
  TrendingUp,
  Settings,
   LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, to: "/" },
  { label: "Users", icon: Users, to: "/users" },
  { label: "Properties", icon: Building2, to: "/properties" },
  { label: "Reports", icon: FileText, to: "/reports" },
  { label: "Enquiries", icon: MessageSquare, to: "/enquiries" },
  { label: "Revenue", icon: Wallet, to: "/revenue" },
  { label: "Analytics", icon: TrendingUp, to: "/analytics" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

export default function Sidebar({ isOpen, onClose }) {
  const { logout } = useAuth();
const navigate = useNavigate();

const handleLogout = () => {
  onClose?.();
  logout();
  navigate("/login");
};
  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
      <div className="sidebar__brand">
        <h1>Calabar Homes</h1>
        <p>Platform Admin</p>
      </div>

      <nav>
        <ul className="sidebar__list">
          {navItems.map(({ label, icon: Icon, to }) => (
            <li key={label}>
             <NavLink to={to} end className="sidebar__link" onClick={onClose}>
  <Icon size={18} />
  <span>{label}</span>
</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <button className="sidebar__link sidebar__logout" onClick={handleLogout}>
  <LogOut size={18} />
  <span>Log out</span>
</button>
    </aside>
  );
}