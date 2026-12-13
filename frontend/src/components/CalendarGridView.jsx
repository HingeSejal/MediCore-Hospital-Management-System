import React, { useState } from 'react';
import {
  Search,
  Calendar,
  Grid,
  List,
  ArrowUpDown,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MoreVertical,
} from 'lucide-react';
import { calendarMonthEvents } from '../data/mockData';

export default function CalendarGridView({ onOpenNewAppointment }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [searchFilter, setSearchFilter] = useState('');
  const [events, setEvents] = useState(calendarMonthEvents);

  const daysHeader = [
    { day: 'Sat', num: '27' },
    { day: 'Sun', num: '28' },
    { day: 'Mon', num: '29' },
    { day: 'Tue', num: '30' },
    { day: 'Wed', num: '01' },
    { day: 'Thu', num: '02' },
    { day: 'Fri', num: '03' },
  ];

  const timeSlots = ['8 AM', '9 AM', '10 AM', '11 AM', '12 AM'];

  const filteredEvents = events.filter((ev) =>
    ev.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="p-6 flex flex-col gap-6 max-w-[1700px] mx-auto animate-fadeIn">
      {/* 1. TOP HEADER & CONTROLS (Matching Screenshot 2) */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Appointment</h2>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">All Appointment</p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 shadow-2xs"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 shadow-2xs cursor-pointer hover:bg-slate-50">
            <span>Sort by <strong className="font-semibold">Newest</strong></span>
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* List / Grid Toggle */}
          <div className="p-1 bg-slate-100 rounded-xl flex items-center shadow-inner">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition ${
                viewMode === 'list' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>

          {/* Date Range Picker Pill */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 shadow-2xs">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>05 June 2024 - 30 June 2024</span>
          </div>

          {/* + New Appointment Button */}
          <button
            onClick={onOpenNewAppointment}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/25 active:scale-95 transition"
          >
            <Plus className="w-4 h-4" />
            <span>+ New Appointment</span>
          </button>
        </div>
      </div>

      {/* 2. CALENDAR BOARD (Matching Tablet View in Screenshot 2) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between overflow-x-auto">
        {/* Calendar Month Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4 min-w-[800px]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-base font-bold text-slate-800">June 2024</h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
              Today
            </span>
          </div>
        </div>

        {/* Days Header Row */}
        <div className="grid grid-cols-8 gap-3 text-center pb-3 border-b border-slate-100 min-w-[800px]">
          <div className="text-xs font-semibold text-slate-400">Time</div>
          {daysHeader.map((d, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-xs text-slate-400 font-semibold">{d.day}</span>
              <span className="text-sm font-bold text-slate-800 mt-0.5">{d.num}</span>
            </div>
          ))}
        </div>

        {/* Grid Slots */}
        <div className="relative min-w-[800px] mt-2">
          {timeSlots.map((time) => (
            <div
              key={time}
              className="grid grid-cols-8 gap-3 min-h-[110px] border-b border-slate-50 items-start py-2"
            >
              <span className="text-xs font-semibold text-slate-400 text-center pt-2">{time}</span>
              {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => (
                <div
                  key={dayIdx}
                  className="h-full border-l border-slate-50 p-1 hover:bg-slate-50/40 rounded-lg transition"
                />
              ))}
            </div>
          ))}

          {/* Event Cards Rendered Directly on Grid (Faithful to Screenshot 2) */}
          <div className="absolute inset-0 grid grid-cols-8 gap-3 pointer-events-none p-1">
            <div /> {/* Blank time col */}
            {[0, 1, 2, 3, 4, 5, 6].map((dayColIdx) => {
              const colEvents = filteredEvents.filter((ev) => ev.dayCol === dayColIdx);
              return (
                <div key={dayColIdx} className="relative h-full pointer-events-auto">
                  {colEvents.map((ev) => {
                    const topOffset = (ev.startHour - 8) * 110;
                    return (
                      <div
                        key={ev.id}
                        style={{ top: `${Math.max(topOffset, 4)}px` }}
                        onClick={() =>
                          alert(
                            `Appointment: ${ev.title}\nDate: ${ev.date}\nTime: ${ev.timeRange}\nStaff: ${ev.doctors.join(', ')}`
                          )
                        }
                        className={`absolute inset-x-1 p-2.5 rounded-2xl border shadow-sm cursor-pointer transition-all hover:scale-[1.03] hover:shadow-md hover:z-20 flex flex-col justify-between ${ev.cardStyle}`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h5 className="text-xs font-bold truncate">{ev.title}</h5>
                            <span className="text-[10px] opacity-75 font-medium">{ev.date}</span>
                          </div>
                          <p className="text-[10px] opacity-80 font-medium mb-2">{ev.timeRange}</p>
                        </div>

                        {/* Avatars at bottom */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex -space-x-1.5 overflow-hidden">
                            <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[9px] font-bold flex items-center justify-center ring-1 ring-white">
                              DR
                            </span>
                            <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center ring-1 ring-white">
                              ST
                            </span>
                            {ev.extraCount && (
                              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[8px] font-bold flex items-center justify-center ring-1 ring-white">
                                +{ev.extraCount}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
