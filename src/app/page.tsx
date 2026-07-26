"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  CheckCircle2, ChevronRight, ShieldCheck, 
  Sparkles, Layers, Search, Eye, Users, AlertTriangle, 
  HelpCircle, Compass, BarChart3, Milestone, Info
} from "lucide-react";
import AffinityMap from "@/components/case-study/AffinityMap";
import PersonaCard from "@/components/case-study/PersonaCard";
import JourneyMap from "@/components/case-study/JourneyMap";
import WireframeSlider from "@/components/case-study/WireframeSlider";
import WhatsAppMockup from "@/components/case-study/WhatsAppMockup";

export default function WhatsAppCaseStudy() {
  const [activeSection, setActiveSection] = useState("cover");

  // Handle active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "cover", "summary", "background", "problem", "research", 
        "personas", "analysis", "solution", "simulator", "design", 
        "metrics", "rollout", "risks", "conclusion"
      ];
      
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "cover", label: "Cover & Overview" },
    { id: "summary", label: "Executive Summary" },
    { id: "background", label: "Product Background" },
    { id: "problem", label: "Problem Statement" },
    { id: "research", label: "User Research & Insights" },
    { id: "personas", label: "Personas & Journey" },
    { id: "analysis", label: "Competitive & Root Cause" },
    { id: "solution", label: "The Proposed Solution" },
    { id: "simulator", label: "Interactive Simulator" },
    { id: "design", label: "Design Iterations" },
    { id: "metrics", label: "Success Metrics" },
    { id: "rollout", label: "Rollout & Testing" },
    { id: "risks", label: "Risks & Mitigations" },
    { id: "conclusion", label: "Business Impact & Outlook" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-100 selection:text-slate-900 w-full relative">
      
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#008069]" fill="currentColor">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2z" />
          </svg>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Meta PM Case Study</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-600">Recruiter Review Ready</span>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Sticky Table of Contents (Col: 3) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 max-h-[80vh] overflow-y-auto pr-4 scrollbar-thin">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">WhatsApp Overload</span>
              <h2 className="text-base font-black text-slate-900">Reducing Chat Overload</h2>
            </div>
            
            <nav className="flex flex-col gap-1.5 border-l border-slate-100 pl-4 py-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-xs font-medium py-1 transition-all duration-200 border-l-2 -ml-[18px] pl-4 ${
                    activeSection === item.id
                      ? "text-[#008069] border-[#008069] font-bold"
                      : "text-slate-400 border-transparent hover:text-slate-700"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Case Study Content (Col: 9) */}
        <main className="lg:col-span-9 space-y-24 pb-20">
          
          {/* SECTION 1: COVER PAGE */}
          <section id="cover" className="min-h-[80vh] flex flex-col justify-center border-b border-slate-100 pb-16">
            <div className="space-y-6 max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-[#e7f8f2] text-[#008069] px-3.5 py-1.5 rounded-full text-xs font-bold select-none">
                <Sparkles className="w-3.5 h-3.5" /> Incremental Feature Launch
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.08] tracking-tight">
                Reducing Chat Overload in WhatsApp Through Smart Chat Filters
              </h1>
              
              <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">
                Designing a metadata-driven navigation solution that partitions chat spaces, isolating business and unknown conversations while strictly preserving end-to-end encryption.
              </p>

              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Role</span>
                  <p className="text-xs font-semibold text-slate-800 mt-1">Lead Product Manager</p>
                  <p className="text-[10px] text-slate-500">UX Lead & Research</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Platform</span>
                  <p className="text-xs font-semibold text-slate-800 mt-1">iOS & Android</p>
                  <p className="text-[10px] text-slate-500">WhatsApp Mobile Client</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Timeline</span>
                  <p className="text-xs font-semibold text-slate-800 mt-1">6 Weeks</p>
                  <p className="text-[10px] text-slate-500">From Research to Spec</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Scope</span>
                  <p className="text-xs font-semibold text-slate-800 mt-1">Incremental Expansion</p>
                  <p className="text-[10px] text-slate-500">Zero encryption changes</p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: EXECUTIVE SUMMARY */}
          <section id="summary" className="scroll-mt-24 space-y-8 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">01. Executive Summary</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Case Study Overview</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">The Challenge</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  WhatsApp's rapid expansion into a utility and commercial hub has led to "context collapse." Users' private personal spaces are flooded with transactional alerts (e.g. Swiggy, Uber, banks) and unsaved contacts (e.g. delivery agents). This leads to mental friction, slow navigation, and missed messages.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">The Solution</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Rather than a complete redesign, we propose expanding WhatsApp's existing horizontal filter chips by adding two new default filter tabs—**Businesses** and **Unknown**—users can isolate non-personal chats with a single tap. This logic relies exclusively on client-side metadata, guaranteeing strict privacy compliance.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">The Research</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  We conducted 12 qualitative user interviews across diverse age groups and occupations. Results showed that over 80% of participants experience daily chat overload. Our analysis revealed that existing solutions (archiving, search, and pinning) are highly inefficient for high-volume, dynamic chats.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Expected Impact</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Primary metric: A 25% reduction in **Time to Locate Chat (TTL)**. By improving merchant visibility, we also anticipate a secondary benefit of increased merchant reply rates, directly driving Meta's Click-to-WhatsApp ad revenue.
                </p>
              </div>
            </div>

            {/* High Impact Metric Highlight Box */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 flex flex-col sm:flex-row justify-around items-center gap-6 mt-6">
              <div className="text-center font-sans">
                <span className="text-3xl font-black text-[#008069] block">-25%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">Time to Locate Chats</span>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="text-center font-sans">
                <span className="text-3xl font-black text-[#008069] block">100%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">Privacy & E2EE Retained</span>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="text-center font-sans">
                <span className="text-3xl font-black text-[#008069] block">+14%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">Merchant Conversation Retention</span>
              </div>
            </div>
          </section>

          {/* SECTION 3: PRODUCT BACKGROUND */}
          <section id="background" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">02. Product Background</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">The Evolution of WhatsApp</h2>
            </div>
            
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-sans">
              <p>
                Launched in 2009 as a simple SMS replacement, WhatsApp has transformed from a personal messaging utility into a massive socio-economic operating system, particularly in emerging markets like India and Latin America. Today, it hosts over 2 billion active monthly users.
              </p>
              <p>
                WhatsApp has evolved to cover three distinct layers of daily communication:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm mb-3">1</div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Personal Circles</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Direct messaging with family, close friends, and colleague group threads. Typically saved contacts with high trust.</p>
                </div>
                
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm mb-3">2</div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Community Circles</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">School parent associations, local society groups, and interest groups. Characterized by high-frequency, noisy notification patterns.</p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm mb-3">3</div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Commercial Hub</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">OTPs from banks, support tickets, delivery updates, retail catalogs, and direct consumer commerce with verified business IDs.</p>
                </div>
              </div>

              <p className="pt-4 font-sans">
                Because these three layers occupy the same, single feed sorted purely by recency, a user's intimate chat space has become severely compromised. High-priority personal messages are routinely pushed down the folder view by low-priority billing confirmations or temporary chat interactions.
              </p>
            </div>
          </section>

          {/* SECTION 4: PROBLEM STATEMENT */}
          <section id="problem" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">03. Problem Statement</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Defining Chat Overload</h2>
            </div>

            <div className="bg-rose-50/50 border border-rose-100/50 rounded-3xl p-8 space-y-4">
              <span className="text-rose-600 text-xs font-bold uppercase tracking-wider block">The Navigation Drag</span>
              <p className="text-sm text-slate-700 leading-relaxed font-medium font-sans">
                "The increasing volume and variety of conversations on WhatsApp—ranging from personal family groups to temporary delivery driver coordinate alerts—creates visual noise. This noise slows down chat navigation, increases cognitive fatigue, and leads to users accidentally missing important updates."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center pt-4 font-sans">
              <div className="p-4 border border-slate-100 rounded-2xl">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Average Daily Chats</span>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">28</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Active daily threads per user</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">In-Feed Business Alerts</span>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">42%</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Of messages are transactional/merchants</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Unsaved Contact Volume</span>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">3.4</p>
                <p className="text-[10px] text-slate-400 mt-0.5">New unsaved chats weekly</p>
              </div>
            </div>
          </section>

          {/* SECTION 5: USER RESEARCH & INSIGHTS */}
          <section id="research" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">04. User Research & Affinity Mapping</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Research Methodology</h2>
            </div>
            
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-sans">
              <p>
                To understand the exact pain points, we conducted 12 qualitative user interviews with individuals aged 21 to 62. The participant pool was selected to represent different extremes of WhatsApp usage, from corporate power-users to small local merchants.
              </p>

              {/* Demographics table */}
              <div className="overflow-x-auto border border-slate-100 rounded-2xl shadow-2xs mt-4">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="p-4">Profile Code</th>
                      <th className="p-4">Age / Gender</th>
                      <th className="p-4">Occupation</th>
                      <th className="p-4">Core Use Case</th>
                      <th className="p-4">Reported Pain Point</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-slate-700">
                    <tr>
                      <td className="p-4 font-bold">P1</td>
                      <td className="p-4">29 / Female</td>
                      <td className="p-4">Home-Baker & Merchant</td>
                      <td className="p-4">Customer order management</td>
                      <td className="p-4">Misses customer inquiries; hard to track orders</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">P3</td>
                      <td className="p-4">24 / Male</td>
                      <td className="p-4">Software Engineer</td>
                      <td className="p-4">Delivery alerts, office coordinates</td>
                      <td className="p-4">Main screen is cluttered with delivery agent numbers</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">P8</td>
                      <td className="p-4">34 / Female</td>
                      <td className="p-4">High School Teacher</td>
                      <td className="p-4">School groups, family chats</td>
                      <td className="p-4">Anxiety over promotional brand notifications</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold">P12</td>
                      <td className="p-4">41 / Male</td>
                      <td className="p-4">Management Consultant</td>
                      <td className="p-4">Work client sync, family</td>
                      <td className="p-4">Pinning limit of 3 is too restrictive</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-6">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">The Affinity Map</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  We clustered quotes from the interviewees into three key themes: Context Collapse, Security/Spam Anxiety, and Visual Clutter.
                </p>
                <AffinityMap />
              </div>
            </div>
          </section>

          {/* SECTION 6: PERSONAS & JOURNEY */}
          <section id="personas" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">05. User Personas & Experience Mapping</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Understanding User Archetypes</h2>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Based on the demographic data and affinity map clusters, we synthesized two core user personas representing the primary beneficiaries of this filter feature: Priyanka (the Socio-Business user who uses personal WhatsApp to drive income) and Rohan (the urban consumer overwhelmed by transactional chatter).
            </p>

            <PersonaCard />

            <div className="pt-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">User Journey Map</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4 font-sans">
                This swimlane outlines a typical day in Priyanka's life, highlighting where chat overload leads to friction and missed business opportunities.
              </p>
              <JourneyMap />
            </div>
          </section>

          {/* SECTION 7: COMPETITIVE & ROOT CAUSE */}
          <section id="analysis" className="scroll-mt-24 space-y-8 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">06. Competitive & Root Cause Analysis</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Why Current Solutions Fall Short</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
              
              {/* Competitive Analysis */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Competitive Overview</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  We analyzed how competitors handle chat overload, looking for design principles we could adapt:
                </p>

                <div className="space-y-3.5 text-xs text-slate-600 leading-relaxed">
                  <div className="border-l-2 border-slate-200 pl-3">
                    <span className="font-bold text-slate-800 block">Telegram (Chat Folders)</span>
                    <span>Allows complete manual customization of folders. **Strength**: Highly flexible. **Weakness**: Extremely high setup friction; most users never configure it.</span>
                  </div>
                  
                  <div className="border-l-2 border-slate-200 pl-3">
                    <span className="font-bold text-slate-800 block">iMessage (SMS Filters)</span>
                    <span>Automatically separates messages from Known Senders and Unknown Senders. **Strength**: Zero learning curve. **Weakness**: Basic, and only applies to SMS, not rich chats.</span>
                  </div>

                  <div className="border-l-2 border-slate-200 pl-3">
                    <span className="font-bold text-slate-800 block">Google Messages (Auto-Categories)</span>
                    <span>Uses device-side ML model classification (Personal, OTPs, Transactions). **Strength**: Automated. **Weakness**: Unreliable heuristic parsing; users complain of false positives/negatives, and it violates strict privacy models.</span>
                  </div>
                </div>
              </div>

              {/* Root Cause Analysis */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Root Cause Analysis</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Why can't WhatsApp users solve this with existing tools?
                </p>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex gap-2">
                    <span className="text-rose-500 font-bold">1. Pinning:</span>
                    <p>Pinned chats are capped at 3 to preserve screen real estate. When a user has 15 active customers or 5 active delivery agents daily, pinning fails to scale.</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <span className="text-rose-500 font-bold">2. Archiving:</span>
                    <p>"Out of sight, out of mind." Archiving sends chats to a hidden drawer. Users forget to check archived chats, leading to missed client confirmations or package updates.</p>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-rose-500 font-bold">3. Search:</span>
                    <p>Search requires the user to type in a name. If Priyanka forgets a customer's name (which happens often under high volume), search becomes useless. It also requires multiple taps.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* How Might We (HMW) block */}
            <div className="bg-[#e7f8f2] border border-[#00a884]/20 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 mt-6">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#00a884]/30 flex items-center justify-center shadow-xs flex-shrink-0">
                <HelpCircle className="w-6 h-6 text-[#008069]" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-[#008069] uppercase tracking-widest block mb-1">The Core PM Opportunity</span>
                <p className="text-sm text-slate-800 font-bold leading-relaxed font-sans">
                  "How might we help users seamlessly navigate their diverse chat categories on WhatsApp without introducing visual noise, compromising end-to-end encryption, or adding learning curve friction?"
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 8: THE Proposed SOLUTION */}
          <section id="solution" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">07. The Proposed Solution</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Expanding the Filter Chips</h2>
            </div>
            
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-sans">
              <p>
                Our solution expands WhatsApp's existing horizontal filter chips by introducing a structured metadata-based chip system. The filters are ordered logically to align with user frequency:
              </p>

              {/* Filter definitions grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">1. All (Default)</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    The default WhatsApp experience. Users who never tap other filters experience zero workflow disruption.
                  </p>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-[#008069] uppercase flex items-center gap-1.5">
                    2. Known <span className="w-1.5 h-1.5 bg-[#008069] rounded-full"></span>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Chats with saved contacts only. Excludes groups, communities, and business accounts. Serves as the intimate, noise-free personal conversation space.
                  </p>
                </div>

                <div className="bg-rose-50/50 border border-rose-100/50 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-rose-700 uppercase flex items-center gap-1.5">
                    3. Unknown <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Chats with unsaved numbers only. Isolates OTPs, delivery updates, and transient contacts from real relationships.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">4. Groups</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Filters the feed to show group conversations only. Simplifies scanning social and collaborative spaces.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">5. Communities</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Isolates community announcement groups and communities, keeping high-frequency broad announcements out of personal streams.
                  </p>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-[#008069] uppercase flex items-center gap-1.5">
                    6. Businesses <span className="w-1.5 h-1.5 bg-[#008069] rounded-full"></span>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Verified WhatsApp Business accounts. Isolates commercial interactions (banks, tickets, retail shops) into one dashboard.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">7. Unread</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Displays chats with unread messages. (Retained native utility filter).
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">8. Favourites</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Displays user-designated favourite chats. (Retained native utility filter).
                  </p>
                </div>

              </div>

              {/* Strict Partitioning Edge Cases */}
              <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 mt-6 space-y-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Info className="w-4 h-4 text-[#008069]" />
                  <span>Enforcing Strict Partitioning & Edge Cases</span>
                </div>
                
                <p className="text-xs text-slate-500 leading-relaxed">
                  To maintain an elegant user experience, we enforce a strict single-category directory partitioning rule. A conversation belongs to exactly one primary filter chip (Known, Unknown, Groups, Communities, Businesses) to avoid duplicates.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-xs">
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-800">Edge Case 1</span>
                    <p className="text-slate-500 leading-relaxed">
                      **Saving Unknown Contacts**: If an unknown number is saved, it automatically transitions from the **Unknown** chip to the **Known** chip instantly.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-800">Edge Case 2</span>
                    <p className="text-slate-500 leading-relaxed">
                      **Saved Business Profiles**: If a business profile is saved, it remains under **Businesses**. Business status overrides 'Known' to prevent commercial dilution of personal circles.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-800">Edge Case 3</span>
                    <p className="text-slate-500 leading-relaxed">
                      **Zero Duplicates**: Each chat is mapped to one primary filter. Selection filters are mutually exclusive (e.g. no chat is in both Groups and Businesses).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 9: PRODUCT PRINCIPLES */}
          <section id="principles" className="scroll-mt-24 space-y-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">08. Product Principles</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Core Product Philosophy</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 font-sans">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#e7f8f2] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#008069]" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">1. Privacy First</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  No message content is accessed. Only contact metadata is evaluated client-side, retaining WhatsApp's absolute End-to-End Encryption (E2EE) security model.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#e7f8f2] flex items-center justify-center mb-2">
                  <Layers className="w-5 h-5 text-[#008069]" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">2. Zero Learning Curve</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Users already understand filter chips. This simply expands an existing pattern without introducing complex layout configuration folders.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#e7f8f2] flex items-center justify-center mb-2">
                  <Compass className="w-5 h-5 text-[#008069]" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">3. Optional</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Users can continue using the default **All** filter forever. No workflow disruption occurs for users who do not interact with the chips.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#e7f8f2] flex items-center justify-center mb-2">
                  <Sparkles className="w-5 h-5 text-[#008069]" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">4. Incremental</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Feels like a natural, native WhatsApp update, keeping within Meta's cohesive design and deployment system.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 10: INTERACTIVE SIMULATOR */}
          <section id="simulator" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">09. Interactive Simulator</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Live Mobile Prototype</h2>
            </div>
            
            <p className="text-sm text-slate-500 leading-relaxed font-sans">
              Experience the design firsthand. Click on the horizontal chips in the simulated iOS device below to filter the chat list in real-time. Click on any chat item to inspect its underlying metadata trigger. You can save unsaved numbers to see them transition automatically.
            </p>

            <WhatsAppMockup />
          </section>

          {/* SECTION 11: DESIGN ITERATIONS & WIREFRAMES */}
          <section id="design" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">10. Design Decisions & Wireframes</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">The Evolutionary Journey</h2>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              We iterated on the placement, styling, and color guidelines of the filter chips over three distinct stages. Our design process was guided by Meta's native design libraries, avoiding heavy overrides or visual departures.
            </p>

            <WireframeSlider />
          </section>

          {/* SECTION 12: SUCCESS METRICS */}
          <section id="metrics" className="scroll-mt-24 space-y-8 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">11. Success Metrics</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">How We Define Success</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
              
              {/* Primary */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-[#008069]/10 text-[#008069] rounded-md uppercase tracking-wider">Primary Metric</span>
                <h4 className="text-sm font-bold text-slate-900">Average Time to Locate a Chat (TTL)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The duration in seconds from opening the app to clicking the target chat. Target: **-25% reduction** in TTL for users applying filters.
                </p>
              </div>

              {/* Secondary */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-600 rounded-md uppercase tracking-wider">Secondary Metrics</span>
                <h4 className="text-sm font-bold text-slate-900">Search & Scroll Optimization</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  *   **Search Usage Reduction**: Target -15% in query searches.
                  *   **Average Scroll Distance**: Measured in pixels per session, targeting a -20% reduction.
                  *   **Filter Adoption Rate**: Target 40% of MAU within 3 months.
                  *   **Daily Active Filter Users (DAFU)**: DAU utilizing chips.
                </p>
              </div>

              {/* Business Metrics */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md uppercase tracking-wider border border-emerald-100">Business Metrics</span>
                <h4 className="text-sm font-bold text-slate-900">Merchant Retention & Engagement</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  *   **Weekly Engagement**: Increase in reply rate latency.
                  *   **Retention**: Increase in merchant active days, driving Meta's click-to-ad conversion stability.
                </p>
              </div>

            </div>
          </section>

          {/* SECTION 13: ROLLOUT STRATEGY */}
          <section id="rollout" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">12. Rollout Strategy</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Phased Testing & Launch</h2>
            </div>
            
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-sans">
              <p>
                Because WhatsApp operates at a massive global scale, we cannot launch features instantly. We propose a standard Meta phased rollout to validate client-side query performance and user satisfaction:
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-800 flex-shrink-0">1</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Phase 1: Limited Cohort A/B Testing (Week 1–2)</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Rollout to 1% of Android users in India and Brazil (our highest business chat volume markets). We will run an A/B test comparing the default layout (Control) against the new chips setup (Treatment).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-800 flex-shrink-0">2</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Phase 2: Performance Evaluation & Scale (Week 3–4)</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Evaluate client-side latency. Ensure that filtering large databases with 1,000+ local contacts doesn't cause frame rate drops. Scale rollout to 10% of global users if TTL improves and crash rates remain stable.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-800 flex-shrink-0">3</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Phase 3: Global Rollout (Week 5–6)</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Full production deployment to all iOS and Android users. Launch in-app subtle onboarding tooltip banners for users with high quantities of business or unsaved chat logs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 14: RISKS & MITIGATIONS */}
          <section id="risks" className="scroll-mt-24 space-y-6 border-b border-slate-100 pb-16">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">13. Risks & Mitigations</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Pre-empting Edge Cases</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <span className="text-[9px] font-extrabold text-rose-500 uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Risk: Chip Banner Clutter
                </span>
                <h4 className="text-xs font-bold text-slate-900">Visual layout fatigue</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Adding too many horizontal chips might look messy on smaller devices or distract users who prefer clean list views.
                </p>
                <div className="bg-white rounded-xl p-3 border border-slate-100 mt-2">
                  <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider block mb-0.5">Mitigation</span>
                  <p className="text-[10px] text-slate-600">
                    Chips are dynamic and scroll horizontally. The chips scroll list stays compact, and tooltips are limited to first-time setup guides. Users can choose to hide specific filters if desired in settings.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-2">
                <span className="text-[9px] font-extrabold text-rose-500 uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Risk: Overlapping Categories
                </span>
                <h4 className="text-xs font-bold text-slate-900">Business contacts saved</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  A contact is registered as a business but has been manually saved in Priyanka's address book.
                </p>
                <div className="bg-white rounded-xl p-3 border border-slate-100 mt-2">
                  <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider block mb-0.5">Mitigation</span>
                  <p className="text-[10px] text-slate-600 font-sans">
                    Business status always takes priority. If a contact is a Business Account, it resolves into the **Businesses** filter and is excluded from **Known**. This ensures a clear partition between social and commerce spheres.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION 15: CONCLUSION & OUTLOOK */}
          <section id="conclusion" className="scroll-mt-24 space-y-8 pb-10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#008069]">14. Business Impact & Outlook</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Final Outcome & Future Scope</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 border border-slate-100 rounded-3xl p-8 font-sans">
              
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">Business Value for Meta</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Meta's primary monetization strategy for WhatsApp is **Click-to-WhatsApp ads** and the **WhatsApp Business API** platform.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  By making business chats easier to locate and separate from personal gossip, user engagement with merchant threads will increase. Faster reply latency improves conversion rates, encouraging more businesses to spend advertising dollars on Meta properties.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">Future Opportunities</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  In future iterations, we can expand metadata-driven filters to support:
                </p>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#008069]">✔</span>
                    <span>**Muted/Archive Integration**: A quick toggle to review muted threads.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#008069]">✔</span>
                    <span>**Dynamic Ordering**: Automatically ordering chips based on filter usage statistics per user.</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Signature / Footer */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-10 border-t border-slate-100 font-sans">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                  PC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Prachi Chauhan</h4>
                  <p className="text-[10px] text-slate-400">Business Analyst & Full Stack Developer</p>
                </div>
              </div>
              <div className="text-[10px] text-slate-400 font-medium">
                Portfolio Case Study © 2026. Made with Google Antigravity.
              </div>
            </div>
          </section>

        </main>
      </div>

    </div>
  );
}
