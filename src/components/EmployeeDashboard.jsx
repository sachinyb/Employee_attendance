import { useState, useEffect } from 'react';
import { getTodayDate, getCurrentTime, isLateCheckIn } from '../data/dummyData';
import { getTodayAttendance, saveTodayAttendance, getCurrentUser } from '../utils/localStorage';
import { getEmployeeById } from '../data/dummyData';

const EmployeeDashboard = ({ user, onLogout }) => {
  const [currentTime, setCurrentTime] = useState(getCurrentTime());
  const [currentDate, setCurrentDate] = useState(new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }));
  const [attendance, setAttendance] = useState(null);
  const [status, setStatus] = useState('Out of Office');

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTime());
      setCurrentDate(new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }));
    }, 1000);

    // Load today's attendance
    const todayAttendance = getTodayAttendance(user.id);
    if (todayAttendance) {
      setAttendance(todayAttendance);
      if (todayAttendance.checkIn && !todayAttendance.checkOut) {
        setStatus('In Office');
      } else if (todayAttendance.checkIn && todayAttendance.checkOut) {
        setStatus('Out of Office');
      } else {
        setStatus('Absent');
      }
    } else {
      setStatus('Out of Office');
    }

    return () => clearInterval(timer);
  }, [user.id]);

  const handleCheckIn = () => {
    const checkInTime = getCurrentTime();
    const isLate = isLateCheckIn(checkInTime);
    
    const newAttendance = {
      checkIn: checkInTime,
      checkOut: null,
      workingHours: '0:00',
      status: isLate ? 'Late' : 'Present',
    };

    saveTodayAttendance(user.id, newAttendance);
    setAttendance(newAttendance);
    setStatus('In Office');
  };

  const handleCheckOut = () => {
    if (!attendance || !attendance.checkIn) {
      alert('Please check in first!');
      return;
    }

    const checkOutTime = getCurrentTime();
    const checkIn = attendance.checkIn;
    
    // Calculate working hours
    const [inHours, inMinutes] = checkIn.split(':').map(Number);
    const [outHours, outMinutes] = checkOutTime.split(':').map(Number);
    const inTotal = inHours * 60 + inMinutes;
    const outTotal = outHours * 60 + outMinutes;
    const diff = outTotal - inTotal;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    const workingHours = `${hours}:${minutes.toString().padStart(2, '0')}`;

    const newAttendance = {
      ...attendance,
      checkOut: checkOutTime,
      workingHours,
      status: attendance.status === 'Late' ? 'Late' : 'Present',
    };

    saveTodayAttendance(user.id, newAttendance);
    setAttendance(newAttendance);
    setStatus('Out of Office');
  };

  const getStatusColor = () => {
    if (status === 'In Office') return 'status-in-office';
    if (status === 'Late') return 'status-late';
    if (status === 'Present') return 'status-present';
    if (status === 'Absent') return 'status-absent';
    return 'status-out-office';
  };

  const isCheckedIn = attendance && attendance.checkIn && !attendance.checkOut;
  const isCheckedOut = attendance && attendance.checkIn && attendance.checkOut;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Younicorn</h1>
              <p className="text-sm text-gray-500">Employee Attendance System</p>
            </div>
            <button
              onClick={onLogout}
              className="btn-secondary text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Employee Info Card */}
        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={user.profileImage}
              alt={user.name}
              className="w-20 h-20 rounded-full border-4 border-primary-200"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">Employee ID: {user.id}</p>
              <p className="text-gray-600">Department: {user.department}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Current Status</div>
              <span className={`status-badge ${getStatusColor()}`}>
                {status}
              </span>
            </div>
          </div>
        </div>

        {/* Date & Time Card */}
        <div className="card mb-6">
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-2">{currentDate}</p>
            <div className="text-5xl font-bold text-primary-600 font-mono">
              {currentTime}
            </div>
          </div>
        </div>

        {/* Attendance Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Check In Card */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Check In</h3>
            {attendance && attendance.checkIn ? (
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in Time:</span>
                  <span className="font-semibold text-gray-900">{attendance.checkIn}</span>
                </div>
                {attendance.status === 'Late' && (
                  <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      ⚠️ You checked in late today (after 9:30 AM)
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500 mb-4">Not checked in today</p>
            )}
            <button
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className="btn-primary w-full"
            >
              {isCheckedIn ? 'Already Checked In' : 'Check In'}
            </button>
          </div>

          {/* Check Out Card */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Check Out</h3>
            {attendance && attendance.checkOut ? (
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out Time:</span>
                  <span className="font-semibold text-gray-900">{attendance.checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Working Hours:</span>
                  <span className="font-semibold text-primary-600">{attendance.workingHours} hrs</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 mb-4">
                {isCheckedIn ? 'Ready to check out' : 'Check in first to enable check out'}
              </p>
            )}
            <button
              onClick={handleCheckOut}
              disabled={!isCheckedIn || isCheckedOut}
              className="btn-primary w-full"
            >
              {isCheckedOut ? 'Already Checked Out' : 'Check Out'}
            </button>
          </div>
        </div>

        {/* Today's Summary */}
        {attendance && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className={`text-lg font-semibold ${getStatusColor().replace('status-', 'text-')}`}>
                  {attendance.status}
                </p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Check In</p>
                <p className="text-lg font-semibold text-gray-900">
                  {attendance.checkIn || 'N/A'}
                </p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Check Out</p>
                <p className="text-lg font-semibold text-gray-900">
                  {attendance.checkOut || 'N/A'}
                </p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Working Hours</p>
                <p className="text-lg font-semibold text-primary-600">
                  {attendance.workingHours} hrs
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;

