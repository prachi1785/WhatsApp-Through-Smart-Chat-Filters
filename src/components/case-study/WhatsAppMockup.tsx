"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, MoreVertical, MessageSquare, Check, Star, 
  Users, Briefcase, UserCheck, UserX, MessageCircleCode, Plus
} from "lucide-react";

interface ChatItem {
  id: string;
  name: string;
  avatar: string;
  message: string;
  time: string;
  unreadCount: number;
  isFavourite: boolean;
  isGroup: boolean;
  isCommunity: boolean;
  isBusiness: boolean;
  isVerifiedBusiness: boolean;
  isUnknown: boolean;
  metaReason: string;
}

const initialChats: ChatItem[] = [
  {
    id: "1",
    name: "Mom",
    avatar: "👩",
    message: "Did you eat lunch? Call me when you get free.",
    time: "10:45 AM",
    unreadCount: 2,
    isFavourite: true,
    isGroup: false,
    isCommunity: false,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: false,
    metaReason: "Contact saved in local address book (Known personal contact).",
  },
  {
    id: "2",
    name: "Aarav (Cake Order)",
    avatar: "🍰",
    message: "Can you deliver by 4 PM tomorrow? Chocolate flavour is fine.",
    time: "10:24 AM",
    unreadCount: 0,
    isFavourite: false,
    isGroup: false,
    isCommunity: false,
    isBusiness: true,
    isVerifiedBusiness: false,
    isUnknown: false,
    metaReason: "Registered as a Business account. Business status overrides saved contact name Priyanka assigned it, so it appears under Businesses.",
  },
  {
    id: "3",
    name: "Engineering Team",
    avatar: "💻",
    message: "Rohan: Merge request approved, deploying to production.",
    time: "10:02 AM",
    unreadCount: 0,
    isFavourite: false,
    isGroup: true,
    isCommunity: false,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: false,
    metaReason: "Group chat thread (multi-user group).",
  },
  {
    id: "4",
    name: "Zomato Deliveries",
    avatar: "🍅",
    message: "Your food order from Kitchens of India is out for delivery!",
    time: "09:48 AM",
    unreadCount: 0,
    isFavourite: false,
    isGroup: false,
    isCommunity: false,
    isBusiness: true,
    isVerifiedBusiness: true,
    isUnknown: false,
    metaReason: "Verified WhatsApp Business API account. Appears in Businesses.",
  },
  {
    id: "5",
    name: "+91 98765 12345",
    avatar: "🛵",
    message: "Hi, I am outside your gate. Security is not letting me in.",
    time: "09:41 AM",
    unreadCount: 1,
    isFavourite: false,
    isGroup: false,
    isCommunity: false,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: true,
    metaReason: "Unsaved phone number. Appears under Unknown.",
  },
  {
    id: "6",
    name: "Sister",
    avatar: "👧",
    message: "Can you send me the photos from last weekend?",
    time: "Yesterday",
    unreadCount: 0,
    isFavourite: true,
    isGroup: false,
    isCommunity: false,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: false,
    metaReason: "Contact saved in local address book (Known personal contact).",
  },
  {
    id: "7",
    name: "+91 88888 77777",
    avatar: "👤",
    message: "Hi Priyanka, this is Neha's mother. Is the class cancelled?",
    time: "Yesterday",
    unreadCount: 0,
    isFavourite: false,
    isGroup: false,
    isCommunity: false,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: true,
    metaReason: "Unsaved phone number. Appears under Unknown.",
  },
  {
    id: "8",
    name: "Society Announcement",
    avatar: "🏢",
    message: "Water supply maintenance scheduled for Thursday 2 PM to 5 PM.",
    time: "2 days ago",
    unreadCount: 0,
    isFavourite: false,
    isGroup: false,
    isCommunity: true,
    isBusiness: false,
    isVerifiedBusiness: false,
    isUnknown: false,
    metaReason: "WhatsApp Community Announcement sub-channel.",
  },
  {
    id: "9",
    name: "Amazon Customer Support",
    avatar: "📦",
    message: "Your refund of Rs. 1,499 has been processed successfully.",
    time: "3 days ago",
    unreadCount: 0,
    isFavourite: false,
    isGroup: false,
    isCommunity: false,
    isBusiness: true,
    isVerifiedBusiness: true,
    isUnknown: false,
    metaReason: "Verified WhatsApp Business API account. Appears in Businesses.",
  },
];

type FilterType = "all" | "known" | "unknown" | "groups" | "communities" | "businesses" | "unread" | "favourites";

export default function WhatsAppMockup() {
  const [chats, setChats] = useState<ChatItem[]>(initialChats);
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChatId, setSelectedChatId] = useState<string>("1");

  // Find selected chat from current state
  const selectedChat = chats.find((c) => c.id === selectedChatId) || null;

  // Handle saving an unknown contact
  const handleSaveContact = (id: string) => {
    setChats((prevChats) =>
      prevChats.map((chat) => {
        if (chat.id === id) {
          const isRider = chat.name.includes("12345");
          const newName = isRider ? "Dunzo Driver Amit" : "Neha's Mother";
          return {
            ...chat,
            name: newName,
            isUnknown: false,
            metaReason: `Contact was saved. Moved from 'Unknown' to 'Known' automatically. (Saved Name: ${newName})`,
          };
        }
        return chat;
      })
    );
  };

  // Apply filters
  const filteredChats = chats.filter((chat) => {
    // 1. Search term filter
    const matchesSearch =
      chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.message.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Chip filters - enforcing strict partitioning for primary tabs
    switch (filter) {
      case "known":
        // Saved personal contacts only (excludes group, community, business, unsaved)
        return !chat.isGroup && !chat.isCommunity && !chat.isBusiness && !chat.isUnknown;
      case "unknown":
        // Unsaved numbers only (excludes group, community, business)
        return !chat.isGroup && !chat.isCommunity && !chat.isBusiness && chat.isUnknown;
      case "groups":
        return chat.isGroup;
      case "communities":
        return chat.isCommunity;
      case "businesses":
        // Verified or saved business accounts (Business classification overrides Known)
        return chat.isBusiness;
      case "unread":
        return chat.unreadCount > 0;
      case "favourites":
        return chat.isFavourite;
      case "all":
      default:
        return true;
    }
  });

  const filterChips = [
    { type: "all" as const, label: "All", icon: null },
    { type: "known" as const, label: "Known", icon: <UserCheck className="w-3 h-3 text-emerald-600" /> },
    { type: "unknown" as const, label: "Unknown", icon: <UserX className="w-3 h-3 text-rose-500" /> },
    { type: "groups" as const, label: "Groups", icon: <Users className="w-3 h-3" /> },
    { type: "communities" as const, label: "Communities", icon: <MessageCircleCode className="w-3 h-3" /> },
    { type: "businesses" as const, label: "Businesses", icon: <Briefcase className="w-3 h-3 text-emerald-600" /> },
    { type: "unread" as const, label: "Unread", icon: null },
    { type: "favourites" as const, label: "Favourites", icon: <Star className="w-3 h-3" /> },
  ];

  return (
    <div className="w-full py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
        
        {/* Interactive Device Screen (Col: 5) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[330px] h-[600px] bg-white rounded-[44px] border-[12px] border-slate-900 shadow-2xl overflow-hidden relative flex flex-col flex-shrink-0 select-none">
            
            {/* Status bar & Speaker Notch */}
            <div className="h-6 bg-slate-900 flex items-center justify-center relative z-20">
              <div className="w-24 h-4 bg-slate-900 rounded-b-2xl absolute top-0 left-1/2 -translate-x-1/2 flex items-center justify-center">
                <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
              </div>
              <div className="flex justify-between w-full px-5 text-[9px] text-white/90 font-bold font-sans">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
                  <span className="w-3 h-2 bg-white rounded-2xs"></span>
                </div>
              </div>
            </div>

            {/* WA Header */}
            <div className="px-4 pt-3 pb-2 flex justify-between items-center bg-white border-b border-slate-100 relative z-10">
              <span className="text-[#008069] font-bold text-[22px] tracking-tight">WhatsApp</span>
              <div className="flex items-center gap-4 text-slate-500">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                </svg>
                <MoreVertical className="w-5 h-5" />
              </div>
            </div>

            {/* Search Input */}
            <div className="px-4 py-2 bg-white relative z-10">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search chats..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#f0f2f5] placeholder-slate-500 text-slate-800 text-xs py-2 pl-9 pr-4 rounded-xl border-none focus:outline-none focus:ring-1 focus:ring-[#008069]"
                />
              </div>
            </div>

            {/* Scrollable Chips */}
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto scrollbar-none border-b border-slate-100 bg-white relative z-10">
              {filterChips.map((chip) => {
                const isActive = filter === chip.type;
                const isNew = chip.type === "known" || chip.type === "unknown" || chip.type === "businesses";
                
                let activeStyles = "bg-[#e7f8f2] text-[#008069] font-bold";
                if (chip.type === "known") activeStyles = "bg-emerald-50 text-emerald-700 font-bold border-emerald-200 border";
                if (chip.type === "unknown") activeStyles = "bg-rose-50 text-rose-700 font-bold border-rose-200 border";
                if (chip.type === "businesses") activeStyles = "bg-emerald-50 text-emerald-700 font-bold border-emerald-200 border";
                
                return (
                  <button
                    key={chip.type}
                    onClick={() => {
                      setFilter(chip.type);
                      // Select first matching chat if current selection doesn't match filter
                      const matches = chats.filter((c) => {
                        if (chip.type === "known") return !c.isGroup && !c.isCommunity && !c.isBusiness && !c.isUnknown;
                        if (chip.type === "unknown") return !c.isGroup && !c.isCommunity && !c.isBusiness && c.isUnknown;
                        if (chip.type === "businesses") return c.isBusiness;
                        if (chip.type === "favourites") return c.isFavourite;
                        if (chip.type === "groups") return c.isGroup;
                        if (chip.type === "communities") return c.isCommunity;
                        if (chip.type === "unread") return c.unreadCount > 0;
                        return true;
                      });
                      if (matches.length > 0) {
                        setSelectedChatId(matches[0].id);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
                      isActive
                        ? activeStyles
                        : "bg-[#f0f2f5] text-[#54656f] hover:bg-[#e9edef] border border-transparent"
                    }`}
                  >
                    {chip.icon}
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Chats Container */}
            <div className="flex-1 bg-white overflow-y-auto relative z-10">
              <AnimatePresence mode="popLayout">
                {filteredChats.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 text-center text-slate-400 text-xs mt-10 space-y-2"
                  >
                    <div className="text-3xl">📭</div>
                    <p className="font-medium text-slate-500">No chats found in this filter.</p>
                  </motion.div>
                ) : (
                  filteredChats.map((chat) => {
                    const isSelected = selectedChatId === chat.id;
                    return (
                      <motion.div
                        key={chat.id}
                        layout
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        onClick={() => setSelectedChatId(chat.id)}
                        className={`px-4 py-3 flex gap-3 border-b border-[#f0f2f5] transition-colors duration-150 cursor-pointer ${
                          isSelected ? "bg-[#f4f5f7]" : "hover:bg-[#f8f9fa]"
                        }`}
                      >
                        {/* Avatar */}
                        <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-xl flex-shrink-0 relative">
                          {chat.avatar}
                          {chat.isFavourite && (
                            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-2xs border border-slate-100 flex items-center justify-center">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-0.5">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <h4 className="font-bold text-slate-900 text-sm truncate">{chat.name}</h4>
                              
                              {/* Tags */}
                              {chat.isVerifiedBusiness && (
                                <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 text-[#00a884] flex-shrink-0" fill="currentColor">
                                  <path d="M9 0a9 9 0 109 9 9 9 0 00-9-9zm4.2 6.6l-5.4 5.4a.9.9 0 01-1.3 0L4.8 10a.9.9 0 111.3-1.3l1.1 1.1 4.7-4.8a.9.9 0 111.3 1.3z" />
                                </svg>
                              )}
                              
                              {chat.isBusiness && !chat.isVerifiedBusiness && (
                                <span className="bg-emerald-100 text-[#008069] text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wide flex-shrink-0">
                                  Biz
                                </span>
                              )}

                              {chat.isUnknown && (
                                <span className="bg-rose-100 text-rose-700 text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wide flex-shrink-0 animate-pulse">
                                  Unsaved
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">{chat.time}</span>
                          </div>

                          <p className="text-xs text-slate-500 truncate pr-4">{chat.message}</p>
                        </div>

                        {/* Unread badge */}
                        {chat.unreadCount > 0 && (
                          <div className="flex flex-col justify-center items-end">
                            <span className="w-5 h-5 bg-[#00a884] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center shadow-xs">
                              {chat.unreadCount}
                            </span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Home Bar */}
            <div className="h-6 bg-white flex items-center justify-center pb-2 relative z-20">
              <div className="w-28 h-1 bg-slate-900 rounded-full"></div>
            </div>

          </div>
        </div>

        {/* Info / Metadata Logic Pane (Col: 7) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-bold px-2.5 py-1 bg-[#008069]/10 text-[#008069] rounded-lg">
                  Active Filter: {filter.toUpperCase()}
                </span>
                <span className="text-[10px] font-medium text-slate-500">
                  {filteredChats.length} chat(s) matching
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Metadata-Based Partitioning Logic
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                Enforcing strict division: the 5 primary filters (**Known, Unknown, Groups, Communities, Businesses**) partition the chat space. A chat belongs to exactly one primary category to avoid cognitive duplicates.
              </p>

              {/* Display Details of Selected Chat */}
              {selectedChat ? (
                <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{selectedChat.avatar}</div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{selectedChat.name}</h4>
                        <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">Selected Chat</p>
                      </div>
                    </div>

                    {/* Interactive Save Contact Button for Unknown numbers */}
                    {selectedChat.isUnknown && (
                      <button
                        onClick={() => handleSaveContact(selectedChat.id)}
                        className="flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-emerald-100 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> Save Contact
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-slate-50 pt-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Message Privacy:</span>
                      <span className="text-slate-400 font-semibold italic">🔒 End-to-End Encrypted (Content Unread)</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Local Address Book Status:</span>
                      <span className="font-semibold text-slate-800">
                        {selectedChat.isUnknown ? "❌ Unsaved Contact (Unknown)" : "✅ Saved Contact (Known)"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Business Registration:</span>
                      <span className="font-semibold text-slate-800">
                        {selectedChat.isBusiness ? "✅ Business Account" : "❌ Personal Account"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Chat Type:</span>
                      <span className="font-semibold text-slate-800">
                        {selectedChat.isGroup ? "Group Chat" : selectedChat.isCommunity ? "Community" : "One-on-One Chat"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Partition Evaluation</span>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      💡 {selectedChat.metaReason}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-slate-100 border-dashed rounded-2xl p-8 text-center text-slate-400 text-xs">
                  Select a chat in the simulator to view its client-side metadata variables.
                </div>
              )}
            </div>

            {/* Quick Walkthrough helper */}
            <div className="mt-6 border-t border-slate-200/50 pt-5 space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Recruiter interactive guide</span>
              <ul className="text-[11px] text-slate-500 space-y-2 leading-relaxed">
                <li className="flex items-start gap-1.5">
                  <span className="text-[#008069] mt-0.5">•</span>
                  <span>Select the unsaved number **+91 98765 12345** and click **Save Contact** to test the automatic transition to the **Known** filter.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-[#008069] mt-0.5">•</span>
                  <span>Verify that the saved Business contact **Aarav (Cake Order)** appears *only* under **Businesses** (Business overrides Known, preventing duplicate listings).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
