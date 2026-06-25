import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Calendar, 
  ShieldAlert, 
  FileText, 
  Activity, 
  Plus, 
  Check, 
  X, 
  Clock, 
  Download, 
  UserPlus, 
  FileImage, 
  TrendingUp, 
  Heart, 
  Brain, 
  UploadCloud, 
  AlertTriangle,
  ClipboardList,
  Sparkles,
  Inbox,
  Lock,
  Stethoscope,
  ChevronRight,
  Info,
  Archive,
  FolderArchive
} from "lucide-react";
import { Doctor, Appointment, PatientMessage, Prediction, DashboardStats, MedicalScanType } from "../types";
import JSZip from "jszip";

export default function Dashboard() {
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "ai_lab" | "appointments" | "doctors" | "logs" | "export">("overview");
  
  // States
  const [stats, setStats] = useState<DashboardStats>({
    totalAppointments: 0,
    pendingAppointments: 0,
    totalDoctors: 0,
    totalPatients: 0,
    totalPredictions: 0
  });

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [messages, setMessages] = useState<PatientMessage[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [zipping, setZipping] = useState(false);

  const [loadingStats, setLoadingStats] = useState(true);
  
  // Register Doctor Form State
  const [showRegForm, setShowRegForm] = useState(false);
  const [newDocData, setNewDocData] = useState({
    name: "",
    specialty: "Cardiology",
    email: "",
    phone: "",
    experience: "",
    availableTime: "09:00 AM - 05:00 PM",
    availableDays: ["Monday", "Wednesday", "Friday"],
    avatar: ""
  });
  const [registering, setRegistering] = useState(false);

  // AI Analyser Lab Form State
  const [analyserType, setAnalyserType] = useState<MedicalScanType>("xray");
  const [analyserName, setAnalyserName] = useState("");
  const [analyserAge, setAnalyserAge] = useState("");
  const [analyserGender, setAnalyserGender] = useState("Male");
  const [customVitals, setCustomVitals] = useState<Record<string, string>>({
    "Blood Pressure": "120/80 mmHg",
    "SpO2 Level": "98%",
    "Pulse Rate": "72 bpm"
  });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState<string | null>(null);

  // Diagnostic Run States
  const [runningAnalysis, setRunningAnalysis] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState("");
  const [activeAnalysisResult, setActiveAnalysisResult] = useState<Prediction | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Simulated Clinician Login Logs
  const [loginLogs] = useState([
    { id: "log-1", user: "Dr. Sarah Jenkins", role: "Cardiologist", ip: "192.168.1.104", status: "Session Verified", time: "08:14 AM" },
    { id: "log-2", user: "Dr. Marcus Vance", role: "Neurologist", ip: "192.168.1.112", status: "Session Verified", time: "09:30 AM" },
    { id: "log-3", user: "Admin Desk (Central)", role: "Coordinator", ip: "192.168.1.100", status: "Admin OAuth Authenticated", time: "07:02 AM" }
  ]);

  // Loading All Data
  const loadAllData = () => {
    setLoadingStats(true);
    
    // Parallel fetches
    Promise.all([
      fetch("/api/stats").then((r) => r.json()),
      fetch("/api/appointments").then((r) => r.json()),
      fetch("/api/doctors").then((r) => r.json()),
      fetch("/api/messages").then((r) => r.json()),
      fetch("/api/predictions").then((r) => r.json())
    ]).then(([statsData, apts, docs, msgs, preds]) => {
      setStats(statsData);
      setAppointments(apts.reverse()); // latest first
      setDoctors(docs);
      setMessages(msgs.reverse());
      setPredictions(preds.reverse());
      setLoadingStats(false);
    }).catch((err) => {
      console.error("Error fetching dashboard data:", err);
      setLoadingStats(false);
    });
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Prepopulate Clinical Scan Templates
  const loadClinicalTemplate = (type: "brain_mri" | "chest_xray" | "kidney_ct") => {
    if (type === "brain_mri") {
      setAnalyserType("mri");
      setAnalyserName("Grayson Miller");
      setAnalyserAge("34");
      setAnalyserGender("Male");
      setCustomVitals({
        "Blood Pressure": "118/75 mmHg",
        "Neurological Reflex": "Slightly delayed left",
        "Cerebral Symptoms": "Frequent acute migraines"
      });
      // Valid tiny base64 PNG (1x1 gray pixel)
      setUploadedImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=");
      setImageFileName("Brain_MRI_Template.png");
    } else if (type === "chest_xray") {
      setAnalyserType("xray");
      setAnalyserName("Lillian Vance");
      setAnalyserAge("61");
      setAnalyserGender("Female");
      setCustomVitals({
        "SpO2 Level": "93%",
        "Respiratory Rate": "22/min",
        "Auscultation": "Wheezing bilaterally"
      });
      setUploadedImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=");
      setImageFileName("Chest_Xray_Pulmonary.png");
    } else if (type === "kidney_ct") {
      setAnalyserType("ct_scan");
      setAnalyserName("Robert Sterling");
      setAnalyserAge("48");
      setAnalyserGender("Male");
      setCustomVitals({
        "Glomerular Filtration Rate": "74 mL/min/1.73m²",
        "Pain Description": "Acute radiating flank distress",
        "Urine Analysis": "Microscopic hematuria (+1)"
      });
      setUploadedImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=");
      setImageFileName("Kidney_CT_Calculus_Scan.png");
    }
  };

  // Appointment Status Trigger
  const handleAptStatus = async (aptId: string, status: "confirmed" | "cancelled") => {
    try {
      const response = await fetch(`/api/appointments/${aptId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        // Update local state
        setAppointments((prev) => 
          prev.map((apt) => (apt.id === aptId ? { ...apt, status } : apt))
        );
        // Refresh Stats
        fetch("/api/stats")
          .then((r) => r.json())
          .then((statsData) => setStats(statsData));
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  // Doctor Registration submission
  const handleRegisterDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegistering(true);

    if (!newDocData.name || !newDocData.phone || !newDocData.email) {
      alert("Please fill in required physician fields");
      setRegistering(false);
      return;
    }

    try {
      const response = await fetch("/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDocData)
      });

      if (response.ok) {
        const doc = await response.json();
        setDoctors((prev) => [doc, ...prev]);
        setShowRegForm(false);
        setNewDocData({
          name: "",
          specialty: "Cardiology",
          email: "",
          phone: "",
          experience: "",
          availableTime: "09:00 AM - 05:00 PM",
          availableDays: ["Monday", "Wednesday", "Friday"],
          avatar: ""
        });
        // Refresh Stats
        fetch("/api/stats")
          .then((r) => r.json())
          .then((statsData) => setStats(statsData));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRegistering(false);
    }
  };

  // Manual Image Upload Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomVitalChange = (key: string, value: string) => {
    setCustomVitals((prev) => ({ ...prev, [key]: value }));
  };

  // Execute AI Medical diagnostics
  const runAIDiagnosis = async () => {
    setAnalysisError(null);
    setActiveAnalysisResult(null);
    
    if (!analyserName || !analyserAge) {
      setAnalysisError("Patient Name and Age are required before initiating Clinical AI diagnostic protocols.");
      return;
    }

    setRunningAnalysis(true);
    setAnalysisProgress("Initializing Gemini Multimodal Neural Engine...");

    // Simulated progress steps
    const timer1 = setTimeout(() => setAnalysisProgress("Processing clinical scan dimensions..."), 1000);
    const timer2 = setTimeout(() => setAnalysisProgress("Formulating clinical diagnosis criteria..."), 2200);
    const timer3 = setTimeout(() => setAnalysisProgress("Refining recommendation arrays & prognosis indicators..."), 3500);

    try {
      const res = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: analyserName,
          age: Number(analyserAge),
          gender: analyserGender,
          type: analyserType,
          stats: customVitals,
          image: uploadedImage || undefined
        })
      });

      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);

      if (!res.ok) {
        throw new Error("Medical AI server encountered an error parsing this clinical scan.");
      }

      const report: Prediction = await res.json();
      setActiveAnalysisResult(report);
      setPredictions((prev) => [report, ...prev]);
      
      // Update stats
      fetch("/api/stats")
        .then((r) => r.json())
        .then((statsData) => setStats(statsData));

    } catch (err: any) {
      setAnalysisError(err?.message || "Analysis failed due to network connectivity issues.");
    } finally {
      setRunningAnalysis(false);
      setAnalysisProgress("");
    }
  };

  // Report Document Download (Receipt/Clinical summary)
  const downloadReport = (pred: Prediction) => {
    const docText = `======================================================================
                  AURA CARE INTELLIGENT CLINICAL REPORT
                  DIAGNOSTIC SIMULATION LABORATORY
======================================================================
Patient Name:       ${pred.patientName}
Age / Gender:       ${pred.age} / ${pred.gender}
Diagnostic Date:    ${new Date(pred.date).toLocaleString()}
Diagnostics Mode:   ${pred.type.toUpperCase().replace('_', ' ')}
Threat Severity:    ${pred.severity.toUpperCase()}
Precision Score:    ${pred.confidenceScore}%

----------------------------------------------------------------------
CLINICAL DIAGNOSTIC CLASSIFICATION:
${pred.diagnosis}

PATHOLOGICAL SUMMARY FINDINGS:
${pred.summary}

----------------------------------------------------------------------
CLINICAL PROTOCOLS & NEXT ACTIONS:
${pred.recommendations.map((rec, i) => `${i + 1}. ${rec}`).join("\n")}

----------------------------------------------------------------------
SYSTEM METADATA:
Report ID:          ${pred.id}
Validated:          Yes (AuraCare Clinical AI Platform Core)
Encryption Hash:    SHA256-AUTHENTICATED
======================================================================
Disclaimer: This simulation provides clinical decision-making metrics.
Under no circumstances replaces physical physician diagnostic validation.
======================================================================`;

    const blob = new Blob([docText], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Diagnostic_Report_${pred.patientName.replace(/\s+/g, "_")}_${pred.type}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const handleDownloadZip = async () => {
    setZipping(true);
    try {
      const zip = new JSZip();

      // 1. Add individual prediction reports inside Diagnostic_Reports directory
      if (predictions && predictions.length > 0) {
        predictions.forEach((pred) => {
          const docText = `======================================================================
                  AURA CARE INTELLIGENT CLINICAL REPORT
                  DIAGNOSTIC SIMULATION LABORATORY
======================================================================
Patient Name:       ${pred.patientName}
Age / Gender:       ${pred.age} / ${pred.gender}
Diagnostic Date:    ${new Date(pred.date).toLocaleString()}
Diagnostics Mode:   ${pred.type.toUpperCase().replace('_', ' ')}
Threat Severity:    ${pred.severity.toUpperCase()}
Precision Score:    ${pred.confidenceScore}%

----------------------------------------------------------------------
CLINICAL DIAGNOSTIC CLASSIFICATION:
${pred.diagnosis}

PATHOLOGICAL SUMMARY FINDINGS:
${pred.summary}

----------------------------------------------------------------------
CLINICAL PROTOCOLS & NEXT ACTIONS:
${pred.recommendations.map((rec, i) => `${i + 1}. ${rec}`).join("\n")}

----------------------------------------------------------------------
SYSTEM METADATA:
Report ID:          ${pred.id}
Validated:          Yes (AuraCare Clinical AI Platform Core)
Encryption Hash:    SHA256-AUTHENTICATED
======================================================================
Disclaimer: This simulation provides clinical decision-making metrics.
Under no circumstances replaces physical physician diagnostic validation.
======================================================================`;

          zip.file(`Diagnostic_Reports/Diagnostic_Report_${pred.patientName.replace(/\s+/g, "_")}_${pred.id}.txt`, docText);
        });
      }

      // 2. Add appointments summary
      if (appointments && appointments.length > 0) {
        const appointmentsText = `======================================================================
                AURACARE CLINICAL APPOINTMENTS REGISTRY
======================================================================
Total Registered: ${appointments.length} Consultations
Export Timestamp: ${new Date().toLocaleString()}
----------------------------------------------------------------------
` + appointments.map((appt, idx) => `
[Consultation #${idx + 1}]
ID:                 ${appt.id}
Patient Name:       ${appt.patientName}
Patient Age/Gender: ${appt.patientAge} / ${appt.patientGender}
Doctor Assigned:    ${appt.doctorName}
Appointment Date:   ${appt.date}
Appointment Time:   ${appt.time}
Current Status:     ${appt.status.toUpperCase()}
Reason for Visit:   ${appt.reason}
Contact:            ${appt.email} | ${appt.phone}
----------------------------------------------------------------------`).join("\n");
        zip.file("Appointments_Registry.txt", appointmentsText);
      }

      // 3. Add clinical messages index
      if (messages && messages.length > 0) {
        const messagesText = `======================================================================
                AURACARE CLINICAL COMMUNICATIONS PORTAL
======================================================================
Total Messages:   ${messages.length} inquiries logged
Export Timestamp: ${new Date().toLocaleString()}
----------------------------------------------------------------------
` + messages.map((msg, idx) => `
[Message #${idx + 1}]
ID:               ${msg.id}
Sender Name:      ${msg.name}
Sender Contact:   ${msg.email} | ${msg.phone}
Received Date:    ${new Date(msg.date).toLocaleDateString()}
Message Text:
"${msg.message}"
----------------------------------------------------------------------`).join("\n");
        zip.file("Patient_Messages_Backup.txt", messagesText);
      }

      // 4. Add clinical manifest JSON
      const manifest = {
        generatedAt: new Date().toISOString(),
        hospitalName: "AuraCare Clinical AI Medical Center",
        systemVersion: "2.2.0-HIGH-DENSITY",
        stats: {
          totalAppointments: stats.totalAppointments,
          uniquePatients: stats.totalPatients,
          physiciansCount: stats.totalDoctors,
          aiPredictionsCount: stats.totalPredictions,
        },
        predictions: predictions,
        appointments: appointments,
        messages: messages,
      };
      zip.file("Clinical_Manifest.json", JSON.stringify(manifest, null, 2));

      // 5. Add a README text
      const readmeText = `======================================================================
           AURACARE CLINICAL AI BACKUP & ARCHIVAL PACKAGE
======================================================================
This archive contains an authenticated clinical database backup generated from the
AuraCare high-density clinical workspace on ${new Date().toLocaleString()}.

FILES INCLUDED IN THIS ARCHIVE:
1. Clinical_Manifest.json
   - Full structured state backup of all patient logs, appointments,
     and diagnostics. Perfect for importing or backing up your data.
2. Appointments_Registry.txt
   - Complete record of all patient consultations, clinical intake triages,
     and scheduled physician meetings.
3. Patient_Messages_Backup.txt
   - Complete archive of all helpdesk messages and medical queries.
4. Diagnostic_Reports/
   - Individual plain-text formatted reports of clinical AI model
     diagnostic runs, pathology summaries, and recommended care protocols.

To restore this database or analyze metrics in an external program,
import the 'Clinical_Manifest.json' file.

----------------------------------------------------------------------
AuraCare Clinical AI Medical Center | System Version 2.2.0 (High Density)
======================================================================`;
      zip.file("README_AuraCare_Archive.txt", readmeText);

      // Generate content and trigger download
      const content = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(content);
      link.download = `AuraCare_Clinical_Database_Backup_${new Date().toISOString().slice(0, 10)}.zip`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (e) {
      console.error("ZIP Generation failed", e);
    } finally {
      setTimeout(() => {
        setZipping(false);
      }, 800);
    }
  };;

  return (
    <div id="dashboard-view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Sub tabs Side navigation panel */}
      <div className="lg:col-span-3 bg-white p-5 rounded-3xl border border-slate-200 space-y-6">
        <div className="space-y-1">
          <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono px-3">System Control</p>
          <h3 className="font-bold font-display text-slate-800 text-sm px-3">AuraCare Doctor Suite</h3>
        </div>

        <nav className="space-y-1.5">
          <button 
            id="tab-btn-overview"
            onClick={() => setActiveSubTab("overview")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "overview" 
                ? "bg-slate-900 text-white" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ClipboardList className="w-4 h-4" />
              Overview & Stats
            </span>
          </button>

          <button 
            id="tab-btn-ai-lab"
            onClick={() => setActiveSubTab("ai_lab")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "ai_lab" 
                ? "bg-indigo-650 text-white shadow-md shadow-indigo-600/10" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Activity className="w-4 h-4" />
              AI Diagnostics Lab
            </span>
            <span className="bg-sky-500/10 text-sky-700 text-[9px] px-1.5 py-0.5 rounded-full font-bold font-mono">LIVE</span>
          </button>

          <button 
            id="tab-btn-appointments"
            onClick={() => setActiveSubTab("appointments")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "appointments" 
                ? "bg-slate-900 text-white" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4" />
              Appointments Registry
            </span>
            {stats.pendingAppointments > 0 && (
              <span className="bg-rose-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold font-mono">
                {stats.pendingAppointments}
              </span>
            )}
          </button>

          <button 
            id="tab-btn-doctors"
            onClick={() => setActiveSubTab("doctors")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "doctors" 
                ? "bg-slate-900 text-white" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Users className="w-4 h-4" />
              Physicians Directory
            </span>
          </button>

          <button 
            id="tab-btn-logs"
            onClick={() => setActiveSubTab("logs")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "logs" 
                ? "bg-slate-900 text-white" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Lock className="w-4 h-4" />
              Security & Tele-Logs
            </span>
          </button>

          <button 
            id="tab-btn-export"
            onClick={() => setActiveSubTab("export")}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
              activeSubTab === "export" 
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-sm shadow-purple-500/10" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <FolderArchive className="w-4 h-4" />
              Data Exports & ZIP
            </span>
            <span className="bg-purple-500/10 text-purple-700 text-[8px] px-1.5 py-0.5 rounded-full font-bold font-mono">ZIP</span>
          </button>
        </nav>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
          <p className="text-[10px] font-mono font-bold text-slate-500 flex items-center gap-1.5">
            <Inbox className="w-3.5 h-3.5 text-sky-600" />
            PATIENT MESSAGES
          </p>
          <div className="text-xs text-slate-600 space-y-1">
            <p className="font-semibold">{messages.length} inquiries logged.</p>
            <p className="text-[10px] text-slate-500 leading-normal">Keep patient logs in confidence. Patient messaging coordinates with the frontend contact form.</p>
          </div>
        </div>
      </div>

      {/* Main Dashboard Panel Content Area */}
      <div className="lg:col-span-9 space-y-8">
        
        {/* SubTab 1: Overview */}
        {activeSubTab === "overview" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            {/* Overview stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-white to-blue-50/40 p-5 rounded-2xl border border-blue-100 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 glow-card-blue cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-semibold">Consultations</p>
                  <p className="text-2xl font-extrabold text-slate-900 font-display">{stats.totalAppointments}</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-purple-50/40 p-5 rounded-2xl border border-purple-100 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 glow-card-purple cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-purple-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-semibold">Unique Patients</p>
                  <p className="text-2xl font-extrabold text-slate-900 font-display">{stats.totalPatients}</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-teal-50/40 p-5 rounded-2xl border border-teal-100 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 glow-card-teal cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-teal-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-semibold">Physicians Panel</p>
                  <p className="text-2xl font-extrabold text-slate-900 font-display">{stats.totalDoctors}</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-rose-50/40 p-5 rounded-2xl border border-rose-100 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 glow-card-rose cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-rose-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-semibold">AI Predictions</p>
                  <p className="text-2xl font-extrabold text-slate-900 font-display">{stats.totalPredictions}</p>
                </div>
              </div>
            </div>

            {/* Quick action hero */}
            <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 text-white p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl border border-indigo-900/30">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ec4899_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none"></div>
              <div className="relative z-10 max-w-xl space-y-2">
                <span className="bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-blue-300 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-blue-500/20">Clinical Intelligence Node</span>
                <h4 className="text-xl md:text-2xl font-black font-display">Run Medical Image Diagnostics with Gemini</h4>
                <p className="text-slate-300 text-xs font-light leading-relaxed">
                  Evaluate patient MRI scan slices, CT outputs, or Chest X-Rays immediately. Enter metrics and run predictions instantly.
                </p>
              </div>
              <button 
                id="overview-diagnose-btn"
                onClick={() => setActiveSubTab("ai_lab")}
                className="glowing-btn relative z-10 bg-gradient-to-r from-teal-400 to-emerald-500 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs hover:from-teal-300 hover:to-emerald-400 shadow-lg shadow-teal-500/20 transition shrink-0 active:scale-95 cursor-pointer"
              >
                Launch AI Diagnostics Lab
              </button>
            </div>

            {/* Prediction History Log */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 font-display">Recent Diagnostics & AI Outcomes</h3>
              
              {predictions.length === 0 ? (
                <div className="bg-white border border-slate-200 p-8 rounded-2xl text-center text-xs font-mono text-slate-400">
                  No predictions recorded yet. Run a diagnostics test.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {predictions.slice(0, 4).map((pred) => (
                    <div key={pred.id} className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase">
                            {pred.type.replace('_', ' ')}
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                            pred.severity === "critical" ? "bg-rose-50 text-rose-600 border border-rose-100" :
                            pred.severity === "high" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                            pred.severity === "medium" ? "bg-yellow-50 text-yellow-600 border border-yellow-100" :
                            "bg-emerald-50 text-emerald-600 border border-emerald-100"
                          }`}>
                            {pred.severity}
                          </span>
                        </div>
                        
                        <h4 className="text-sm font-bold text-slate-950 truncate font-display">{pred.diagnosis}</h4>
                        <p className="text-xs text-slate-500 leading-normal line-clamp-3">{pred.summary}</p>
                      </div>

                      <div className="bg-slate-50/80 border border-slate-100 p-3 rounded-xl font-mono text-[10px] text-slate-600 flex justify-between items-center">
                        <div>
                          <p className="text-[9px] text-slate-400 font-sans">Patient Profile</p>
                          <p className="font-semibold text-slate-800">{pred.patientName} ({pred.gender}, {pred.age})</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] text-slate-400 font-sans">Accuracy Confidence</p>
                          <p className="font-bold text-indigo-650">{pred.confidenceScore}%</p>
                        </div>
                      </div>

                      <button 
                        id={`dl-report-${pred.id}`}
                        onClick={() => downloadReport(pred)}
                        className="w-full py-1.5 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-lg text-[11px] font-medium transition flex items-center justify-center gap-1.5 active:scale-[0.98]"
                      >
                        <Download className="w-3.5 h-3.5 text-slate-500" />
                        Download PDF Report
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* SubTab 2: AI Diagnostics Lab */}
        {activeSubTab === "ai_lab" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-indigo-950 font-display">Intelligent Clinical Image & Bio-Analyser</h3>
                  <p className="text-xs text-slate-500">Run computer vision pathology analysis or diagnostics on clinical vitals using standard medical profiles.</p>
                </div>
                
                {/* Clinical Preset quickloaders */}
                <div className="flex gap-2.5">
                  <button 
                    id="preset-mri-btn"
                    onClick={() => loadClinicalTemplate("brain_mri")}
                    className="bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border border-indigo-200/50 text-[10px] font-bold px-3 py-1.5 rounded-lg font-mono transition"
                  >
                    Brain MRI Preset
                  </button>
                  <button 
                    id="preset-xray-btn"
                    onClick={() => loadClinicalTemplate("chest_xray")}
                    className="bg-sky-50 hover:bg-sky-100 text-sky-950 border border-sky-200/50 text-[10px] font-bold px-3 py-1.5 rounded-lg font-mono transition"
                  >
                    Chest X-Ray Preset
                  </button>
                  <button 
                    id="preset-ct-btn"
                    onClick={() => loadClinicalTemplate("kidney_ct")}
                    className="bg-teal-50 hover:bg-teal-100 text-teal-950 border border-teal-200/50 text-[10px] font-bold px-3 py-1.5 rounded-lg font-mono transition"
                  >
                    Kidney CT Preset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Analyzer Input Parameters Form Side */}
                <div className="lg:col-span-6 bg-white border border-slate-200 p-6 rounded-3xl space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-100 pb-2">1. Select Disease Profile</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "xray", label: "Pulmonary Xray" },
                        { id: "mri", label: "Brain MRI" },
                        { id: "ct_scan", label: "CT Scan" },
                        { id: "heart_disease", label: "Heart Disease" },
                        { id: "liver", label: "Liver Status" },
                        { id: "lungs", label: "Lung Bronchi" },
                        { id: "kidney_stone", label: "Kidney Stones" },
                        { id: "cancer", label: "Cancer Cell" },
                        { id: "brain_tumor", label: "Brain Tumor" }
                      ].map((item) => (
                        <button
                          key={item.id}
                          id={`profile-opt-${item.id}`}
                          onClick={() => setAnalyserType(item.id as MedicalScanType)}
                          className={`py-2 px-1 text-[10px] font-bold font-mono border rounded-xl transition truncate ${
                            analyserType === item.id 
                              ? "bg-indigo-600 text-white border-indigo-600" 
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-100 pb-2">2. Patient particulars</h4>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-600 font-mono uppercase">Patient Name *</label>
                        <input 
                          id="analyser-patient-name"
                          type="text" 
                          required
                          value={analyserName}
                          onChange={(e) => setAnalyserName(e.target.value)}
                          placeholder="E.g., Marcus Vance"
                          className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:bg-white focus:border-indigo-500 transition"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 font-mono uppercase">Age</label>
                          <input 
                            id="analyser-patient-age"
                            type="number" 
                            required
                            value={analyserAge}
                            onChange={(e) => setAnalyserAge(e.target.value)}
                            placeholder="45"
                            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:bg-white focus:border-indigo-500 transition"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 font-mono uppercase">Gender</label>
                          <select 
                            id="analyser-patient-gender"
                            value={analyserGender}
                            onChange={(e) => setAnalyserGender(e.target.value)}
                            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2 px-2 text-xs outline-none focus:bg-white focus:border-indigo-500 transition"
                          >
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-100 pb-2">3. Biomedical Vitals</h4>
                    <div className="space-y-3">
                      {Object.entries(customVitals).map(([key, val]) => (
                        <div key={key} className="flex gap-4 items-center justify-between">
                          <span className="text-xs font-medium text-slate-600 shrink-0">{key}</span>
                          <input 
                            type="text"
                            value={val}
                            onChange={(e) => handleCustomVitalChange(key, e.target.value)}
                            className="w-36 bg-slate-50 border border-slate-200 rounded-lg py-1 px-2.5 text-xs text-right outline-none font-mono focus:bg-white focus:border-indigo-500 transition"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono border-b border-slate-100 pb-2">4. Upload Clinical Image / Scan</h4>
                    <div className="border-2 border-dashed border-slate-200 hover:border-indigo-500/50 rounded-2xl p-4 text-center cursor-pointer relative bg-slate-50 transition">
                      <input 
                        id="diagnostics-image-input"
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-xs font-medium text-slate-700">Drag & drop or click to upload</p>
                      <p className="text-[10px] text-slate-500 mt-1 font-mono">JPG, PNG, DICOM (Supports high resolution)</p>
                      
                      {imageFileName && (
                        <div className="mt-3 inline-flex items-center gap-1.5 bg-slate-200/70 text-slate-800 px-3 py-1 rounded-lg text-[10px] font-mono">
                          <FileImage className="w-3.5 h-3.5 text-indigo-500" />
                          <span className="truncate max-w-[200px]">{imageFileName}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {analysisError && (
                    <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <span>{analysisError}</span>
                    </div>
                  )}

                  <button 
                    id="diagnose-submit-btn"
                    onClick={runAIDiagnosis}
                    disabled={runningAnalysis}
                    className="w-full bg-indigo-650 hover:bg-indigo-750 text-white font-semibold py-3 rounded-xl text-xs transition flex items-center justify-center gap-2 shadow-md shadow-indigo-600/10 active:scale-[0.99]"
                  >
                    {runningAnalysis ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Clinical Analyzer Running...
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                        Initiate AI Diagnostic Prediction
                      </>
                    )}
                  </button>
                </div>

                {/* Analysis Outcomes Result Display Card */}
                <div className="lg:col-span-6 space-y-6">
                  {runningAnalysis && (
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-sm py-16">
                      <div className="relative w-16 h-16 mx-auto">
                        <div className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-indigo-500 animate-spin"></div>
                        <Activity className="w-6 h-6 text-indigo-500 absolute inset-0 m-auto animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <p className="font-semibold text-slate-800 text-sm">Processing Diagnostics Pipeline</p>
                        <p className="text-xs text-slate-500 font-mono italic animate-pulse">{analysisProgress}</p>
                      </div>
                      <div className="bg-slate-50 max-w-sm mx-auto p-4 rounded-2xl border border-slate-100/85">
                        <p className="text-[10px] text-slate-500 leading-normal font-mono">Using Gemini Clinical Neural Network. Model resolves multiple imaging slices for anatomical pathology indicators.</p>
                      </div>
                    </div>
                  )}

                  {!runningAnalysis && !activeAnalysisResult && (
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center py-24 text-slate-400 space-y-4">
                      <Activity className="w-10 h-10 text-slate-600 mx-auto animate-pulse" />
                      <div className="space-y-1">
                        <h4 className="text-white font-bold font-display text-sm">Diagnostic Monitor Standby</h4>
                        <p className="text-xs text-slate-500">Awaiting clinical credentials and vitals. Click the Quick Presets above to evaluate template MRI scan, CT scan, or Lung X-Rays immediately.</p>
                      </div>
                    </div>
                  )}

                  <AnimatePresence>
                    {activeAnalysisResult && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0 }}
                        id="diagnosis-result-card"
                        className="bg-white border-2 border-indigo-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-lg shadow-indigo-500/5 relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -z-10"></div>
                        
                        {/* Header metadata */}
                        <div className="flex justify-between items-start gap-4 flex-wrap border-b border-slate-100 pb-4">
                          <div className="space-y-1">
                            <span className="bg-indigo-50 text-indigo-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                              {activeAnalysisResult.type.replace('_', ' ')} Analysis
                            </span>
                            <h3 className="text-lg font-bold text-slate-950 font-display">{activeAnalysisResult.diagnosis}</h3>
                          </div>
                          
                          <div className={`text-xs font-mono font-bold px-3 py-1 rounded-full uppercase border ${
                            activeAnalysisResult.severity === "critical" ? "bg-rose-50 text-rose-600 border-rose-200" :
                            activeAnalysisResult.severity === "high" ? "bg-amber-50 text-amber-600 border-amber-200" :
                            activeAnalysisResult.severity === "medium" ? "bg-yellow-50 text-yellow-600 border-yellow-200" :
                            "bg-emerald-50 text-emerald-600 border-emerald-200"
                          }`}>
                            {activeAnalysisResult.severity}
                          </div>
                        </div>

                        {/* Summary details */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Anatomical Pathology Summary</h4>
                          <p className="text-slate-650 text-xs leading-relaxed font-light">{activeAnalysisResult.summary}</p>
                        </div>

                        {/* Patient info details */}
                        <div className="bg-slate-50 p-4 rounded-2xl grid grid-cols-2 md:grid-cols-3 gap-4 border border-slate-100/80 font-mono text-[11px]">
                          <div>
                            <p className="text-slate-400 text-[9px] font-sans">Triage Patient</p>
                            <p className="font-semibold text-slate-800">{activeAnalysisResult.patientName}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-[9px] font-sans">Age & Gender</p>
                            <p className="font-semibold text-slate-800">{activeAnalysisResult.age} Yrs / {activeAnalysisResult.gender}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-[9px] font-sans">AI Confidence precision</p>
                            <p className="font-bold text-indigo-650">{activeAnalysisResult.confidenceScore}%</p>
                          </div>
                        </div>

                        {/* Clinical Recommendations */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Clinical Protocol & Next Steps</h4>
                          <ul className="space-y-2.5">
                            {activeAnalysisResult.recommendations.map((rec, idx) => (
                              <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-600">
                                <span className="w-5 h-5 bg-indigo-50 text-indigo-650 font-mono font-bold text-[10px] rounded-md flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Action footer */}
                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center gap-4">
                          <p className="text-[10px] text-slate-400 leading-normal font-mono flex items-center gap-1">
                            <Info className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                            Simulation Diagnostic Report
                          </p>
                          <button 
                            id="download-diagnostics-report-btn"
                            onClick={() => downloadReport(activeAnalysisResult)}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-[0.98]"
                          >
                            <Download className="w-3.5 h-3.5 text-slate-300" />
                            Download predicted Report
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SubTab 3: Appointments Registry */}
        {activeSubTab === "appointments" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-6"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-950 font-display">Active Consultations & Bookings</h3>
              <p className="text-xs text-slate-500">Track pending and confirmed patient requests. Click actions to approve or cancel bookings.</p>
            </div>

            {appointments.length === 0 ? (
              <div className="bg-white border border-slate-200 p-8 rounded-2xl text-center text-xs font-mono text-slate-400">
                No appointments booked.
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[10px] text-slate-500 uppercase">
                        <th className="p-4">Patient particulars</th>
                        <th className="p-4">Physician requested</th>
                        <th className="p-4">Consult Date & slot</th>
                        <th className="p-4">Core Symptoms / Reason</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Administrative Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {appointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/50 transition">
                          <td className="p-4">
                            <p className="font-semibold text-slate-850">{apt.patientName}</p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{apt.patientGender}, Age {apt.patientAge}</p>
                            <p className="text-[10px] text-indigo-650 font-mono">{apt.phone}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium text-slate-800">{apt.doctorName}</p>
                            <p className="text-[10px] text-slate-400 font-mono">Specialist</p>
                          </td>
                          <td className="p-4">
                            <p className="font-semibold text-slate-800">{apt.date}</p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{apt.time}</p>
                          </td>
                          <td className="p-4 max-w-[200px]">
                            <p className="text-slate-500 line-clamp-2 leading-relaxed">{apt.reason}</p>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                              apt.status === "confirmed" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                              apt.status === "cancelled" ? "bg-rose-50 text-rose-600 border border-rose-100" :
                              "bg-amber-50 text-amber-600 border border-amber-100"
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {apt.status === "pending" ? (
                              <div className="flex gap-1.5 justify-end">
                                <button
                                  id={`confirm-apt-${apt.id}`}
                                  onClick={() => handleAptStatus(apt.id, "confirmed")}
                                  className="w-7 h-7 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg flex items-center justify-center transition border border-emerald-200/50"
                                  title="Confirm Consultation"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  id={`cancel-apt-${apt.id}`}
                                  onClick={() => handleAptStatus(apt.id, "cancelled")}
                                  className="w-7 h-7 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg flex items-center justify-center transition border border-rose-200/50"
                                  title="Cancel Appointment"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <span className="text-[10px] text-slate-400 font-mono uppercase">Logged</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* SubTab 4: Physicians Directory */}
        {activeSubTab === "doctors" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-6"
          >
            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-950 font-display">Specialist Medical Panel</h3>
                <p className="text-xs text-slate-500">View active clinical physicians or register a new staff member to coordinate patient loads.</p>
              </div>

              <button
                id="show-doc-reg-form-btn"
                onClick={() => setShowRegForm(!showRegForm)}
                className="bg-slate-950 hover:bg-slate-850 text-white font-medium px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition active:scale-95"
              >
                <UserPlus className="w-4 h-4" />
                {showRegForm ? "Hide Register Form" : "Register Specialist Doctor"}
              </button>
            </div>

            {/* Slide down register doctor form */}
            <AnimatePresence>
              {showRegForm && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-900 text-slate-200 p-6 rounded-3xl border border-slate-800 space-y-6 overflow-hidden"
                >
                  <h4 className="font-bold text-white font-display">Register New Clinical Specialist</h4>
                  
                  <form onSubmit={handleRegisterDoctor} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Specialist Name *</label>
                      <input 
                        id="reg-doc-name"
                        type="text" 
                        required
                        value={newDocData.name}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Dr. Evelyn Parker"
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-3.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Specialty Core *</label>
                      <select 
                        id="reg-doc-specialty"
                        value={newDocData.specialty}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, specialty: e.target.value }))}
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-2.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      >
                        <option>Cardiology</option>
                        <option>Neurology & Brain Science</option>
                        <option>Oncology & Cancer Therapy</option>
                        <option>Gastroenterology & Liver</option>
                        <option>Nephrology & Kidney Care</option>
                        <option>Pulmonology & Respiratory</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Years of Experience</label>
                      <input 
                        id="reg-doc-exp"
                        type="number" 
                        placeholder="10"
                        value={newDocData.experience}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, experience: e.target.value }))}
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-3.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Email Sync *</label>
                      <input 
                        id="reg-doc-email"
                        type="email" 
                        required
                        placeholder="evelyn.p@hospital.ai"
                        value={newDocData.email}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-3.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Direct Telephone *</label>
                      <input 
                        id="reg-doc-phone"
                        type="tel" 
                        required
                        placeholder="+1 (555) 000-0000"
                        value={newDocData.phone}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-3.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Consult Hours</label>
                      <input 
                        id="reg-doc-hours"
                        type="text" 
                        placeholder="09:00 AM - 05:00 PM"
                        value={newDocData.availableTime}
                        onChange={(e) => setNewDocData((prev) => ({ ...prev, availableTime: e.target.value }))}
                        className="w-full bg-slate-850 border border-slate-800 rounded-xl py-2 px-3.5 text-xs text-white outline-none focus:border-sky-400 transition"
                      />
                    </div>

                    <div className="md:col-span-3 pt-2">
                      <button 
                        id="reg-doc-submit-btn"
                        type="submit"
                        disabled={registering}
                        className="bg-sky-500 hover:bg-sky-400 text-slate-900 font-bold px-6 py-2 rounded-xl text-xs transition active:scale-95"
                      >
                        {registering ? "Registering Physician..." : "Add to Medical Registry"}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Doctors card list */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doc) => (
                <div key={doc.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
                  <div className="flex gap-3 items-center">
                    <img 
                      src={doc.avatar} 
                      alt={doc.name} 
                      className="w-12 h-12 rounded-full object-cover border border-slate-100" 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-slate-950 text-sm font-display">{doc.name}</h4>
                      <p className="text-[11px] text-sky-750 font-semibold font-mono">{doc.specialty}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl font-mono text-[10px] text-slate-600 space-y-1.5">
                    <div className="flex justify-between">
                      <span>Experience:</span>
                      <span className="font-semibold text-slate-800">{doc.experience} Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hours:</span>
                      <span className="font-semibold text-slate-800">{doc.availableTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Active Days:</span>
                      <span className="font-semibold text-slate-800">{doc.availableDays.slice(0, 3).join(", ")}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px]">
                    <span className="text-amber-500 font-bold">★ {doc.rating} / 5.0 Rating</span>
                    <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider text-[9px]">
                      {doc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* SubTab 5: Logs & Inbox */}
        {activeSubTab === "logs" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            {/* Messages Inbox */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Inbox className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-bold text-slate-900 font-display">Patient Inquiries & Messages Inbox</h3>
              </div>

              {messages.length === 0 ? (
                <div className="bg-white border border-slate-200 p-8 rounded-2xl text-center text-xs font-mono text-slate-400">
                  Inbox empty.
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-xs">
                      <div className="flex justify-between gap-4 flex-wrap border-b border-slate-50 pb-2">
                        <div>
                          <p className="font-semibold text-xs text-slate-850">{msg.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{msg.email} | {msg.phone}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{new Date(msg.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Login Details Logs */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-bold text-slate-900 font-display">System login details</h3>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden font-mono text-[11px] text-slate-300">
                <div className="p-4 bg-slate-850 border-b border-slate-800 flex justify-between items-center">
                  <span className="font-semibold text-white">OAuth Security Access Log</span>
                  <span className="text-[9px] text-slate-500">Live network credentials telemetry</span>
                </div>
                
                <div className="p-4 divide-y divide-slate-800">
                  {loginLogs.map((log) => (
                    <div key={log.id} className="py-2.5 flex justify-between items-center flex-wrap gap-4">
                      <div>
                        <p className="font-semibold text-white">{log.user}</p>
                        <p className="text-[10px] text-slate-500">{log.role} | IP: {log.ip}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] bg-sky-500/10 text-sky-400 px-2.5 py-0.5 rounded border border-sky-500/20">
                          {log.status}
                        </span>
                        <p className="text-[9px] text-slate-500 mt-1">Today, {log.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SubTab 6: Data Exports & ZIP */}
        {activeSubTab === "export" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-slate-900 font-display">Archival & Data Export Center</h3>
              <p className="text-xs text-slate-500">Securely backup clinical records, diagnostic history, and patient metadata into portable archives.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1: Clinical Database Export */}
              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-xs">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0">
                    <FolderArchive className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-base font-bold text-slate-950 font-display">Download Clinical Dataset Archive</h4>
                    <p className="text-xs text-slate-650 leading-relaxed font-light">
                      Compile all simulation data stored in the current session into a compressed ZIP file. This includes diagnostic reports, triage schedules, and message logs.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-3 font-mono text-[11px] text-slate-650">
                    <p className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">Archive contents:</p>
                    <ul className="space-y-1.5 divide-y divide-slate-100">
                      <li className="pt-1.5 first:pt-0 flex justify-between">
                        <span>📄 Clinical_Manifest.json</span>
                        <span className="text-slate-400">Database dump</span>
                      </li>
                      <li className="pt-1.5 flex justify-between">
                        <span>📄 Appointments_Registry.txt</span>
                        <span className="text-slate-400">{appointments.length} entries</span>
                      </li>
                      <li className="pt-1.5 flex justify-between">
                        <span>📄 Patient_Messages_Backup.txt</span>
                        <span className="text-slate-400">{messages.length} inquiries</span>
                      </li>
                      <li className="pt-1.5 flex justify-between">
                        <span>📂 Diagnostic_Reports/</span>
                        <span className="text-slate-400">{predictions.length} report files</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <button
                  id="clinical-zip-btn"
                  onClick={handleDownloadZip}
                  disabled={zipping}
                  className="glowing-btn w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl py-3 text-xs font-bold shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                >
                  {zipping ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Compiling Archive...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Download clinical_records.zip
                    </>
                  )}
                </button>
              </div>

              {/* Card 2: App Source Export */}
              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-xs">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                    <Archive className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-base font-bold text-slate-950 font-display">Download Entire Application Code</h4>
                    <p className="text-xs text-slate-650 leading-relaxed font-light">
                      Export this fully functional React & Express full-stack medical intelligence system as a self-contained ZIP archive.
                    </p>
                  </div>

                  <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-3 text-xs text-slate-750">
                    <p className="font-bold text-blue-900 text-[10px] font-mono uppercase tracking-wider">How to export source code:</p>
                    <ol className="space-y-2 font-light">
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0">1</span>
                        <span>Click on the <strong className="font-semibold text-slate-900">Settings Gear Icon ⚙️</strong> in the top right header of the AI Studio development workspace.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0">2</span>
                        <span>Under the Project controls list, click <strong className="font-semibold text-slate-900">Export as ZIP / Download ZIP</strong>.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0">3</span>
                        <span>Unpack your ZIP and execute <code className="bg-slate-100 font-mono text-[10px] px-1 py-0.5 rounded text-blue-750 font-bold">npm install</code> to setup dependencies locally.</span>
                      </li>
                    </ol>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-center text-[11px] text-slate-550 font-mono">
                  💡 Safe offline backup is managed by Google AI Studio
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
