<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Stack', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F6F2]/90 dark:bg-[#0C0D10]/90 backdrop-blur-md border-b border-black/10 dark:border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Monogram */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="w-9 h-9 flex items-center justify-center bg-[#111111] dark:bg-white text-[#F7F6F2] dark:text-[#0C0D10] font-display font-bold text-sm tracking-tight group-hover:bg-[#FF4D1C] dark:group-hover:bg-[#FF4D1C] dark:group-hover:text-white transition-colors">
            MK
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight leading-none">
              MANOJ KUMAR
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest opacity-60 mt-1">
              MERN STACK
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider opacity-75 hover:opacity-100 hover:text-[#FF4D1C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="flex items-center gap-2 px-3 py-1.5 border border-black/15 dark:border-white/15 font-mono text-[11px] uppercase tracking-wider hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline"></span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#111111] dark:bg-white text-[#F7F6F2] dark:text-[#0C0D10] font-mono text-xs font-medium uppercase tracking-wider hover:bg-[#FF4D1C] dark:hover:bg-[#FF4D1C] dark:hover:text-white transition-colors"
          >
            Hire Me <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 border border-black/15 dark:border-white/15"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F6F2] dark:bg-[#0C0D10] border-b border-black/10 dark:border-white/10 px-5 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-mono text-sm uppercase tracking-wider py-1 hover:text-[#FF4D1C]"
            >
              {link.label}
            </a>
          ))}
=======
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  ['/', 'HOME'],
  ['/about', 'ABOUT'],
  ['/projects', 'PROJECTS'],
  ['/contact', 'CONTACT'],
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `font-mono text-xs font-bold tracking-[0.12em] transition duration-300 ${isActive ? 'bg-black text-white' : 'hover:bg-black hover:text-white'} px-3 py-2`;

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
        <NavLink to="/" onClick={() => setOpen(false)} className="font-mono text-sm font-black tracking-tight transition-transform duration-300 hover:-translate-y-0.5">
          MANOJ
        </NavLink>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="border-2 border-black px-3 py-2 font-mono text-xs font-bold transition duration-300 hover:bg-black hover:text-white md:hidden"
        >
          {open ? 'CLOSE' : 'MENU'}
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
        </div>
      </nav>

      {open && (
        <div className="border-t-2 border-black bg-white px-4 py-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={linkClass}>{label}</NavLink>
            ))}
          </div>
>>>>>>> origin/main
        </div>
      )}
    </header>
  );
}
<<<<<<< HEAD
=======

export default Navbar;
>>>>>>> origin/main
