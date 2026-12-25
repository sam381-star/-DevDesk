import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <nav className="sidebar-section" aria-label="Main navigation">
        <p className="sidebar-heading">MENU</p>

        {user?.role === 'admin' ? (
          <NavLink to="/admin" className="sidebar-link">
            <LayoutDashboard size={19} />
            <span>Admin Dashboard</span>
          </NavLink>
        ) : (
          <>
            <NavLink to="/dashboard" className="sidebar-link">
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/tickets/new" className="sidebar-link">
              <PlusCircle size={19} />
              <span>Create Ticket</span>
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
