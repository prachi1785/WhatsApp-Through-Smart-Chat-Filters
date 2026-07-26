"use client";

import React, { useState } from "react";
import { User, Briefcase, Target, AlertCircle, Sparkles, Heart } from "lucide-react";

interface Persona {
  name: string;
  role: string;
  age: number;
  location: string;
  quote: string;
  archetype: string;
  demographics: string[];
  goals: string[];
  frustrations: string[];
  needs: string[];
  behaviors: string[];
  imageBg: string;
  avatarChar: string;
}

export default function PersonaCard() {
  const [activeTab, setActiveTab] = useState<"primary" | "secondary">("primary");

  const personas: Record<"primary" | "secondary", Persona> = {
    primary: {
      name: "Priyanka Shah",
      role: "Home-Baker & Small Business Owner",
      age: 31,
      location: "Mumbai, India",
      quote: "My customers message me on WhatsApp. My family messages me on WhatsApp. When they get mixed up, I lose both orders and peace of mind.",
      archetype: "The Socio-Business User",
      demographics: [
        "Uses personal WhatsApp for business (no second number)",
        "Manages 15-20 customer queries daily",
        "Also manages 3 school parent groups and family threads",
      ],
      goals: [
        "Respond to client orders within 30 minutes to close sales.",
        "Keep track of order details and pickup confirmations easily.",
        "Maintain a boundary between work conversations and family time.",
      ],
      frustrations: [
        "Active group chats constantly push active customer inquiries down the screen.",
        "Missing a customer message directly translates to lost revenue.",
        "WhatsApp Business feels too corporate; she prefers building personal relationships on her personal account.",
      ],
      needs: [
        "A single-tap way to isolate chats with customers/businesses.",
        "Visual separation of business inquiries from personal gossip.",
        "Zero-friction management without configuring complex folders.",
      ],
      behaviors: [
        "Checks WhatsApp 50+ times a day.",
        "Pins 3 main family chats, but cannot pin 15+ rotating customers.",
        "Uses search by typing customer names, which is slow when she forgets names.",
      ],
      imageBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
      avatarChar: "PS",
    },
    secondary: {
      name: "Rohan Verma",
      role: "Product Manager",
      age: 27,
      location: "Bengaluru, India",
      quote: "Between delivery riders, service workers, and OTPs, half my chat list is unsaved numbers. It feels cluttered and less secure.",
      archetype: "The Urban Power-User",
      demographics: [
        "Orders food, groceries, and cabs via apps daily",
        "Receives updates and pins from delivery agents",
        "Uses WhatsApp for quick coordination with local service people",
      ],
      goals: [
        "Quickly coordinate arrival details with delivery drivers.",
        "Keep the primary chat feed clean and limited to real relationships.",
        "Identify and ignore spam/unwanted business promotions.",
      ],
      frustrations: [
        "Unsaved numbers clutter his main screen and make finding friends slower.",
        "He has to save contact details just to keep them organized, which he hates.",
        "Unsaved chats look identical to close friends' chats, reducing cognitive safety.",
      ],
      needs: [
        "A quick way to filter all chats from unsaved/unknown contacts.",
        "Automatic separation of short-lived transactional chats.",
        "Easy cleanup of temporary contacts without archiving one-by-one.",
      ],
      behaviors: [
        "Mutes all large group chats and communities.",
        "Declines to save contacts for delivery riders or service technicians.",
        "Regularly archives chats but finds manual archiving tedious.",
      ],
      imageBg: "bg-sky-50 text-sky-600 border-sky-100",
      avatarChar: "RV",
    },
  };

  const activePersona = personas[activeTab];

  return (
    <div className="w-full py-6">
      {/* Tab Selector */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setActiveTab("primary")}
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "primary"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Primary Persona: Priyanka (Socio-Business)
          </button>
          <button
            onClick={() => setActiveTab("secondary")}
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "secondary"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Secondary Persona: Rohan (Urban Power-User)
          </button>
        </div>
      </div>

      {/* Persona Card */}
      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm transition-all duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar / Demographics */}
          <div className="lg:col-span-4 flex flex-col items-center text-center lg:text-left lg:items-start border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
            <div className={`w-20 h-20 rounded-3xl ${activePersona.imageBg} border flex items-center justify-center text-3xl font-extrabold mb-4 shadow-xs`}>
              {activePersona.avatarChar}
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-1">{activePersona.name}</h3>
            <p className="text-sm font-medium text-slate-500 mb-4">{activePersona.role}</p>
            
            <div className="inline-block bg-slate-100 text-slate-600 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6">
              {activePersona.archetype}
            </div>

            <div className="w-full space-y-4">
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>Age: {activePersona.age}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <Briefcase className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>{activePersona.location}</span>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6 w-full">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Demographics</h4>
              <ul className="space-y-2 text-slate-600 text-xs leading-relaxed">
                {activePersona.demographics.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Info */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="mb-8 bg-slate-50 rounded-2xl p-6 border border-slate-100 italic text-slate-700 text-base leading-relaxed relative">
              <span className="text-slate-300 text-6xl font-serif absolute -top-4 -left-1 select-none pointer-events-none">“</span>
              <p className="relative z-10 pl-4">"{activePersona.quote}"</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Goals */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Target className="w-4.5 h-4.5 text-emerald-600" />
                  <span>Key Goals</span>
                </div>
                <ul className="space-y-2.5 text-slate-600 text-xs leading-relaxed">
                  {activePersona.goals.map((goal, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold mt-0.5">•</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Frustrations */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <AlertCircle className="w-4.5 h-4.5 text-rose-500" />
                  <span>Pain Points & Frustrations</span>
                </div>
                <ul className="space-y-2.5 text-slate-600 text-xs leading-relaxed">
                  {activePersona.frustrations.map((frust, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold mt-0.5">•</span>
                      <span>{frust}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Needs */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                  <span>Core Needs</span>
                </div>
                <ul className="space-y-2.5 text-slate-600 text-xs leading-relaxed">
                  {activePersona.needs.map((need, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5">•</span>
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Behaviors */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Heart className="w-4.5 h-4.5 text-sky-500" />
                  <span>App Behaviors</span>
                </div>
                <ul className="space-y-2.5 text-slate-600 text-xs leading-relaxed">
                  {activePersona.behaviors.map((beh, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-sky-500 font-bold mt-0.5">•</span>
                      <span>{beh}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
