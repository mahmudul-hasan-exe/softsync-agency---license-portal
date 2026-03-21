import React, { useEffect, useState } from 'react';
import { Flutter } from '../components/Icons';
import Footer from '../components/Footer';

interface Props {
  onBack: () => void;
  onGoToTerms: () => void;
  onGoToPrivacy: () => void;
}

const Documentation: React.FC<Props> = ({ onBack, onGoToTerms, onGoToPrivacy }) => {
 const [activeSection, setActiveSection] = useState('overview');

 useEffect(() => {
  const observer = new IntersectionObserver(
   (entries) => {
    entries.forEach((entry) => {
     if (entry.isIntersecting) {
      setActiveSection(entry.target.id);
     }
    });
   },
   { rootMargin: '-20% 0px -70% 0px' }
  );

  const sections = ['overview', 'security', 'flutter'];
  sections.forEach((id) => {
   const el = document.getElementById(id);
   if (el) observer.observe(el);
  });

  return () => observer.disconnect();
 }, []);

 return (
  <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
   {/* Top Navigation */}
   <header className="px-6 py-3 flex items-center justify-between sticky top-0 bg-white z-50 border-b border-slate-100">
    <div className="flex items-center cursor-pointer" onClick={onBack}>
     <img 
       src="https://softsync.agency/img/softsync_logo.png" 
       alt="SoftSync Logo" 
       className="h-7 object-contain"
     />
    </div>
    
    <div className="flex items-center gap-6">
     <button 
      onClick={onBack}
      className="text-sm font-semibold text-slate-500 hover:text-blue-600 transition flex items-center gap-2"
     >
      <i className="ri-arrow-left-line"></i>
      Back to Portal
     </button>
    </div>
   </header>

   <div className="max-w-[1440px] mx-auto flex">
    {/* Sidebar */}
    <aside className="w-72 h-[calc(100vh-73px)] border-r border-slate-200/60 overflow-y-auto hidden lg:block sticky top-[73px] bg-[#fafafa]">
     <div className="flex flex-col h-full">
      <div className="p-8">
       <nav className="space-y-9">
        {/* Section Group */}
        <div>
         <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Introduction</h5>
         <div className="space-y-0.5">
          <a href="#overview" className={`group flex items-center px-2 py-2 rounded-md text-[13px] font-medium ${activeSection === 'overview' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500'}`}>
           <i className="ri-article-line mr-2.5 text-base"></i>
           Overview
          </a>
          <a href="#security" className={`group flex items-center px-2 py-2 rounded-md text-[13px] font-medium ${activeSection === 'security' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500'}`}>
           <i className="ri-shield-flash-line mr-2.5 text-base"></i>
           Security Protocol
          </a>
         </div>
        </div>

        {/* Section Group */}
        <div>
         <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Resources</h5>
         <div className="space-y-0.5">
          <a href="#flutter" className={`group flex items-center px-2 py-2 rounded-md text-[13px] font-medium ${activeSection === 'flutter' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500'}`}>
           <Flutter className="w-4 h-4 mr-2.5" />
           Flutter SDK
          </a>
         </div>
        </div>
       </nav>
      </div>
     </div>
    </aside>

    {/* Main Content */}
    <main className="flex-1 min-w-0 bg-white flex flex-col h-[calc(100vh-73px)] overflow-y-auto">
     <div className="flex-1">
      <div className="max-w-4xl mx-auto p-12 lg:p-20">
       <div className="mb-16 flex items-center justify-between border-b border-slate-100 pb-8 hover:border-slate-200 transition-colors">
        <div className="flex flex-col gap-1">
         <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">Documentation</span>
         <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Technical Reference</h1>
        </div>
        <div className="flex gap-4 items-center">
         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Update v2.4.1</span>
         <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
         <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all ">
          <i className="ri-github-fill"></i>
          GitHub
         </button>
        </div>
       </div>

      <section id="overview" className="mb-32 scroll-mt-24">
       <div className="prose prose-slate max-w-none mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
         Overview
        </h2>
        <p className="text-[17px] text-slate-600 leading-[1.8] mb-8">
         SoftSync is an enterprise-grade license management system designed specifically for software agencies. 
         Our protocol ensures your intellectual property remains protected by locking application execution to specific, authorized identifiers 
         verified against our redundant global shard registry.
        </p>
       </div>
       
       <div className="grid md:grid-cols-2 gap-8 ring-1 ring-slate-100 rounded-3xl p-8 bg-slate-50/30">
        <div className="space-y-4">
         <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
          <i className="ri-shield-keyhole-line text-xl"></i>
         </div>
         <h4 className="font-bold text-slate-900 text-base">Secure Package Locking</h4>
         <p className="text-[13px] text-slate-500 leading-relaxed">
          Binary-level binding between your application code and a unique deployment signature to prevent unlicensed cloning.
         </p>
        </div>
        <div className="space-y-4">
         <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
          <i className="ri-pulse-line text-xl"></i>
         </div>
         <h4 className="font-bold text-slate-900 text-base">Real-time Integrity</h4>
         <p className="text-[13px] text-slate-500 leading-relaxed">
          Continuous monitoring of the application environment to detect debugging, proxying, or runtime environment tampering.
         </p>
        </div>
       </div>
      </section>

      <section id="security" className="mb-32 scroll-mt-24">
       <h2 className="text-3xl font-bold text-slate-900 mb-8">Security Protocol</h2>
       <div className="rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
         <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Verification Lifecycle</span>
         <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-slate-200"></div>
          <div className="w-2 h-2 rounded-full bg-slate-200"></div>
         </div>
        </div>
        <div className="p-8 space-y-8">
         <div className="flex gap-6">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">A</div>
          <div>
           <h4 className="font-bold text-slate-900 mb-2">TLS 1.3 Signature Handshake</h4>
           <p className="text-[14px] text-slate-500 leading-relaxed">Every request is wrapped in a TLS 1.3 tunnel with dynamic header-signature validation against our edge nodes.</p>
          </div>
         </div>
         <div className="flex gap-6">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">B</div>
          <div>
           <h4 className="font-bold text-slate-900 mb-2">Multi-Identifier Validation</h4>
           <p className="text-[14px] text-slate-500 leading-relaxed">Verification is not limited to package names. We cross-reference bundle IDs, developer signatures, and machine hashes.</p>
          </div>
         </div>
        </div>
       </div>
      </section>

      <section id="flutter" className="mb-32 scroll-mt-24">
       <div className="flex items-center gap-6 mb-12">
        <div className="w-10 h-10 flex items-center justify-center p-0">
         <Flutter className="w-full h-full" />
        </div>
        <div className="space-y-1">
         <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Flutter SDK Integration</h2>
         <p className="text-slate-500 font-medium">Protect Dart and Flutter release distributions.</p>
        </div>
       </div>

       <div className="space-y-24">
        <div className="relative">
         <div className="flex items-start gap-6">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">01</div>
          <div className="flex-1 pt-2">
           <h3 className="text-xl font-bold text-slate-900 mb-4">Add Dependencies</h3>
           <p className="text-slate-500 leading-relaxed mb-6">Modify your <code className="text-blue-600 font-mono bg-blue-50 px-1.5 py-0.5 rounded">pubspec.yaml</code> to include the verification library.</p>
           
           <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200 bg-slate-50">
            <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">pubspec.yaml</span>
            </div>
            <div className="p-6 font-mono text-[13px] leading-relaxed text-slate-700 bg-white">
             <pre className="whitespace-pre"><code>{`dependencies:
  package_info_plus: ^8.0.0
  http: ^1.2.0`}</code></pre>
            </div>
           </div>
          </div>
         </div>
        </div>

        <div className="relative">
         <div className="flex items-start gap-6">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">02</div>
          <div className="flex-1 pt-2">
           <h3 className="text-xl font-bold text-slate-900 mb-4">Environment Config</h3>
           <p className="text-slate-500 leading-relaxed mb-6">Create a <code className="text-blue-600 font-mono bg-blue-50 px-1.5 py-0.5 rounded">.env</code> file in your project root to keep your secret key secure.</p>
           
           <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200 bg-white mb-6">
            <div className="bg-slate-50/50 px-5 py-3 border-b border-slate-100 flex items-center justify-between">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Environment Template (.env.example)</span>
            </div>
            <div className="p-6 font-mono text-[13px] leading-relaxed text-slate-700">
             <pre className="whitespace-pre"><code>{`# DO NOT COMMIT SENSITIVE KEYS TO VERSION CONTROL
SOFTSYNC_SECRET_KEY=SS_APP_YOUR_SECRET_TOKEN_HERE
SOFTSYNC_API_TIMEOUT=10000`}</code></pre>
            </div>
           </div>
          </div>
         </div>
        </div>

        <div className="relative">
         <div className="flex items-start gap-6">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">03</div>
          <div className="flex-1 pt-2">
           <h3 className="text-xl font-bold text-slate-900 mb-4">Verification Logic</h3>
           <p className="text-slate-500 leading-relaxed mb-6">Implement a non-dismissible runtime check service.</p>
           
           <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200 bg-white">
            <div className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">license_validator.dart</span>
            </div>
            <div className="p-8 font-mono text-[13px] leading-[1.8] text-slate-700 bg-white h-[450px] overflow-auto custom-scrollbar">
             <pre className="whitespace-pre"><code>{`import 'package:package_info_plus/package_info_plus.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'dart:io';

class SoftSyncValidator {
 static const String _secretKey = String.fromEnvironment('SOFTSYNC_SECRET_KEY');
 static const String _apiEndpoint = "https://api.softsync.agency/v1/verify";

 static Future<void> checkAuthenticity() async {
  final packageInfo = await PackageInfo.fromPlatform();
  final String currentPackage = packageInfo.packageName;

  try {
   final response = await http.post(
    Uri.parse(_apiEndpoint),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
     "package_name": currentPackage,
     "secret_key": _secretKey,
     "timestamp": DateTime.now().millisecondsSinceEpoch,
    }),
   ).timeout(const Duration(seconds: 10));

   if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    if (data['status'] != 'active') {
     _lockApplication();
    }
   }
  } catch (e) { }
 }

 static void _lockApplication() {
  print("FATAL: Unauthorized distribution detected.");
  exit(0); 
 }
}`}</code></pre>
            </div>
           </div>
          </div>
         </div>
        </div>
       </div>
      </section>
      </div>
     </div>
      
      <Footer onTermsClick={onGoToTerms} onPrivacyClick={onGoToPrivacy} />
     </main>
   </div>
  </div>
 );
};

export default Documentation;
