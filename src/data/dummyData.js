// Generate dummy employee data with attendance history
const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Product'];

// Generate random time between 8:00 AM and 10:00 AM
const generateCheckInTime = (isLate = false) => {
  if (isLate) {
    const hour = 9;
    const minute = 30 + Math.floor(Math.random() * 60); // 9:30 AM to 10:30 AM
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
  } else {
    const hour = 8 + Math.floor(Math.random() * 2); // 8:00 AM to 9:59 AM
    const minute = Math.floor(Math.random() * 60);
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
  }
};

// Generate check-out time (6-8 hours after check-in)
const generateCheckOutTime = (checkInTime) => {
  const [hours, minutes] = checkInTime.split(':').map(Number);
  const checkInMinutes = hours * 60 + minutes;
  const workingMinutes = 360 + Math.floor(Math.random() * 120); // 6-8 hours
  const checkOutMinutes = checkInMinutes + workingMinutes;
  const checkOutHours = Math.floor(checkOutMinutes / 60);
  const checkOutMins = checkOutMinutes % 60;
  return `${checkOutHours.toString().padStart(2, '0')}:${checkOutMins.toString().padStart(2, '0')}:00`;
};

// Calculate working hours
const calculateWorkingHours = (checkIn, checkOut) => {
  const [inHours, inMinutes] = checkIn.split(':').map(Number);
  const [outHours, outMinutes] = checkOut.split(':').map(Number);
  const inTotal = inHours * 60 + inMinutes;
  const outTotal = outHours * 60 + outMinutes;
  const diff = outTotal - inTotal;
  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;
  return `${hours}:${minutes.toString().padStart(2, '0')}`;
};

// Generate attendance for past 30 days
const generateAttendanceHistory = (employeeId) => {
  const history = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Randomly decide if employee was present (80% chance)
    const isPresent = Math.random() > 0.2;
    
    if (isPresent) {
      const isLate = Math.random() > 0.7; // 30% chance of being late
      const checkIn = generateCheckInTime(isLate);
      const checkOut = generateCheckOutTime(checkIn);
      const workingHours = calculateWorkingHours(checkIn, checkOut);
      
      history.push({
        date: dateStr,
        checkIn,
        checkOut,
        workingHours,
        status: isLate ? 'Late' : 'Present',
      });
    } else {
      history.push({
        date: dateStr,
        checkIn: null,
        checkOut: null,
        workingHours: '0:00',
        status: 'Absent',
      });
    }
  }
  
  return history;
};

// Generate employee names
const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'James', 'Jessica', 'Robert', 'Amanda', 'William', 'Lisa', 'Richard', 'Michelle', 'Joseph', 'Ashley', 'Thomas', 'Melissa', 'Charles', 'Nicole', 'Daniel', 'Stephanie', 'Matthew', 'Jennifer', 'Anthony', 'Elizabeth', 'Mark', 'Laura', 'Donald', 'Kimberly'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young'];

// Generate 35 employees
export const employees = Array.from({ length: 35 }, (_, index) => {
  const id = index + 1;
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[index % lastNames.length];
  const name = `${firstName} ${lastName}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@younicorn.com`;
  const department = departments[index % departments.length];
  const role = id === 1 ? 'admin' : 'employee'; // First employee is admin
  
  return {
    id: `EMP${id.toString().padStart(3, '0')}`,
    name,
    email,
    password: 'password123', // Dummy password for all users
    role,
    department,
    profileImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0ea5e9&color=fff&size=128`,
    attendanceHistory: generateAttendanceHistory(id),
  };
});

// Helper function to get employee by ID or email
export const getEmployeeByCredential = (credential, password) => {
  return employees.find(
    emp => (emp.id === credential || emp.email === credential) && emp.password === password
  );
};

// Helper function to get employee by ID
export const getEmployeeById = (id) => {
  return employees.find(emp => emp.id === id);
};

// Get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Get current time in HH:MM:SS format
export const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().split(' ')[0];
};

// Check if check-in is late (after 9:30 AM)
export const isLateCheckIn = (checkInTime) => {
  const [hours, minutes] = checkInTime.split(':').map(Number);
  return hours > 9 || (hours === 9 && minutes >= 30);
};

