import React from "react";
import { motion } from "motion/react";
import { 
  Heart, 
  Shield, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Activity, 
  Brain, 
  CheckCircle,
  Stethoscope
} from "lucide-react";

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const departments = [
    {
      title: "Cardiovascular Lab",
      desc: "Simulated clinical heart health evaluation with real-time biometric and pressure analysis.",
      icon: Heart,
      color: "text-rose-500 bg-rose-50/80 border border-rose-200/50",
      glowClass: "glow-card-rose hover:border-rose-300",
    },
    {
      title: "Neuroscience Unit",
      desc: "In-depth diagnostic support evaluating cerebral, MRI scan, and cognitive indicators.",
      icon: Brain,
      color: "text-indigo-500 bg-indigo-50/80 border border-indigo-200/50",
      glowClass: "glow-card-purple hover:border-indigo-300",
    },
    {
      title: "Diagnostic Imaging",
      desc: "Instant high-definition review of CT scans, Chest X-rays, and multi-slice MRI images.",
      icon: Activity,
      color: "text-teal-500 bg-teal-50/80 border border-teal-200/50",
      glowClass: "glow-card-teal hover:border-teal-300",
    },
    {
      title: "Specialized Nephrology",
      desc: "Urinary and kidney screening focusing on crystalloid and kidney stone prediction.",
      icon: Stethoscope,
      color: "text-amber-500 bg-amber-50/80 border border-amber-200/50",
      glowClass: "glow-card-blue hover:border-amber-300",
    },
  ];

  const benefits = [
    "24/7 Intelligent Emergency Care Triage",
    "Pioneering AI Multimodal Image Diagnostics",
    "Expert Panel of Certified Clinical Specialists",
    "Fully Electronic Health & Prediction Records",
    "Secure & Privacy-Minded Clinical Processing"
  ];

  return (
    <div id="home-view" className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-3xl text-white p-8 md:p-16 shadow-2xl border border-slate-800">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
        <div className="absolute -top-16 -right-16 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative max-w-3xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border border-blue-400/25 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            Empowering Precision Medicine
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.1]"
          >
            AuraCare Intelligent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-pink-400 animate-gradient">
              Hospital & AI Diagnostics
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl"
          >
            Integrating cutting-edge clinical algorithms with elite healthcare services. Schedule appointments online, connect with certified specialists, and utilize our clinical diagnostic intelligence.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button 
              id="hero-book-btn"
              onClick={() => onNavigate("appointment")}
              className="glowing-btn bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-7 py-3.5 rounded-xl transition duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 active:scale-[0.98] cursor-pointer"
            >
              Book Appointment
            </button>
            <button 
              id="hero-dashboard-btn"
              onClick={() => onNavigate("dashboard")}
              className="bg-slate-850 hover:bg-slate-800 border border-slate-750 hover:border-slate-700 text-slate-100 font-medium px-6 py-3.5 rounded-xl transition duration-200 active:scale-[0.98] cursor-pointer"
            >
              Access Doctor Dashboard
            </button>
          </motion.div>
        </div>
      </section>

      {/* Specialty Departments */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Specialized <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Clinical Pillars</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">Providing certified standard-of-care medical services bolstered by robust AI analytics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dep, idx) => {
            const Icon = dep.icon;
            return (
              <motion.div
                id={`dept-card-${idx}`}
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`bg-white p-6 rounded-2xl border border-slate-200/80 hover:-translate-y-1 transition-all duration-300 group cursor-pointer ${dep.glowClass}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300 ${dep.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 font-display mb-2 group-hover:text-blue-600 transition-colors">{dep.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{dep.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Clinical Excellence Grid (Bento style) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">Why Trust Our AI-Integrated System?</h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              Our clinical decision support engine leverages Gemini neural networks to assist our diagnostic team. This synergy decreases evaluation wait-times, enhances pathology detection accuracy, and standardizes record-keeping seamlessly.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span className="text-slate-750 text-sm font-medium">{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-b from-sky-50 to-slate-50 border border-sky-100 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">Operations & Hours</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Our clinical facility is fully active during core hours. Emergency triage is supported by our digital telemetry system 24/7/365.
            </p>
          </div>
          
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500">MON - FRI</span>
              <span className="font-semibold text-slate-900">08:00 AM - 08:00 PM</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500">SATURDAY</span>
              <span className="font-semibold text-slate-900">09:00 AM - 04:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SUNDAY</span>
              <span className="font-medium text-amber-600">EMERGENCY CARDIOLOGY ONLY</span>
            </div>
          </div>

          <div className="bg-sky-500/10 border border-sky-500/20 p-4 rounded-2xl flex items-center gap-3 mt-4">
            <Phone className="w-5 h-5 text-sky-600 animate-bounce" />
            <div>
              <p className="text-xs text-sky-800 font-semibold font-mono uppercase tracking-wider">24/7 Emergency Line</p>
              <p className="text-sm font-bold text-slate-900 font-mono">+1 (555) 911-CARE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency & Address Contacts footer panel */}
      <section className="bg-slate-900 text-slate-300 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <h4 className="text-white font-bold font-display text-lg">Hospital Location</h4>
          <p className="text-slate-400 text-sm leading-relaxed flex items-start gap-2">
            <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
            Medical Science Center, Plaza VII<br />
            700 Healthcare Blvd, Biotech Campus
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-white font-bold font-display text-lg">Contact Inquiries</h4>
          <p className="text-slate-400 text-sm flex items-center gap-2">
            <Phone className="w-4 h-4 text-sky-400 shrink-0" />
            +1 (555) 234-5678
          </p>
          <p className="text-slate-400 text-sm flex items-center gap-2">
            <Mail className="w-4 h-4 text-sky-400 shrink-0" />
            clinical.support@hospital.ai
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-white font-bold font-display text-lg">Online Tele-Help</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Submit an analytical request using our message system or request immediate consultation with specialist physicians.
          </p>
        </div>
      </section>
    </div>
  );
}
