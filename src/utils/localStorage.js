// LocalStorage utility functions for attendance data persistence

const STORAGE_KEYS = {
  CURRENT_USER: 'younicorn_current_user',
  ATTENDANCE_DATA: 'younicorn_attendance_data',
  SESSION: 'younicorn_session',
};

// User session management
export const saveSession = (user) => {
  const session = {
    user,
    loginTime: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

export const getSession = () => {
  const session = localStorage.getItem(STORAGE_KEYS.SESSION);
  return session ? JSON.parse(session) : null;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

// Attendance data management
export const getAttendanceData = () => {
  const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE_DATA);
  return data ? JSON.parse(data) : {};
};

export const saveAttendanceData = (data) => {
  localStorage.setItem(STORAGE_KEYS.ATTENDANCE_DATA, JSON.stringify(data));
};

// Get today's attendance for an employee
export const getTodayAttendance = (employeeId) => {
  const data = getAttendanceData();
  const today = new Date().toISOString().split('T')[0];
  const key = `${employeeId}_${today}`;
  return data[key] || null;
};

// Save today's attendance for an employee
export const saveTodayAttendance = (employeeId, attendance) => {
  const data = getAttendanceData();
  const today = new Date().toISOString().split('T')[0];
  const key = `${employeeId}_${today}`;
  data[key] = {
    ...attendance,
    date: today,
    employeeId,
  };
  saveAttendanceData(data);
};

// Get all attendance records
export const getAllAttendanceRecords = () => {
  const data = getAttendanceData();
  return Object.values(data);
};

// Initialize attendance data from dummy data if not exists
export const initializeAttendanceData = (employees) => {
  const existingData = getAttendanceData();
  if (Object.keys(existingData).length === 0) {
    const data = {};
    employees.forEach(employee => {
      employee.attendanceHistory.forEach(record => {
        const key = `${employee.id}_${record.date}`;
        data[key] = {
          employeeId: employee.id,
          date: record.date,
          checkIn: record.checkIn,
          checkOut: record.checkOut,
          workingHours: record.workingHours,
          status: record.status,
        };
      });
    });
    saveAttendanceData(data);
  }
};

