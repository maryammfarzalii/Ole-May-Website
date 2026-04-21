"use client";

import { useState } from "react";
import { User, Mail, Tag, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  };

  return (
    <div className="bg-white p-10 h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <span className="text-ole-red font-heading font-semibold text-xs uppercase tracking-[0.2em] block mb-2">
          Write to us
        </span>
        <h3 className="font-heading font-normal text-2xl uppercase tracking-wide text-ole-dark mb-3">
          Send a Message
        </h3>
        <div className="h-0.5 w-10 bg-ole-red" />
      </div>

      {status === "sent" ? (
        <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-ole-red rounded-full flex items-center justify-center mb-5">
            <span className="text-white text-3xl">✓</span>
          </div>
          <h4 className="font-heading font-semibold text-xl text-ole-dark uppercase tracking-wide mb-2">
            Message Sent!
          </h4>
          <p className="text-ole-gray text-sm leading-relaxed">
            Thank you for contacting us.<br />We&apos;ll be in touch soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
          {/* Name */}
          <div>
            <label className="block text-ole-dark font-heading font-semibold text-xs uppercase tracking-widest mb-2">
              Full Name *
            </label>
            <div className="relative">
              <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ole-gray/50 pointer-events-none" />
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full border-b border-gray-200 focus:border-ole-red bg-transparent pl-10 pr-4 py-3 text-ole-dark placeholder-ole-gray/50 focus:outline-none transition-colors text-sm"
                placeholder="Your full name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-ole-dark font-heading font-semibold text-xs uppercase tracking-widest mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ole-gray/50 pointer-events-none" />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full border-b border-gray-200 focus:border-ole-red bg-transparent pl-10 pr-4 py-3 text-ole-dark placeholder-ole-gray/50 focus:outline-none transition-colors text-sm"
                placeholder="your@email.com"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-ole-dark font-heading font-semibold text-xs uppercase tracking-widest mb-2">
              Subject *
            </label>
            <div className="relative">
              <Tag size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ole-gray/50 pointer-events-none" />
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                className="w-full border-b border-gray-200 focus:border-ole-red bg-transparent pl-10 pr-4 py-3 text-ole-dark placeholder-ole-gray/50 focus:outline-none transition-colors text-sm"
                placeholder="How can we help?"
              />
            </div>
          </div>

          {/* Message */}
          <div className="flex-1 flex flex-col">
            <label className="block text-ole-dark font-heading font-semibold text-xs uppercase tracking-widest mb-2">
              Message *
            </label>
            <div className="relative flex-1 flex flex-col">
              <MessageSquare size={15} className="absolute left-4 top-4 text-ole-gray/50 pointer-events-none" />
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="flex-1 w-full border border-gray-200 focus:border-ole-red bg-gray-50/50 pl-10 pr-4 py-3 text-ole-dark placeholder-ole-gray/50 focus:outline-none transition-colors text-sm resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-ole-red text-white font-heading font-semibold uppercase tracking-[0.25em] py-4 hover:bg-red-700 transition-colors duration-200 disabled:opacity-60 mt-auto"
          >
            {status === "sending" ? "Sending..." : "Shoot"}
          </button>
        </form>
      )}
    </div>
  );
}
