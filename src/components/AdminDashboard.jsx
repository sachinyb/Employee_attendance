import { useState, useEffect } from 'react';
import { employees, getTodayDate } from '../data/dummyData';
import { getAllAttendanceRecords, getTodayAttendance } from '../utils/localStorage';
import { getCurrentTime } from '../data/dummyData';

const AdminDashboard = ({ user, onLogout }) => {
  const [currentTime, setCurrentTime] = useState(getCurrentTime());
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [filters, setFilters] = useState({
    date: getTodayDate(),
    employeeId: '',
    status: '',
  });

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load attendance records
  useEffect(() => {
    loadAttendanceRecords();
  }, []);

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [filters, attendanceRecords]);

  const loadAttendanceRecords = () => {
    // Get all stored attendance records
    const storedRecords = getAllAttendanceRecords();
    
    // Also include today's attendance from localStorage if exists
    const allRecords = [...storedRecords];
    
    // Add today's attendance for all employees if not already in records
    employees.forEach(emp => {
      const todayAttendance = getTodayAttendance(emp.id);
      if (todayAttendance) {
        const exists = allRecords.find(
          r => r.employeeId === emp.id && r.date === todayAttendance.date
        );
        if (!exists) {
          allRecords.push(todayAttendance);
        }
      }
    });

    // Enrich records with employee details
    const enrichedRecords = allRecords.map(record => {
      const employee = employees.find(emp => emp.id === record.employeeId);
      return {
        ...record,
        employeeName: employee?.name || 'Unknown',
        employeeDepartment: employee?.department || 'Unknown',
        employeeEmail: employee?.email || '',
      };
    });

    // Sort by date (newest first)
    enrichedRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    setAttendanceRecords(enrichedRecords);
  };

  const applyFilters = () => {
    let filtered = [...attendanceRecords];

    // Filter by date
    if (filters.date) {
      filtered = filtered.filter(record => record.date === filters.date);
    }

    // Filter by employee
    if (filters.employeeId) {
      filtered = filtered.filter(record => record.employeeId === filters.employeeId);
    }

    // Filter by status
    if (filters.status) {
      filtered = filtered.filter(record => record.status === filters.status);
    }

    setFilteredRecords(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      date: getTodayDate(),
      employeeId: '',
      status: '',
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Present':
        return 'status-present';
      case 'Late':
        return 'status-late';
      case 'Absent':
        return 'status-absent';
      case 'In Office':
        return 'status-in-office';
      default:
        return 'status-out-office';
    }
  };

  // Statistics
  const todayRecords = attendanceRecords.filter(r => r.date === getTodayDate());
  const presentCount = todayRecords.filter(r => r.status === 'Present' || r.status === 'Late').length;
  const absentCount = todayRecords.filter(r => r.status === 'Absent').length;
  const inOfficeCount = todayRecords.filter(r => r.status === 'In Office').length;
  const totalEmployees = employees.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Younicorn</h1>
              <p className="text-sm text-gray-500">Admin Dashboard - Attendance Management</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Current Time</div>
                <div className="text-lg font-semibold text-primary-600 font-mono">{currentTime}</div>
              </div>
              <button
                onClick={onLogout}
                className="btn-secondary text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="text-sm opacity-90 mb-1">Total Employees</div>
            <div className="text-3xl font-bold">{totalEmployees}</div>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="text-sm opacity-90 mb-1">Present Today</div>
            <div className="text-3xl font-bold">{presentCount}</div>
          </div>
          <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
            <div className="text-sm opacity-90 mb-1">Absent Today</div>
            <div className="text-3xl font-bold">{absentCount}</div>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="text-sm opacity-90 mb-1">In Office</div>
            <div className="text-3xl font-bold">{inOfficeCount}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Filter Attendance Records</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
              <select
                value={filters.employeeId}
                onChange={(e) => handleFilterChange('employeeId', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                <option value="">All Employees</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.id})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                <option value="">All Status</option>
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Absent">Absent</option>
                <option value="In Office">In Office</option>
                <option value="Out of Office">Out of Office</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="btn-secondary w-full"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Attendance Records</h2>
            <span className="text-sm text-gray-600">
              Showing {filteredRecords.length} of {attendanceRecords.length} records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check In
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check Out
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Working Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                      No attendance records found matching the filters.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record, index) => (
                    <tr
                      key={`${record.employeeId}_${record.date}_${index}`}
                      className={record.date === getTodayDate() ? 'bg-primary-50' : 'hover:bg-gray-50'}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <img
                              className="h-10 w-10 rounded-full"
                              src={employees.find(e => e.id === record.employeeId)?.profileImage || ''}
                              alt={record.employeeName}
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{record.employeeName}</div>
                            <div className="text-sm text-gray-500">{record.employeeId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.employeeDepartment}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(record.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                        {record.date === getTodayDate() && (
                          <span className="ml-2 text-xs text-primary-600 font-semibold">(Today)</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.checkIn || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.checkOut || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {record.workingHours || '0:00'} hrs
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`status-badge ${getStatusBadgeClass(record.status)}`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

