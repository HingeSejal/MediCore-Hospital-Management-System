import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Stethoscope, Building, Loader2 } from 'lucide-react';
import { doctorsList as defaultDoctors } from '../data/mockData';
import { doctorService } from '../api/doctorService';
import { appointmentService } from '../api/appointmentService';

export default function NewAppointmentModal({ isOpen, onClose, onAddAppointment }) {
  const [patientName, setPatientName] = useState('');
  const [doctors, setDoctors] = useState(defaultDoctors);
  const [doctorId, setDoctorId] = useState(defaultDoctors[0].id);
  const [department, setDepartment] = useState('Cardiology');
  const [date, setDate] = useState('2026-11-02');
  const [time, setTime] = useState('10:00');
  const [status, setStatus] = useState('Booked');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    doctorService.getAllDoctors().then((docs) => {
      if (isMounted && docs && docs.length > 0) {
        setDoctors(docs);
        setDoctorId(docs[0].id);
        setDepartment(docs[0].specialty);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName.trim()) {
      alert('Please enter a patient name');
      return;
    }

    setIsSubmitting(true);
    const selectedDoc = doctors.find((d) => d.id === doctorId) || doctors[0];
    const backendDocId = selectedDoc.backendId || 1;
    const isoDateTime = `${date}T${time}:00`;

    try {
      // Connect to Spring Boot backend endpoint POST /api/v1/patients/appointments
      await appointmentService.bookAppointment({
        doctorId: backendDocId,
        patientId: 1,
        appointmentTime: isoDateTime,
        reason: `${department} consultation for ${patientName}`,
      });

      const newApp = {
        id: `app-${Date.now()}`,
        patientName,
        doctor: selectedDoc.name,
        department,
        time: `Today ${time}`,
        status,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
      };

      onAddAppointment(newApp);
      onClose();
    } catch (err) {
      alert(`Booking note: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Book New Appointment</h3>
              <p className="text-xs text-slate-500 font-medium">
                Connected to Spring Boot API: <code className="text-blue-600">POST /patients/appointments</code>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {/* Patient Name */}
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">
              Patient Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. Johnathan Smith"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Doctor Selection */}
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">
              Assigned Doctor (From Backend Directory)
            </label>
            <div className="relative">
              <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <select
                value={doctorId}
                onChange={(e) => {
                  setDoctorId(e.target.value);
                  const doc = doctors.find((d) => d.id === e.target.value);
                  if (doc) setDepartment(doc.specialty);
                }}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
              >
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.specialty} ({doc.status || 'Available'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Department & Status */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Department
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="Booked">Booked</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Reminded">Reminded</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Time
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-xl shadow-md shadow-blue-500/25 transition active:scale-95 flex items-center gap-1.5"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Confirm Appointment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
