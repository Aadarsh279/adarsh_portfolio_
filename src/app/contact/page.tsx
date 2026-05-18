"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, Send, Check, ArrowLeft, Sparkles, MessageSquare } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

interface FormFields {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactPage = () => {
  const [form, setForm] = useState<FormFields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success">("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    let isValid = true;

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name";
      isValid = false;
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please write a message";
      isValid = false;
    }

    setErrors(nextErrors);
    return isValid;
  };

  const handleInputChange = (field: keyof FormFields, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus("sending");

    // Simulate standard creative API network delay
    setTimeout(() => {
      setSubmitStatus("success");
      setForm({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <main className="relative min-h-screen bg-background text-white overflow-hidden flex flex-col justify-between">
      <Navbar />

      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500/2 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-violet-500/1 rounded-full blur-[140px]" />
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 w-full pt-32 md:pt-40 pb-20 relative z-10 flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 w-full items-center">
          
          {/* Left Column: Heading and Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-mono text-secondary hover:text-white transition-colors group mb-4"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Let's Connect</h1>
              <p className="text-secondary text-lg leading-relaxed font-light">
                Have a project in mind, want to collaborate, or just say hello? Fill out the transmitter matrix, or reach out through social channels.
              </p>
            </div>

            {/* Social Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://linkedin.com/in/as-adarsh"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <Linkedin size={24} className="text-secondary group-hover:text-white transition-colors mb-3" />
                <span className="text-xs font-mono text-white/40 block mb-1">PROFESSIONAL</span>
                <span className="text-sm font-semibold text-white">LinkedIn</span>
              </a>

              <a
                href="https://github.com/Aadarsh279"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <Github size={24} className="text-secondary group-hover:text-white transition-colors mb-3" />
                <span className="text-xs font-mono text-white/40 block mb-1">SOURCE CODE</span>
                <span className="text-sm font-semibold text-white">GitHub</span>
              </a>

              <a
                href="https://instagram.com/adarsh___a_s"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <Instagram size={24} className="text-secondary group-hover:text-white transition-colors mb-3" />
                <span className="text-xs font-mono text-white/40 block mb-1">SOCIAL BRAND</span>
                <span className="text-sm font-semibold text-white">Instagram</span>
              </a>

              <a
                href="mailto:adarsh@example.com"
                className="group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <Mail size={24} className="text-secondary group-hover:text-white transition-colors mb-3" />
                <span className="text-xs font-mono text-white/40 block mb-1">DIRECT INBOX</span>
                <span className="text-sm font-semibold text-white">Email Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Glass Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
              
              {/* Terminal top decoration */}
              <div className="absolute top-6 left-8 right-8 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
                <div className="text-[10px] font-mono text-white/30 tracking-widest uppercase">secure_contact.exe</div>
                <div className="w-10" />
              </div>

              <AnimatePresence mode="wait">
                {submitStatus !== "success" ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 pt-6"
                  >
                    {/* Name Input */}
                    <div className="relative group">
                      <label
                        className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs uppercase ${
                          focusedField === "name" || form.name
                            ? "-top-2.5 left-3 px-2 bg-background border border-white/10 text-white rounded-md text-[10px]"
                            : "top-4 text-white/40"
                        }`}
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className={`w-full bg-white/5 border rounded-2xl px-4 py-4 text-sm text-white focus:outline-none transition-all ${
                          errors.name
                            ? "border-red-500/50 focus:border-red-500"
                            : focusedField === "name"
                            ? "border-white focus:ring-1 focus:ring-white/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] font-mono text-red-400 mt-1.5 pl-2">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="relative group">
                      <label
                        className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs uppercase ${
                          focusedField === "email" || form.email
                            ? "-top-2.5 left-3 px-2 bg-background border border-white/10 text-white rounded-md text-[10px]"
                            : "top-4 text-white/40"
                        }`}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className={`w-full bg-white/5 border rounded-2xl px-4 py-4 text-sm text-white focus:outline-none transition-all ${
                          errors.email
                            ? "border-red-500/50 focus:border-red-500"
                            : focusedField === "email"
                            ? "border-white focus:ring-1 focus:ring-white/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] font-mono text-red-400 mt-1.5 pl-2">{errors.email}</p>
                      )}
                    </div>

                    {/* Message Textarea */}
                    <div className="relative group">
                      <label
                        className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs uppercase ${
                          focusedField === "message" || form.message
                            ? "-top-2.5 left-3 px-2 bg-background border border-white/10 text-white rounded-md text-[10px]"
                            : "top-4 text-white/40"
                        }`}
                      >
                        Your Message
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className={`w-full bg-white/5 border rounded-2xl px-4 py-4 text-sm text-white focus:outline-none transition-all resize-none ${
                          errors.message
                            ? "border-red-500/50 focus:border-red-500"
                            : focusedField === "message"
                            ? "border-white focus:ring-1 focus:ring-white/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      />
                      {errors.message && (
                        <p className="text-[11px] font-mono text-red-400 mt-1.5 pl-2">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitStatus === "sending"}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-background font-semibold text-sm tracking-wider uppercase transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
                    >
                      {submitStatus === "sending" ? (
                        <>
                          <span className="animate-pulse">TRANSMITTING...</span>
                          <Sparkles size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center py-10 space-y-6 flex flex-col items-center justify-center pt-12"
                  >
                    {/* Glowing Checkmark container */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl scale-150 animate-pulse" />
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                        className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-background z-10 relative shadow-2xl"
                      >
                        <Check size={32} strokeWidth={3} />
                      </motion.div>
                    </div>

                    <div className="space-y-2 max-w-sm">
                      <h3 className="text-2xl font-bold text-white">Transmission Successful</h3>
                      <p className="text-secondary text-sm font-light leading-relaxed">
                        Your message has been beamed directly to Adarsh. A secure connection is established, and I will get back to you shortly.
                      </p>
                    </div>

                    <div className="pt-4">
                      <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 text-sm font-mono text-white hover:bg-white/10 transition-colors"
                      >
                        Return Home
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 bg-background text-center relative z-10">
        <p className="text-white/30 text-xs font-mono">
          SECURE CHANNEL V2 // © ADARSH A S. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </main>
  );
};

export default ContactPage;
