import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Package, Tag, Users, ShoppingCart, Zap
} from 'lucide-react';

const links = [
  { to: '/',           icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/products',   icon: Package,         label: 'Products'  },
  { to: '/categories', icon: Tag,             label: 'Categories'},
  { to: '/users',      icon: Users,           label: 'Users'     },
  { to: '/orders',     icon: ShoppingCart,    label: 'Orders'    },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🛒</div>
        <div>
          <h1>ShopAdmin</h1>
          <span>E-Commerce Panel</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-label">Main</p>
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom" style={{ borderTop: '1px solid var(--border)', marginTop: '16px', paddingTop: '16px' }}>
        <div className="avatar-sm">A</div>
        <div className="sidebar-bottom-text">
          <strong>Admin</strong>
          <small>admin@shop.com</small>
        </div>
        <Zap size={14} style={{ marginLeft: 'auto', color: 'var(--accent2)' }} />
      </div>
    </aside>
  );
}
