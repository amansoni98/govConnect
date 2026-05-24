import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const features = [
  { icon: '🤖', title: 'AI Auto-Assignment', desc: 'Complaints are instantly routed to the right department using keyword intelligence.' },
  { icon: '📡', title: 'Real-Time Tracking', desc: 'Track your complaint status from Pending to Completed — live.' },
  { icon: '📸', title: 'Image Evidence', desc: 'Attach photo evidence directly to your complaint for faster resolution.' },
  { icon: '📊', title: 'Analytics Dashboard', desc: 'Admins get full visibility with charts, trends, and resolution rates.' },
];

const departments = [
  'Public Works','Electricity','Water','Health',
  'Education','Transport','Law & Order','Revenue'
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        {/* Indian flag */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex flex-col w-10 h-7 overflow-hidden rounded-sm shadow-lg">
            <div className="flex-1 bg-orange-500" />
            <div className="flex-1 bg-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full border border-blue-800" />
            </div>
            <div className="flex-1 bg-green-700" />
          </div>
          <span className="text-sm text-white/40 font-medium">Government of India</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white font-syne leading-tight mb-4">
          Your Voice,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
            Heard by Government
          </span>
        </h1>
        <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10">
          GovConnect is a modern digital platform for citizens to submit, track, and resolve complaints with Indian government departments — powered by AI.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/register" className="btn-primary text-base py-3 px-8">Get Started →</Link>
          <Link to="/login" className="btn-secondary text-base py-3 px-8">Login</Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white font-syne text-center mb-10">Why GovConnect?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(f => (
            <div key={f.title} className="glass-card p-5 text-center">
              <span className="text-3xl block mb-3">{f.icon}</span>
              <h3 className="font-semibold text-white font-syne mb-2">{f.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Departments */}
      <section className="max-w-5xl mx-auto px-4 py-10 pb-20">
        <h2 className="text-xl font-bold text-white font-syne text-center mb-6">Departments Covered</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {departments.map(d => (
            <span key={d} className="px-4 py-2 rounded-full text-sm text-white/70 bg-white/5 border border-white/10 hover:border-orange-400/40 hover:text-orange-400 transition-colors cursor-default">
              {d}
            </span>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-6 text-center text-xs text-white/30">
        <div className="tricolor-bar mb-4" />
        © 2024 GovConnect — Digital India Initiative
      </footer>
    </div>
  );
}
