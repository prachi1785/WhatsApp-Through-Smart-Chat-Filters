"use client";

import React from "react";
import { Sunrise, ChefHat, Clock, Moon, AlertOctagon, Lightbulb, CheckCircle2 } from "lucide-react";

export default function JourneyMap() {
  const steps = [
    {
      time: "08:00 AM",
      title: "Morning Triage",
      icon: <Sunrise className="w-5 h-5 text-amber-500" />,
      action: "Wakes up and opens WhatsApp to check for overnight orders and family updates.",
      emotion: "Anxious / Overwhelmed",
      emotionLevel: 65, // 0 to 100 friction level
      friction: "Has 12 unread chats. Crucial customer orders are mixed with chatty school group threads.",
      opportunity: "Quickly filter by 'Unread' or 'Businesses' to address urgent business inquiries first.",
    },
    {
      time: "12:30 PM",
      title: "Active Fulfillment",
      icon: <ChefHat className="w-5 h-5 text-emerald-500" />,
      action: "Baking cakes and coordinating delivery drivers while hands are busy.",
      emotion: "Frustrated / Rushed",
      emotionLevel: 80,
      friction: "Delivery agent (unsaved number) sends a location map. It gets buried beneath new memes in a family group chat, delaying the pickup.",
      opportunity: "Filter by 'Unknown' to isolate short-lived chats with delivery drivers immediately without saving their numbers.",
    },
    {
      time: "05:00 PM",
      title: "Client Follow-ups",
      icon: <Clock className="w-5 h-5 text-sky-500" />,
      action: "Follows up on custom cake quotes sent yesterday and answers new inquiries.",
      emotion: "Exhausted / Fatigued",
      emotionLevel: 70,
      friction: "Priyanka forgets the name of a lead who messaged yesterday. She has to scroll through 40+ chats manually trying to recognize the profile picture.",
      opportunity: "Filter by 'Businesses' to isolate customer conversations and scan recent inquiry names in seconds.",
    },
    {
      time: "09:30 PM",
      title: "Personal Wind-down",
      icon: <Moon className="w-5 h-5 text-indigo-500" />,
      action: "Wants to chat with her husband and mom, wishing to disconnect from business.",
      emotion: "Distracted / Stressed",
      emotionLevel: 50,
      friction: "Every WhatsApp notification sound makes her think a client is messaging. Check-ins disturb her family time.",
      opportunity: "Filter by 'Favourites' or group chats to check personal circles without seeing client chat backlogs.",
    },
  ];

  return (
    <div className="w-full py-6">
      {/* Horizontal timeline for desktop, vertical stack for mobile */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 relative">
        {/* Connection line for desktop */}
        <div className="hidden xl:block absolute top-[44px] left-[50px] right-[50px] h-0.5 bg-slate-100 z-0"></div>

        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col bg-white border border-slate-100 rounded-3xl p-6 shadow-xs relative z-10 hover:shadow-md transition-all duration-300">
            {/* Timeline Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-2xs">
                  {step.icon}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{step.time}</span>
                  <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                </div>
              </div>
              <div className="text-[10px] font-bold px-2.5 py-1 bg-slate-50 text-slate-500 border border-slate-100 rounded-lg">
                Friction: {step.emotionLevel}%
              </div>
            </div>

            {/* Friction level indicator */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-5">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  step.emotionLevel > 70
                    ? "bg-rose-500"
                    : step.emotionLevel > 50
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}
                style={{ width: `${step.emotionLevel}%` }}
              ></div>
            </div>

            {/* Content Details */}
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">User Action</span>
                <p className="text-slate-600 leading-relaxed">{step.action}</p>
              </div>

              <div className="bg-rose-50/50 border border-rose-100/50 rounded-2xl p-4">
                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider flex items-center gap-1 mb-1">
                  <AlertOctagon className="w-3 h-3" /> Pain Point
                </span>
                <p className="text-slate-700 font-medium leading-relaxed">{step.friction}</p>
              </div>

              <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl p-4">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1 mb-1">
                  <Lightbulb className="w-3.5 h-3.5" /> PM Opportunity
                </span>
                <p className="text-slate-700 font-medium leading-relaxed">{step.opportunity}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
