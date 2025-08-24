// JobListPage.jsx

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, DollarSign } from "lucide-react";

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://remotive.com/api/remote-jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data.jobs.slice(0, 9)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black min-h-screen text-white font-poppins">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black border-b border-red-600 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-red-500">🔥 NaukriDunga</h1>
          <div className="space-x-6">
            <a href="#" className="hover:text-red-400">Home</a>
            <a href="#" className="hover:text-red-400">Jobs</a>
            <a href="#" className="hover:text-red-400">Dashboard</a>
            <a href="#" className="hover:text-red-400">Login</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Find Your Dream Job 🚀</h2>
        <p className="text-gray-400 text-lg mb-8">Search 10,000+ opportunities across industries.</p>
        <div className="flex justify-center gap-2 max-w-2xl mx-auto">
          <input type="text" placeholder="Job Title" className="px-4 py-2 rounded-lg w-1/3 text-black" />
          <input type="text" placeholder="Location" className="px-4 py-2 rounded-lg w-1/3 text-black" />
          <select className="px-4 py-2 rounded-lg text-black">
            <option>Salary Range</option>
            <option>0-50k</option>
            <option>50k-100k</option>
            <option>100k+</option>
          </select>
          <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-bold">Search</button>
        </div>
      </section>

      {/* Job Listings */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-8 text-red-400">🔥 Latest Jobs</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-black border border-red-600 rounded-2xl shadow-lg p-6 transition"
            >
              <h4 className="text-xl font-bold text-red-400 mb-2">{job.title}</h4>
              <p className="text-gray-300 mb-2">{job.company_name}</p>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>{job.candidate_required_location}</span>
              </div>
              {job.salary && (
                <div className="flex items-center gap-2 text-gray-400 mt-1">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              )}
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 text-red-500 hover:underline"
              >
                View Details →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-gray-400 border-t border-red-600">
        © 2025 NaukriDunga — Powered by Passion & Code ❤️
      </footer>
    </div>
  );
}
