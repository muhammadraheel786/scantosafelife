import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Success from './pages/Success';
import Profile from './pages/Profile';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { ShieldCheckIcon, HeartIcon, HomeIcon, UserPlusIcon } from '@heroicons/react/24/solid';

function Navbar() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-red-600 text-white p-2 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
            <HeartIcon className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-gray-900 italic">scantosafelife</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={`text-sm font-bold uppercase tracking-widest transition-colors ${location.pathname === '/' ? 'text-red-600' : 'text-gray-500 hover:text-gray-900'}`}>Home</Link>
          <Link to="/register" className={`text-sm font-bold uppercase tracking-widest transition-colors ${location.pathname === '/register' ? 'text-red-600' : 'text-gray-500 hover:text-gray-900'}`}>Services</Link>
          <Link to="/register" className="bg-red-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-red-700 transition shadow-lg flex items-center gap-2 group">
            <UserPlusIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Get Medical ID
          </Link>

          <div className="h-6 w-[1.5px] bg-gray-200 mx-2" />

          <Link to="/admin/login" className={`p-2 rounded-xl transition-all ${isAdminPath ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-900'}`} title="Admin Access">
            <ShieldCheckIcon className="w-6 h-6" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 p-2 rounded-lg"><HeartIcon className="w-5 h-5" /></div>
            <span className="text-xl font-black italic">scantosafelife</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">Dedicated to providing instant access to critical medical information via simple QR scanning. Your safety is our mission.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-red-500">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition">Home Page</Link></li>
            <li><Link to="/register" className="hover:text-white transition">Register Profile</Link></li>
            <li><Link to="/admin/login" className="hover:text-white transition">Admin Portal</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-red-500">Support</h4>
          <ul className="space-y-4 text-gray-400 text-sm font-medium">
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-red-500">Emergency</h4>
          <div className="bg-red-900/30 border border-red-800/50 p-6 rounded-2xl">
            <p className="text-xs text-red-400 font-bold uppercase mb-2">Save profiles today</p>
            <p className="text-sm font-medium text-gray-300">"Information is the first step of survival in every emergency."</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 font-bold uppercase tracking-widest">
        &copy; {new Date().getFullYear()} scantosafelife Tech. All rights reserved.
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans flex flex-col bg-[#fcfcfd]">
        <Navbar />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/success/:id" element={<Success />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
