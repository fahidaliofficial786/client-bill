/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Compass, Send, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Collaboration Proposal',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending real form proposal
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Collaboration Proposal',
        message: '',
      });
    }, 1200);
  };

  return (
    <div className="space-y-12 py-8" id="contact-section-root">
      
      {/* Page Title Block */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Contact &amp; Enquiry
        </h2>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Photograph credit: © H. Spenceley, Pirhuk – Greenland Mountain Guides
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Contact text & context */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4 font-sans text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            <p>
              If you have an idea for an engineering or musical collaboration, or would like to book a conducting engagement, please contact me.
            </p>
            <p className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl text-xs text-slate-300 leading-relaxed italic">
              <strong>Current Research:</strong> Currently, I’m researching phytoplankton and viking ships for an upcoming voyage to the Faroe Islands, but I’m always interested to hear new multidisciplinary, environmental, or composition ideas.
            </p>
            <p>
              If you are interested in working with <strong>Guild of Ships</strong>, we look forward to hearing from you. Let us know your proposal and credentials!
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block">Direct Inquiries</span>
            <a
              href="mailto:enquire@billcarslake.com"
              id="enquire-email-direct-button"
              className="inline-flex w-full sm:w-auto items-center justify-center space-x-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white hover:text-cyan-400 font-serif border border-slate-800 hover:border-slate-700 rounded-xl transition-all text-sm uppercase font-semibold text-center tracking-wider"
            >
              <Mail className="h-4 w-4" />
              <span>ENQUIRE@BILLCARSLAKE.COM</span>
            </a>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7 bg-slate-900/55 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          <h3 className="text-lg font-serif text-white font-medium border-b border-slate-800/80 pb-3 mb-6 flex items-center space-x-2">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span>Send Collaboration Proposal</span>
          </h3>

          {success ? (
            <div className="p-6 bg-cyan-950/40 border border-cyan-500/35 rounded-xl text-center space-y-4 animate-fadeIn" id="success-message">
              <CheckCircle2 className="h-10 w-10 text-cyan-400 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold font-serif text-white">Proposal Transmitted Successfully</h4>
                <p className="text-xs text-slate-400 font-sans font-light">
                  Thank you for reaching out. Bill will review your ideas regarding phytoplankton, Arctic climbing, or orchestration schedules shortly.
                </p>
              </div>
              <button
                onClick={() => setSuccess(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-xl text-xs font-mono font-medium transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" id="collaboration-enquiry-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono text-slate-400 block uppercase font-bold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white font-sans focus:outline-none focus:border-cyan-400/50 transition-colors"
                    placeholder="e.g. Helen Spenceley"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono text-slate-400 block uppercase font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white font-sans focus:outline-none focus:border-cyan-400/50 transition-colors"
                    placeholder="e.g. helen@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono text-slate-400 block uppercase font-bold">
                  Proposal Focus
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-300 font-sans focus:outline-none focus:border-cyan-400/50 transition-colors"
                >
                  <option value="Collaboration Proposal">Collaboration Proposal</option>
                  <option value="Orchestral Conducting Booking">Orchestral Conducting Booking</option>
                  <option value="Guild of Ships Inquiry">Guild of Ships Inquiry</option>
                  <option value="General Conversation">General Conversation Regarding Hares</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-slate-400 block uppercase font-bold">
                  Your Idea / Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white font-sans focus:outline-none focus:border-cyan-400/50 transition-colors resize-none"
                  placeholder="Describe your environmental theme, instrumentation, or expedition coordinates..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 rounded-xl font-sans font-semibold tracking-wide flex items-center justify-center space-x-2 shadow-lg hover:shadow-cyan-500/10 active:scale-95 transition-all text-sm cursor-pointer"
              >
                {loading ? (
                  <span className="animate-pulse">TRANSMITTING...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>TRANSMIT PROPOSAL</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
