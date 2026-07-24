"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function FaqDropdowns({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div 
            key={faq.id || idx}
            className={`bg-white transition-all duration-300 rounded-2xl overflow-hidden border ${
              isOpen ? "border-emerald-300 shadow-[0_8px_30px_rgba(16,185,129,0.08)]" : "border-gray-100 hover:border-emerald-200/60"
            }`}
          >
            
            <button
              onClick={() => toggleItem(idx)}
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
            >
              <span className="text-sm sm:text-base font-bold text-gray-900 pr-4">
                {faq.question}
              </span>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-emerald-600"}`}>
                <FiChevronDown 
                  className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`} 
                />
              </div>
            </button>

            
            <div 
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal px-5 sm:px-6 pb-5 sm:pb-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}