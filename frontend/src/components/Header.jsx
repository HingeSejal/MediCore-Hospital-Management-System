import React from 'react';
import { Search, Bell, Download, Plus, Calendar, Filter } from 'lucide-react';
import { currentUser } from '../data/mockData';

export default function Header({
  activeView,
  onOpenNewAppointment,
  searchQuery,
  setSearchQuery,
}) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      {/* Left side: Greeting / Title */}
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Hey Darrell, glad to have you back! <span className="text-lg">👋</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Hospital Operations & Staff Scheduling Center • MediCore
          </p>
        </div>
      </div>

      {/* Right side: Search, Actions, Profile */}
      <div className="flex items-center gap-3">
        {/* Search Input with ⌘K */}
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search doctors, patients, records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-12 py-2 text-xs bg-slate-100 hover:bg-slate-200/70 focus:bg-white text-slate-800 placeholder-slate-400 rounded-xl border border-transparent focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-64 md:w-72 transition-all shadow-inner"
          />
          <span className="absolute right-2.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs pointer-events-none">
            ⌘K
          </span>
        </div>

        {/* Export CSV Button */}
        <button
          onClick={() => {
            alert('Exporting MediCore scheduling data to CSV...');
          }}
          className="hidden sm:flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition shadow-2xs hover:border-slate-300"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export CSV</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
        </button>

        {/* + Add New / + New Appointment Primary Action */}
        <button
          onClick={onOpenNewAppointment}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/25 active:scale-95 transition"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add new</span>
        </button>
      </div>
    </header>
  );
}
