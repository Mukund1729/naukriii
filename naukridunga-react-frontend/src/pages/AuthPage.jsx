// AuthPage.jsx
import React from 'react';

const AuthPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-light via-accent-light to-primary-dark">
      <div className="bg-glass shadow-glass rounded-2xl p-10 w-full max-w-md backdrop-blur-md border border-primary/20">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-primary drop-shadow">Sign In / Register</h2>
        {/* TODO: Add login/register form */}
        <form className="space-y-5">
          <input className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Email" />
          <input className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Password" type="password" />
          <button className="w-full bg-primary hover:bg-accent text-white py-3 rounded-lg font-semibold shadow transition">Login</button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
