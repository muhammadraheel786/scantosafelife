import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
    CheckCircleIcon,
    ArrowDownTrayIcon,
    UserIcon,
    IdentificationIcon,
    ShareIcon,
    QrCodeIcon,
    PrinterIcon,
    ArrowRightIcon
} from '@heroicons/react/24/solid';

export default function Success() {
    const { id } = useParams();

    // URL to their public profile
    const profileUrl = `${window.location.origin}/profile/${id}`;

    const downloadCard = () => {
        const backendUrl = `http://127.0.0.1:8000/api/profile/${id}/card/?base_url=${encodeURIComponent(window.location.origin)}`;
        window.location.href = backendUrl;
    };

    const downloadQrOnly = () => {
        const backendUrl = `http://127.0.0.1:8000/api/profile/${id}/qr/?base_url=${encodeURIComponent(window.location.origin)}`;
        window.location.href = backendUrl;
    };

    const printQrOnly = () => {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <html>
        <head>
          <title>Print Medical QR ID</title>
          <style>
            body { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; margin: 0; }
            .container { text-align: center; border: 2px solid #eee; padding: 40px; border-radius: 20px; }
            h1 { color: #dc2626; margin-bottom: 5px; }
            p { color: #666; font-weight: bold; margin-bottom: 30px; }
            img { width: 300px; height: 300px; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>SCAN TO SAVE LIFE</h1>
            <p>Medical Identification QR Code</p>
            <div id="qr-container"></div>
            <script>
               window.onload = () => {
                 setTimeout(() => { window.print(); window.close(); }, 500);
               }
            </script>
          </div>
        </body>
      </html>
    `);

        // We need to inject the SVG content into the new window or just use the generated image URL
        const svgElement = document.getElementById('qr-main-svg');
        const svgXml = new XMLSerializer().serializeToString(svgElement);
        const svgBase64 = btoa(svgXml);
        printWindow.document.getElementById('qr-container').innerHTML = `<img src="data:image/svg+xml;base64,${svgBase64}" />`;
        printWindow.document.close();
    };

    return (
        <div className="flex flex-col items-center justify-center text-center space-y-12 py-12 animate-fade-in relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-green-100/30 rounded-full blur-[100px] -z-10 -mt-32 opacity-70 animate-pulse"></div>

            <div className="space-y-6">
                <div className="bg-green-100/50 w-24 h-24 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner ring-8 ring-green-50 ring-offset-0">
                    <CheckCircleIcon className="w-12 h-12 text-green-600 animate-bounce" />
                </div>
                <h2 className="text-6xl font-black text-gray-900 tracking-tighter italic leading-none">Security Setup <span className="text-green-600">Complete.</span></h2>
                <p className="text-xl text-gray-500 font-medium max-w-lg mx-auto leading-relaxed">
                    Your life-saving medical profile is now active. Please choose your preferred way to carry your identification.
                </p>
            </div>

            <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10">

                {/* Left: Main QR Showcase */}
                <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5"><QrCodeIcon className="w-40 h-40" /></div>
                    <h3 className="text-xs font-black text-gray-400 mb-10 uppercase tracking-[0.4em] italic border-b-2 border-red-50 pb-2">Primary Emergency QR</h3>

                    <div className="p-8 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[3rem] shadow-inner mb-8 transform group-hover:scale-105 transition-transform duration-500 bg-white shadow-2xl shadow-red-900/5">
                        <QRCodeSVG id="qr-main-svg" value={profileUrl} size={220} level="H" includeMargin={true} />
                    </div>

                    <div className="flex flex-col items-center gap-1.5 w-full">
                        <span className="text-[10px] uppercase font-black tracking-widest text-gray-400">Direct Profile Link</span>
                        <div className="text-xs font-bold text-gray-900 px-6 py-4 bg-gray-50 rounded-2xl w-full truncate border border-gray-100 font-mono select-all cursor-copy">
                            {profileUrl}
                        </div>
                    </div>
                </div>

                {/* Right: Modern Download/Print Options */}
                <div className="flex flex-col justify-between gap-8 py-4">

                    {/* Option 1: Full Medical Card */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:border-red-600 transition-colors group flex items-center gap-8 text-left">
                        <div className="bg-red-50 p-5 rounded-[2rem] text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg">
                            <IdentificationIcon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xl font-black italic text-gray-900 leading-none mb-2">Download Profile Card</h4>
                            <p className="text-sm text-gray-500 font-medium">Full CR80 sized card with photo, blood group and medical alerts + QR.</p>
                        </div>
                        <button onClick={downloadCard} className="bg-gray-900 p-3 rounded-2xl text-white hover:scale-110 transition-transform">
                            <ArrowDownTrayIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Option 2: QR Only Image */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:border-blue-600 transition-colors group flex items-center gap-8 text-left">
                        <div className="bg-blue-50 p-5 rounded-[2rem] text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                            <QrCodeIcon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xl font-black italic text-gray-900 leading-none mb-2">QR Image (PNG)</h4>
                            <p className="text-sm text-gray-500 font-medium">Just the high-resolution QR code image for custom printing or lockscreens.</p>
                        </div>
                        <button onClick={downloadQrOnly} className="bg-gray-900 p-3 rounded-2xl text-white hover:scale-110 transition-transform">
                            <ArrowDownTrayIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Option 3: Direct Print */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 hover:border-green-600 transition-colors group flex items-center gap-8 text-left">
                        <div className="bg-green-50 p-5 rounded-[2rem] text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all shadow-lg">
                            <PrinterIcon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xl font-black italic text-gray-900 leading-none mb-2">Instant Print QR</h4>
                            <p className="text-sm text-gray-500 font-medium">Send a optimized QR and emergency header directly to your home printer.</p>
                        </div>
                        <button onClick={printQrOnly} className="bg-gray-900 p-3 rounded-2xl text-white hover:scale-110 transition-transform">
                            <PrinterIcon className="w-6 h-6" />
                        </button>
                    </div>

                </div>
            </div>

            <div className="pt-12 flex flex-col items-center gap-6">
                <Link
                    to={`/profile/${id}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-red-600 font-black uppercase tracking-widest text-sm transition-all group"
                >
                    Final verification: View Live Dashboard <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="flex items-center gap-6 text-gray-300">
                    <span className="w-16 h-[2px] bg-gray-100"></span>
                    <div className="flex items-center gap-3">
                        <ShareIcon className="w-5 h-5" />
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] italic">Your safety data is encrypted & secure</span>
                    </div>
                    <span className="w-16 h-[2px] bg-gray-100"></span>
                </div>
            </div>

        </div>
    );
}
