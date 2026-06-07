// data.js — mock database for the ERP system
// replaces MySQL; everything lives here as JS arrays

const mockUsers = [
  { id: 1, username: 'admin',    password: 'password', role: 'admin' },
  { id: 2, username: 'S2024001', password: 'password', role: 'student', studentId: 'S2024001' },
  { id: 3, username: 'S2024002', password: 'password', role: 'student', studentId: 'S2024002' },
];

const mockStudents = [
  { id: 1, user_id: 2, student_id: 'S2024001', full_name: 'Aarav Sharma',  email: 'aarav@college.edu',  phone: '9876543210', dob: '2002-04-15', gender: 'Male',   department: 'Computer Science', semester: 6, year: 2024, address: '12 MG Road, Lucknow', status: 'Active' },
  { id: 2, user_id: 3, student_id: 'S2024002', full_name: 'Priya Verma',   email: 'priya@college.edu',  phone: '9876543211', dob: '2003-07-22', gender: 'Female', department: 'Electronics',       semester: 4, year: 2024, address: '45 Civil Lines, Kanpur', status: 'Active' },
  { id: 3, user_id: 4, student_id: 'S2024003', full_name: 'Rohan Gupta',   email: 'rohan@college.edu',  phone: '9876543212', dob: '2002-11-30', gender: 'Male',   department: 'Mechanical',        semester: 6, year: 2024, address: '7 Hazratganj, Lucknow', status: 'Active' },
  { id: 4, user_id: 5, student_id: 'S2024004', full_name: 'Sneha Mishra',  email: 'sneha@college.edu',  phone: '9876543213', dob: '2003-01-10', gender: 'Female', department: 'Computer Science', semester: 4, year: 2024, address: '22 Gomti Nagar, Lucknow', status: 'Active' },
  { id: 5, user_id: 6, student_id: 'S2024005', full_name: 'Karan Singh',   email: 'karan@college.edu',  phone: '9876543214', dob: '2001-09-05', gender: 'Male',   department: 'Civil',             semester: 8, year: 2024, address: '55 Aliganj, Lucknow', status: 'Inactive' },
];

const mockCourses = [
  { id: 1, course_code: 'CS301', course_name: 'Data Structures',       department: 'Computer Science', credits: 4, semester: 6, instructor: 'Dr. Arora',    status: 'Active' },
  { id: 2, course_code: 'CS302', course_name: 'Operating Systems',     department: 'Computer Science', credits: 3, semester: 6, instructor: 'Prof. Kumar',  status: 'Active' },
  { id: 3, course_code: 'EC201', course_name: 'Digital Electronics',   department: 'Electronics',       credits: 4, semester: 4, instructor: 'Dr. Saxena',   status: 'Active' },
  { id: 4, course_code: 'ME301', course_name: 'Thermodynamics',        department: 'Mechanical',        credits: 4, semester: 6, instructor: 'Prof. Trivedi', status: 'Active' },
  { id: 5, course_code: 'CS201', course_name: 'Database Management',   department: 'Computer Science', credits: 3, semester: 4, instructor: 'Dr. Joshi',    status: 'Active' },
];

const mockEnrollments = [
  { id: 1, student_id: 1, course_id: 1, enrolled_date: '2024-01-10' },
  { id: 2, student_id: 1, course_id: 2, enrolled_date: '2024-01-10' },
  { id: 3, student_id: 2, course_id: 3, enrolled_date: '2024-01-11' },
  { id: 4, student_id: 3, course_id: 4, enrolled_date: '2024-01-12' },
  { id: 5, student_id: 4, course_id: 5, enrolled_date: '2024-01-12' },
  { id: 6, student_id: 1, course_id: 5, enrolled_date: '2024-01-15' },
];

const mockAttendance = [
  { id:1,  student_id:1, course_id:1, date:'2024-03-01', status:'Present', remarks:'' },
  { id:2,  student_id:1, course_id:1, date:'2024-03-03', status:'Present', remarks:'' },
  { id:3,  student_id:1, course_id:1, date:'2024-03-05', status:'Absent',  remarks:'Sick' },
  { id:4,  student_id:1, course_id:2, date:'2024-03-01', status:'Present', remarks:'' },
  { id:5,  student_id:1, course_id:2, date:'2024-03-04', status:'Late',    remarks:'Bus delay' },
  { id:6,  student_id:2, course_id:3, date:'2024-03-01', status:'Present', remarks:'' },
  { id:7,  student_id:2, course_id:3, date:'2024-03-03', status:'Absent',  remarks:'' },
  { id:8,  student_id:3, course_id:4, date:'2024-03-01', status:'Present', remarks:'' },
  { id:9,  student_id:1, course_id:1, date:'2024-03-07', status:'Present', remarks:'' },
  { id:10, student_id:1, course_id:2, date:'2024-03-06', status:'Present', remarks:'' },
];

const mockMarks = [
  { id:1, student_id:1, course_id:1, exam_type:'Midterm',  marks_obtained:78, total_marks:100, grade:'B', exam_date:'2024-02-20', remarks:'' },
  { id:2, student_id:1, course_id:1, exam_type:'Internal', marks_obtained:45, total_marks:50,  grade:'A', exam_date:'2024-01-25', remarks:'' },
  { id:3, student_id:1, course_id:2, exam_type:'Midterm',  marks_obtained:85, total_marks:100, grade:'A', exam_date:'2024-02-22', remarks:'' },
  { id:4, student_id:2, course_id:3, exam_type:'Midterm',  marks_obtained:60, total_marks:100, grade:'C', exam_date:'2024-02-21', remarks:'' },
  { id:5, student_id:3, course_id:4, exam_type:'Internal', marks_obtained:38, total_marks:50,  grade:'B', exam_date:'2024-01-30', remarks:'Good' },
  { id:6, student_id:1, course_id:5, exam_type:'Internal', marks_obtained:40, total_marks:50,  grade:'A', exam_date:'2024-01-28', remarks:'' },
];

const mockFees = [
  { id:1, student_id:1, fee_type:'Tuition Fee', amount:45000, due_date:'2024-02-28', paid_date:'2024-02-20', payment_method:'UPI',  transaction_id:'TXN001', status:'Paid',    remarks:'' },
  { id:2, student_id:1, fee_type:'Hostel Fee',  amount:12000, due_date:'2024-03-15', paid_date:null,          payment_method:'',     transaction_id:'',       status:'Pending', remarks:'' },
  { id:3, student_id:2, fee_type:'Tuition Fee', amount:45000, due_date:'2024-01-31', paid_date:null,          payment_method:'',     transaction_id:'',       status:'Overdue', remarks:'' },
  { id:4, student_id:3, fee_type:'Tuition Fee', amount:40000, due_date:'2024-02-28', paid_date:'2024-02-25', payment_method:'Cash', transaction_id:'',       status:'Paid',    remarks:'' },
  { id:5, student_id:4, fee_type:'Exam Fee',    amount:2000,  due_date:'2024-03-01', paid_date:null,          payment_method:'',     transaction_id:'',       status:'Pending', remarks:'' },
];

const mockAssignments = [
  { id:1, course_id:1, title:'Implement AVL Tree',       description:'Write a program to implement AVL tree with all rotations.',  due_date:'2024-03-20', total_marks:20, status:'Active' },
  { id:2, course_id:2, title:'Process Scheduling Report',description:'Compare FCFS and Round Robin scheduling algorithms.',        due_date:'2024-03-25', total_marks:15, status:'Active' },
  { id:3, course_id:3, title:'Logic Gate Design',         description:'Design and simulate a 4-bit adder using logic gates.',       due_date:'2024-03-18', total_marks:25, status:'Active' },
  { id:4, course_id:5, title:'ER Diagram Assignment',     description:'Create an ER diagram for a library management system.',     due_date:'2024-02-28', total_marks:20, status:'Active' },
];

const mockSubmissions = [
  { id:1, assignment_id:4, student_id:1, submission_date:'2024-02-26', status:'Graded', marks_obtained:18, feedback:'Good work on normalization.' },
];

// ── helper to get current logged-in user ──────────────────
function getCurrentUser() {
  const raw = localStorage.getItem('erp_user');
  return raw ? JSON.parse(raw) : null;
}

function getCurrentStudent() {
  const user = getCurrentUser();
  if (!user || user.role !== 'student') return null;
  return mockStudents.find(s => s.student_id === user.studentId) || null;
}

function requireAuth(role) {
  const user = getCurrentUser();
  if (!user) { window.location.href = '../index.html'; return false; }
  if (role === 'admin'   && user.role !== 'admin')   { window.location.href = '../student/dashboard.html'; return false; }
  if (role === 'student' && user.role !== 'student') { window.location.href = '../admin/dashboard.html';   return false; }
  return true;
}

function logout() {
  localStorage.removeItem('erp_user');
  window.location.href = '../index.html';
}

// grade calculator
function calcGrade(obtained, total) {
  const pct = total > 0 ? (obtained / total) * 100 : 0;
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B';
  if (pct >= 60) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
}

function gradeColor(grade) {
  if (grade === 'A+' || grade === 'A') return 'success';
  if (grade === 'F') return 'danger';
  if (grade === 'B') return 'primary';
  return 'warning';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}
