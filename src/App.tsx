import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, 
  Home as HomeIcon, 
  Calendar, 
  MessageSquare, 
  LayoutDashboard,
  Menu,
  X,
  Plus
} from "lucide-react";
import Home from "./components/Home";
import AppointmentTab from "./components/AppointmentTab";
import MessageTab from "./components/MessageTab";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigation = (tab: string) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    // Smooth scroll back to top of the container
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const menuItems = [
    { id: "home", label: "Dashboard Home", icon: HomeIcon, category: "Management" },
    { id: "appointment", label: "Appointments", icon: Calendar, category: "Management" },
    { id: "message", label: "Patient Messages", icon: MessageSquare, category: "Management" },
    { id: "dashboard", label: "Doctor Portal", icon: LayoutDashboard, category: "AI Diagnostics" }
  ];

  const getTabTitle = () => {
    switch (currentTab) {
      case "home":
        return "Clinical AI Diagnostic Dashboard";
      case "appointment":
        return "Patient Booking & Triage Registry";
      case "message":
        return "Clinical Helpdesk & Messages";
      case "dashboard":
        return "Doctor Suite & AI Analytics";
      default:
        return "AuraCare Clinical Portal";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900 overflow-x-hidden">
      
      {/* 1. Left Sidebar Navigation for Desktop */}
      <aside className="hidden md:flex w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex-col border-r border-slate-800 shrink-0 sticky top-0 h-screen select-none">
        
        {/* Brand Logo Header */}
        <div className="p-5 border-b border-slate-900 bg-slate-950/40">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavigation("home")}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              A
            </div>
            <div>
              <span className="font-display font-black text-white tracking-tight text-base block group-hover:text-blue-400 transition-colors">AuraCare AI</span>
              <span className="text-[9px] block font-mono font-bold tracking-widest text-blue-400 uppercase -mt-0.5">HIGH DENSITY SYSTEM</span>
            </div>
          </div>
        </div>

        {/* Sidebar Navigation Links structured by Categories */}
        <nav className="flex-1 p-4 space-y-4 overflow-y-auto">
          {/* Management section */}
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3 font-mono">Management</div>
            <div className="space-y-1">
              {menuItems.filter(item => item.category === "Management").map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    id={`sidebar-link-${item.id}`}
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20" 
                        : "text-slate-400 hover:text-white hover:bg-slate-900/80"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Diagnostics section */}
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3 font-mono">AI Diagnostics</div>
            <div className="space-y-1">
              {menuItems.filter(item => item.category === "AI Diagnostics").map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    id={`sidebar-link-${item.id}`}
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/20" 
                        : "text-slate-400 hover:text-white hover:bg-slate-900/80"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Bottom doctor details as requested by High Density theme */}
        <div className="p-4 border-t border-slate-900 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-blue-400 font-mono">
              SJ
            </div>
            <div>
              <div className="text-xs font-bold text-white">Dr. Sarah Jenkins</div>
              <div className="text-[10px] text-slate-500 font-mono">Senior Lead Physician</div>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Responsive Top sticky Header for Mobile Screens */}
      <header className="md:hidden sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200">
        <div className="px-4 sm:px-6">
          <div className="flex justify-between items-center h-14">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleNavigation("home")}
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-base">
                A
              </div>
              <div>
                <span className="font-display font-bold text-slate-900 tracking-tight text-sm block">AuraCare</span>
                <span className="text-[8px] block font-mono font-bold tracking-widest text-blue-600 uppercase -mt-1">CLINICAL AI</span>
              </div>
            </div>

            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-650 hover:bg-slate-100 transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown List */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-200 bg-white"
            >
              <div className="px-3 py-3 space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      id={`mobile-nav-${item.id}`}
                      key={item.id}
                      onClick={() => handleNavigation(item.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium flex items-center gap-3 transition-colors ${
                        isActive 
                          ? "bg-blue-50 text-blue-700 font-semibold" 
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 text-slate-500" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Main Content Area Header (High Density layout style) */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 px-8 items-center justify-between shrink-0">
          <h1 className="text-base font-bold text-slate-800 font-display tracking-tight">{getTabTitle()}</h1>
          
          <div className="flex items-center gap-6">
            <div className="text-right border-r pr-6 border-slate-200 font-mono text-[11px]">
              <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-wider">System Status</span>
              <span className="text-green-600 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block animate-pulse"></span> 
                Backend Connected
              </span>
            </div>
            
            <button 
              id="header-admission-btn"
              onClick={() => handleNavigation("appointment")}
              className="glowing-btn bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl px-4 py-2 text-[11px] font-bold shadow-md shadow-blue-500/10 flex items-center gap-1.5 transition active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Admission
            </button>
          </div>
        </header>

        {/* Dynamic Inner Tab Stage Content Area */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {currentTab === "home" && <Home onNavigate={handleNavigation} />}
              {currentTab === "appointment" && <AppointmentTab />}
              {currentTab === "message" && <MessageTab />}
              {currentTab === "dashboard" && <Dashboard />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Clinical High-Density Footer */}
        <footer className="border-t border-slate-200 bg-white py-4 mt-auto">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] text-slate-400 font-mono">
            <p>© 2026 AuraCare Clinical AI Medical Center. All rights reserved.</p>
            <div className="flex gap-3">
              <span className="text-emerald-600 font-bold">● CLOUD SERVER ONLINE</span>
              <span>|</span>
              <span>SYSTEM VERSION: 2.2.0 (HIGH-DENSITY)</span>
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
}
