"use client";

import React from "react";
import { MessageSquare, AlertTriangle, EyeOff } from "lucide-react";

interface StickyNoteProps {
  text: string;
  source: string;
  color: "yellow" | "blue" | "green" | "rose";
}

const StickyNote: React.FC<StickyNoteProps> = ({ text, source, color }) => {
  const bgColors = {
    yellow: "bg-amber-50 border-amber-100 hover:bg-amber-100/70 text-amber-900",
    blue: "bg-sky-50 border-sky-100 hover:bg-sky-100/70 text-sky-900",
    green: "bg-emerald-50 border-emerald-100 hover:bg-emerald-100/70 text-emerald-900",
    rose: "bg-rose-50 border-rose-100 hover:bg-rose-100/70 text-rose-900",
  };

  return (
    <div
      className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between min-h-[140px] ${bgColors[color]}`}
    >
      <p className="text-sm font-medium leading-relaxed">"{text}"</p>
      <span className="text-[11px] font-semibold tracking-wider uppercase opacity-60 mt-4 block">
        — {source}
      </span>
    </div>
  );
};

export default function AffinityMap() {
  const clusters = [
    {
      title: "Context Collapse & Socio-Business Bleeding",
      description: "Personal spaces are increasingly hijacked by client transactions, work threads, and service alerts.",
      icon: <MessageSquare className="w-5 h-5 text-emerald-600" />,
      notes: [
        {
          text: "I run a home bakery. Customer requests are mixed with my family chats. I constantly miss order confirmations because they slide down.",
          source: "P1: Home-Baker (29, F)",
          color: "green" as const,
        },
        {
          text: "My office group chat is right next to my mom's chat. I accidentally sent a meme meant for my friends to the work group last week.",
          source: "P4: Sales Exec (26, M)",
          color: "yellow" as const,
        },
        {
          text: "When I see a badge on WhatsApp, I don't know if it's an emergency from family or a clothing brand pitching a sale. It makes me anxious.",
          source: "P8: Teacher (34, F)",
          color: "rose" as const,
        },
      ],
    },
    {
      title: "Unknown Contact Anxiety & Delivery Fatigue",
      description: "The rise of OTPs, delivery agents, and service providers creates a sea of unsaved, high-priority but short-lived chats.",
      icon: <AlertTriangle className="w-5 h-5 text-sky-600" />,
      notes: [
        {
          text: "I order from Swiggy/Zepto daily. Delivery drivers text me location pins. My chat list is filled with unsaved numbers I'll never message again.",
          source: "P3: Software Engineer (24, M)",
          color: "blue" as const,
        },
        {
          text: "A delivery guy sent a text saying he's outside. I missed it for 20 minutes because it got buried under my college class threads.",
          source: "P11: Student (21, F)",
          color: "rose" as const,
        },
        {
          text: "I have 40+ unsaved chats. I don't want to delete them immediately in case my package is delayed, but they look incredibly messy.",
          source: "P6: Designer (28, F)",
          color: "blue" as const,
        },
      ],
    },
    {
      title: "Visual Clutter & Search Fatigue",
      description: "Existing archiving and pinning solutions fail to scale when the volume of active chats exceeds a single screen view.",
      icon: <EyeOff className="w-5 h-5 text-rose-600" />,
      notes: [
        {
          text: "I have 3 chats pinned, but that's it. If I pin everything, pinning loses its meaning. Searching for people manually takes too many clicks.",
          source: "P12: Consultant (41, M)",
          color: "yellow" as const,
        },
        {
          text: "Communities are too loud. I muted them, but they still clutter my default view. I wish they lived in their own designated bucket.",
          source: "P9: Community Admin (31, M)",
          color: "green" as const,
        },
        {
          text: "Archiving feels like sending chats to a black hole. I forget they exist and miss updates. I just need quick filters.",
          source: "P2: Retired Officer (62, M)",
          color: "blue" as const,
        },
      ],
    },
  ];

  return (
    <div className="w-full py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {clusters.map((cluster, i) => (
          <div key={i} className="flex flex-col bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-white rounded-xl shadow-xs border border-slate-100 flex items-center justify-center">
                {cluster.icon}
              </div>
              <h4 className="text-base font-bold text-slate-900">{cluster.title}</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              {cluster.description}
            </p>
            <div className="flex flex-col gap-4 mt-auto">
              {cluster.notes.map((note, noteIdx) => (
                <StickyNote
                  key={noteIdx}
                  text={note.text}
                  source={note.source}
                  color={note.color}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
