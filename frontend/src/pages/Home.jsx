import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartIcon, QrCodeIcon, DocumentTextIcon, UserGroupIcon, IdentificationIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center space-y-32 py-10">

            {/* Hero Section */}
            <section className="relative w-full overflow-hidden text-center md:text-left md:flex items-center justify-between gap-12 bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-100/50 rounded-full blur-3xl -z-10 -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -z-10 -ml-32 -mb-32"></div>

                <div className="md:w-3/5 space-y-8">
                    <div className="inline-flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-100">
                        <ShieldCheckIcon className="w-5 h-5 text-red-600" />
                        <span className="text-xs font-black uppercase tracking-widest text-red-700">Trusted Medical ID System</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[0.9] italic">
                        Scan to <span className="text-red-600">Save Life with scantosafelife.</span>
                    </h2>
                    <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-xl">
                        A premium medical identification platform providing instant, life-saving data access via smart QR technology.
                        Protect your loved ones with unique medical profiles.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={() => navigate('/register')}
                            className="bg-red-600 text-white px-10 py-5 rounded-3xl text-lg font-black shadow-xl hover:bg-red-700 hover:shadow-2xl transition-all flex items-center justify-center gap-2 group"
                        >
                            Start Free Registration
                            <ChevronRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            className="bg-white text-gray-900 px-10 py-5 rounded-3xl text-lg font-black border-2 border-gray-100 hover:border-red-600 transition-colors shadow-sm"
                        >
                            Learn More
                        </button>
                    </div>
                </div>
                <div className="hidden md:flex md:w-2/5 justify-end">
                    <div className="relative">
                        <div className="absolute inset-0 bg-red-600 blur-[80px] opacity-20 -z-10 scale-125"></div>
                        <IdentificationIcon className="w-80 h-80 text-gray-100/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />
                        <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl skew-y-3 transform hover:skew-y-0 transition-transform duration-500 border border-gray-100 w-80">
                            <div className="h-4 w-20 bg-red-600 rounded-full mb-6"></div>
                            <div className="w-24 h-24 bg-gray-50 rounded-2xl mb-6 mx-auto flex items-center justify-center border-2 border-dashed border-gray-200">
                                <QrCodeIcon className="w-12 h-12 text-gray-300" />
                            </div>
                            <div className="space-y-3 px-4">
                                <div className="h-3 w-full bg-gray-100 rounded-full"></div>
                                <div className="h-3 w-3/4 bg-gray-100 rounded-full"></div>
                                <div className="h-3 w-1/2 bg-gray-100 rounded-full"></div>
                            </div>
                            <div className="mt-10 py-4 border-t border-gray-100 text-center uppercase tracking-widest font-black text-[10px] text-gray-400">scantosafelife</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats/Social Proof */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-5xl">
                <div className="text-center group">
                    <p className="text-4xl font-black text-gray-900 mb-2 group-hover:text-red-600 transition-colors">24/7</p>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Support Availability</p>
                </div>
                <div className="text-center group">
                    <p className="text-4xl font-black text-gray-900 mb-2 group-hover:text-red-600 transition-colors">SECURE</p>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Cloud Storage</p>
                </div>
                <div className="text-center group">
                    <p className="text-4xl font-black text-gray-900 mb-2 group-hover:text-red-600 transition-colors">PDF</p>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Printable IDs</p>
                </div>
                <div className="text-center group">
                    <p className="text-4xl font-black text-gray-900 mb-2 group-hover:text-red-600 transition-colors">FREE</p>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Service Model</p>
                </div>
            </section>

            {/* How it works */}
            <section className="w-full space-y-20">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h3 className="text-5xl font-black text-gray-900 italic tracking-tighter">Your Journey</h3>
                    <p className="text-lg text-gray-500 font-medium leading-relaxed">Simple steps to ensure you're protected in every emergency situation.</p>
                </div>
                <div className="grid md:grid-cols-4 gap-12">
                    <div className="group relative space-y-6 bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:-translate-y-4 transition-all duration-500">
                        <div className="absolute -top-6 -left-6 w-16 h-16 bg-red-600 text-white flex items-center justify-center font-black text-2xl rounded-3xl rotate-12 group-hover:rotate-0 transition-transform shadow-xl">01</div>
                        <div className="bg-red-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform duration-500">
                            <DocumentTextIcon className="w-10 h-10" />
                        </div>
                        <h4 className="text-2xl font-black tracking-tight italic">Register Data</h4>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">Input allergies, medications, and primary emergency contacts.</p>
                    </div>

                    <div className="group relative space-y-6 bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:-translate-y-4 transition-all duration-500">
                        <div className="absolute -top-6 -left-6 w-16 h-16 bg-blue-600 text-white flex items-center justify-center font-black text-2xl rounded-3xl rotate-12 group-hover:rotate-0 transition-transform shadow-xl">02</div>
                        <div className="bg-blue-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform duration-500">
                            <UserGroupIcon className="w-10 h-10" />
                        </div>
                        <h4 className="text-2xl font-black tracking-tight italic">Cloud Profile</h4>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">We create a unique cloud-hosted profile stored securely in MongoDB Atlas.</p>
                    </div>

                    <div className="group relative space-y-6 bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:-translate-y-4 transition-all duration-500">
                        <div className="absolute -top-6 -left-6 w-16 h-16 bg-green-600 text-white flex items-center justify-center font-black text-2xl rounded-3xl rotate-12 group-hover:rotate-0 transition-transform shadow-xl">03</div>
                        <div className="bg-green-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform duration-500">
                            <QrCodeIcon className="w-10 h-10" />
                        </div>
                        <h4 className="text-2xl font-black tracking-tight italic">Get QR Card</h4>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">Download your custom medical QR card as a printable PDF for your wallet.</p>
                    </div>

                    <div className="group relative space-y-6 bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:-translate-y-4 transition-all duration-500">
                        <div className="absolute -top-6 -left-6 w-16 h-16 bg-purple-600 text-white flex items-center justify-center font-black text-2xl rounded-3xl rotate-12 group-hover:rotate-0 transition-transform shadow-xl">04</div>
                        <div className="bg-purple-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform duration-500">
                            <HeartIcon className="w-10 h-10" />
                        </div>
                        <h4 className="text-2xl font-black tracking-tight italic">Safe Response</h4>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">Emergency responders scan you instantly to save your life with precision.</p>
                    </div>
                </div>
            </section>

            {/* CTA section */}
            <section className="bg-gray-900 w-full rounded-[4rem] p-16 md:p-24 text-center space-y-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-red-600/10 blur-[120px] -z-10"></div>
                <h3 className="text-5xl md:text-6xl font-black text-white italic tracking-tighter">Ready to secure your medical future?</h3>
                <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                    Join thousands of smart individuals who rely on our platform for their emergency identification needs. Fast, free, and secure.
                </p>
                <button
                    onClick={() => navigate('/register')}
                    className="bg-red-600 text-white px-12 py-6 rounded-3xl text-xl font-black shadow-xl hover:bg-red-700 hover:scale-105 transition-all shadow-red-900/40"
                >
                    Generate Your QR ID Now
                </button>
            </section>

        </div>
    );
}
