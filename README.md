# Younicorn Employee Attendance Management System

A comprehensive frontend-focused Employee Attendance Management System built with React + Vite and Tailwind CSS.

## Features

### 🔐 Authentication
- **Employee Login**: Employees can log in using their Employee ID or Email
- **Admin Login**: Admins have separate login access
- **Session Management**: Persistent sessions using LocalStorage
- **Secure Logout**: Proper session cleanup on logout

### 👤 Employee Dashboard
- **Real-time Clock**: Live updating date and time display
- **Check In/Check Out**: Simple one-click attendance tracking
- **Attendance Status**: Visual status indicators (In Office, Out of Office, Late, Absent, Present)
- **Today's Summary**: Quick overview of today's attendance
- **Late Detection**: Automatic detection if check-in is after 9:30 AM
- **Working Hours Calculation**: Automatic calculation of total working hours

### 👨‍💼 Admin Dashboard
- **Statistics Overview**: Real-time statistics cards showing:
  - Total Employees
  - Present Today
  - Absent Today
  - Currently In Office
- **Attendance Table**: Comprehensive table view of all attendance records
- **Advanced Filtering**: Filter by:
  - Date
  - Employee
  - Status (Present, Late, Absent, In Office, Out of Office)
- **Today's Highlight**: Current day records are highlighted
- **Employee Details**: View employee profiles with avatars

### 📊 Data Management
- **LocalStorage Persistence**: All attendance data is stored locally
- **Dummy Data**: Pre-populated with 35+ employees and 30 days of attendance history
- **Real-time Updates**: Instant updates when attendance is recorded

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - Programming language
- **LocalStorage** - Data persistence

## Project Structure

```
EmployeeAttedence/
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Login component
│   │   ├── EmployeeDashboard.jsx  # Employee dashboard
│   │   └── AdminDashboard.jsx     # Admin dashboard
│   ├── data/
│   │   └── dummyData.js           # Dummy employee data
│   ├── utils/
│   │   └── localStorage.js        # LocalStorage utilities
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles with Tailwind
├── public/                        # Static assets
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
└── vite.config.js                # Vite configuration
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Demo Credentials

### Admin Login
- **Employee ID**: `EMP001`
- **Email**: `john.smith@younicorn.com`
- **Password**: `password123`

### Employee Login
- **Employee ID**: `EMP002` (or any EMP002-EMP035)
- **Email**: `jane.johnson@younicorn.com` (or corresponding email)
- **Password**: `password123`

**Note**: All users have the same default password: `password123`

## Usage Guide

### For Employees

1. **Login**: Use your Employee ID or Email with password
2. **Check In**: Click "Check In" button when you arrive at the office
3. **Check Out**: Click "Check Out" button when you leave
4. **View Status**: Your current status is displayed at the top
5. **View Summary**: Check today's attendance summary at the bottom

### For Admins

1. **Login**: Use Admin credentials (EMP001)
2. **View Statistics**: Check the overview cards at the top
3. **Filter Records**: Use the filter panel to find specific records
4. **View Table**: Browse all attendance records in the table
5. **Today's Records**: Today's records are highlighted in blue

## Attendance Rules

- **Late**: Check-in after 9:30 AM is marked as "Late"
- **Present**: Check-in before 9:30 AM and checked out is marked as "Present"
- **Absent**: No check-in for the day is marked as "Absent"
- **In Office**: Checked in but not checked out yet
- **Out of Office**: Checked out for the day

## Status Colors

- 🟢 **Green** - Present
- 🟡 **Yellow** - Late
- 🔴 **Red** - Absent
- 🔵 **Blue** - In Office
- ⚪ **Gray** - Out of Office

## Features Highlights

✅ Professional corporate UI design
✅ Responsive layout (desktop + mobile)
✅ Real-time clock updates
✅ Session persistence
✅ Clean code structure
✅ Reusable components
✅ Meaningful comments
✅ Status badges with color coding
✅ Dashboard cards
✅ Clean typography

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This is a **frontend-only** application
- All data is stored in **LocalStorage** (browser storage)
- Data persists across browser sessions
- No backend server required
- Perfect for demos and prototypes

## License

This project is created for demonstration purposes.

---

**Built with ❤️ for Younicorn**
