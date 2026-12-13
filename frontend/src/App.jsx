import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import WeeklyScheduleView from './components/WeeklyScheduleView';
import CalendarGridView from './components/CalendarGridView';
import NewAppointmentModal from './components/NewAppointmentModal';
import { upcomingAppointments as initialAppointments, doctorsList } from './data/mockData';
import { LayoutDashboard, CalendarDays, CalendarRange, Sparkles } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarTheme, setSidebarTheme] = useState('light'); // 'dark' | 'light'
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState(initialAppointments);

  const handleAddAppointment = (newApp) => {
    setAppointments((prev) => [newApp, ...prev]);
    alert(`Appointment successfully booked for ${newApp.patientName} with ${newApp.doctor}!`);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar Navigation */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        sidebarTheme={sidebarTheme}
        setSidebarTheme={setSidebarTheme}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <Header
          activeView={activeView}
          onOpenNewAppointment={() => setIsModalOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Quick View Switcher Bar (Directly switch between the 3 screenshot views) */}
        <div className="bg-white/60 backdrop-blur-xs border-b border-slate-200/80 px-6 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
              Screens:
            </span>
            <button
              onClick={() => {
                setActiveView('dashboard');
                setSidebarTheme('light');
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeView === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard (Screen 3)</span>
            </button>
            <button
              onClick={() => {
                setActiveView('weekly-schedule');
                setSidebarTheme('dark');
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeView === 'weekly-schedule'
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Timetable Schedule (Screen 1)</span>
            </button>
            <button
              onClick={() => {
                setActiveView('calendar-grid');
                setSidebarTheme('light');
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeView === 'calendar-grid'
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              <span>Calendar Grid (Screen 2)</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>MediCore Live v2.0</span>
          </div>
        </div>

        {/* View Router */}
        <main className="flex-1 pb-12 overflow-y-auto">
          {activeView === 'dashboard' && (
            <DashboardView onOpenNewAppointment={() => setIsModalOpen(true)} />
          )}

          {activeView === 'weekly-schedule' && (
            <WeeklyScheduleView onOpenNewAppointment={() => setIsModalOpen(true)} />
          )}

          {activeView === 'calendar-grid' && (
            <CalendarGridView onOpenNewAppointment={() => setIsModalOpen(true)} />
          )}

          {/* Simple Fallback for other sidebar views */}
          {['doctors', 'medicines', 'bedrooms', 'patients', 'messages', 'waiting-list', 'department', 'payments', 'settings'].includes(
            activeView
          ) && (
            <div className="p-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 capitalize mb-1">
                  {activeView} Management
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                  Manage hospital {activeView} records, assignments, and automated notifications.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-md mx-auto">
                  {doctorsList.slice(0, 4).map((doc) => (
                    <div key={doc.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                      <img src={doc.avatar} alt={doc.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-xs font-bold text-slate-800">{doc.name}</p>
                        <p className="text-[10px] text-slate-400">{doc.specialty}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="mt-6 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* New Appointment Modal */}
      <NewAppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddAppointment={handleAddAppointment}
      />
    </div>
  );
}
