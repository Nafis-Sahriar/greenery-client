"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const glossaryTerms = [
  { term: "PV (Photovoltaic)", definition: "Technology converting sunlight directly into electricity using semiconductor materials — the foundation of all solar panel systems." },
  { term: "PVsyst", definition: "Industry-standard software for design, simulation and analysis of PV systems from small rooftop to large utility-scale installations." },
  { term: "MPPT", definition: "Maximum Power Point Tracking — algorithm extracting maximum possible power from solar panels under varying light conditions." },
  { term: "Net Metering", definition: "Billing mechanism allowing solar owners to export surplus electricity to the grid and receive credit on electricity bills." },
  { term: "BOS (Balance of System)", definition: "All components of a solar installation other than panels — inverters, mounting, wiring, breakers and monitoring." },
  { term: "Bifacial Module", definition: "Solar panel generating electricity from both front and rear surfaces, capturing reflected light from the ground or roof." },
  { term: "TOPCon", definition: "Tunnel Oxide Passivated Contact — advanced solar cell technology achieving higher efficiency (22%+) than standard PERC cells." },
  { term: "BESS", definition: "Battery Energy Storage System — stores electrical energy in batteries for later use, commonly paired with solar PV." },
  { term: "BMS", definition: "Battery Management System — electronic system monitoring and controlling a battery pack (cell balancing, SOC, temperature, safety)." },
  { term: "LFP", definition: "Lithium Iron Phosphate — battery chemistry with excellent cycle life, thermal stability and safety, widely used in EVs and storage." },
  { term: "CCS", definition: "Combined Charging System — the most widely adopted international standard for DC fast charging, used by BYD and most major automakers." },
  { term: "EV", definition: "Electric Vehicle — a vehicle powered entirely or partially by electric motors drawing energy from rechargeable battery packs." },
  { term: "DC Fast Charging", definition: "Direct current fast charging delivering power directly to the EV battery, bypassing the on-board charger — 50–350 kW." },
  { term: "SREDA", definition: "Sustainable and Renewable Energy Development Authority — Bangladesh's government agency promoting and regulating renewable energy." },
  { term: "BPDB", definition: "Bangladesh Power Development Board — state-owned utility responsible for electricity generation, transmission and distribution." },
  { term: "EPC", definition: "Engineering, Procurement & Construction — project delivery model where a single contractor handles design, procurement and build." },
  { term: "BOQ", definition: "Bill of Quantities — document itemizing all materials, quantities and costs for pricing and procurement in construction projects." },
  { term: "VRF System", definition: "Variable Refrigerant Flow — advanced HVAC system using refrigerant to heat or cool multiple zones with high energy efficiency." },
  { term: "NSDA", definition: "National Skills Development Authority — Bangladesh's statutory body overseeing skills development and vocational training quality." },
  { term: "BTEB", definition: "Bangladesh Technical Education Board — regulatory authority for technical and vocational education qualifications in Bangladesh." },
];

export default function TechnicalGlossarySection() {
  // Store the index of the currently open item, or null if all are closed
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="technical-glossary" 
      className="min-h-screen py-10 md:py-14 bg-[#f8fbf9] text-gray-900 scroll-mt-14 border-t border-gray-100 flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center h-full">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-6 md:mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm mb-3">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            Technical Glossary
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-2 text-gray-900">
            Key terms every{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              green engineer should know.
            </span>
          </h2>
        </div>

        {/* Glossary Grid with Interactive Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {glossaryTerms.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={idx}
                className={`bg-white border transition-colors duration-300 rounded-2xl overflow-hidden ${
                  isOpen ? "border-emerald-300 shadow-[0_4px_20px_rgba(16,185,129,0.08)]" : "border-gray-100 hover:border-emerald-200/60"
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left focus:outline-none"
                >
                  <span className="text-sm font-bold text-emerald-700 pr-4">
                    {item.term}
                  </span>
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-400"}`}>
                    <FiChevronDown 
                      className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`} 
                    />
                  </div>
                </button>

                {/* Dropdown Content via CSS Grid transition */}
                <div 
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal px-4 sm:px-5 pb-4 sm:pb-5">
                      {item.definition}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}