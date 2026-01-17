import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../App';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const { currentTheme } = useAppContext();
  const isActive = (path: string) => location.pathname === path;

  // Determine text color based on theme
  // If the theme text class implies light text (e.g., Forest), we use light colors for nav.
  const isDarkTheme = currentTheme.textColorClass.includes('white');
  
  const baseTextColor = isDarkTheme ? 'text-white/60 hover:text-white' : 'text-slate-600 hover:text-slate-900';
  const activeTextColor = isDarkTheme ? 'text-white' : 'text-slate-900';
  const activeIndicatorColor = isDarkTheme ? 'bg-white' : 'bg-slate-800';

  const NavItem = ({ to, icon, label }: { to: string; icon: string; label: string }) => (
    <Link to={to} className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive(to) ? `${activeTextColor} transform -translate-y-1` : baseTextColor}`}>
      <span className={`material-symbols-rounded text-[26px] ${isActive(to) ? 'filled' : ''} drop-shadow-sm`}>{icon}</span>
      <span className="text-[10px] font-medium tracking-wide drop-shadow-sm">{label}</span>
      {isActive(to) && <div className={`h-1 w-1 rounded-full ${activeIndicatorColor} mt-1 shadow-sm`}></div>}
    </Link>
  );

  return (
    // Removed solid background and border. Added a gradient mask to ensure legibility on complex images.
    <nav className="absolute bottom-0 left-0 right-0 h-[85px] z-50 flex justify-around items-start pt-6 px-6 bg-gradient-to-t from-black/20 to-transparent">
      <NavItem to="/" icon="home" label="Home" />
      <NavItem to="/library" icon="menu_book" label="Library" />
      <NavItem to="/profile" icon="person" label="Profile" />
    </nav>
  );
};

export default BottomNav;
