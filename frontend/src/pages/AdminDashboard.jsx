import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserGroupIcon, IdentificationIcon, ArrowLeftIcon, ArrowUpRightIcon, ShieldCheckIcon, CalendarIcon, HeartIcon, PlusCircleIcon, DocumentMagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export default function AdminDashboard() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (isAdmin !== 'true') {
            navigate('/admin/login');
            return;
        }

        const fetchProfiles = async () => {
            try {
                const resp = await axios.get('http://127.0.0.1:8000/api/admin/profiles');
                if (resp.data.success) {
                    setProfiles(resp.data.data);
                }
            } catch (err) {
                setError('The administrative gateway failed to retrieve medical dossiers.');
            } finally {
                setLoading(false);
            }
        };
        fetchProfiles();
    }, [navigate]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-pulse">
            <div className="bg-gray-900 p-6 rounded-[2rem] border-2 border-dashed border-gray-700"><ShieldCheckIcon className="w-16 h-16 text-white animate-spin" /></div>
            <p className="text-xl font-black text-gray-400 uppercase tracking-widest italic animate-pulse">Initialising Secure Data Stream...</p>
        </div>
    );

    if (error) return <div className="text-center mt-20 text-red-600 font-black text-2xl">{error}</div>;

    return (
        <div className="w-full max-w-7xl mx-auto py-10 space-y-12 animate-fade-in pb-20">

            {/* Dashboard Analytics Header */}
            <section className="bg-white rounded-[4rem] p-10 md:p-14 shadow-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-12 group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 -z-10 rounded-full blur-3xl -mr-40 -mt-40"></div>

                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="bg-gray-900 text-white p-6 rounded-[2.5rem] shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                        <UserGroupIcon className="w-10 h-10" />
                    </div>
                    <div className="text-center md:text-left space-y-1">
                        <h1 className="text-5xl font-black text-gray-900 tracking-tighter italic leading-none mb-2">Central Dashboard</h1>
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 border-r-2 border-gray-100 pr-4 italic">Medical Dossiers Tracked</span>
                            <span className="text-red-600 font-black text-2xl tracking-tighter leading-none italic">{profiles.length}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button
                        onClick={() => { localStorage.removeItem('isAdmin'); navigate('/admin/login'); }}
                        className="bg-gray-50 text-gray-500 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all shadow-sm border border-gray-100"
                    >
                        Terminate Session
                    </button>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl hover:scale-110 transition-all font-black"
                    >
                        <ArrowPathIcon className="w-6 h-6" />
                    </button>
                </div>
            </section>

            {/* Main Dossiers List */}
            <div className="bg-white rounded-[4.5rem] shadow-2xl border border-gray-100 overflow-hidden group">

                <div className="p-10 bg-gray-50/50 border-b border-gray-100 grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-1 p-2 bg-gray-200/50 rounded-lg text-gray-400"><DocumentMagnifyingGlassIcon className="w-5 h-5" /></div>
                    <div className="col-span-11 grid grid-cols-6 gap-4 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 italic">
                        <div className="col-span-2">Subject Identifier</div>
                        <div>Blood Group</div>
                        <div>Primary Contact</div>
                        <div>Registration Epoch</div>
                        <div className="text-right">Action Channel</div>
                    </div>
                </div>

                <div className="divide-y divide-gray-50 font-bold text-gray-700">
                    {profiles.length === 0 ? (
                        <div className="p-32 flex flex-col items-center justify-center space-y-6 grayscale opacity-20">
                            <PlusCircleIcon className="w-24 h-24" />
                            <p className="text-sm font-black uppercase tracking-widest italic leading-relaxed">System Empty — No dossier records found in cloud database.</p>
                        </div>
                    ) : (
                        profiles.map((p, idx) => (
                            <div key={p.profile_id} className="grid grid-cols-12 gap-6 p-10 hover:bg-gray-50/80 transition-all items-center group/row relative overflow-hidden">
                                <div className="absolute left-0 w-1.5 h-full bg-red-600 -translate-x-full group-hover/row:translate-x-0 transition-transform"></div>
                                <div className="col-span-1 flex items-center justify-center">
                                    <span className="text-xs font-black text-gray-300 italic">#{profiles.length - idx}</span>
                                </div>

                                <div className="col-span-11 grid grid-cols-6 gap-4 items-center capitalize">
                                    <div className="col-span-2">
                                        <div className="text-xl font-black text-gray-900 tracking-tight italic group-hover/row:text-red-600 transition-colors">{p.full_name}</div>
                                        <div className="text-[9px] font-mono text-gray-400 truncate max-w-[200px] uppercase font-bold tracking-widest">{p.profile_id}</div>
                                    </div>

                                    <div>
                                        <span className="inline-block bg-red-100/50 text-red-600 px-4 py-2 rounded-2xl text-[10px] font-black border border-red-100 italic transition-transform group-hover/row:scale-110">
                                            TYPE.{p.blood_group}
                                        </span>
                                    </div>

                                    <div className="text-sm font-black text-gray-800 tabular-nums tracking-tighter italic underline decoration-red-100 underline-offset-4 decoration-2">{p.emergency_contact}</div>

                                    <div className="flex items-center gap-2">
                                        <CalendarIcon className="w-4 h-4 text-gray-300" />
                                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{new Date(p.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                    </div>

                                    <div className="text-right">
                                        <Link
                                            to={`/profile/${p.profile_id}`}
                                            className="inline-flex items-center gap-3 bg-white text-gray-900 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-xl hover:shadow-red-900/20 border border-gray-100 group-hover/row:border-red-600 shadow-gray-200 italic"
                                        >
                                            Launch Dossier <ArrowUpRightIcon className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Dashboard Footer info */}
            <div className="grid md:grid-cols-2 gap-8 pt-10">
                <div className="bg-gray-100/50 p-10 rounded-[4rem] flex flex-col gap-4 border border-gray-100 shadow-inner group">
                    <IdentificationIcon className="w-10 h-10 text-gray-300 group-hover:text-red-600 transition-colors" />
                    <h4 className="text-sm font-black uppercase tracking-widest text-gray-900">Database Consistency</h4>
                    <p className="text-xs font-bold text-gray-500 leading-relaxed uppercase tracking-widest italic italic underline-offset-4 decoration-red-600">All dossier records shown are verified with the Atlas cloud cluster security protocol.</p>
                </div>
                <div className="bg-gray-100/50 p-10 rounded-[4rem] flex flex-col gap-4 border border-gray-100 shadow-inner group">
                    <HeartIcon className="w-10 h-10 text-gray-300 group-hover:text-red-600 transition-colors" />
                    <h4 className="text-sm font-black uppercase tracking-widest text-gray-900">Privacy & Audits</h4>
                    <p className="text-xs font-bold text-gray-500 leading-relaxed uppercase tracking-widest italic italic underline-offset-4 decoration-red-600">Authorized administrative access is logged for HIPAA compliance and security monitoring.</p>
                </div>
            </div>
        </div>
    );
}
