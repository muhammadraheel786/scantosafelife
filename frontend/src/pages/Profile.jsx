import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ShieldExclamationIcon, HeartIcon, PhoneIcon, MapPinIcon, ShieldCheckIcon, CalendarIcon, IdentificationIcon, UserIcon } from '@heroicons/react/24/solid';

export default function Profile() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const resp = await axios.get(`http://127.0.0.1:8000/api/profile/${id}/`);
                if (resp.data.success) {
                    setProfile(resp.data.data);
                } else {
                    setError(resp.data.message);
                }
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load profile.');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [id]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-pulse">
            <div className="bg-red-50 p-6 rounded-[2rem] border-2 border-dashed border-red-200"><HeartIcon className="w-16 h-16 text-red-600 animate-bounce" /></div>
            <p className="text-xl font-black text-gray-400 uppercase tracking-widest italic animate-pulse">Decrypting Medical Profile...</p>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in p-12 bg-white rounded-[4rem] shadow-2xl border-4 border-red-500 max-w-2xl mx-auto shadow-red-900/10">
            <div className="bg-red-600 p-6 rounded-[2rem] text-white shadow-xl rotate-12"><ShieldExclamationIcon className="w-20 h-20" /></div>
            <div className="space-y-4">
                <h2 className="text-4xl font-black text-gray-900 tracking-tighter italic uppercase">Security Alert</h2>
                <p className="text-xl font-bold text-red-600 bg-red-50 px-8 py-4 rounded-2xl border border-red-100">{error}</p>
            </div>
            <button onClick={() => window.location.href = '/'} className="bg-gray-900 text-white px-10 py-5 rounded-2xl text-lg font-black shadow-xl hover:bg-black transition-all">Emergency Home</button>
        </div>
    );

    return (
        <div className="w-full max-w-6xl mx-auto space-y-16 animate-fade-in pb-20">

            {/* Premium Profile Header */}
            <section className="bg-white rounded-[4.5rem] p-10 md:p-20 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 -z-10 rounded-full blur-3xl -mr-40 -mt-40 group-hover:bg-red-100 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 -z-10 rounded-full blur-3xl -ml-40 -mb-40"></div>

                <div className="space-y-6 flex flex-col items-center md:items-start">
                    <div className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full font-black text-[10px] tracking-widest uppercase italic shadow-lg shadow-red-900/20">
                        <ShieldCheckIcon className="w-4 h-4" /> Live Medical Record
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-[calc(-0.05em)] italic leading-none">{profile.full_name}</h1>
                    <div className="flex items-center gap-6 pt-4">
                        <div className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 font-black text-xs uppercase tracking-widest text-gray-500 shadow-sm">
                            <CalendarIcon className="w-4 h-4 text-blue-600" /> DOB: {new Date(profile.dob).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 font-black text-xs uppercase tracking-widest text-gray-500 shadow-sm">
                            <MapPinIcon className="w-4 h-4 text-green-600" /> {profile.address.split(',')[0]}
                        </div>
                    </div>
                </div>

                <div className="mt-16 md:mt-0 relative group">
                    <div className="absolute inset-0 bg-red-600 rounded-[3rem] blur-2xl opacity-20 scale-110 group-hover:scale-125 transition-transform duration-700"></div>
                    <div className="relative bg-white text-red-600 w-44 h-44 rounded-[3.5rem] border-8 border-red-50 shadow-2xl flex flex-col items-center justify-center p-8 transform rotate-6 hover:rotate-0 transition-transform duration-500 shadow-red-900/10">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-400 mb-2 italic">Blood Group</span>
                        <span className="text-7xl font-black italic tracking-tighter leading-none">{profile.blood_group}</span>
                    </div>
                </div>
            </section>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                {/* Contacts Card */}
                <section className="md:col-span-2 lg:col-span-1 bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 flex flex-col hover:-translate-y-2 transition-transform duration-500">
                    <div className="flex items-center gap-4 border-b-2 border-gray-50 pb-8 mb-8">
                        <div className="bg-blue-100 p-4 rounded-3xl text-blue-600 flex items-center justify-center shadow-lg"><PhoneIcon className="w-7 h-7" /></div>
                        <div>
                            <h2 className="text-2xl font-black italic text-gray-900 tracking-tight leading-none mb-1">Rescue Contacts</h2>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Response Line 24/7</span>
                        </div>
                    </div>

                    <div className="space-y-6 flex-1">
                        <div className="bg-red-50/50 p-6 rounded-[2.5rem] border-2 border-red-50 group hover:bg-red-600 transition-colors">
                            <span className="block text-[10px] font-black uppercase tracking-widest text-red-400 group-hover:text-red-100 transition-colors mb-2 italic underline underline-offset-4 decoration-red-200">Emergency Rescue Number</span>
                            <p className="text-4xl font-black text-red-600 group-hover:text-white transition-colors tracking-tighter italic leading-none">{profile.emergency_contact}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div className="bg-gray-50 p-6 rounded-[2.5rem] border border-gray-100 flex items-center gap-4 shadow-sm hover:shadow-xl hover:bg-white transition-all">
                                <div className="bg-gray-100 p-3 rounded-2xl text-gray-400"><UserIcon className="w-5 h-5" /></div>
                                <div>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Relative / Guardian</span>
                                    <p className="text-lg font-black text-gray-800 leading-none">{profile.guardian_name || 'Not Listed'}</p>
                                </div>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-[2.5rem] border border-gray-100 flex items-center gap-4 shadow-sm hover:shadow-xl hover:bg-white transition-all">
                                <div className="bg-gray-100 p-3 rounded-2xl text-gray-400"><IdentificationIcon className="w-5 h-5" /></div>
                                <div>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">User's Cell Line</span>
                                    <p className="text-lg font-black text-gray-800 leading-none">{profile.phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Medical Card - Primary */}
                <section className="md:col-span-2 lg:col-span-2 bg-white p-10 md:p-14 rounded-[4.5rem] shadow-xl border border-gray-50 hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><HeartIcon className="w-60 h-60 text-red-600 rotate-12" /></div>

                    <div className="flex items-center gap-4 border-b-2 border-gray-50 pb-8 mb-10">
                        <div className="bg-red-100 p-4 rounded-3xl text-red-600 flex items-center justify-center shadow-lg shadow-red-900/10 animate-pulse"><ShieldExclamationIcon className="w-7 h-7" /></div>
                        <div>
                            <h2 className="text-2xl font-black italic text-gray-900 tracking-tight leading-none mb-1">Vital Medical Dossier</h2>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">High Resolution Clinical Data</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 relative">
                        <div className="bg-red-50/70 p-8 rounded-[3.5rem] border border-red-100 shadow-sm relative group overflow-hidden">
                            <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-[0.03]"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-2 w-10 bg-red-600 rounded-full"></div>
                                <span className="text-xs font-black uppercase tracking-widest text-red-700 italic">Severe Allergies</span>
                            </div>
                            <p className="text-xl font-black text-red-900 leading-relaxed italic truncate-3-lines">{profile.allergies || 'NONE DECLARED'}</p>
                        </div>

                        <div className="bg-orange-50/70 p-8 rounded-[3.5rem] border border-orange-100 shadow-sm group overflow-hidden">
                            <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-[0.03]"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-2 w-10 bg-orange-600 rounded-full"></div>
                                <span className="text-xs font-black uppercase tracking-widest text-orange-700 italic">Known Chronic conditions</span>
                            </div>
                            <p className="text-xl font-black text-orange-900 leading-relaxed italic">{profile.medical_conditions || 'NO CHRONIC HISTORY'}</p>
                        </div>

                        <div className="bg-blue-50/70 p-8 rounded-[3.5rem] border border-blue-100 shadow-sm md:col-span-2 group overflow-hidden">
                            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-[0.03]"></div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-2 w-20 bg-blue-600 rounded-full"></div>
                                <span className="text-xs font-black uppercase tracking-widest text-blue-700 italic">Current Medication Schema</span>
                            </div>
                            <p className="text-xl font-black text-blue-900 leading-relaxed italic">{profile.medications || 'NO CURRENT MEDICATIONS IN FILE'}</p>
                        </div>
                    </div>
                </section>

            </div>

            {/* Location Footer Card */}
            <section className="bg-gray-900 p-10 md:p-14 rounded-[4rem] text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-full h-full bg-blue-600/5 blur-[120px] -z-10 animate-pulse"></div>
                <div className="bg-gray-800 p-6 rounded-[2.5rem] border border-gray-700 shadow-inner group-hover:scale-110 transition-transform duration-700">
                    <MapPinIcon className="w-12 h-12 text-blue-500" />
                </div>
                <div className="flex-1 text-center md:text-left">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 italic mb-2 block font-mono">Global Recovery Address Location</span>
                    <p className="text-3xl font-black italic tracking-tighter leading-tight text-gray-200">{profile.address || 'GPS COORDINATES UNAVAILABLE'}</p>
                </div>
                <button className="bg-white text-gray-900 px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-blue-500 hover:text-white transition-all whitespace-nowrap">Open Satellite Map</button>
            </section>

        </div>
    );
}
