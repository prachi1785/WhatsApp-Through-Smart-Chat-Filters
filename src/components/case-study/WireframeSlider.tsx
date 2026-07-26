"use client";

import React, { useState } from "react";
import { Search, MoreHorizontal } from "lucide-react";

export default function WireframeSlider() {
  const [activeTab, setActiveTab] = useState<"low" | "mid" | "high">("mid");

  return (
    <div className="w-full py-6">
      {/* Switcher tabs */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setActiveTab("low")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === "low"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Low-Fidelity Sketch
          </button>
          <button
            onClick={() => setActiveTab("mid")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === "mid"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Mid-Fidelity Wireframe
          </button>
          <button
            onClick={() => setActiveTab("high")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === "high"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            High-Fidelity Mockup
          </button>
        </div>
      </div>

      {/* Screen Frame Container */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 bg-slate-50 border border-slate-100 rounded-3xl p-8 max-w-4xl mx-auto shadow-sm">
        
        {/* The Phone Mockup */}
        <div className="w-[320px] h-[580px] bg-white rounded-[40px] border-[10px] border-slate-950 shadow-xl overflow-hidden relative flex flex-col flex-shrink-0">
          {/* Status bar */}
          <div className="h-6 bg-slate-950 flex items-center justify-center relative">
            <div className="w-24 h-4 bg-slate-950 rounded-b-2xl absolute top-0 left-1/2 -translate-x-1/2 flex items-center justify-center">
              <div className="w-12 h-1 bg-neutral-800 rounded-full"></div>
            </div>
            <div className="flex justify-between w-full px-5 text-[9px] text-white/80 font-medium font-sans">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-1.5 bg-white/80 rounded-2xs"></span>
              </div>
            </div>
          </div>

          {/* LOW FIDELITY */}
          {activeTab === "low" && (
            <div className="flex-1 flex flex-col font-mono text-slate-400 p-4 bg-amber-50/20 text-xs">
              <div className="border border-dashed border-slate-300 p-2 rounded-md mb-3 text-center text-[10px]">
                [ HEADER BAR: WhatsApp / Search / More ]
              </div>
              <div className="border border-dashed border-slate-300 p-2 rounded-md mb-3 text-center text-[10px]">
                [ SEARCH BAR ]
              </div>
              <div className="mb-4">
                <p className="text-[10px] text-slate-500 mb-1 font-bold">// HORIZONTAL SCROLL CHIPS</p>
                <div className="flex gap-1 overflow-x-hidden border border-dashed border-slate-300 p-1.5 rounded-lg text-[8px] whitespace-nowrap">
                  <span className="border border-slate-300 px-1 py-0.5 rounded bg-slate-100 text-slate-700">All</span>
                  <span className="border border-slate-300 px-1 py-0.5 rounded text-emerald-600 font-bold border-emerald-300">Known</span>
                  <span className="border border-slate-300 px-1 py-0.5 rounded text-rose-600 font-bold border-rose-300">Unkwn</span>
                  <span className="border border-slate-300 px-1 py-0.5 rounded">Groups</span>
                  <span className="border border-slate-300 px-1 py-0.5 rounded">Comm</span>
                  <span className="border border-slate-300 px-1 py-0.5 rounded text-emerald-600 border-emerald-300">Biz</span>
                </div>
              </div>
              <div className="space-y-2 flex-1 overflow-y-auto">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="border border-dashed border-slate-300 p-2 rounded-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border border-dashed border-slate-300 bg-slate-50"></div>
                    <div className="flex-1 space-y-1">
                      <div className="h-2 w-20 bg-slate-200 rounded-sm"></div>
                      <div className="h-1.5 w-32 bg-slate-100 rounded-sm"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MID FIDELITY */}
          {activeTab === "mid" && (
            <div className="flex-1 flex flex-col bg-white text-slate-800 p-4 text-xs font-sans">
              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-slate-900 text-base">Chats</span>
                <div className="flex gap-3 text-slate-400">
                  <Search className="w-4 h-4" />
                  <MoreHorizontal className="w-4 h-4" />
                </div>
              </div>
              
              {/* Search Bar Wireframe */}
              <div className="h-8 bg-slate-100 rounded-lg w-full mb-3 flex items-center px-3 border border-slate-200">
                <span className="text-slate-400 text-[10px]">Search or start a new chat</span>
              </div>

              {/* Scrollable Filters */}
              <div className="mb-4">
                <div className="flex gap-1.5 overflow-x-hidden pb-1 text-[9px] font-semibold">
                  <span className="bg-slate-900 text-white px-2.5 py-1 rounded-full">All</span>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full">Known</span>
                  <span className="bg-rose-50 text-rose-800 border border-rose-200 px-2.5 py-1 rounded-full">Unknown</span>
                  <span className="bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full">Groups</span>
                  <span className="bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full">Communities</span>
                </div>
              </div>

              {/* Chat list */}
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-2.5">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-800">Mom</span>
                      <span className="text-[9px] text-slate-400">9:40 AM</span>
                    </div>
                    <div className="h-3 w-32 bg-slate-100 rounded-sm"></div>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-b border-slate-100 pb-2.5">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-800">Acme Clothing</span>
                        <span className="text-[8px] bg-emerald-100 text-emerald-800 font-bold px-1.5 rounded-sm">Biz</span>
                      </div>
                      <span className="text-[9px] text-slate-400">Yesterday</span>
                    </div>
                    <div className="h-3 w-40 bg-slate-100 rounded-sm"></div>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-b border-slate-100 pb-2.5">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-800">+91 98765 43210</span>
                        <span className="text-[8px] bg-rose-100 text-rose-800 font-bold px-1.5 rounded-sm">Unsaved</span>
                      </div>
                      <span className="text-[9px] text-slate-400">Monday</span>
                    </div>
                    <div className="h-3 w-36 bg-slate-100 rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* HIGH FIDELITY */}
          {activeTab === "high" && (
            <div className="flex-1 flex flex-col bg-white text-[#111b21] font-sans">
              {/* iOS-style Navigation Bar */}
              <div className="px-4 pt-3 pb-2 flex justify-between items-center border-b border-[#f0f2f5] bg-white">
                <span className="text-[#111b21] font-bold text-[22px] tracking-tight">Chats</span>
                <div className="flex items-center gap-4 text-[#54656f]">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                  </svg>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                  </svg>
                </div>
              </div>

              {/* Chat list */}
              <div className="flex-1 overflow-y-auto bg-white">
                {/* Horizontal chips exactly styled in WhatsApp's native design */}
                <div className="px-4 py-2.5 flex gap-2 overflow-x-hidden border-b border-[#f0f2f5] text-xs font-semibold whitespace-nowrap">
                  <span className="bg-[#f0f2f5] text-[#54656f] px-3 py-1.5 rounded-full select-none cursor-pointer">
                    All
                  </span>
                  <span className="bg-[#e7f8f2] text-[#008069] border border-[#00a884]/30 px-3 py-1.5 rounded-full select-none font-bold">
                    Known
                  </span>
                  <span className="bg-[#f0f2f5] text-[#54656f] px-3 py-1.5 rounded-full select-none cursor-pointer">
                    Unknown
                  </span>
                  <span className="bg-[#f0f2f5] text-[#54656f] px-3 py-1.5 rounded-full select-none cursor-pointer">
                    Groups
                  </span>
                </div>

                {/* Simulated high fidelity chat items */}
                <div className="divide-y divide-[#f0f2f5]">
                  <div className="px-4 py-3 flex gap-3 hover:bg-[#f0f2f5]/30 cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/10 text-emerald-800 flex items-center justify-center font-bold text-sm select-none">
                      CB
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-[#111b21]">Cake Box Bakery</h4>
                          <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 text-[#00a884]" fill="currentColor">
                            <path d="M9 0a9 9 0 109 9 9 9 0 00-9-9zm4.2 6.6l-5.4 5.4a.9.9 0 01-1.3 0L4.8 10a.9.9 0 111.3-1.3l1.1 1.1 4.7-4.8a.9.9 0 111.3 1.3z" />
                          </svg>
                        </div>
                        <span className="text-[10px] text-[#8696a0]">10:24 AM</span>
                      </div>
                      <p className="text-xs text-[#54656f] truncate">Your order of Chocolate Mud Cake is ready for pickup!</p>
                    </div>
                  </div>

                  <div className="px-4 py-3 flex gap-3 hover:bg-[#f0f2f5]/30 cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm select-none">
                      ZP
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-[#111b21]">Zepto Deliveries</h4>
                          <span className="bg-sky-50 text-sky-700 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">Verified</span>
                        </div>
                        <span className="text-[10px] text-[#8696a0]">9:12 AM</span>
                      </div>
                      <p className="text-xs text-[#54656f] truncate">Your delivery agent is arriving in 4 mins.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Home Indicator */}
          <div className="h-6 bg-white flex items-center justify-center pb-2 select-none">
            <div className="w-32 h-1 bg-slate-900 rounded-full"></div>
          </div>
        </div>

        {/* Text Details & Annotations */}
        <div className="flex-1 space-y-5">
          <div>
            <span className="text-[10px] font-extrabold tracking-wider text-emerald-600 uppercase">Design Stage</span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1">
              {activeTab === "low" && "Concept Validation (Low-Fi)"}
              {activeTab === "mid" && "Structural Layout (Mid-Fi)"}
              {activeTab === "high" && "Native WhatsApp Style (High-Fi)"}
            </h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {activeTab === "low" &&
              "Focused entirely on ergonomics and layout constraints. Sketches validated that placing horizontal scrolling filter chips directly below the search bar keeps them in the primary 'thumb zone' of mobile users without disrupting the core list layout. Enforced the complete mutually exclusive structure."}
            {activeTab === "mid" &&
              "Defined spacing, interaction rules, and visual cues. Here, we established separate colors and badges for 'Known' and 'Unknown' to test color categorization. We structured the local database triggers to partition chats, so a single conversation is only shown in one filter."}
            {activeTab === "high" &&
              "Fully aligned with Meta's design system. Standard WhatsApp green (#008069) and neutral slate-grays (#54656f) were used. It respects the existing app structure, creating a ZERO learning curve user experience by simply adding the new Known, Unknown, and Businesses chips into the scroll list."}
          </p>

          <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200/50">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Key Iteration Learning</h4>
            <div className="flex gap-3 text-xs text-slate-700">
              {activeTab === "low" && (
                <p>Initially considered a vertical drawer menu for filters. Users rejected it because it required two taps and disrupted the quick-scrolling behavior of WhatsApp.</p>
              )}
              {activeTab === "mid" && (
                <p>We realized that filters like 'Known' and 'Unknown' must be mutually exclusive. An unsaved number saved by the user must immediately jump from 'Unknown' to 'Known'.</p>
              )}
              {activeTab === "high" && (
                <p>A saved business profile remains in 'Businesses' because the Business classification overrides 'Known'. This prevents merchant chats from diluting the personal 'Known' space.</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
