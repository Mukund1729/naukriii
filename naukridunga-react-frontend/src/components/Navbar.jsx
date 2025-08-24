// Navbar.jsx
import React from 'react';



const Navbar = () => (
  <nav className="relative z-20 flex items-center justify-between px-4 md:px-10 py-4 mb-8 rounded-3xl shadow-2xl border border-transparent bg-gradient-to-br from-white/60 via-primary/10 to-accent/10 dark:from-black/60 dark:via-primary/20 dark:to-accent/20 backdrop-blur-2xl overflow-hidden group">
    {/* Artistic border and glow */}
    <div className="absolute -inset-1 rounded-3xl pointer-events-none border-2 border-transparent group-hover:border-primary/40 group-hover:shadow-[0_0_40px_10px_rgba(37,99,235,0.15)] transition-all duration-500"></div>
    {/* Artistic logo */}
    <div className="relative flex items-center gap-2 font-extrabold text-2xl md:text-3xl bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-lg tracking-tight select-none">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="inline-block mr-1">
        <circle cx="16" cy="16" r="15" fill="url(#paint0_radial)" />
        <defs>
          <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientTransform="translate(16 16) rotate(90) scale(16)">
            <stop stopColor="#2563eb" />
            <stop offset="1" stopColor="#8b5cf6" />
          </radialGradient>
        </defs>
      </svg>
      NaukriDunga
    </div>
    {/* Artistic nav links */}
    <div className="relative flex space-x-1 md:space-x-4 items-center">
      <a href="/" className="px-4 py-2 rounded-xl font-semibold text-primary dark:text-accent/80 hover:bg-primary/10 dark:hover:bg-accent/10 hover:text-primary dark:hover:text-accent transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40">Jobs</a>
      <a href="/dashboard" className="px-4 py-2 rounded-xl font-semibold text-primary dark:text-accent/80 hover:bg-primary/10 dark:hover:bg-accent/10 hover:text-primary dark:hover:text-accent transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40">Dashboard</a>
      <a href="/admin" className="px-4 py-2 rounded-xl font-semibold text-primary dark:text-accent/80 hover:bg-primary/10 dark:hover:bg-accent/10 hover:text-primary dark:hover:text-accent transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40">Admin</a>
      <a href="/auth" className="px-6 py-2 rounded-xl font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:from-accent hover:to-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent/40">Login</a>
    </div>
  </nav>
);

export default Navbar;


