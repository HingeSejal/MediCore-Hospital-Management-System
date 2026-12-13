import React from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  CalendarRange,
  MessageSquare,
  Users,
  Clock,
  Settings,
  Pill,
  Bed,
  Stethoscope,
  ChevronRight,
  LogOut,
  Sparkles,
  CreditCard,
  Building2,
  Sliders,
} from 'lucide-react';
import { currentUser } from '../data/mockData';

export default function Sidebar({
  activeView,
  setActiveView,
  sidebarTheme,
  setSidebarTheme,
  collapsed,
  setCollapsed,
}) {
  const isDark = sidebarTheme === 'dark';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null, category: 'main' },
    { id: 'weekly-schedule', label: 'Appointments Timetable', icon: CalendarDays, badge: null, category: 'main' },
    { id: 'calendar-grid', label: 'Calendar Grid', icon: CalendarRange, badge: null, category: 'main' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: '10', category: 'main' },
    { id: 'waiting-list', label: 'Waiting List', icon: Clock, badge: null, category: 'main' },
  ];

  const managementItems = [
    { id: 'doctors', label: 'Doctor', icon: Stethoscope, badge: null },
    { id: 'medicines', label: 'Medicine', icon: Pill, badge: null },
    { id: 'bedrooms', label: 'Bedroom', icon: Bed, badge: null },
    { id: 'patients', label: 'Patient', icon: Users, badge: null },
  ];

  const otherItems = [
    { id: 'department', label: 'Department', icon: Building2, badge: null },
    { id: 'payments', label: 'Payment', icon: CreditCard, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];

  return (
    <aside
      className={`h-screen sticky top-0 flex flex-col justify-between transition-all duration-300 border-r z-30 select-none ${
        isDark
          ? 'bg-[#0d1126] text-slate-300 border-[#1e2942]'
          : 'bg-white text-slate-600 border-slate-200'
      } ${collapsed ? 'w-20' : 'w-64 min-w-[16rem]'}`}
    >
      {/* Top Branding Section */}
      <div className="p-5 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            {!collapsed && (
              <div>
                <span className={`font-bold tracking-tight text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  MEDICORE
                </span>
                <span className="block text-[10px] font-semibold tracking-wider text-blue-500 uppercase">
                  HOSPITAL SYSTEM
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg text-slate-400 hover:text-slate-200 transition ${
              isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100 hover:text-slate-800'
            }`}
            title="Toggle sidebar"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>

        {/* Theme Switcher Mini Pill */}
        {!collapsed && (
          <div
            className={`p-1 rounded-lg flex items-center text-xs font-medium ${
              isDark ? 'bg-slate-900/80 text-slate-400' : 'bg-slate-100 text-slate-600'
            }`}
          >
            <button
              onClick={() => setSidebarTheme('dark')}
              className={`flex-1 py-1 rounded-md text-center transition ${
                isDark ? 'bg-blue-600 text-white font-semibold shadow' : 'hover:text-slate-900'
              }`}
            >
              NXT Dark
            </button>
            <button
              onClick={() => setSidebarTheme('light')}
              className={`flex-1 py-1 rounded-md text-center transition ${
                !isDark ? 'bg-white text-blue-600 font-semibold shadow' : 'hover:text-white'
              }`}
            >
              Medical Light
            </button>
          </div>
        )}

        {/* Navigation Section */}
        <div className="flex flex-col gap-5 overflow-y-auto max-h-[calc(100vh-320px)] pr-1">
          {/* Main Menu */}
          <div>
            {!collapsed && (
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3 mb-2 block ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Main Menu
              </span>
            )}
            <nav className="flex flex-col gap-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                      isActive
                        ? isDark
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                          : 'bg-blue-600 text-white shadow-md shadow-blue-500/20 font-semibold'
                        : isDark
                        ? 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-current'}`} />
                    {!collapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
                    {!collapsed && item.badge && (
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-400 text-amber-950">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Management Section */}
          <div>
            {!collapsed && (
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3 mb-2 block ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Management
              </span>
            )}
            <nav className="flex flex-col gap-1">
              {managementItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition group ${
                      isActive
                        ? 'bg-blue-600 text-white font-semibold'
                        : isDark
                        ? 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0 text-slate-400 group-hover:text-current" />
                    {!collapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Others */}
          <div>
            {!collapsed && (
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3 mb-2 block ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Others
              </span>
            )}
            <nav className="flex flex-col gap-1">
              {otherItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition group ${
                      isActive
                        ? 'bg-blue-600 text-white font-semibold'
                        : isDark
                        ? 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0 text-slate-400 group-hover:text-current" />
                    {!collapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Area: Subscription Promo + User Profile */}
      <div className="p-4 flex flex-col gap-3">
        {/* Pro Banner (Matching Screenshot 3) */}
        {!collapsed && (
          <div
            className={`p-3.5 rounded-2xl border transition-all ${
              isDark
                ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                : 'bg-gradient-to-br from-amber-50 to-orange-50/60 border-amber-200 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400 text-amber-950">
                Pro
              </span>
              <span className="text-xs text-slate-400">•••</span>
            </div>
            <p className="text-xs font-semibold mb-0.5">Pssst!</p>
            <p className="text-[11px] text-slate-400 mb-2.5">your subscription will expire soon</p>
            <div className="flex items-center gap-2">
              <button className="flex-1 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm">
                Renew
              </button>
              <button
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition ${
                  isDark
                    ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                    : 'border-slate-300 text-slate-600 hover:bg-white'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* User Card */}
        <div
          className={`flex items-center justify-between p-2 rounded-xl transition ${
            isDark ? 'hover:bg-slate-800/80' : 'hover:bg-slate-100'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <img
              src={currentUser.avatar}
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/30"
            />
            {!collapsed && (
              <div className="truncate">
                <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {currentUser.adminName}
                </p>
                <p className="text-[11px] text-slate-400 truncate">Hospital Admin</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              className="text-slate-400 hover:text-rose-500 transition p-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
