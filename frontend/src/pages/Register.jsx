import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserIcon, IdentificationIcon, IdentificationIcon as HeartIcon, MapPinIcon, ShieldCheckIcon, LockClosedIcon, InformationCircleIcon } from '@heroicons/react/24/solid';

export default function Register() {
    const [formData, setFormData] = useState({
        full_name: '',
        dob: '',
        blood_group: 'A+',
        address: '',
        guardian_name: '',
        phone: '',
        emergency_contact: '',
        medical_conditions: '',
        allergies: '',
        medications: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const resp = await axios.post('http://127.0.0.1:8000/api/profile/register/', formData);
            if (resp.data.success) {
                navigate(`/success/${resp.data.profile_id}`);
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 pb-20 mt-10">

            <section className="text-center space-y-4 max-w-2xl mx-auto">
                <h2 className="text-5xl font-black text-gray-900 tracking-tighter italic leading-tight">Create Your <span className="text-red-600 underline">Medical ID Profile.</span></h2>
                <p className="text-lg text-gray-500 font-medium">Please provide accurate information for emergency situations. Every detail counts.</p>
            </section>

            {error && <div className="w-full p-4 bg-red-100 text-red-700 rounded-2xl border-2 border-red-200 text-sm font-black flex items-center gap-3">
                <InformationCircleIcon className="w-6 h-6" />
                {error}
            </div>}

            <form onSubmit={handleSubmit} className="w-full grid md:grid-cols-2 gap-12 bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100">

                {/* Personal Group */}
                <div className="space-y-12">
                    <div className="flex items-center gap-3 border-b-2 border-gray-50 pb-6">
                        <div className="bg-red-50 p-3 rounded-2xl text-red-600 shadow-sm"><UserIcon className="w-6 h-6" /></div>
                        <h3 className="text-xl font-black italic text-gray-900">Personal Information</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Full Legal Name</label>
                            <input
                                required
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold"
                                placeholder="John Mark Doe"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Date of Birth</label>
                                <input
                                    required
                                    type="date"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Blood Group</label>
                                <select
                                    required
                                    name="blood_group"
                                    value={formData.blood_group}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold appearance-none"
                                >
                                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Phone Number</label>
                            <input
                                required
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold"
                                placeholder="+1 234 567 890"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Home Address / Coordinates</label>
                            <input
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold"
                                placeholder="123 Emergency St, Sector 4."
                            />
                        </div>
                    </div>
                </div>

                {/* Medical & Emergency Group */}
                <div className="space-y-12">
                    <div className="flex items-center gap-3 border-b-2 border-gray-50 pb-6">
                        <div className="bg-red-50 p-3 rounded-2xl text-red-600 shadow-sm"><ShieldCheckIcon className="w-6 h-6" /></div>
                        <h3 className="text-xl font-black italic text-gray-900">Life Critical Data</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Guardian / Father Name</label>
                                <input
                                    name="guardian_name"
                                    value={formData.guardian_name}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold"
                                    placeholder="Relative Name"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2 italic">Emergency Rescue Pin *</label>
                                <input
                                    required
                                    name="emergency_contact"
                                    value={formData.emergency_contact}
                                    onChange={handleChange}
                                    className="w-full bg-red-50 border-2 border-red-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-600/10 focus:border-red-600 outline-none transition font-black text-red-600"
                                    placeholder="+1 911 222 333"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Known Medical Conditions</label>
                            <textarea
                                name="medical_conditions"
                                value={formData.medical_conditions}
                                onChange={handleChange}
                                rows="2"
                                className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold resize-none"
                                placeholder="Asthma, Diabetes..."
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Food / Drug Allergies (Critical)</label>
                            <textarea
                                name="allergies"
                                value={formData.allergies}
                                onChange={handleChange}
                                rows="2"
                                className="w-full bg-red-50/30 border-2 border-red-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold text-red-500 resize-none"
                                placeholder="Penicillin, Peanuts..."
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400 pl-2">Regular Medications</label>
                            <textarea
                                name="medications"
                                value={formData.medications}
                                onChange={handleChange}
                                rows="2"
                                className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-4 focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none transition font-bold resize-none"
                                placeholder="Insulin 20mg daily."
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="md:col-span-2 w-full bg-red-600 text-white font-black py-7 rounded-[2rem] shadow-2xl hover:bg-red-700 hover:scale-[1.02] transition-all flex justify-center items-center mt-6 disabled:opacity-50 text-xl tracking-widest uppercase italic shadow-red-900/40"
                >
                    {loading ? 'SECURING PROFILE...' : 'REGISTER & GENERATE QR ID'}
                </button>
            </form>

            <div className="flex items-center gap-2 text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                <LockClosedIcon className="w-4 h-4" /> End-to-end encrypted medical data processing
            </div>
        </div>
    );
}
