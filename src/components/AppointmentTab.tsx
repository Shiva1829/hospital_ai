import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  ChevronRight, 
  Check, 
  Activity,
  Heart
} from "lucide-react";
import { Doctor, Appointment } from "../types";

export default function AppointmentTab() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [formData, setFormData] = useState({
    patientName: "",
    patientAge: "",
    patientGender: "Male",
    doctorId: "",
    date: "",
    time: "09:00 AM",
    reason: "",
    phone: "",
    email: ""
  });

  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState<Appointment | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/doctors")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load doctors");
        return res.json();
      })
      .then((data) => {
        setDoctors(data);
        if (data.length > 0) {
          setFormData((prev) => ({ ...prev, doctorId: data[0].id }));
        }
        setLoadingDocs(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Error connecting to medical staff database. Please reload.");
        setLoadingDocs(false);
      });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDoctorSelect = (docId: string) => {
    setFormData((prev) => ({ ...prev, doctorId: docId }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBooking(true);

    if (!formData.patientName || !formData.phone || !formData.date || !formData.doctorId) {
      setError("Please fill in all required fields (Name, Phone, Date, and Specialist)");
      setBooking(false);
      return;
    }

    const selectedDoc = doctors.find((d) => d.id === formData.doctorId);
    const doctorName = selectedDoc ? selectedDoc.name : "Unspecified Doctor";

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          doctorName,
          patientAge: Number(formData.patientAge || 30)
        })
      });

      if (!response.ok) {
        throw new Error("Failed to book appointment on backend server");
      }

      const bookedApt = await response.json();
      setSuccess(bookedApt);
      
      // Reset form
      setFormData({
        patientName: "",
        patientAge: "",
        patientGender: "Male",
        doctorId: doctors[0]?.id || "",
        date: "",
        time: "09:00 AM",
        reason: "",
        phone: "",
        email: ""
      });
    } catch (err: any) {
      setError(err?.message || "An unexpected network error occurred.");
    } finally {
      setBooking(false);
    }
  };

  const selectedDoctor = doctors.find((d) => d.id === formData.doctorId);

  return (
    <div id="appointment-tab" className="max-w-6xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 font-display">Schedule Your Consultation</h2>
        <p className="text-slate-500">Select a specialized clinical practitioner and submit your diagnostic evaluation request.</p>
      </div>

      {success ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-emerald-200 rounded-3xl p-8 text-center space-y-6 max-w-2xl mx-auto shadow-md"
        >
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto">
            <CheckCircle className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-950 font-display">Appointment Requested Successfully!</h3>
            <p className="text-slate-500 text-sm">
              Your consultation has been submitted. The clinical administrator will confirm your timing. Here are the booking details:
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl text-left border border-slate-100 font-mono text-xs space-y-3">
            <div className="flex justify-between border-b border-slate-200/50 pb-2">
              <span className="text-slate-500">Triage Patient:</span>
              <span className="font-semibold text-slate-900">{success.patientName} ({success.patientGender}, Age: {success.patientAge})</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-2">
              <span className="text-slate-500">Specialist Physician:</span>
              <span className="font-semibold text-sky-750">{success.doctorName}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-2">
              <span className="text-slate-500">Date & Slot:</span>
              <span className="font-semibold text-slate-900">{success.date} at {success.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Booking Reference:</span>
              <span className="font-semibold text-indigo-650">{success.id}</span>
            </div>
          </div>

          <button 
            id="book-another-btn"
            onClick={() => setSuccess(null)}
            className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition"
          >
            Book Another Consultation
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-xs">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {error && (
                <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Patient Basics */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2">1. Patient Biometrics & Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input 
                        id="form-patient-name"
                        type="text" 
                        name="patientName"
                        required
                        value={formData.patientName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Age</label>
                      <input 
                        id="form-patient-age"
                        type="number" 
                        name="patientAge"
                        value={formData.patientAge}
                        onChange={handleInputChange}
                        placeholder="35"
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Gender</label>
                      <select 
                        id="form-patient-gender"
                        name="patientGender"
                        value={formData.patientGender}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-2 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input 
                        id="form-patient-phone"
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input 
                        id="form-patient-email"
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john.doe@example.com"
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation timing */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2">2. Consultation Timing</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Preferred Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input 
                        id="form-apt-date"
                        type="date" 
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Time Slot</label>
                    <select 
                      id="form-apt-time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                    >
                      <option>09:00 AM</option>
                      <option>10:00 AM</option>
                      <option>11:00 AM</option>
                      <option>01:00 PM</option>
                      <option>02:00 PM</option>
                      <option>03:00 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Clinical evaluation notes */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2">3. Reason & Vitals</h3>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">Core Symptoms / Consult Objective</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <textarea 
                      id="form-apt-reason"
                      name="reason"
                      rows={3}
                      value={formData.reason}
                      onChange={handleInputChange}
                      placeholder="Please briefly list core symptoms, history of pain, or specific diagnostic requirements."
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              <button 
                id="form-submit-btn"
                type="submit"
                disabled={booking}
                className="w-full bg-indigo-600 hover:bg-indigo-750 text-white font-medium py-3 rounded-xl text-sm transition shadow-md shadow-indigo-600/10 active:scale-[0.99] disabled:opacity-50"
              >
                {booking ? "Submitting Request..." : "Request Appointment Consultation"}
              </button>
            </form>
          </div>

          {/* Doctor Directory Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-slate-200 p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="font-bold font-display text-white text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-400 animate-pulse" />
                Select Clinical Specialist
              </h3>
              <p className="text-xs text-slate-400">
                Pick a staff member to guide your diagnostic evaluation. The loaded physicians represent the current active medical panel.
              </p>

              {loadingDocs ? (
                <div className="py-8 text-center text-xs text-slate-400 font-mono">Loading medical directory...</div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {doctors.map((doc) => (
                    <div 
                      key={doc.id}
                      onClick={() => handleDoctorSelect(doc.id)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition flex gap-3 items-center ${
                        formData.doctorId === doc.id 
                          ? "bg-slate-800 border-sky-400 text-white" 
                          : "bg-slate-850/50 border-slate-800 hover:bg-slate-800/60 text-slate-300"
                      }`}
                    >
                      <img 
                        src={doc.avatar} 
                        alt={doc.name} 
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold truncate text-white">{doc.name}</p>
                        <p className="text-[11px] text-sky-400 font-medium truncate">{doc.specialty}</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                          <span>{doc.experience} Yrs Exp</span>
                          <span>•</span>
                          <span className="text-amber-400 font-semibold">★ {doc.rating}</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        formData.doctorId === doc.id ? "bg-sky-400 border-sky-400 text-slate-950" : "border-slate-700"
                      }`}>
                        {formData.doctorId === doc.id && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedDoctor && (
              <div className="bg-sky-50 border border-sky-100 p-5 rounded-3xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-850 font-mono">Physician Availability</h4>
                <p className="text-xs text-slate-600">You selected <span className="font-semibold text-slate-900">{selectedDoctor.name}</span> for clinical evaluation.</p>
                <div className="bg-white/80 border border-sky-200/50 p-3 rounded-xl font-mono text-[10px] space-y-1.5 text-slate-700">
                  <div className="flex justify-between">
                    <span>Days Active:</span>
                    <span className="font-semibold text-slate-950">{selectedDoctor.availableDays.join(", ")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Consult Times:</span>
                    <span className="font-semibold text-slate-950">{selectedDoctor.availableTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email Sync:</span>
                    <span className="text-sky-750 font-semibold">{selectedDoctor.email}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
