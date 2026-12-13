// Real-world high-fidelity mock data matching MediCore screenshots

export const currentUser = {
  name: 'Darrell Steward',
  adminName: 'Medicore Admin',
  role: 'Hospital Admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  staffUser: {
    name: 'James William',
    role: 'Hospital Staff',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80'
  }
};

export const doctorsList = [
  {
    id: 'doc-1',
    name: 'Dr. Figen Dal',
    specialty: 'Cardiology',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 4.9,
    patientsCount: 120,
    color: '#8b5cf6', // purple
  },
  {
    id: 'doc-2',
    name: 'Dr. Darcey Crane',
    specialty: 'Visceral Surgery',
    avatar: 'https://images.unsplash.com/photo-1594824813511-12f5a0447385?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 4.8,
    patientsCount: 95,
    color: '#f97316', // orange
  },
  {
    id: 'doc-3',
    name: 'Dr. Jennie Rivas',
    specialty: 'Dentistry',
    avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 4.7,
    patientsCount: 140,
    color: '#06b6d4', // cyan
  },
  {
    id: 'doc-4',
    name: 'Dr. Martin Hartman',
    specialty: 'Hernia surgery',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=256&q=80',
    status: 'Unavailable',
    rating: 4.9,
    patientsCount: 80,
    color: '#eab308', // yellow
  },
  {
    id: 'doc-5',
    name: 'Dr. Lea Abbott',
    specialty: 'Neurology',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 5.0,
    patientsCount: 165,
    color: '#10b981', // green
  },
  {
    id: 'doc-6',
    name: 'Dr. Liam Lynch',
    specialty: 'Neurosurgery',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 4.8,
    patientsCount: 110,
    color: '#0284c7', // deep blue
  },
  {
    id: 'doc-7',
    name: 'Dr. Annalise Glenn',
    specialty: 'Psychiatry',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
    rating: 4.9,
    patientsCount: 130,
    color: '#f59e0b', // amber
  },
];

export const doctorScheduleStatus = [
  {
    name: 'Lutfi Steven',
    specialty: 'Anesthesiology',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
  },
  {
    name: 'Nasrul Sirli',
    specialty: 'Cardiology',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    status: 'Unavailable',
  },
  {
    name: 'Albert Etsen',
    specialty: 'Cardiology',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    status: 'Available',
  },
];

export const upcomingAppointments = [
  {
    id: 'app-1',
    patientName: 'Esther Howard',
    department: 'Poly dental',
    time: 'Today 09:40',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
  },
  {
    id: 'app-2',
    patientName: 'Arlene McCoy',
    department: 'Psychiatrist',
    time: 'Today 09:40',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
  },
  {
    id: 'app-3',
    patientName: 'Guy Hawkins',
    department: 'Internist',
    time: 'Today 09:40',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80',
  },
  {
    id: 'app-4',
    patientName: 'Courtney Henry',
    department: 'Ophtahalmologist',
    time: 'Today 09:40',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  },
];

export const patientOverviewData = [
  { month: 'Jan', total: 6400, hospitalized: 11200, outpatient: 320 },
  { month: 'Feb', total: 7800, hospitalized: 13500, outpatient: 410 },
  { month: 'Mar', total: 9600, hospitalized: 17363, outpatient: 500, highlight: true },
  { month: 'Apr', total: 8200, hospitalized: 14800, outpatient: 440 },
  { month: 'May', total: 8900, hospitalized: 16100, outpatient: 490 },
  { month: 'Jun', total: 9400, hospitalized: 16900, outpatient: 520 },
  { month: 'Jul', total: 7900, hospitalized: 14200, outpatient: 430 },
];

export const weeklyTimetableColumns = [
  { day: 'Mon', date: 4 },
  { day: 'Tue', date: 5 },
  { day: 'Wed', date: 6 },
  { day: 'Thu', date: 7 },
  { day: 'Fri', date: 8 },
  { day: 'Sat', date: 9, isToday: true },
  { day: 'Sun', date: 10 },
];

export const weeklyAppointmentBlocks = [
  // Monday
  {
    id: 'w-1',
    dayIndex: 0, // Mon
    startHour: 9,
    durationHours: 2,
    doctor: 'Dr. Figen Dal',
    label: '9:00-11:00',
    color: 'bg-purple-600 text-white',
    category: 'Booked',
  },
  {
    id: 'w-2',
    dayIndex: 0,
    startHour: 13,
    durationHours: 1,
    doctor: 'Dr. Figen Dal',
    label: '13:00-14:00',
    color: 'bg-purple-600 text-white',
    category: 'Booked',
  },
  {
    id: 'w-3',
    dayIndex: 0,
    startHour: 8,
    durationHours: 6,
    doctor: 'Dr. Darcey Crane',
    label: '8:00-14:00',
    color: 'bg-orange-400 text-white',
    category: 'Booked',
  },
  {
    id: 'w-4',
    dayIndex: 0,
    startHour: 8,
    durationHours: 4,
    doctor: 'Dr. Jennie Rivas',
    label: '8:00-12:00',
    color: 'bg-cyan-500 text-white',
    category: 'Confirmed',
  },

  // Tuesday
  {
    id: 'w-5',
    dayIndex: 1, // Tue
    startHour: 9,
    durationHours: 5,
    doctor: 'Dr. Darcey Crane',
    label: '9:00-14:00',
    color: 'bg-purple-600 text-white',
    category: 'Booked',
  },
  {
    id: 'w-6',
    dayIndex: 1,
    startHour: 9,
    durationHours: 5,
    doctor: 'Dr. Martin Hartman',
    label: '9:00-14:00',
    color: 'bg-amber-300 text-amber-900',
    category: 'Reminded',
  },

  // Wednesday
  {
    id: 'w-7',
    dayIndex: 2, // Wed
    startHour: 10,
    durationHours: 4,
    doctor: 'Dr. Lea Abbott',
    label: '10:00-14:00',
    color: 'bg-emerald-400 text-emerald-950',
    category: 'Completed',
  },
  {
    id: 'w-8',
    dayIndex: 2,
    startHour: 10,
    durationHours: 4,
    doctor: 'Dr. Liam Lynch',
    label: '10:00-14:00',
    color: 'bg-cyan-500 text-white',
    category: 'Confirmed',
  },

  // Thursday
  {
    id: 'w-9',
    dayIndex: 3, // Thu
    startHour: 9,
    durationHours: 2.5,
    doctor: 'Dr. Darcey Crane',
    label: '9:00-11:30',
    color: 'bg-orange-400 text-white',
    category: 'Booked',
  },
  {
    id: 'w-10',
    dayIndex: 3,
    startHour: 12,
    durationHours: 2,
    doctor: 'Dr. Figen Dal',
    label: '12:00-14:00',
    color: 'bg-purple-500 text-white',
    category: 'Booked',
  },
  {
    id: 'w-11',
    dayIndex: 3,
    startHour: 12,
    durationHours: 2,
    doctor: 'Dr. Martin Hartman',
    label: '12:00-14:00',
    color: 'bg-orange-300 text-orange-950',
    category: 'Confirmed',
  },
  {
    id: 'w-12',
    dayIndex: 3,
    startHour: 12,
    durationHours: 2,
    doctor: 'Dr. Annalise Glenn',
    label: '12:00-14:00',
    color: 'bg-amber-300 text-amber-950',
    category: 'Reminded',
  },

  // Friday
  {
    id: 'w-13',
    dayIndex: 4, // Fri
    startHour: 8,
    durationHours: 6,
    doctor: 'Dr. Lea Abbott',
    label: '8:00-14:00',
    color: 'bg-cyan-500 text-white',
    category: 'Confirmed',
  },

  // Saturday
  {
    id: 'w-14',
    dayIndex: 5, // Sat
    startHour: 8,
    durationHours: 6,
    doctor: 'Dr. Martin Hartman',
    label: '8:00-14:00',
    color: 'bg-amber-300 text-amber-950',
    category: 'Booked',
  },
];

export const calendarMonthEvents = [
  {
    id: 'cal-1',
    title: 'Med Sched',
    date: '21 June',
    dayCol: 1, // Sun
    startHour: 9.7, // 9:41 AM
    timeRange: '9:41 AM - 11:00 PM',
    cardStyle: 'bg-blue-50 border-blue-200 text-blue-900',
    tagBg: 'bg-blue-100 text-blue-700',
    doctors: ['Dr. Figen Dal', 'Dr. Darcey Crane'],
  },
  {
    id: 'cal-2',
    title: 'Health Time',
    date: '21 June',
    dayCol: 2, // Mon
    startHour: 8.5, // 8:30 AM
    timeRange: '8:30 AM - 10:12 PM',
    cardStyle: 'bg-orange-50/80 border-orange-200 text-orange-900',
    tagBg: 'bg-orange-100 text-orange-700',
    doctors: ['Dr. Jennie Rivas'],
  },
  {
    id: 'cal-3',
    title: 'Care Calendar',
    date: '21 June',
    dayCol: 3, // Tue
    startHour: 9.7,
    timeRange: '9:41 AM - 11:00 PM',
    cardStyle: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    tagBg: 'bg-emerald-100 text-emerald-700',
    doctors: ['Dr. Lea Abbott', 'Dr. Liam Lynch'],
  },
  {
    id: 'cal-4',
    title: 'Medi Book',
    date: '21 June',
    dayCol: 4, // Wed
    startHour: 11.0,
    timeRange: '11:00 AM - 12:11 PM',
    cardStyle: 'bg-purple-50 border-purple-200 text-purple-900',
    tagBg: 'bg-purple-100 text-purple-700',
    doctors: ['Dr. Annalise Glenn'],
  },
  {
    id: 'cal-5',
    title: 'Appoint Med',
    date: '21 June',
    dayCol: 5, // Thu
    startHour: 8.0,
    timeRange: '8:00 AM - 5:11 PM',
    cardStyle: 'bg-teal-50 border-teal-200 text-teal-900',
    tagBg: 'bg-teal-100 text-teal-700',
    doctors: ['Dr. Darcey Crane'],
  },
  {
    id: 'cal-6',
    title: 'Health Slot',
    date: '21 June',
    dayCol: 6, // Fri
    startHour: 9.7,
    timeRange: '9:41 AM - 11:00 PM',
    cardStyle: 'bg-amber-50 border-amber-200 text-amber-900',
    tagBg: 'bg-amber-100 text-amber-800',
    doctors: ['Dr. Martin Hartman', 'Dr. Figen Dal'],
    extraCount: 2,
  },
  {
    id: 'cal-7',
    title: 'Clinic Clock',
    date: '21 June',
    dayCol: 6, // Fri
    startHour: 11.0,
    timeRange: '11:00 AM - 12:42 PM',
    cardStyle: 'bg-sky-50 border-sky-200 text-sky-900',
    tagBg: 'bg-sky-100 text-sky-700',
    doctors: ['Dr. Liam Lynch'],
  },
];
