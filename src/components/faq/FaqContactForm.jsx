"use client";

import { useFormState, useFormStatus } from "react-dom";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { submitUserQuery } from "@/lib/actions/ServerAction";
import { useActionState } from "react";

const initialState = {
  success: false,
  message: "",
};


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 ${
        pending ? "opacity-70 cursor-not-allowed" : "hover:brightness-105"
      }`}
    >
      <span>{pending ? "Sending..." : "Send Message"}</span>
      {!pending && (
        <FiSend className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}

export default function FaqContactForm() {
  const [state, formAction] = useActionState(submitUserQuery, initialState);

  return (
    <div className="w-full max-w-4xl mx-auto mt-20 bg-white border border-gray-100 rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_40px_rgba(0,0,0,0.03)]">
      
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          Still have questions?
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          Drop us a message and our academic advisors will get back to you within 24 hours.
        </p>
      </div>

     
      {state?.message && (
        <div className={`mb-8 p-4 rounded-xl flex items-start gap-3 ${state.success ? "bg-emerald-50 border border-emerald-200 text-emerald-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
          {state.success ? <FiCheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" /> : <FiAlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />}
          <p className="text-sm font-medium">{state.message}</p>
        </div>
      )}

      
      <form action={formAction} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="full_name" className="text-sm font-semibold text-gray-700">Full Name</label>
            <input type="text" id="full_name" name="full_name" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-sm" placeholder="Enter Your Name" />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address <span className="text-red-500">*</span></label>
            <input type="email" id="email" name="email" required className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-sm" placeholder="Enter Your Email" />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
            <input type="tel" id="phone" name="phone" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-sm" placeholder="Enter Your Phone Number" />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-semibold text-gray-700">Subject</label>
            <select id="subject" name="subject" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-sm text-gray-700 appearance-none">
              <option value="General Query">General Query</option>
              <option value="Enrollment">Enrollment Assistance</option>
              <option value="Corporate Training">Corporate Training</option>
              <option value="Partnership">Partnership Inquiry</option>
              <option value="Others">Others</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-semibold text-gray-700">Your Message <span className="text-red-500">*</span></label>
          <textarea id="message" name="message" required rows={5} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-sm resize-none" placeholder="Enter your message here..."></textarea>
        </div>

        <div className="pt-2 text-center sm:text-left">
          <SubmitButton />
        </div>
      </form>

    </div>
  );
}