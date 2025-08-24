// DashboardPage.jsx


import { FaUserCircle, FaSuitcase, FaCheckCircle, FaEnvelopeOpenText } from 'react-icons/fa';

const DashboardPage = () => {
  return (
  <div className="min-h-screen bg-gradient-to-br from-black via-red-900 to-red-700 flex animate-gradient-x overflow-hidden">
      {/* Sidebar */}
  <aside className="hidden md:flex flex-col w-64 bg-black/70 border-r border-red-900/40 shadow-2xl p-8 gap-8 min-h-screen animate-fade-in-left">
        <div className="flex flex-col items-center gap-2 mb-8 animate-fade-in-down">
          <FaUserCircle className="text-6xl text-red-500 mb-2 animate-bounce" />
          <span className="text-lg font-bold text-white tracking-wide">Amit Sharma</span>
          <span className="text-xs text-red-400 bg-red-900/30 px-2 py-1 rounded-full font-semibold tracking-wider">Job Seeker</span>
        </div>
        <nav className="flex flex-col gap-4 w-full">
          <a href="#analytics" className="text-red-400 font-semibold hover:text-white transition-all duration-200">Overview</a>
          <a href="#applications" className="text-gray-300 font-medium hover:text-red-400 transition-all duration-200">Applications</a>
          <a href="#profile" className="text-gray-300 font-medium hover:text-red-400 transition-all duration-200">Profile</a>
        </nav>
      </aside>
      {/* Main Content */}
  <main className="flex-1 flex flex-col items-center py-12 px-2 md:px-12 animate-fade-in-up">
        {/* Profile Card */}
        <section id="profile" className="w-full max-w-4xl mb-10">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-black/80 via-red-900/60 to-red-700/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-red-900/40 mb-8 animate-fade-in-up">
            <FaUserCircle className="text-7xl text-red-500 mb-4 md:mb-0 animate-pulse" />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-extrabold text-white mb-1 tracking-tight">Amit Sharma</h2>
              <p className="text-red-400 mb-2 font-semibold">Frontend Developer | React, Tailwind, JavaScript</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="bg-red-700/30 text-red-400 px-3 py-1 rounded-full text-xs font-bold tracking-wide">React</span>
                <span className="bg-red-700/30 text-red-400 px-3 py-1 rounded-full text-xs font-bold tracking-wide">Tailwind</span>
                <span className="bg-red-700/30 text-red-400 px-3 py-1 rounded-full text-xs font-bold tracking-wide">JavaScript</span>
              </div>
            </div>
          </div>
        </section>
        {/* Analytics Widgets */}
        <section id="analytics" className="w-full max-w-4xl mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-gradient-to-br from-red-900/80 via-black/80 to-red-700/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border-l-8 border-red-500 flex flex-col items-start animate-fade-in-up">
              <FaSuitcase className="text-3xl text-red-400 mb-3 animate-bounce" />
              <span className="text-4xl font-extrabold text-red-400 drop-shadow">12</span>
              <span className="text-gray-200 font-semibold">Applied Jobs</span>
            </div>
            <div className="bg-gradient-to-br from-black/80 via-red-900/80 to-red-700/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border-l-8 border-black flex flex-col items-start animate-fade-in-up delay-100">
              <FaEnvelopeOpenText className="text-3xl text-white mb-3 animate-pulse" />
              <span className="text-4xl font-extrabold text-white drop-shadow">3</span>
              <span className="text-gray-200 font-semibold">Interviews</span>
            </div>
            <div className="bg-gradient-to-br from-red-700/80 via-black/80 to-red-900/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border-l-8 border-red-700 flex flex-col items-start animate-fade-in-up delay-200">
              <FaCheckCircle className="text-3xl text-red-700 mb-3 animate-bounce" />
              <span className="text-4xl font-extrabold text-red-700 drop-shadow">1</span>
              <span className="text-gray-200 font-semibold">Offers</span>
            </div>
          </div>
        </section>
        {/* Recent Applications Table */}
        <section id="applications" className="w-full max-w-4xl mb-10">
          <div className="bg-gradient-to-br from-black/70 via-red-900/60 to-red-700/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-red-900/40 animate-fade-in-up">
            <h2 className="text-2xl font-extrabold text-red-400 mb-6 tracking-tight">Recent Applications</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr className="text-red-400 text-sm uppercase tracking-wider">
                    <th className="py-2 px-4">Job Title</th>
                    <th className="py-2 px-4">Company</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Example row */}
                  <tr className="border-b border-red-900/30 hover:bg-red-900/20 transition-all duration-200">
                    <td className="py-2 px-4 font-semibold text-white">Frontend Developer</td>
                    <td className="py-2 px-4 text-gray-200">TechNova</td>
                    <td className="py-2 px-4"><span className="bg-red-700/30 text-red-400 px-2 py-1 rounded-full text-xs font-bold">Under Review</span></td>
                    <td className="py-2 px-4 text-gray-300">16 Aug 2025</td>
                  </tr>
                  {/* Add more rows or map from applications array */}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
