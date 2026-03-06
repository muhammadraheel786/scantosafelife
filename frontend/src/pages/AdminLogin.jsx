import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LockClosedIcon, ShieldCheckIcon, InformationCircleIcon } from '@heroicons/react/24/solid';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const cleanEmail = email.trim();
            const cleanPassword = password.trim();
            const resp = await axios.post('http://127.0.0.1:8000/api/admin/login', {
                email: cleanEmail,
                password: cleanPassword
            });
            if (resp.data.success) {
                localStorage.setItem('isAdmin', 'true');
                navigate('/admin/dashboard');
            }
        } catch (err) {
            setError('The credentials provided do not match our administrative records.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full relative group">

                {/* Decorative elements */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-gray-900 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

                <div className="relative bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100">
                    <div className="text-center mb-12 space-y-4">
                        <div className="bg-gray-900 text-white w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:rotate-12 transition-transform duration-500">
                            <ShieldCheckIcon className="w-10 h-10" />
                        </div>
                        <h2 className="text-4xl font-black text-gray-900 tracking-tighter italic">Admin Shell</h2>
                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest leading-relaxed">Secure gateway for authorized <br />medical channel management.</p>
                    </div>

                    {error && <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-2xl text-[11px] border border-red-100 font-black uppercase tracking-wider leading-relaxed flex items-center gap-3">
                        <InformationCircleIcon className="w-6 h-6 flex-shrink-0" />
                        {error}
                    </div>}

                    <form onSubmit={handleLogin} className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-3">Root Email Identifier</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-gray-50 border-2 border-transparent focus:border-red-600 focus:bg-white rounded-2xl p-4 focus:ring-4 focus:ring-red-600/10 outline-none transition font-black text-gray-900 shadow-inner"
                                placeholder="admin@scantosafe.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-3">Access Credential</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-50 border-2 border-transparent focus:border-red-600 focus:bg-white rounded-2xl p-4 focus:ring-4 focus:ring-red-600/10 outline-none transition font-black text-gray-900 shadow-inner"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl shadow-2xl hover:bg-black transition-all hover:scale-[1.02] flex justify-center items-center mt-4 disabled:opacity-50 text-sm uppercase tracking-widest italic"
                        >
                            {loading ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    Authenticating...
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <LockClosedIcon className="w-5 h-5" />
                                    Access Dashboard
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center justify-center gap-2 italic underline underline-offset-4 cursor-help">
                            Forgot access key? Contact Root Support.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
