import { Bell, Search, Moon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const titles = {
  '/':           { title: 'Dashboard',  sub: 'Welcome back, Admin 👋' },
  '/products':   { title: 'Products',   sub: 'Manage your product catalog' },
  '/categories': { title: 'Categories', sub: 'Organize products by category' },
  '/users':      { title: 'Users',      sub: 'Manage registered users' },
  '/orders':     { title: 'Orders',     sub: 'Track and manage customer orders' },
};

export default function Topbar() {
  const { pathname } = useLocation();
  const info = titles[pathname] || { title: 'ShopAdmin', sub: '' };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2>{info.title}</h2>
        <p>{info.sub}</p>
      </div>
      <div className="topbar-right">
        <div className="search-wrap">
          <Search size={14} style={{ color: 'var(--text3)' }} />
          <input placeholder="Quick search…" />
        </div>
        <button className="topbar-icon-btn">
          <Bell size={16} />
        </button>
        <button className="topbar-icon-btn">
          <Moon size={16} />
        </button>
        <div className="avatar-sm" style={{ width: 36, height: 36, borderRadius: 10 }}>A</div>
      </div>
    </header>
  );
}
