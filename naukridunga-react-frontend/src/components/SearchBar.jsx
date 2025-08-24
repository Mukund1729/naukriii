import React from 'react';


const SearchBar = ({ onSearch }) => (
  <form
    className="flex flex-col md:flex-row items-center justify-center gap-3 w-full max-w-3xl mx-auto mb-8 bg-white/20 dark:bg-black/30 backdrop-blur-md rounded-2xl shadow-glass p-4 border border-primary/10"
    onSubmit={e => {
      e.preventDefault();
      onSearch && onSearch();
    }}
  >
    <input
      className="w-full md:w-1/3 px-4 py-3 rounded-lg border border-primary/20 bg-white/60 dark:bg-black/40 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary text-base shadow"
      placeholder="Job title, skills..."
    />
    <input
      className="w-full md:w-1/4 px-4 py-3 rounded-lg border border-primary/20 bg-white/60 dark:bg-black/40 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary text-base shadow"
      placeholder="Location"
    />
    <select
      className="w-full md:w-1/4 px-4 py-3 rounded-lg border border-primary/20 bg-white/60 dark:bg-black/40 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-primary text-base shadow"
    >
      <option value="">Salary Range</option>
      <option value="0-5L">0-5L</option>
      <option value="5-10L">5-10L</option>
      <option value="10-20L">10-20L</option>
      <option value=">20L">20L+</option>
    </select>
    <button
      className="w-full md:w-auto bg-primary hover:bg-accent text-white px-8 py-3 rounded-lg font-semibold shadow transition text-base"
    >
      Search
    </button>
  </form>
);

export default SearchBar;
