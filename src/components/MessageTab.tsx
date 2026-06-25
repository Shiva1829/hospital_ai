import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  HelpCircle,
  MessageSquare
} from "lucide-react";

export default function MessageTab() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);

    if (!formData.name || !formData.message) {
      setError("Please input your name and your medical support message.");
      setSending(false);
      return;
    }

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Server failed to log your inquiry.");

      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      setError(err?.message || "Inquiry submission failed. Check server status.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div id="message-tab" className="max-w-6xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 font-display">Clinical Helpdesk & Inquiry Portal</h2>
        <p className="text-slate-500">Have clinical inquiries, billing concerns, or require medical technology support? Contact us.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-6">
            <h3 className="text-lg font-bold text-slate-950 font-display flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-500" />
              Administrative Support
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-650 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Location Address</p>
                  <p className="text-sm font-medium text-slate-800">700 Healthcare Blvd, Biotech Campus</p>
                  <p className="text-xs text-slate-500">Medical Science Center, Plaza VII, Suite 404</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Telephone support</p>
                  <p className="text-sm font-bold text-slate-800 font-mono">+1 (555) 234-5678</p>
                  <p className="text-xs text-slate-500">Mon-Fri (08:00 AM - 08:00 PM EST)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Electronic Mail</p>
                  <p className="text-sm font-medium text-sky-750 font-mono">clinical.support@hospital.ai</p>
                  <p className="text-xs text-slate-500">Average response latency: &lt; 2 hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-300 p-6 rounded-3xl border border-slate-800 space-y-4">
            <h4 className="font-bold text-white font-display">Simulated Interactive Medical Center</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              The AuraCare hospital management prototype is fully wired. Submissions here populate the Admin messaging inbox immediately. Click the <b>Doctor Dashboard</b> tab in the top navigation to review all messages and manage patient bookings.
            </p>
            <div className="w-full h-24 bg-slate-850 rounded-xl border border-slate-800 flex items-center justify-center text-xs font-mono text-slate-500 overflow-hidden relative">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300')" }}></div>
              <span className="relative z-10 font-bold tracking-wider uppercase">Interactive MAP Active</span>
            </div>
          </div>
        </div>

        {/* Messaging form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 p-6 md:p-8 rounded-3xl flex flex-col justify-between shadow-xs">
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-4 my-auto"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 font-display">Inquiry Sent Successfully!</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto">
                Your diagnostic support inquiry has been recorded in our persistent administrative registry. Doctors can view it in the dashboard inbox.
              </p>
              <button 
                id="reset-form-btn"
                onClick={() => setSuccess(false)}
                className="bg-indigo-650 hover:bg-indigo-750 text-white font-medium px-5 py-2 rounded-xl text-xs transition"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-slate-500" />
                  Leave an Electronic Message
                </h3>

                {error && (
                  <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">Your Full Name *</label>
                  <input 
                    id="form-msg-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Jane Smith"
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Email Address</label>
                    <input 
                      id="form-msg-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane.smith@example.com"
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-600">Phone Number</label>
                    <input 
                      id="form-msg-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">Message Inquiry *</label>
                  <textarea 
                    id="form-msg-text"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter details about your inquiry, clinical request, or technical question here..."
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                id="msg-submit-btn"
                type="submit"
                disabled={sending}
                className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {sending ? "Sending Message..." : "Transmit Inquiry"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
