// AdminPanelPage.jsx
import React from 'react';

const AdminPanelPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-accent-light to-primary-dark flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white/90 border-r border-primary/10 shadow-glass p-6 gap-6">
        <div className="text-2xl font-extrabold text-primary mb-8 tracking-tight">Admin Panel</div>
        <nav className="flex flex-col gap-3">
          <a href="#analytics" className="text-primary font-semibold hover:text-accent transition">Analytics</a>
          <a href="#users" className="text-gray-700 font-medium hover:text-accent transition">Users</a>
          <a href="#jobs" className="text-gray-700 font-medium hover:text-accent transition">Jobs</a>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center py-12 px-4 md:px-12">
        {/* Analytics Cards */}
        <section id="analytics" className="w-full max-w-5xl mb-10">
          <h2 className="text-3xl font-bold text-primary mb-6">Platform Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-glass rounded-xl shadow-glass p-6 border-l-4 border-primary flex flex-col items-start">
              <span className="text-2xl font-bold text-primary">1,245</span>
              <span className="text-gray-600">Total Users</span>
            </div>
            <div className="bg-glass rounded-xl shadow-glass p-6 border-l-4 border-accent flex flex-col items-start">
              <span className="text-2xl font-bold text-accent">320</span>
              <span className="text-gray-600">Jobs Posted</span>
            </div>
            <div className="bg-glass rounded-xl shadow-glass p-6 border-l-4 border-primary-dark flex flex-col items-start">
              <span className="text-2xl font-bold text-primary-dark">2,100</span>
              <span className="text-gray-600">Applications</span>
            </div>
          </div>
        </section>
        {/* Users Table */}
        <section id="users" className="w-full max-w-5xl mb-10">
          <h2 className="text-2xl font-bold text-primary mb-4">Manage Users</h2>
          <div className="overflow-x-auto bg-glass rounded-xl shadow-glass p-6 border border-primary/20">
            <table className="min-w-full text-left">
              <thead>
                <tr className="text-primary text-sm uppercase tracking-wider">
                  <th className="py-2 px-4">Name</th>
                  <th className="py-2 px-4">Email</th>
                  <th className="py-2 px-4">Role</th>
                  <th className="py-2 px-4">Status</th>
                  <th className="py-2 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Example row */}
                <tr className="border-b border-primary/10 hover:bg-primary/5">
                  <td className="py-2 px-4 font-semibold">Amit Sharma</td>
                  <td className="py-2 px-4">amit@email.com</td>
                  <td className="py-2 px-4">Employer</td>
                  <td className="py-2 px-4"><span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">Pending</span></td>
                  <td className="py-2 px-4">
                    <button className="bg-primary text-white px-3 py-1 rounded mr-2 hover:bg-accent transition text-xs">Approve</button>
                    <button className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition text-xs">Reject</button>
                  </td>
                </tr>
                {/* Add more rows or map from users array */}
              </tbody>
            </table>
          </div>
        </section>
        {/* Jobs Table */}
        <section id="jobs" className="w-full max-w-5xl mb-10">
          <h2 className="text-2xl font-bold text-primary mb-4">Manage Jobs</h2>
          <div className="overflow-x-auto bg-glass rounded-xl shadow-glass p-6 border border-primary/20">
            <table className="min-w-full text-left">
              <thead>
                <tr className="text-primary text-sm uppercase tracking-wider">
                  <th className="py-2 px-4">Title</th>
                  <th className="py-2 px-4">Company</th>
                  <th className="py-2 px-4">Status</th>
                  <th className="py-2 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Example row */}
                <tr className="border-b border-primary/10 hover:bg-primary/5">
                  <td className="py-2 px-4 font-semibold">Backend Engineer</td>
                  <td className="py-2 px-4">TechNova</td>
                  <td className="py-2 px-4"><span className="bg-accent/10 text-accent px-2 py-1 rounded text-xs">Open</span></td>
                  <td className="py-2 px-4">
                    <button className="bg-primary text-white px-3 py-1 rounded mr-2 hover:bg-accent transition text-xs">Edit</button>
                    <button className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition text-xs">Delete</button>
                  </td>
                </tr>
                {/* Add more rows or map from jobs array */}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminPanelPage;
