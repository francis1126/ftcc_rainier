import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ftccLogo from '../assets/FTCC LOGO (3).png';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium focus-ring ${isActive ? 'text-ftcc-blue' : 'text-slate-700 hover:text-ftcc-blue'}`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-ftcc-white/70 ${scrolled ? 'backdrop-blur border-b border-slate-200' : ''}`}>
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2 focus-ring">
          <img src={ftccLogo} alt="FTCC Logo" className="h-12  w-50" />
          {/* <span className="text-sm font-semibold text-ftcc-cyan hidden sm:inline">Filipino Trusted Care Center</span> */}
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <a href="/#what-is-ftcc" className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-ftcc-blue focus-ring">What is FTCC</a>
          <NavLink to="/departments" className={navLinkClass}>Departments</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>

        <button aria-label="Menu" className="md:hidden focus-ring p-2 rounded-md text-slate-700" onClick={() => setOpen((v) => !v)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="container py-2 flex flex-col">
            <a href="/#what-is-ftcc" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-ftcc-blue focus-ring">What is FTCC</a>
            <NavLink to="/departments" onClick={() => setOpen(false)} className={navLinkClass}>Departments</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className={navLinkClass}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}


