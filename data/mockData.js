export const appointments = [
  { id: 'APT-001', patient: 'John Dela Cruz', pid: '#PT-0021', color: '#6366f1', initials: 'JD', doctor: 'Dr. Santos', date: 'Apr 25, 2026', time: '9:00 AM', type: 'Consultation', status: 'confirmed' },
  { id: 'APT-002', patient: 'Maria Reyes', pid: '#PT-0034', color: '#0ea5e9', initials: 'MR', doctor: 'Dr. Lim', date: 'Apr 25, 2026', time: '10:30 AM', type: 'Follow-up', status: 'pending' },
  { id: 'APT-003', patient: 'Ramon Castro', pid: '#PT-0019', color: '#10b981', initials: 'RC', doctor: 'Dr. Villanueva', date: 'Apr 25, 2026', time: '11:00 AM', type: 'Consultation', status: 'completed' },
  { id: 'APT-004', patient: 'Ana Lopez', pid: '#PT-0047', color: '#f59e0b', initials: 'AL', doctor: 'Dr. Mendoza', date: 'Apr 25, 2026', time: '2:00 PM', type: 'Lab / Diagnostics', status: 'pending' },
  { id: 'APT-005', patient: 'Ben Torres', pid: '#PT-0052', color: '#f43f5e', initials: 'BT', doctor: 'Dr. Tan', date: 'Apr 24, 2026', time: '3:30 PM', type: 'Emergency', status: 'completed' },
  { id: 'APT-006', patient: 'Lena Garcia', pid: '#PT-0060', color: '#8b5cf6', initials: 'LG', doctor: 'Dr. Santos', date: 'Apr 26, 2026', time: '8:30 AM', type: 'Consultation', status: 'confirmed' },
];

export const doctors = [
  { id: 1, name: 'Dr. Maria Santos', spec: 'Cardiology', color: '#6366f1', init: 'MS', days: 'Mon–Fri', time: '8AM–5PM', cases: 34 },
  { id: 2, name: 'Dr. Kevin Lim', spec: 'Neurology', color: '#0ea5e9', init: 'KL', days: 'Mon–Thu', time: '9AM–4PM', cases: 22 },
  { id: 3, name: 'Dr. Rosa Villanueva', spec: 'Pediatrics', color: '#10b981', init: 'RV', days: 'Mon–Fri', time: '8AM–12PM', cases: 28 },
  { id: 4, name: 'Dr. James Mendoza', spec: 'Orthopedics', color: '#f59e0b', init: 'JM', days: 'Tue–Sat', time: '10AM–6PM', cases: 19 },
  { id: 5, name: 'Dr. Clara Tan', spec: 'Internal Medicine', color: '#f43f5e', init: 'CT', days: 'Mon–Fri', time: '8AM–5PM', cases: 41 },
  { id: 6, name: 'Dr. Ricky Bautista', spec: 'Dermatology', color: '#8b5cf6', init: 'RB', days: 'Wed–Fri', time: '1PM–5PM', cases: 15 },
];

export const scheduleData = {
  mon: [
    { time: '8:00 – 12:00', doctor: 'Dr. Maria Santos', spec: 'Cardiology', color: '#6366f1' },
    { time: '9:00 – 4:00', doctor: 'Dr. Kevin Lim', spec: 'Neurology', color: '#0ea5e9' },
  ],
  tue: [
    { time: '8:00 – 12:00', doctor: 'Dr. Rosa Villanueva', spec: 'Pediatrics', color: '#10b981' },
    { time: '10:00 – 6:00', doctor: 'Dr. James Mendoza', spec: 'Orthopedics', color: '#f59e0b' },
  ],
  wed: [
    { time: '8:00 – 5:00', doctor: 'Dr. Clara Tan', spec: 'Internal Medicine', color: '#f43f5e' },
    { time: '8:00 – 12:00', doctor: 'Dr. Maria Santos', spec: 'Cardiology', color: '#6366f1' },
    { time: '1:00 – 5:00', doctor: 'Dr. Ricky Bautista', spec: 'Dermatology', color: '#8b5cf6' },
  ],
  thu: [
    { time: '9:00 – 4:00', doctor: 'Dr. Kevin Lim', spec: 'Neurology', color: '#0ea5e9' },
    { time: '8:00 – 5:00', doctor: 'Dr. Clara Tan', spec: 'Internal Medicine', color: '#f43f5e' },
  ],
  fri: [
    { time: '8:00 – 12:00', doctor: 'Dr. Rosa Villanueva', spec: 'Pediatrics', color: '#10b981' },
    { time: '8:00 – 5:00', doctor: 'Dr. Maria Santos', spec: 'Cardiology', color: '#6366f1' },
    { time: '1:00 – 5:00', doctor: 'Dr. Ricky Bautista', spec: 'Dermatology', color: '#8b5cf6' },
  ],
};

export const patients = [
  { id: '#PT-0021', initials: 'JD', color: '#6366f1', name: 'John Dela Cruz', age: 34, blood: 'O+', lastVisit: 'Apr 25, 2026', doctor: 'Dr. Santos', status: 'confirmed', statusLabel: 'Active' },
  { id: '#PT-0034', initials: 'MR', color: '#0ea5e9', name: 'Maria Reyes', age: 52, blood: 'A+', lastVisit: 'Apr 24, 2026', doctor: 'Dr. Lim', status: 'confirmed', statusLabel: 'Active' },
  { id: '#PT-0019', initials: 'RC', color: '#10b981', name: 'Ramon Castro', age: 67, blood: 'B-', lastVisit: 'Apr 23, 2026', doctor: 'Dr. Villanueva', status: 'pending', statusLabel: 'Follow-up' },
  { id: '#PT-0047', initials: 'AL', color: '#f59e0b', name: 'Ana Lopez', age: 28, blood: 'AB+', lastVisit: 'Apr 22, 2026', doctor: 'Dr. Mendoza', status: 'confirmed', statusLabel: 'Active' },
  { id: '#PT-0052', initials: 'BT', color: '#f43f5e', name: 'Ben Torres', age: 45, blood: 'O-', lastVisit: 'Apr 20, 2026', doctor: 'Dr. Tan', status: 'cancelled', statusLabel: 'Discharged' },
];

export const activityFeed = [
  { icon: '📅', bg: '#dbeafe', text: 'New appointment booked for', bold: 'John Dela Cruz', time: '2 minutes ago' },
  { icon: '✅', bg: '#dcfce7', text: '', bold: 'Dr. Villanueva completed consultation', time: '18 minutes ago' },
  { icon: '⚠️', bg: '#fef9c3', text: 'Appointment', bold: '#APT-088 rescheduled', time: '1 hour ago' },
  { icon: '👩‍⚕️', bg: '#fce7f3', text: '', bold: 'Dr. Tan added to on-call roster', time: '3 hours ago' },
  { icon: '🧑‍🤝‍🧑', bg: '#dbeafe', text: '5 new patients registered today', bold: '', time: 'This morning' },
];
