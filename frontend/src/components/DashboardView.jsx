import React, { useState } from 'react';
import {
  MoreHorizontal,
  TrendingUp,
  Calendar as CalendarIcon,
  Bed,
  Users,
  Building,
  Upload,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  patientOverviewData,
  doctorScheduleStatus,
  upcomingAppointments,
} from '../data/mockData';

export default function DashboardView({ onOpenNewAppointment }) {
  const [selectedDay, setSelectedDay] = useState(8);
  const [showTooltip, setShowTooltip] = useState(true);
  const [activityItems, setActivityItems] = useState([
    { id: 1, title: 'DR. Benu Appointment', time: '11:00am', color: 'bg-blue-500' },
    { id: 2, title: 'Dentist Meetup', time: '3:00pm', color: 'bg-amber-500' },
    { id: 3, title: 'Albert Edisen', time: '4:00pm', color: 'bg-emerald-500' },
  ]);

  const handleAddActivity = () => {
    const title = prompt('Enter new activity title:', 'Consultation Review');
    if (!title) return;
    const time = prompt('Enter time:', '5:30pm') || '5:30pm';
    setActivityItems((prev) => [
      ...prev,
      { id: Date.now(), title, time, color: 'bg-indigo-500' },
    ]);
  };

  return (
    <div className="p-6 flex flex-col gap-6 max-w-[1600px] mx-auto animate-fadeIn">
      {/* 1. TOP METRIC CARDS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Doctors (Navy Gradient Card from Screenshot 3) */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e295f] via-[#1a2352] to-[#0f1533] text-white p-5 shadow-lg shadow-indigo-950/20 border border-indigo-900/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300">
                  <Users className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-slate-300">Total doctors</span>
              </div>
              <button className="text-slate-400 hover:text-white transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline gap-2.5 my-2">
              <span className="text-3xl font-extrabold tracking-tight">300+</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                +2.5%
              </span>
            </div>
          </div>

          {/* Graphical striped bar illustration */}
          <div className="my-3 flex items-end gap-1.5 h-10">
            <div className="w-3 h-6 rounded-t bg-stripes-yellow opacity-80" />
            <div className="w-3 h-9 rounded-t bg-stripes-yellow opacity-90" />
            <div className="w-3 h-5 rounded-t bg-stripes-cyan opacity-80" />
            <div className="w-3 h-10 rounded-t bg-stripes-yellow" />
            <div className="w-3 h-7 rounded-t bg-stripes-cyan opacity-90" />
            <div className="w-3 h-9 rounded-t bg-stripes-yellow opacity-95" />
          </div>

          <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
            Increase in data by <strong className="text-white font-semibold">500 inpatients</strong> in the last 7 days
          </p>
        </div>

        {/* Card 2: Book Appointment */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                  <CalendarIcon className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-slate-700">Book appointment</span>
              </div>
              <button className="text-slate-400 hover:text-slate-700 transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline gap-2.5 my-1">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">15.140</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200">
                +3.5%
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-normal">
              Data for the last 7 days: 5,231 to 8,323 visitors.
            </p>
          </div>

          <div className="mt-4">
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-stripes-cyan rounded-full w-[65%]" />
            </div>
            <div className="flex justify-end mt-1.5">
              <span className="text-[10px] font-bold text-slate-600">1.435 today</span>
            </div>
          </div>
        </div>

        {/* Card 3: Room Availability */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
                  <Bed className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-slate-700">Room availability</span>
              </div>
              <button className="text-slate-400 hover:text-slate-700 transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline gap-2.5 my-1">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">15.140</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200">
                +500
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                <span className="text-slate-600">General room</span>
              </div>
              <span className="font-bold text-slate-900">100</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-slate-600">Private Room</span>
              </div>
              <span className="font-bold text-slate-900">75</span>
            </div>
          </div>
        </div>

        {/* Card 4: Overall Visitor */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
                  <Users className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-slate-700">Overall visitor</span>
              </div>
              <button className="text-slate-400 hover:text-slate-700 transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline gap-2.5 my-1">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">1.140</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200">
                +3.5%
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-normal">
              Top 3 most in-demand clinics compared with last month
            </p>
          </div>

          <div className="mt-4">
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-stripes-blue rounded-full w-[80%]" />
            </div>
            <div className="flex justify-end mt-1.5">
              <span className="text-[10px] font-bold text-slate-600">1.000 today</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE ROW: PATIENT OVERVIEW CHART + CALENDAR ACTIVITY DETAIL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Patient Overview (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header with Title, Legends, and Filter */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Patient overview</h3>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1.5 text-xs text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    Total patients
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    Avg. Hospitalized patients
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    Avg. Outpatient care
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-500">
                  <option>Last 30 days</option>
                  <option>Last 60 days</option>
                  <option>This Year</option>
                </select>
                <button className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition">
                  <Upload className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive SVG / Bar Chart mimicking Screenshot 3 */}
            <div className="relative pt-6 pb-2">
              {/* Tooltip Overlay matching Screenshot 3 Mar 12, 2024 */}
              {showTooltip && (
                <div className="absolute top-0 left-[34%] transform -translate-x-1/2 z-10 bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-xl border border-slate-200 text-xs w-48">
                  <p className="font-bold text-slate-800 text-[11px] mb-1.5">Mar 12, 2024</p>
                  <div className="flex flex-col gap-1 text-[11px]">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full border border-slate-400" />
                        Avg. Outpatient
                      </span>
                      <span className="font-bold text-slate-900">: 500</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        Avg. Hospitalized
                      </span>
                      <span className="font-bold text-slate-900">: $17,363</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                        Total patients
                      </span>
                      <span className="font-bold text-slate-900">: $9,600</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Chart Grid Lines & Bars */}
              <div className="h-60 flex items-end justify-between px-6 pt-10 border-b border-slate-100 relative">
                {/* Y-Axis Guidelines */}
                <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex justify-between text-[10px] text-slate-400 px-2">
                  <span>$100,000</span>
                  <span>40%</span>
                </div>
                <div className="absolute inset-x-0 top-1/4 border-b border-dashed border-slate-100 flex justify-between text-[10px] text-slate-400 px-2">
                  <span>$75,000</span>
                  <span>30%</span>
                </div>
                <div className="absolute inset-x-0 top-2/4 border-b border-dashed border-slate-100 flex justify-between text-[10px] text-slate-400 px-2">
                  <span>$50,000</span>
                  <span>20%</span>
                </div>
                <div className="absolute inset-x-0 top-3/4 border-b border-dashed border-slate-100 flex justify-between text-[10px] text-slate-400 px-2">
                  <span>$25,000</span>
                  <span>10%</span>
                </div>

                {/* Bars per Month */}
                {patientOverviewData.map((d, idx) => {
                  const isHighlighted = d.highlight;
                  const heightPercent = (d.hospitalized / 18000) * 100;
                  return (
                    <div
                      key={d.month}
                      onClick={() => setShowTooltip(true)}
                      className="flex flex-col items-center gap-2 group cursor-pointer z-0 relative"
                    >
                      <div className="flex items-end gap-1.5 h-44">
                        {/* Hospitalized Striped Bar */}
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-8 rounded-t-lg transition-all group-hover:brightness-110 ${
                            isHighlighted ? 'bg-stripes-cyan ring-2 ring-blue-500 shadow-md' : 'bg-stripes-cyan'
                          }`}
                        />
                        {/* Total Solid Bar */}
                        <div
                          style={{ height: `${(d.total / 18000) * 100}%` }}
                          className="w-4 rounded-t bg-blue-600 transition-all group-hover:bg-blue-700"
                        />
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isHighlighted ? 'text-blue-600 font-bold' : 'text-slate-500'
                        }`}
                      >
                        {d.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Calendar + Activity Detail (1 Col) */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            {/* Calendar Month Header */}
            <div className="flex items-center justify-between mb-4">
              <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h4 className="text-sm font-bold text-slate-800">February 2024</h4>
              <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            {/* Calendar Days Matrix */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
              {[30, 31].map((d) => (
                <span key={`prev-${d}`} className="py-1.5 text-slate-300">
                  {d}
                </span>
              ))}
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`py-1.5 rounded-lg transition ${
                    selectedDay === d ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {d}
                </button>
              ))}
              {/* Day 8: Active with detail popup */}
              <button
                onClick={() => setSelectedDay(8)}
                className="py-1.5 rounded-lg bg-blue-600 text-white font-bold shadow-md shadow-blue-500/30 flex items-center justify-center relative"
              >
                8
              </button>
              {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28].map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`py-1.5 rounded-lg transition ${
                    selectedDay === d ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Activity Detail Card (Faithful to Screenshot 3) */}
          <div className="mt-4 p-4 rounded-2xl bg-[#1e2338] text-white shadow-xl border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-200">Activity Detail</span>
              <span className="text-[10px] text-slate-400 font-medium">Feb 8, 2024</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {activityItems.map((act) => (
                <div key={act.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${act.color}`} />
                    <span className="text-slate-300 font-medium truncate max-w-[140px]">{act.title}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-semibold">{act.time}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleAddActivity}
              className="mt-3.5 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition border border-slate-700"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Add Item</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM ROW: CLINICS DONUT + DOCTOR SCHEDULE + APPOINTMENTS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Column 1: Top 3 Most Requested Clinics */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-rose-50 text-rose-500">
                  <Building className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-bold text-slate-800">Top 3 most requested clinics</h4>
              </div>
              <button className="text-slate-400 hover:text-slate-700">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Donut Chart Simulation */}
            <div className="flex items-center justify-center my-6">
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Dental (Cyan Striped) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#06b6d4"
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray="90 160"
                    strokeDashoffset="0"
                    className="transition-all hover:stroke-width-16"
                  />
                  {/* Internist (Mint/Teal) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#10b981"
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray="95 155"
                    strokeDashoffset="-95"
                    className="transition-all hover:stroke-width-16"
                  />
                  {/* Neurologist (Pink/Rose) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#f472b6"
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray="65 185"
                    strokeDashoffset="-195"
                    className="transition-all hover:stroke-width-16"
                  />
                </svg>

                {/* Center Label */}
                <div className="absolute text-center">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Total patient
                  </span>
                  <span className="text-2xl font-extrabold text-slate-900">500</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
              120 Dental
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              249 Internist
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              165 Neurologist
            </span>
          </div>
        </div>

        {/* Column 2: Doctor's Schedule */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-slate-800">Doctor's schedule</h4>
              <button className="text-slate-400 hover:text-slate-700">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* 3 KPI Boxes */}
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Available</p>
                <p className="text-lg font-extrabold text-slate-900">45</p>
                <p className="text-[9px] text-slate-400 uppercase">Total</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Unavailable</p>
                <p className="text-lg font-extrabold text-slate-900">25</p>
                <p className="text-[9px] text-slate-400 uppercase">Total</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Leave</p>
                <p className="text-lg font-extrabold text-slate-900">15</p>
                <p className="text-[9px] text-slate-400 uppercase">Total</p>
              </div>
            </div>

            {/* List of Doctor Section */}
            <p className="text-xs font-bold text-slate-700 mb-2.5 flex items-center gap-1">
              List of Doctor <span>↓</span>
            </p>

            <div className="flex flex-col gap-3">
              {doctorScheduleStatus.map((doc, i) => (
                <div key={i} className="flex items-center justify-between py-1 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">{doc.name}</p>
                      <p className="text-[11px] text-slate-400">{doc.specialty}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      doc.status === 'Available'
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                        : 'bg-rose-50 text-rose-600 border border-rose-200'
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Upcoming Appointment */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                  <Clock className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-bold text-slate-800">Appointment</h4>
              </div>
              <button className="text-slate-400 hover:text-slate-700">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              {upcomingAppointments.map((app) => (
                <div key={app.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.avatar}
                      alt={app.patientName}
                      className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition">
                        {app.patientName}
                      </p>
                      <p className="text-[11px] text-slate-400">{app.department}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                    {app.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onOpenNewAppointment}
            className="mt-4 w-full py-2.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition flex items-center justify-center gap-1.5"
          >
            <span>View All Appointments</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
