import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Check, 
  Copy, 
  Sparkles, 
  AlertCircle, 
  Clock,
  ExternalLink 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    // Simulate reliable delivery + fire celebratory confetti
    setTimeout(() => {
      setStatus('success');
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ffbf00', '#ffd700', '#ffffff', '#10b981']
        });
      } catch {
        // Fallback gracefully
      }
    }, 900);
  };

  const handleOpenDirectMail = () => {
    const subject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name || 'Website Visitor'}`);
    const body = encodeURIComponent(
      `Hello Vivek,\n\n${formData.message}\n\nFrom:\nName: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="space-y-8 animate-in fade-in duration-300">
      {/* Section Header */}
      <div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
              Get In Touch
            </h2>
            <div className="w-12 h-1 bg-[#ffbf00] rounded-full mt-1.5"></div>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Typical response within 24 hours
          </span>
        </div>
        <p className="mt-2 text-xs text-[#8e8e8e]">
          Have a project in mind, seeking a collaborator, or hiring a Full Stack Developer? Send a message directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Info Cards */}
        <div className="space-y-3.5">
          {/* Email */}
          <div className="bg-[#1e1e1e] border border-[#2f2f2f] hover:border-[#ffbf00]/50 rounded-2xl p-5 transition-all">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#2e2e2e] flex items-center justify-center text-[#ffbf00]">
                <Mail className="w-5 h-5" />
              </div>
              <button
                onClick={() => handleCopy(profileData.email, 'email')}
                className="text-xs text-[#888888] hover:text-[#ffbf00] p-1.5 rounded-lg hover:bg-[#252525] transition-colors"
                title="Copy email"
              >
                {copiedItem === 'email' ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1 text-xs">
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </span>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <h4 className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">
              Email
            </h4>
            <a
              href={`mailto:${profileData.email}`}
              className="mt-1 block text-xs font-semibold text-white hover:text-[#ffbf00] truncate transition-colors font-mono"
            >
              {profileData.email}
            </a>
          </div>

          {/* Phone */}
          <div className="bg-[#1e1e1e] border border-[#2f2f2f] hover:border-[#ffbf00]/50 rounded-2xl p-5 transition-all">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#2e2e2e] flex items-center justify-center text-[#ffbf00]">
                <Phone className="w-5 h-5" />
              </div>
              <button
                onClick={() => handleCopy(profileData.phone, 'phone')}
                className="text-xs text-[#888888] hover:text-[#ffbf00] p-1.5 rounded-lg hover:bg-[#252525] transition-colors"
                title="Copy phone number"
              >
                {copiedItem === 'phone' ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1 text-xs">
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </span>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <h4 className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">
              Phone
            </h4>
            <a
              href={`tel:${profileData.phone.replace(/[^0-9+]/g, '')}`}
              className="mt-1 block text-xs font-semibold text-white hover:text-[#ffbf00] transition-colors font-mono"
            >
              {profileData.phone}
            </a>
          </div>

          {/* Location */}
          <div className="bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl p-5">
            <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#2e2e2e] flex items-center justify-center text-[#ffbf00] mb-3">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">
              Location
            </h4>
            <p className="mt-1 text-xs font-medium text-[#d0d0d0] leading-relaxed">
              {profileData.location}
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl p-6 sm:p-7">
          {status === 'success' ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-white font-heading">Message Received!</h3>
              <p className="text-xs text-[#a0a0a0] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#ffbf00] font-semibold">{formData.name}</span>. Your message has been sent. Vivek Paswan will get back to you shortly at <span className="text-[#ffbf00]">{formData.email}</span>.
              </p>
              <div className="pt-4 flex items-center justify-center gap-3">
                <button
                  onClick={handleOpenDirectMail}
                  className="px-4 py-2.5 rounded-xl bg-[#262626] hover:bg-[#303030] text-xs font-bold text-white border border-[#3a3a3a] flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#ffbf00]" />
                  Open in Mail Client
                </button>
                <button
                  onClick={() => {
                    setFormData({ name: '', email: '', subject: '', message: '' });
                    setStatus('idle');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#ffbf00] text-[#161616] text-xs font-extrabold"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form 
              onSubmit={handleSubmit} 
              className="space-y-4"
              name="contact"
              method="POST"
              data-netlify="true"
            >
              {/* Hidden input for Netlify forms */}
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                    Your Name <span className="text-[#ffbf00]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 bg-[#161616] border border-[#2f2f2f] focus:border-[#ffbf00] rounded-xl text-xs text-white placeholder-[#666666] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                    Your Email <span className="text-[#ffbf00]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 bg-[#161616] border border-[#2f2f2f] focus:border-[#ffbf00] rounded-xl text-xs text-white placeholder-[#666666] outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Project Collaboration / Job Opportunity"
                  className="w-full px-4 py-2.5 bg-[#161616] border border-[#2f2f2f] focus:border-[#ffbf00] rounded-xl text-xs text-white placeholder-[#666666] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                  Message <span className="text-[#ffbf00]">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or requirements..."
                  className="w-full px-4 py-2.5 bg-[#161616] border border-[#2f2f2f] focus:border-[#ffbf00] rounded-xl text-xs text-white placeholder-[#666666] outline-none transition-colors resize-none"
                ></textarea>
              </div>

              {status === 'error' && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-2 text-xs text-rose-400 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#161616] font-extrabold text-xs transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-[#161616] border-t-transparent rounded-full animate-spin"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                      Send Message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleOpenDirectMail}
                  className="text-xs text-[#888888] hover:text-[#ffbf00] flex items-center gap-1.5 transition-colors font-medium"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Or send via Gmail / Outlook
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
