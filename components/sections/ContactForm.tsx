"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // Make sure to replace 'xbjvkqzp' with YOUR OWN Formspree ID if you haven't already!
      const response = await fetch("https://formspree.io/f/xwlbkkqa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const data = await response.json().catch(() => null);
        setStatus("error");
        setErrorMessage(
          data?.error || "Unable to send message right now. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error occurred. Please try again or reach out via email.");
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <h3 className="text-xl font-bold text-[#071B33] mb-2">
        Send a Message
      </h3>
      <p className="text-sm text-[#5A6472] mb-6">
        Have an IT attachment opportunity, collaborative project, or inquiry? Fill out the form below and I will get back to you promptly.
      </p>

      {status === "success" ? (
        <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
          <CheckCircle2 size={40} className="mx-auto text-emerald-500 mb-3" />
          <h4 className="text-lg font-bold text-emerald-700 mb-1">
            Message Sent Successfully!
          </h4>
          <p className="text-sm text-[#5A6472] mb-4">
            Thank you for reaching out. I have received your note and will reply to your email address shortly.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status === "error" && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-600">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="name"
              className="block text-xs font-bold text-[#071B33] uppercase tracking-wider mb-1.5"
            >
              Full Name <span className="text-[#D9A321]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Jane Doe"
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white border border-slate-300 text-[#071B33] placeholder-slate-500 focus:outline-none focus:border-[#D9A321] focus:ring-1 focus:ring-[#D9A321] transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold text-[#071B33] uppercase tracking-wider mb-1.5"
            >
              Email Address <span className="text-[#D9A321]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. jane@company.com"
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white border border-slate-300 text-[#071B33] placeholder-slate-500 focus:outline-none focus:border-[#D9A321] focus:ring-1 focus:ring-[#D9A321] transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-xs font-bold text-[#071B33] uppercase tracking-wider mb-1.5"
            >
              Inquiry Type <span className="text-[#D9A321]">*</span>
            </label>
            <select
              id="subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white border border-slate-300 text-[#071B33] focus:outline-none focus:border-[#D9A321] focus:ring-1 focus:ring-[#D9A321] transition-all"
            >
              <option value="">Select a topic...</option>
              <option value="IT Attachment Opportunity">IT Attachment Opportunity</option>
              <option value="Software Project Collaboration">Software Project Collaboration</option>
              <option value="Networking / IT Consultation">Networking / IT Consultation</option>
              <option value="Graphic / UI Design Request">Graphic / UI Design Request</option>
              <option value="General Academic Inquiry">General Academic Inquiry</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-bold text-[#071B33] uppercase tracking-wider mb-1.5"
            >
              Message <span className="text-[#D9A321]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Please provide details regarding your inquiry, organization, or project scope..."
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white border border-slate-300 text-[#071B33] placeholder-slate-500 focus:outline-none focus:border-[#D9A321] focus:ring-1 focus:ring-[#D9A321] resize-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full py-3 px-6 rounded-lg text-sm font-bold bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {status === "submitting" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}