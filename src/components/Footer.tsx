import React, { useState, useEffect, useRef } from "react";
import { 
  Facebook, 
  Linkedin, 
  MapPin, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle,
  XCircle,
  ArrowUp,
  Instagram,
  ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ContactInquiry } from "../types";
import { SITE_ROUTES, isModifiedClick } from "../routes";

interface FooterProps {
  selectedService?: { title: string; timestamp: number } | null;
  onBackToTop?: () => void;
}

const STARTER_MESSAGE_PREFIX = "Hello Alt DOT Creative team! We are interested in your ";

export default function Footer({ selectedService, onBackToTop }: FooterProps) {
  const [formData, setFormData] = useState<ContactInquiry>({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "Content Creation",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isServiceHighlighted, setIsServiceHighlighted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const successTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        window.clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedService) return;

    setFormData((prev) => {
      const shouldPrefillMessage =
        !prev.message.trim() || prev.message.startsWith(STARTER_MESSAGE_PREFIX);
      return {
        ...prev,
        projectType: selectedService.title,
        message: shouldPrefillMessage
          ? `${STARTER_MESSAGE_PREFIX}${selectedService.title} services and would like to discuss deliverables, scope, and timeline.`
          : prev.message,
      };
    });

    setIsServiceHighlighted(true);
    const timer = window.setTimeout(() => setIsServiceHighlighted(false), 2600);
    return () => window.clearTimeout(timer);
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Anti-spam honeypot check
    if (honeypot.trim().length > 0) {
      setSubmitSuccess(true);
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedCompany = (formData.company || "").trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedMessage) {
      setSubmitError("Please complete all required fields before submitting.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (
      !/^[+\d\s().-]+$/.test(trimmedPhone) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      setSubmitError(
        "Please enter a valid phone number (7–15 digits, e.g. +880 1711 XXX XXX)."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const response = await fetch("https://formspree.io/f/xjgqyypa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          company: trimmedCompany,
          projectType: formData.projectType,
          message: trimmedMessage,
          _gotcha: honeypot
        })
      });

      if (response.ok) {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        // Soft reset
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          projectType: "Content Creation",
          message: ""
        });
        
        // Clear toast after 5s
        if (successTimerRef.current) {
          window.clearTimeout(successTimerRef.current);
        }
        successTimerRef.current = window.setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      } else {
        const data = await response.json().catch(() => ({}));
        const errorMessage =
          data.error ||
          (Array.isArray(data.errors) &&
            data.errors.map((err: { message?: string }) => err.message).filter(Boolean).join(", ")) ||
          "Failed to submit form.";
        throw new Error(errorMessage);
      }
    } catch (err: unknown) {
      setIsSubmitting(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    }
  };

  // Allow Escape key to dismiss success or error overlay
  useEffect(() => {
    if (!submitSuccess && !submitError) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitSuccess(false);
        setSubmitError(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [submitSuccess, submitError]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (submitError) setSubmitError(null);
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTopOfBoardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    if (onBackToTop) {
      onBackToTop();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-transparent text-black dark:text-white pt-24 pb-12 relative overflow-hidden border-t border-gray-200 dark:border-transparent transition-colors duration-300">
      
      {/* Red Ambient Radial Glow */}
      <div 
        className="absolute -right-40 bottom-0 w-[600px] h-[600px] rounded-full bg-brand-primary/5 blur-[150px] pointer-events-none" 
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Core Layout Grid: Left Details, Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-20">
          
          {/* Left Block: Narrative & Contact details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-4xl sm:text-6xl font-black text-black dark:text-white leading-tight">
                Let's build something awesome <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e83e27] to-[#f05a46]/80">together</span>
              </h2>
              <p className="font-sans text-gray-500 dark:text-gray-400 text-sm font-light max-w-md leading-relaxed">
                Have an inquiry or want to launch Dhaka's next massive brand activation? Drop us a prompt. We answer within 12 hours with structured execution routes.
              </p>
            </div>

            {/* Structured Contact Details */}
            <div className="space-y-6 pt-4 border-t border-gray-200 dark:border-white/10 max-w-sm">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center rounded-none text-brand-primary shrink-0 mt-0.5">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 uppercase block tracking-wider font-semibold">
                      OUR OFFICE ADDRESS
                    </span>
                    <a
                      href="https://maps.app.goo.gl/infttGQU475hGZns5"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 font-mono text-[11px] text-brand-primary hover:underline font-semibold"
                      aria-label="View Alt DOT Creative on Google Maps"
                    >
                      <span>Open Map</span>
                      <ExternalLink size={10} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="font-sans text-sm text-gray-800 dark:text-gray-300 font-medium">
                    Niketon, Gulshan-1
                  </p>
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              {/* Embedded Google Map Preview */}
              <div className="overflow-hidden border border-gray-200 dark:border-white/10 bg-black/5 dark:bg-white/5 relative group">
                <iframe
                  title="Alt DOT Creative Google Map Location - Niketon, Gulshan-1, Dhaka"
                  src="https://maps.google.com/maps?q=Niketon,+Gulshan-1,+Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="160"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-40 opacity-95 group-hover:opacity-100 transition-opacity contrast-[1.05]"
                />
                <a
                  href="https://maps.app.goo.gl/infttGQU475hGZns5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/85 dark:bg-white/90 text-white dark:text-black text-[11px] font-mono font-medium flex items-center space-x-1.5 shadow-md backdrop-blur hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary dark:hover:text-white transition-colors"
                >
                  <MapPin size={11} aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink size={9} aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center rounded-none text-brand-primary shrink-0">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 uppercase block tracking-wider font-semibold">
                    EMAIL INQUIRIES
                  </span>
                  <a href="mailto:connect@altdotcreative.com" className="font-sans text-sm text-gray-800 dark:text-gray-300 font-medium hover:text-brand-primary transition-colors block">
                    connect@altdotcreative.com
                  </a>
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
                    For projects, RFPs, and global partnerships
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center rounded-none text-brand-primary shrink-0">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 uppercase block tracking-wider font-semibold">
                    CALL / WHATSAPP PRIMARY
                  </span>
                  <a href="tel:+8801310577702" className="font-sans text-sm text-gray-800 dark:text-gray-300 font-medium hover:text-brand-primary transition-colors block">
                    +880 1310-577702
                  </a>
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
                    Sat - Thu, 10:00 AM - 7:00 PM (WhatsApp 24/7 Available)
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Link List */}
            <div className="space-y-3 pt-6 border-t border-gray-200 dark:border-white/10 max-w-sm">
              <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 uppercase block tracking-wider font-semibold">
                CONNECT TO NEW CORNERS
              </span>
                <div className="flex space-x-3">
                  <a 
                    href="https://www.facebook.com/share/1CGUNQ7wS1/" 
                    aria-label="Follow Alt DOT Creative on Facebook"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-[#e83e27] dark:hover:bg-[#e83e27] hover:border-[#e83e27] dark:hover:border-[#e83e27] hover:text-white dark:hover:text-white flex items-center justify-center text-black dark:text-white transition-all"
                  >
                    <Facebook size={18} aria-hidden="true" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/alt-dot-creative/" 
                    aria-label="Connect with Alt DOT Creative on LinkedIn"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-[#e83e27] dark:hover:bg-[#e83e27] hover:border-[#e83e27] dark:hover:border-[#e83e27] hover:text-white dark:hover:text-white flex items-center justify-center text-black dark:text-white transition-all"
                  >
                    <Linkedin size={18} aria-hidden="true" />
                  </a>
                  <a 
                    href="https://www.instagram.com/connect.altdotcreative?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==" 
                    aria-label="Follow Alt DOT Creative on Instagram"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-[#e83e27] dark:hover:bg-[#e83e27] hover:border-[#e83e27] dark:hover:border-[#e83e27] hover:text-white dark:hover:text-white flex items-center justify-center text-black dark:text-white transition-all"
                  >
                    <Instagram size={18} aria-hidden="true" />
                  </a>
              </div>
            </div>
          </div>

          {/* Right Block: Inquiry interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 md:p-12 relative">
              <h3 className="font-display font-medium text-xl text-black dark:text-white mb-8 border-b border-gray-200 dark:border-white/5 pb-4">
                Partner Registration & Brief Portal
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Hidden anti-spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave this field empty</label>
                  <input
                    id="website-field"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label id="lbl-name" htmlFor="name" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block font-bold">
                      Your Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={120}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Asif Chowdhury"
                      className="w-full bg-white dark:bg-black/45 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                    />
                  </div>
                  {/* Company field */}
                  <div className="space-y-2">
                    <label id="lbl-company" htmlFor="company" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="organization"
                      maxLength={120}
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Enterprise / Brand"
                      className="w-full bg-white dark:bg-black/45 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email field */}
                  <div className="space-y-2">
                    <label id="lbl-email" htmlFor="email" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block font-bold">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      maxLength={160}
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. asif@company.com"
                      className="w-full bg-white dark:bg-black/45 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                    />
                  </div>
                  {/* Phone field */}
                  <div className="space-y-2">
                    <label id="lbl-phone" htmlFor="phone" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block font-bold">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      id="phone"
                      name="phone"
                      autoComplete="tel"
                      maxLength={32}
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +880 1711 XXX XXX"
                      className="w-full bg-white dark:bg-black/45 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Dropdown Project category */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label id="lbl-project-type" htmlFor="projectType" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block font-bold">
                      Service Pillar / Campaign Target
                    </label>
                    {selectedService && (
                      <span className="text-[11px] font-semibold text-[#e83e27]">
                        Selected: {formData.projectType}
                      </span>
                    )}
                  </div>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className={`w-full bg-white dark:bg-black border px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors ${
                      isServiceHighlighted
                        ? "border-[#e83e27] ring-1 ring-[#e83e27]"
                        : "border-gray-300 dark:border-white/10"
                    }`}
                  >
                    <option value="Content Creation">01 — Content Creation</option>
                    <option value="Video Pre & Post Production">02 — Video Pre & Post Production</option>
                    <option value="Graphic Design">03 — Graphic Design</option>
                    <option value="Branding & Logo Design">04 — Branding & Logo Design</option>
                    <option value="Web Design & Development">05 — Web Design & Development</option>
                    <option value="Social Media Marketing & Activations">06 — Social Media Marketing & Activations</option>
                    <option value="Custom Integrated Campaign">Custom / Full-Stack Integrated Campaign</option>
                  </select>
                </div>

                {/* Text Message block */}
                <div className="space-y-2">
                  <label id="lbl-message" htmlFor="message" className="font-mono text-[10px] text-gray-500 dark:text-gray-300 uppercase tracking-widest block font-bold">
                    Message / Campaign Brief details *
                  </label>
                  <textarea
                    required
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={2500}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Briefly state your vision, timeframe, and major deliverables needed..."
                    className="w-full bg-white dark:bg-black/45 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    id="submit-brief-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-liquid-glass-primary w-full group flex items-center justify-center space-x-2 text-sm font-sans font-bold py-4 transition-all rounded-full disabled:opacity-50 select-none cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] duration-200"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">TRANSMITTING BRIEF DATA...</span>
                    ) : (
                      <>
                        <Send size={14} aria-hidden="true" />
                        <span>Deliver Brief to Alt <span className="text-[#ff7a66] font-extrabold">DOT</span> Creative</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Toast Popup */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    id="toast-success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute inset-0 bg-white dark:bg-black/95 flex flex-col items-center justify-center text-center p-8 z-20 border border-gray-300 dark:border-white/10"
                  >
                    <CheckCircle size={48} className="text-emerald-500 mb-4" aria-hidden="true" />
                    <h4 className="font-display font-black text-2xl text-black dark:text-white mb-2">
                      Brief Received Successfully!
                    </h4>
                    <p className="font-sans text-xs text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed mb-6">
                      An Account Director at Alt <span className="text-brand-primary font-bold">DOT</span> Creative is already reviewing your details. We will touch base shortly.
                    </p>
                    <button
                      id="close-success-toast"
                      type="button"
                      onClick={() => setSubmitSuccess(false)}
                      className="btn-liquid-glass-primary font-sans text-xs py-2.5 px-6 rounded-full font-bold transition-all duration-200 hover:scale-[1.04] active:scale-[0.96] cursor-pointer"
                    >
                      Send Another Brief
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Toast Popup */}
              <AnimatePresence>
                {submitError && (
                  <motion.div
                    id="toast-error"
                    role="alert"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute inset-0 bg-white dark:bg-black/95 flex flex-col items-center justify-center text-center p-8 z-20 border border-red-300 dark:border-red-500/20"
                  >
                    <XCircle size={48} className="text-red-500 mb-4" aria-hidden="true" />
                    <h4 className="font-display font-black text-2xl text-black dark:text-white mb-2">
                      Submission Failed
                    </h4>
                    <p className="font-sans text-xs text-red-500 dark:text-red-400 max-w-sm leading-relaxed mb-6">
                      {submitError}
                    </p>
                    <button
                      id="close-error-toast"
                      type="button"
                      onClick={() => setSubmitError(null)}
                      className="btn-liquid-glass-primary font-sans text-xs py-2.5 px-6 rounded-full font-bold transition-all duration-200 hover:scale-[1.04] active:scale-[0.96] cursor-pointer bg-red-500 hover:bg-red-600 border-red-500 text-white"
                    >
                      Try Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer Base Linkages and Credits */}
        <div className="border-t border-gray-200 dark:border-white/10 pt-12 mt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-gray-400 dark:text-gray-500 font-mono">
            <span>© {new Date().getFullYear()} Alt <span className="text-brand-primary font-bold">DOT</span> Creative. Niketon, Gulshan-1, Dhaka, Bangladesh.</span>
            <span aria-hidden="true">|</span>
            <a href="mailto:connect@altdotcreative.com" className="hover:text-black dark:hover:text-white transition-colors">connect@altdotcreative.com</a>
          </div>

          <a
            id="back-to-top-btn"
            href={SITE_ROUTES.home.path}
            onClick={handleTopOfBoardClick}
            className="btn-liquid-glass group flex items-center space-x-2 text-xs font-sans text-gray-400 hover:text-brand-primary dark:hover:text-white transition-all font-bold uppercase tracking-wider cursor-pointer py-2 px-4 rounded-full hover:scale-105 active:scale-95 duration-200 shadow-sm"
            aria-label="Back to top"
          >
            <span>Top of Board</span>
            <ArrowUp size={14} className="transform group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
