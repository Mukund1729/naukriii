// JobCard.jsx
import React from 'react';
import { FaMapMarkerAlt, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';

const JobCard = ({ job }) => (
  <div className="rounded-3xl bg-gradient-to-br from-black/95 via-gray-900/90 to-red-900/80 shadow-2xl border-2 border-red-800/60 p-8 flex flex-col gap-4 group hover:scale-105 hover:shadow-[0_8px_40px_0_rgba(239,68,68,0.25)] transition-all duration-300 cursor-pointer backdrop-blur-2xl animate-fade-in-up glassmorphic-card">
    <h3 className="text-2xl font-extrabold text-red-600 mb-2 group-hover:text-white transition-all duration-300 drop-shadow-lg tracking-tight flex items-center gap-2">
      {job.title} <FaCheckCircle className="text-green-400 text-lg" />
    </h3>
    <p className="mb-2 text-gray-200 text-base line-clamp-3">{job.description}</p>
    <div className="flex flex-wrap gap-2 mb-2">
      {job.skillsRequired?.map(skill => (
        <span key={skill} className="bg-gradient-to-r from-red-700 via-black to-gray-900 text-white px-3 py-1 rounded-full text-xs font-semibold shadow border border-red-800/40 animate-pulse">
          {skill}
        </span>
      ))}
    </div>
    <div className="flex items-center gap-4 text-sm text-gray-300 font-medium">
      <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-red-500" /> {job.location || 'N/A'}</span>
      <span className="flex items-center gap-1"><FaMoneyBillWave className="text-red-500" /> {job.salaryRange || 'N/A'}</span>
    </div>
    <button className="mt-4 w-full bg-gradient-to-r from-red-700 via-red-900 to-black hover:from-red-800 hover:to-black text-white px-6 py-3 rounded-xl font-extrabold shadow-xl transition-all duration-300 tracking-wider border-2 border-red-800/60 glassmorphic-btn animate-pulse text-lg uppercase">Apply Now</button>
  </div>
);

export default JobCard;
