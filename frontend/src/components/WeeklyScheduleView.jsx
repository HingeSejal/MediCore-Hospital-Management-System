import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Building,
  Check,
  Search,
  Filter,
} from 'lucide-react';
import {
  doctorsList,
  weeklyTimetableColumns,
  weeklyAppointmentBlocks,
} from '../data/mockData';

export default function WeeklyScheduleView({ onOpenNewAppointment }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState('doc-2'); // Dr. Darcey Crane by default
  const [selectedDayDate, setSelectedDayDate] = useState(9); // 9th June
  const [timeViewMode, setTimeViewMode] = useState('weekly'); // daily | weekly | monthly
  const [statusFilters, setStatusFilters] = useState({
    Booked: true,
    Cancelled: false,
    Completed: false,
    Confirmed: true,
    Missed: false,
    Reminded: false,
  });

  const toggleFilter = (key) => {
    setStatusFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const timeHours = [7, 8, 9, 10, 11, 12, 13, 14];

  // Filter blocks based on active status filters and selected doctor
  const filteredBlocks = weeklyAppointmentBlocks.filter((b) => {
    if (!statusFilters[b.category]) return false;
    return true;
  });

  return (
    <div className="p-6 flex flex-col gap-5 max-w-[1700px] mx-auto animate-fadeIn">
      {/* 1. TOP CAROUSEL: HOSPITAL SELECTOR & DOCTOR TABS */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Hospital Selector Dropdown */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition cursor-pointer">
            <Building className="w-4 h-4 text-slate-500" />
            <span>Johns Hopkins Hospital, ...</span>
            <span className="px-1.5 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-bold">
              +3
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        {/* Doctor Avatars Ribbon (Matching Screenshot 1) */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
          {doctorsList.map((doc) => {
            const isSelected = selectedDoctorId === doc.id;
            return (
              <div
                key={doc.id}
                onClick={() => setSelectedDoctorId(doc.id)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl cursor-pointer transition-all min-w-[100px] text-center ${
                  isSelected
                    ? 'bg-purple-100/70 border border-purple-300 ring-2 ring-purple-400/30'
                    : 'hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="relative mb-1">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className={`w-10 h-10 rounded-full object-cover ring-2 ${
                      isSelected ? 'ring-purple-600' : 'ring-slate-200'
                    }`}
                  />
                  {isSelected && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-purple-600 border-2 border-white rounded-full" />
                  )}
                </div>
                <span
                  className={`text-[11px] font-bold leading-tight line-clamp-1 ${
                    isSelected ? 'text-purple-950 font-extrabold' : 'text-slate-800'
                  }`}
                >
                  {doc.name}
                </span>
                <span
                  className={`text-[10px] leading-tight line-clamp-1 ${
                    isSelected ? 'text-purple-700 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {doc.specialty}
                </span>
              </div>
            );
          })}
          <button className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. MAIN SPLIT: LEFT CONTROLS & RIGHT SCHEDULE TIMETABLE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Mini Calendar & Status Checkboxes (3 Cols) */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          {/* Mini Calendar Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setSelectedDayDate(9)}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Today
              </button>
              <div className="flex items-center gap-2">
                <div className="flex items-center text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg">
                  <ChevronLeft className="w-3 h-3 cursor-pointer text-slate-400" />
                  <span className="mx-1">2022</span>
                  <ChevronRight className="w-3 h-3 cursor-pointer text-slate-400" />
                </div>
                <div className="flex items-center text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg">
                  <ChevronLeft className="w-3 h-3 cursor-pointer text-slate-400" />
                  <span className="mx-1">Jun</span>
                  <ChevronRight className="w-3 h-3 cursor-pointer text-slate-400" />
                </div>
              </div>
            </div>

            {/* Days Matrix */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
              <span>Su</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
              {[27, 28, 29, 30].map((d) => (
                <span key={`prev-${d}`} className="py-1 text-slate-300">
                  {d}
                </span>
              ))}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDayDate(d)}
                  className={`py-1 rounded-lg ${
                    selectedDayDate === d ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {d}
                </button>
              ))}
              {/* Day 9: Selected in blue circle pill */}
              <button
                onClick={() => setSelectedDayDate(9)}
                className="py-1 rounded-full bg-blue-500 text-white font-bold shadow-md shadow-blue-500/30"
              >
                9
              </button>
              {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map(
                (d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDayDate(d)}
                    className={`py-1 rounded-lg ${
                      selectedDayDate === d ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    {d}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Appointment Status Filters (Matching Screenshot 1) */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Appointment Status
            </h4>
            <div className="flex flex-col gap-2.5">
              {Object.keys(statusFilters).map((status) => {
                const checked = statusFilters[status];
                return (
                  <label
                    key={status}
                    onClick={() => toggleFilter(status)}
                    className="flex items-center justify-between py-1 px-1 rounded-lg hover:bg-slate-50 cursor-pointer transition"
                  >
                    <span className="text-xs font-medium text-slate-700">{status}</span>
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                        checked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Color by Dropdown */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <label className="text-[11px] font-semibold text-slate-500 mb-1.5 block">
                Color by
              </label>
              <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 cursor-pointer">
                <span>Locations</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MAIN TIMETABLE GRID (9 Cols) */}
        <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between overflow-x-auto">
          <div>
            {/* Days Column Header */}
            <div className="grid grid-cols-8 gap-2 pb-4 border-b border-slate-200 min-w-[700px]">
              {/* Empty time label col */}
              <div className="text-xs font-bold text-slate-400 uppercase text-center" />
              {weeklyTimetableColumns.map((col, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-slate-500 uppercase">{col.day}</span>
                  <div
                    className={`mt-1 text-sm font-bold flex items-center justify-center w-7 h-7 rounded-full ${
                      col.isToday
                        ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30'
                        : 'text-slate-800'
                    }`}
                  >
                    {col.date}
                  </div>
                </div>
              ))}
            </div>

            {/* Timetable Rows (7 AM to 14 PM) */}
            <div className="relative min-w-[700px] mt-2">
              {/* Blue 9 AM Current Time Indicator Line */}
              <div className="absolute top-[138px] left-0 right-0 z-20 pointer-events-none flex items-center">
                <span className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100 -ml-1.5 shadow" />
                <div className="flex-1 h-[2px] bg-blue-500" />
              </div>

              {timeHours.map((hour) => (
                <div
                  key={hour}
                  className="grid grid-cols-8 gap-2 h-16 border-b border-slate-100 relative items-center"
                >
                  {/* Time label */}
                  <span className="text-xs font-semibold text-slate-400 text-center">
                    {hour} {hour >= 12 ? 'PM' : 'AM'}
                  </span>

                  {/* 7 Day slots */}
                  {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => (
                    <div
                      key={dayIdx}
                      className="h-full border-l border-slate-50 relative hover:bg-slate-50/50 transition cursor-pointer"
                      onClick={() => {
                        const dayName = weeklyTimetableColumns[dayIdx].day;
                        alert(`Book appointment on ${dayName} at ${hour}:00`);
                      }}
                    />
                  ))}
                </div>
              ))}

              {/* Render Colored Appointment Blocks */}
              <div className="absolute inset-0 grid grid-cols-8 gap-2 pointer-events-none">
                <div /> {/* blank time column */}
                {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => {
                  const dayBlocks = filteredBlocks.filter((b) => b.dayIndex === dayIdx);
                  return (
                    <div key={dayIdx} className="relative h-full pointer-events-auto">
                      {dayBlocks.map((block) => {
                        // 7 AM is row 0. Each row is 64px (h-16).
                        const topPx = (block.startHour - 7) * 64;
                        const heightPx = block.durationHours * 64 - 4;

                        return (
                          <div
                            key={block.id}
                            style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                            onClick={() =>
                              alert(
                                `Appointment Details:\nDoctor: ${block.doctor}\nTime: ${block.label}\nStatus: ${block.category}`
                              )
                            }
                            className={`absolute inset-x-0.5 rounded-lg p-2 text-[10px] font-bold shadow-md cursor-pointer transition-all hover:scale-[1.02] hover:z-30 flex flex-col justify-between overflow-hidden ${block.color}`}
                          >
                            <span className="opacity-90">{block.label}</span>
                            <span className="truncate opacity-95">{block.doctor}</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Right Segmented View Switcher (Daily | Weekly | Monthly) */}
          <div className="flex justify-end mt-6 pt-4 border-t border-slate-100">
            <div className="p-1 rounded-xl bg-slate-100 flex items-center shadow-inner text-xs font-semibold text-slate-600">
              <button
                onClick={() => setTimeViewMode('daily')}
                className={`px-4 py-1.5 rounded-lg transition ${
                  timeViewMode === 'daily'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                Daily
              </button>
              <button
                onClick={() => setTimeViewMode('weekly')}
                className={`px-4 py-1.5 rounded-lg transition flex items-center gap-1 ${
                  timeViewMode === 'weekly'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                    : 'hover:text-slate-900'
                }`}
              >
                <span>◀</span> Weekly <span>▶</span>
              </button>
              <button
                onClick={() => setTimeViewMode('monthly')}
                className={`px-4 py-1.5 rounded-lg transition ${
                  timeViewMode === 'monthly'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
