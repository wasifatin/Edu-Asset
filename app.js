/**
 * EduAsset — Web Prototype Application Logic
 * Implements full state, conflict detection, marks boundary validation,
 * role permissions, and interactive workflows in pure JavaScript.
 */

// ==========================================================================
// 1. Initial State & In-Memory Database
// ==========================================================================

function createSampleDataset() {
  return {
    users: [
      { id: 'ADMIN001', name: 'Mr. Md. Ashraful Islam Talukder', email: 'ashrafulislam.cse@diu.edu.bd', role: 'ADMIN', designation: 'Examination Controller', active: true, created: '2026-11-10' },
      { id: 'COORD001', name: 'Dewan Mamun Raza', email: 'dewan.cse@diu.edu.bd', role: 'COORDINATOR', designation: 'Department Coordinator (CSE)', active: true, created: '2026-11-10' },
      { id: 'TCH001', name: 'Pranto Protim Choudhury', email: 'prantoprotimchoudhury.cse@diu.edu.bd', role: 'TEACHER', designation: 'Faculty / Lecturer (CSE)', active: true, created: '2026-11-10' },
      { id: 'TCH002', name: 'Prof. Tanvir Ahmed', email: 'tanvir.eee@diu.edu.bd', role: 'TEACHER', designation: 'Assistant Professor (EEE)', active: true, created: '2026-11-10' },
      { id: '252-15-869', name: 'Fatin Sharhad', email: '252-15-869@diu.edu.bd', role: 'STUDENT', designation: 'B.Sc. in CSE (Sem 5)', active: true, created: '2026-11-10' }
    ],

    students: [
      ['252-15-035', 'Md. Abu Sayem'],
      ['252-15-070', 'Tasneem Binte Aziz'],
      ['252-15-170', 'Maliha Mahfiz'],
      ['252-15-201', 'MST. Arifa Rhaman'],
      ['252-15-223', 'Nusrat Jahan Rimi'],
      ['252-15-268', 'Al Afrina Islam Moutusi'],
      ['252-15-273', 'Prionti Das'],
      ['252-15-293', 'Muskan Meheg Oyishi'],
      ['252-15-331', 'Rabeya Jahan Ahona'],
      ['252-15-433', 'Israt Jahan Lamiya'],
      ['252-15-471', 'Mst. Mitanur Rahman Ani'],
      ['252-15-475', 'Karimonnessa'],
      ['252-15-489', 'Md. Tanvir Hossain'],
      ['252-15-503', 'Abiha Rahman'],
      ['252-15-532', 'Mst. Jarin Tasnim Abonti'],
      ['252-15-533', 'Rubaiya Akter Srabony'],
      ['252-15-594', 'Tamim Ahmed'],
      ['252-15-595', 'Ferdousi Mahmud Moon'],
      ['252-15-599', 'Subhana Rahman'],
      ['252-15-610', 'Tahsina Rahman Esha'],
      ['252-15-620', 'Naim Hassan'],
      ['252-15-625', 'Farhan Tasneem'],
      ['252-15-635', 'Md. Shakur Uddin'],
      ['252-15-636', 'Tajkia Haque Nodia'],
      ['252-15-730', 'Tajkiatul Islam Tisha'],
      ['252-15-732', 'Anindya Biswas'],
      ['252-15-764', 'Ahmed Jubaer'],
      ['252-15-835', 'Chelsi Nath Prapti'],
      ['252-15-852', 'Khawaja Andalib Mahtadi'],
      ['252-15-856', 'Jahidul Islam Sium'],
      ['252-15-859', 'Al Nahian'],
      ['252-15-866', 'S M Naimur Rahman'],
      ['252-15-869', 'Fatin Sharhad'],
      ['252-15-870', 'Zarin Tasnim'],
      ['252-15-871', 'Sadman Anwar'],
      ['252-15-879', 'Esrat Jahan Jannat'],
      ['252-15-880', 'Abu Sadid'],
      ['252-15-882', 'Fariha Islam'],
      ['252-15-884', 'Sabbir Hosen Joy'],
      ['252-15-885', 'Israt Faruq Oishee'],
      ['252-15-888', 'Nazmus Shakib'],
      ['252-15-889', 'Monira Akter Payel'],
      ['252-15-892', 'Md. Bayazid Hossain'],
      ['252-15-894', 'Koushik Biswas'],
      ['252-15-896', 'Jayed Bin Kamal'],
      ['252-15-906', 'Md. Sadman Shabab Sium'],
      ['252-15-911', 'Mirza Zihad'],
      ['252-15-916', 'Md. Touhidur Rahman Touhid'],
      ['252-15-970', 'Rabiya Akter Shahmina'],
      ['252-15-973', 'MD. Abdullah Al Mamun']
    ].map(([id, name], idx) => ({
      id,
      name,
      email: `${id}@diu.edu.bd`,
      department: 'CSE',
      program: 'B.Sc. in CSE',
      semester: 5,
      contact: id === '252-15-869' ? '+8801711223344' : `+880171100${String(idx + 1).padStart(4, '0')}`,
      active: true
    })),

    departments: [
      { id: 'CSE', name: 'Computer Science and Engineering', head: 'Dr. Sheak Rashed Haider', programs: 'B.Sc. in CSE, M.Sc. in CSE', coursesCount: 4 },
      { id: 'SWE', name: 'Software Engineering', head: 'Dr. Imran Mahmud', programs: 'B.Sc. in SWE', coursesCount: 1 },
      { id: 'EEE', name: 'Electrical and Electronic Engineering', head: 'Dr. Md. Shahid Ullah', programs: 'B.Sc. in EEE', coursesCount: 1 }
    ],

    courses: [
      { code: 'CSE221', name: 'Object Oriented Programming', dept: 'CSE', credits: 3.0, type: 'THEORY', semester: 5, teacher: 'Pranto Protim Choudhury', enrolledCount: 50 },
      { code: 'CSE222', name: 'Object Oriented Programming Lab', dept: 'CSE', credits: 1.5, type: 'LAB', semester: 5, teacher: 'Pranto Protim Choudhury', enrolledCount: 50 },
      { code: 'CSE223', name: 'Database Management Systems', dept: 'CSE', credits: 3.0, type: 'THEORY', semester: 5, teacher: 'Pranto Protim Choudhury', enrolledCount: 50 },
      { code: 'CSE224', name: 'Database Management Systems Lab', dept: 'CSE', credits: 1.5, type: 'LAB', semester: 5, teacher: 'Pranto Protim Choudhury', enrolledCount: 50 },
      { code: 'SWE211', name: 'Software Requirements and Modeling', dept: 'SWE', credits: 3.0, type: 'THEORY', semester: 4, teacher: 'Dewan Mamun Raza', enrolledCount: 0 },
      { code: 'EEE201', name: 'Digital Logic & Electronic Circuits', dept: 'EEE', credits: 3.0, type: 'THEORY', semester: 6, teacher: 'Prof. Tanvir Ahmed', enrolledCount: 0 }
    ],

    rooms: [
      { id: 'KT-320', building: 'Kobi Sufia Kamal Bhaban', capacity: 40, available: true, facilities: 'Projector, Air Conditioned, CCTV Surveillance' },
      { id: 'KT-321', building: 'Kobi Sufia Kamal Bhaban', capacity: 35, available: true, facilities: 'Air Conditioned, CCTV Surveillance' },
      { id: 'AB-402', building: 'Academic Building 4', capacity: 60, available: true, facilities: 'Projector, Smart Board, CCTV Surveillance' },
      { id: 'AB-105-LAB', building: 'Academic Building 1 (CS Lab)', capacity: 30, available: true, facilities: '30 Workstations, Projector, AC' }
    ],

    exams: [
      { id: 'EX-2026-001', course: 'CSE221', type: 'MIDTERM', semester: 5, date: '2026-12-14', startTime: '10:00', endTime: '12:00', room: 'KT-320', invigilator: 'Pranto Protim Choudhury (TCH001)', status: 'SCHEDULED' },
      { id: 'EX-2026-002', course: 'CSE222', type: 'FINAL', semester: 5, date: '2026-12-16', startTime: '14:00', endTime: '16:30', room: 'AB-105-LAB', invigilator: 'Pranto Protim Choudhury (TCH001)', status: 'SCHEDULED' },
      { id: 'EX-2026-003', course: 'CSE223', type: 'FINAL', semester: 5, date: '2026-12-18', startTime: '09:30', endTime: '12:00', room: 'KT-321', invigilator: 'Pranto Protim Choudhury (TCH001)', status: 'SCHEDULED' },
      { id: 'EX-2026-004', course: 'SWE211', type: 'MIDTERM', semester: 4, date: '2026-12-20', startTime: '10:00', endTime: '12:00', room: 'AB-402', invigilator: 'Dewan Mamun Raza (COORD001)', status: 'SCHEDULED' },
      { id: 'EX-2026-005', course: 'EEE201', type: 'FINAL', semester: 6, date: '2026-12-22', startTime: '14:00', endTime: '17:00', room: 'KT-320', invigilator: 'Prof. Tanvir Ahmed (TCH002)', status: 'SCHEDULED' }
    ],

    seats: [
      { seatId: 'SA-001', examId: 'EX-2026-001', room: 'KT-320', studentId: '252-15-869', seatNum: 1 },
      { seatId: 'SA-002', examId: 'EX-2026-001', room: 'KT-320', studentId: '252-15-035', seatNum: 2 },
      { seatId: 'SA-003', examId: 'EX-2026-001', room: 'KT-320', studentId: '252-15-070', seatNum: 3 },
      { seatId: 'SA-004', examId: 'EX-2026-001', room: 'KT-320', studentId: '252-15-170', seatNum: 4 },
      { seatId: 'SA-005', examId: 'EX-2026-002', room: 'AB-105-LAB', studentId: '252-15-869', seatNum: 1 },
      { seatId: 'SA-006', examId: 'EX-2026-002', room: 'AB-105-LAB', studentId: '252-15-035', seatNum: 2 },
      { seatId: 'SA-007', examId: 'EX-2026-002', room: 'AB-105-LAB', studentId: '252-15-070', seatNum: 3 },
      { seatId: 'SA-008', examId: 'EX-2026-003', room: 'KT-321', studentId: '252-15-201', seatNum: 1 },
      { seatId: 'SA-009', examId: 'EX-2026-003', room: 'KT-321', studentId: '252-15-223', seatNum: 2 }
    ],

    attendance: [
      { id: 'ATT-001', examId: 'EX-2026-001', studentId: '252-15-869', status: 'PRESENT', time: '09:48 AM', remarks: 'Seat 1 Verified' },
      { id: 'ATT-002', examId: 'EX-2026-001', studentId: '252-15-035', status: 'PRESENT', time: '09:52 AM', remarks: 'Seat 2 Verified' },
      { id: 'ATT-003', examId: 'EX-2026-001', studentId: '252-15-070', status: 'LATE', time: '10:12 AM', remarks: 'Admitted 12m after bell' },
      { id: 'ATT-004', examId: 'EX-2026-003', studentId: '252-15-201', status: 'PRESENT', time: '09:20 AM', remarks: 'Hall Verified' },
      { id: 'ATT-005', examId: 'EX-2026-003', studentId: '252-15-223', status: 'PRESENT', time: '09:22 AM', remarks: 'Hall Verified' },
      { id: 'ATT-006', examId: 'EX-2026-001', studentId: '252-15-170', status: 'ABSENT', time: '—', remarks: 'Reported absent' }
    ],

    marks: [
      { course: 'CSE221', studentId: '252-15-869', type: 'THEORY', att: 6.5, asg: 4.5, q1: 13, q2: 14, q3: 12, quizAvg: 13.0, pres: 7.5, mid: 22.5, fin: 34.0, labRep: 0, labPerf: 0, total: 88.0, grade: 'A+' },
      { course: 'CSE222', studentId: '252-15-869', type: 'LAB', att: 9.0, asg: 0, q1: null, q2: null, q3: null, quizAvg: 0, pres: 0, mid: 0, fin: 33.0, labRep: 22.0, labPerf: 21.0, total: 85.0, grade: 'A+' },
      { course: 'CSE223', studentId: '252-15-869', type: 'THEORY', att: 6.0, asg: 4.0, q1: 11, q2: 12, q3: 13, quizAvg: 12.0, pres: 6.5, mid: 19.5, fin: 29.0, labRep: 0, labPerf: 0, total: 77.0, grade: 'A' },
      { course: 'CSE221', studentId: '252-15-035', type: 'THEORY', att: 6.0, asg: 4.0, q1: 12, q2: 11, q3: 10, quizAvg: 11.0, pres: 6.5, mid: 18.5, fin: 28.0, labRep: 0, labPerf: 0, total: 74.0, grade: 'A-' },
      { course: 'CSE222', studentId: '252-15-035', type: 'LAB', att: 8.5, asg: 0, q1: null, q2: null, q3: null, quizAvg: 0, pres: 0, mid: 0, fin: 30.5, labRep: 19.5, labPerf: 18.5, total: 77.0, grade: 'A' },
      { course: 'CSE221', studentId: '252-15-070', type: 'THEORY', att: 5.5, asg: 3.5, q1: 10, q2: 9, q3: 11, quizAvg: 10.0, pres: 5.5, mid: 16.0, fin: 26.5, labRep: 0, labPerf: 0, total: 67.0, grade: 'B+' },
      { course: 'CSE224', studentId: '252-15-070', type: 'LAB', att: 8.0, asg: 0, q1: null, q2: null, q3: null, quizAvg: 0, pres: 0, mid: 0, fin: 24.5, labRep: 16.0, labPerf: 15.5, total: 64.0, grade: 'B' },
      { course: 'CSE223', studentId: '252-15-201', type: 'THEORY', att: 6.5, asg: 4.5, q1: 12, q2: 13, q3: 11, quizAvg: 12.0, pres: 7.0, mid: 20.0, fin: 31.0, labRep: 0, labPerf: 0, total: 81.0, grade: 'A+' },
      { course: 'CSE223', studentId: '252-15-223', type: 'THEORY', att: 5.5, asg: 4.0, q1: 10, q2: 11, q3: 9, quizAvg: 10.0, pres: 6.0, mid: 17.5, fin: 29.0, labRep: 0, labPerf: 0, total: 72.0, grade: 'A-' },
      { course: 'CSE221', studentId: '252-15-170', type: 'THEORY', att: 3.0, asg: 2.0, q1: 5, q2: 4, q3: 6, quizAvg: 5.0, pres: 3.0, mid: 9.0, fin: 12.0, labRep: 0, labPerf: 0, total: 34.0, grade: 'F' }
    ],

    results: [
      { resultId: 'RES-2026-001', studentId: '252-15-869', semester: 5, gpa: 3.90, cgpa: 3.90, published: true },
      { resultId: 'RES-2026-002', studentId: '252-15-035', semester: 5, gpa: 3.58, cgpa: 3.58, published: true },
      { resultId: 'RES-2026-003', studentId: '252-15-070', semester: 5, gpa: 3.17, cgpa: 3.17, published: false },
      { resultId: 'RES-2026-004', studentId: '252-15-201', semester: 5, gpa: 4.00, cgpa: 4.00, published: true },
      { resultId: 'RES-2026-005', studentId: '252-15-223', semester: 5, gpa: 3.50, cgpa: 3.50, published: true },
      { resultId: 'RES-2026-006', studentId: '252-15-170', semester: 5, gpa: 0.00, cgpa: 0.00, published: false }
    ],

    applications: [
      { id: 'APP-2026-001', studentId: '252-15-869', type: 'RECHECK', course: 'CSE223', desc: 'Requesting script verification for CSE223 Midterm Q3 marking.', status: 'APPROVED', date: '2026-11-28', comments: 'Verified by Controller — +2 marks added' },
      { id: 'APP-2026-002', studentId: '252-15-035', type: 'MISSING_MARKS', course: 'CSE222', desc: 'Lab Report 4 evaluation marks were missing on initial draft sheet.', status: 'UNDER_REVIEW', date: '2026-11-30', comments: 'Forwarded to Pranto Protim Choudhury' },
      { id: 'APP-2026-003', studentId: '252-15-070', type: 'RECHECK', course: 'CSE221', desc: 'Requesting review of Quiz 2 average calculation.', status: 'PENDING', date: '2026-12-01', comments: 'Awaiting review by Examination Committee' },
      { id: 'APP-2026-004', studentId: '252-15-170', type: 'RETAKE', course: 'CSE221', desc: 'Applying for supplementary retake assessment due to documented medical absence.', status: 'PENDING', date: '2026-12-02', comments: 'Medical certificate attached; pending approval' }
    ],

    history: [
      { id: 'AUD-1010', time: '12/02/2026 04:30 PM', category: 'GRIEVANCE', desc: 'Application APP-2026-004 (RETAKE for CSE221) submitted by Maliha Mahfiz (252-15-170)', initiator: 'STUDENT (Maliha Mahfiz)', details: '' },
      { id: 'AUD-1009', time: '12/02/2026 02:15 PM', category: 'RESULTS', desc: 'Officially published Semester 5 results batch for verified examinees (252-15-869, 252-15-035)', initiator: 'ADMIN (Mr. Md. Ashraful Islam Talukder)', details: '' },
      { id: 'AUD-1008', time: '12/01/2026 11:40 AM', category: 'ASSESSMENT', desc: 'Recorded THEORY & LAB evaluation scores across CSE221, CSE222, CSE223, CSE224', initiator: 'TEACHER (Pranto Protim Choudhury)', details: '' },
      { id: 'AUD-1007', time: '11/30/2026 03:20 PM', category: 'GRIEVANCE', desc: 'Application APP-2026-001 (CSE223 RECHECK) approved with +2 mark adjustment', initiator: 'ADMIN (Mr. Md. Ashraful Islam Talukder)', details: '' },
      { id: 'AUD-1006', time: '11/29/2026 10:15 AM', category: 'ATTENDANCE', desc: 'Verified hall attendance roll-call for EX-2026-001 (KT-320): 2 Present, 1 Late, 1 Absent', initiator: 'TEACHER (Pranto Protim Choudhury)', details: '' },
      { id: 'AUD-1005', time: '11/28/2026 04:05 PM', category: 'SCHEDULING', desc: 'Scheduled 5 conflict-free examination slots (EX-2026-001 through EX-2026-005)', initiator: 'COORDINATOR (Dewan Mamun Raza)', details: '' },
      { id: 'AUD-1004', time: '11/27/2026 01:10 PM', category: 'FACILITY', desc: 'Registered 4 examination venues (KT-320, KT-321, AB-402, AB-105-LAB) and seat maps', initiator: 'COORDINATOR (Dewan Mamun Raza)', details: '' },
      { id: 'AUD-1003', time: '11/26/2026 11:00 AM', category: 'CURRICULUM', desc: 'Configured 6 curriculum courses supporting Theory (100) & Lab (1.5 cr) distributions', initiator: 'COORDINATOR (Dewan Mamun Raza)', details: '' },
      { id: 'AUD-1002', time: '11/25/2026 09:45 AM', category: 'STUDENT', desc: 'Enrolled 50 CSE student examinees (252-15-035 through 252-15-973) in Semester 5', initiator: 'ADMIN (Mr. Md. Ashraful Islam Talukder)', details: '' },
      { id: 'AUD-1001', time: '11/24/2026 09:00 AM', category: 'DEPARTMENT', desc: 'Initialized academic departments: CSE, SWE, EEE with degree programs', initiator: 'ADMIN (Mr. Md. Ashraful Islam Talukder)', details: '' }
    ]
  };
}

const STORAGE_KEY = 'eduasset_app_state_v2';
const initialSample = createSampleDataset();

const State = {
  theme: 'light',
  isAuthenticated: false,
  currentRole: 'ADMIN', // 'ADMIN', 'COORDINATOR', 'TEACHER', 'STUDENT'
  activeScreen: 'overview',
  sidebarCollapsed: false,
  lastSavedAt: null,

  users: initialSample.users,
  students: initialSample.students,
  departments: initialSample.departments,
  courses: initialSample.courses,
  rooms: initialSample.rooms,
  exams: initialSample.exams,
  seats: initialSample.seats,
  attendance: initialSample.attendance,
  marks: initialSample.marks,
  results: initialSample.results,
  applications: initialSample.applications,
  history: initialSample.history
};

function readPersistedPayload() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return raw;
  } catch (e) {
    // Fallback below
  }
  try {
    if (typeof window !== 'undefined' && typeof window.name === 'string' && window.name.startsWith('__EDUASSET_STATE__:')) {
      return window.name.slice('__EDUASSET_STATE__:'.length);
    }
  } catch (e) {
    // Ignore
  }
  return null;
}

function writePersistedPayload(serialized) {
  let saved = false;
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    saved = true;
  } catch (e) {
    // Ignore and try window.name fallback
  }
  try {
    if (typeof window !== 'undefined') {
      window.name = '__EDUASSET_STATE__:' + serialized;
    }
  } catch (e) {
    // Ignore
  }
  return saved;
}

function saveState() {
  try {
    State.lastSavedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const snapshot = {
      version: 1,
      isAuthenticated: Boolean(State.isAuthenticated),
      currentRole: State.currentRole,
      activeScreen: State.activeScreen,
      sidebarCollapsed: Boolean(State.sidebarCollapsed),
      lastSavedAt: State.lastSavedAt,
      users: State.users,
      students: State.students,
      departments: State.departments,
      courses: State.courses,
      rooms: State.rooms,
      exams: State.exams,
      seats: State.seats,
      attendance: State.attendance,
      marks: State.marks,
      results: State.results,
      applications: State.applications,
      history: State.history
    };
    writePersistedPayload(JSON.stringify(snapshot));
    updatePersistenceStatusLabel();
  } catch (err) {
    console.warn('Unable to save EduAsset state:', err);
  }
}

function loadState() {
  try {
    try { localStorage.removeItem('eduasset_app_state_v1'); } catch (e) {}
    const raw = readPersistedPayload();
    if (!raw) {
      saveState();
      return false;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      saveState();
      return false;
    }

    if (typeof parsed.isAuthenticated === 'boolean') State.isAuthenticated = parsed.isAuthenticated;
    if (typeof parsed.currentRole === 'string' && Auditors[parsed.currentRole]) State.currentRole = parsed.currentRole;
    if (typeof parsed.activeScreen === 'string' && parsed.activeScreen) State.activeScreen = parsed.activeScreen;
    if (typeof parsed.sidebarCollapsed === 'boolean') State.sidebarCollapsed = parsed.sidebarCollapsed;
    if (typeof parsed.lastSavedAt === 'string') State.lastSavedAt = parsed.lastSavedAt;

    const arrayKeys = ['users', 'students', 'departments', 'courses', 'rooms', 'exams', 'seats', 'attendance', 'marks', 'results', 'applications', 'history'];
    arrayKeys.forEach(key => {
      if (Array.isArray(parsed[key])) {
        State[key] = parsed[key];
      }
    });
    return true;
  } catch (err) {
    console.warn('Unable to parse saved EduAsset state; falling back to sample dataset:', err);
    saveState();
    return false;
  }
}

function updatePersistenceStatusLabel() {
  const el = document.getElementById('settings-autosave-label');
  if (el) {
    el.textContent = `Active (Auto-saved to browser storage) — Last saved: ${State.lastSavedAt || 'Just now'}`;
  }
}

function restoreUIFromState() {
  const sidebar = document.getElementById('main-sidebar');
  const toggleBtn = document.getElementById('btn-collapse-sidebar');
  if (sidebar) {
    sidebar.classList.toggle('collapsed', Boolean(State.sidebarCollapsed));
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('title', State.sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar');
  }

  const roleSelect = document.getElementById('role-select-box');
  if (roleSelect) {
    roleSelect.value = State.currentRole;
  }

  updateUserBadge();
  applyRoleNavigationVisibility({ skipRender: true });
  switchScreen(State.activeScreen || 'overview', { skipSave: true });
  updatePersistenceStatusLabel();
}

// ==========================================================================
// 2. Application Initialization, Glassmorphic Theme & Auth Engine
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initTheme();
  initIntroScreen();
  setupAuthPortal();
  setupRoleSwitcher();
  setupSidebarNavigation();
  restoreUIFromState();
  setupButtonRipples();
  refreshDatalists();
  updateAuditBadge();
  setupModals();
});

// Enforce Light Glassmorphic Theme Permanently
function initTheme() {
  document.documentElement.setAttribute('data-theme', 'light');
  localStorage.removeItem('eduasset_theme');
}

// ==========================================================================
// 2.1 Intro Splash Screen with Cinematic Fluid Transition (Logo Only)
// ==========================================================================

let introFinished = false;

function initIntroScreen() {
  const introEl = document.getElementById('intro-splash-screen');
  const authPortal = document.getElementById('auth-portal-screen');
  const appContainer = document.getElementById('app-container');

  // If already signed in during a previous session, skip splash/login immediately on refresh
  if (State.isAuthenticated) {
    introFinished = true;
    if (introEl) introEl.style.display = 'none';
    if (authPortal) {
      authPortal.classList.add('portal-hidden');
      authPortal.style.visibility = 'hidden';
    }
    if (appContainer) {
      appContainer.classList.add('app-active');
    }
    return;
  }

  if (!introEl) return;

  const duration = 1600; // 1.6s display
  const timer = setTimeout(transitionIntroToPortal, duration);

  // Click on intro screen skips immediately
  introEl.addEventListener('click', () => {
    clearTimeout(timer);
    transitionIntroToPortal();
  });

  function transitionIntroToPortal() {
    if (introFinished) return;
    introFinished = true;
    introEl.classList.add('intro-fade-out');
    setTimeout(() => {
      introEl.style.display = 'none';
      if (authPortal && !State.isAuthenticated) {
        authPortal.classList.remove('portal-hidden');
      }
    }, 600);
  }
}

// ==========================================================================
// 2.2 Sign In Portal & 4 Auditor Roleplay Interface
// ==========================================================================

const Auditors = {
  ADMIN: {
    email: 'ashrafulislam.cse@diu.edu.bd',
    pass: 'admin123',
    role: 'ADMIN',
    name: 'Mr. Md. Ashraful Islam Talukder',
    title: 'Examination Controller',
    desc: 'Admin Authority',
    avatar: 'AT'
  },
  COORDINATOR: {
    email: 'dewan.cse@diu.edu.bd',
    pass: 'coord123',
    role: 'COORDINATOR',
    name: 'Dewan Mamun Raza',
    title: 'Department Coordinator',
    desc: 'Curriculum & Schedules',
    avatar: 'DR'
  },
  TEACHER: {
    email: 'prantoprotimchoudhury.cse@diu.edu.bd',
    pass: 'teach123',
    role: 'TEACHER',
    name: 'Pranto Protim Choudhury',
    title: 'Faculty / Invigilator',
    desc: 'Marks & Duty Roster',
    avatar: 'PC'
  },
  STUDENT: {
    email: '252-15-869@diu.edu.bd',
    pass: 'student123',
    role: 'STUDENT',
    name: 'Fatin Sharhad',
    title: 'Student Examinee',
    desc: 'Results & Grievances',
    avatar: 'FS'
  }
};

function setupAuthPortal() {
  const roleDropdownSelect = document.getElementById('auth-role-custom-select');
  const roleSelectBtn = document.getElementById('auth-role-select-btn');
  const roleOptions = document.querySelectorAll('.select-option-item');
  const triggerCode = document.getElementById('trigger-role-code');
  const triggerTitle = document.getElementById('trigger-role-title');

  const emailInput = document.getElementById('email');
  const passInput = document.getElementById('password');
  const form = document.getElementById('eduasset-signin-form');
  const authPortal = document.getElementById('auth-portal-screen');
  const appContainer = document.getElementById('app-container');
  const signOutBtn = document.getElementById('btn-signout-portal');

  // Custom Auditor Role Dropdown Interaction (Matching Screenshot)
  if (roleSelectBtn && roleDropdownSelect) {
    roleSelectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = roleDropdownSelect.classList.toggle('open');
      roleSelectBtn.setAttribute('aria-expanded', isOpen);
    });

    roleOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        roleOptions.forEach(o => {
          o.classList.remove('selected');
          o.setAttribute('aria-selected', 'false');
        });
        opt.classList.add('selected');
        opt.setAttribute('aria-selected', 'true');

        const role = opt.getAttribute('data-role');
        const code = opt.getAttribute('data-code');
        const title = opt.getAttribute('data-title');
        const email = opt.getAttribute('data-email');
        const pass = opt.getAttribute('data-pass');
        const auditor = Auditors[role];

        if (triggerCode) triggerCode.textContent = code;
        if (triggerTitle) triggerTitle.textContent = title;
        if (emailInput) emailInput.value = email;
        if (passInput) passInput.value = pass;

        roleDropdownSelect.classList.remove('open');
        roleSelectBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!roleDropdownSelect.contains(e.target)) {
        roleDropdownSelect.classList.remove('open');
        roleSelectBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Sign In Form submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (emailInput?.value || '').trim().toLowerCase();
      const pass = passInput?.value || '';

      // Match auditor credentials or fallback to active selected item
      let matchedRole = Object.keys(Auditors).find(r => Auditors[r].email.toLowerCase() === email && Auditors[r].pass === pass);

      if (!matchedRole) {
        matchedRole = Object.keys(Auditors).find(r => Auditors[r].email.toLowerCase() === email);
      }

      if (!matchedRole) {
        const activeOpt = document.querySelector('.select-option-item.selected');
        matchedRole = activeOpt ? activeOpt.getAttribute('data-role') : 'ADMIN';
      }

      const auditor = Auditors[matchedRole];
      authenticateAuditor(auditor);
    });
  }

  // Social Single Sign-On (SSO) buttons
  ['google', 'apple', 'twitter'].forEach(network => {
    const btn = document.getElementById(`btn-social-${network}`);
    if (btn) {
      btn.addEventListener('click', () => {
        const activeOpt = document.querySelector('.select-option-item.selected');
        const role = activeOpt ? activeOpt.getAttribute('data-role') : 'ADMIN';
        const auditor = Auditors[role];
        showToast(`Signing in via ${network.toUpperCase()} Single Sign-On...`, 'toast-success');
        setTimeout(() => {
          authenticateAuditor(auditor);
        }, 350);
      });
    }
  });

  // Forgot Password Link
  const forgotLink = document.getElementById('auth-forgot-link');
  if (forgotLink) {
    forgotLink.addEventListener('click', () => {
      showToast('Password recovery reset token sent to your institutional email.', 'toast-info');
    });
  }

  // License Agreement Link
  const agreeLink = document.getElementById('auth-agreement-link');
  if (agreeLink) {
    agreeLink.addEventListener('click', () => {
      showToast('EduAsset University Examination & Assessment Management License v2.4 (Active)', 'toast-info');
    });
  }

  // Sign Out / Switch Auditor back to Portal
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      signOutToPortal();
    });
  }

  function authenticateAuditor(auditor) {
    State.isAuthenticated = true;
    State.currentRole = auditor.role;
    updateUserBadgeForAuditor(auditor);
    updateUserBadge();
    applyRoleNavigationVisibility();

    // Smooth transition from Sign-in Portal to Glass Dashboard
    if (authPortal) {
      authPortal.classList.add('portal-hidden');
      authPortal.style.visibility = 'hidden';
    }
    if (appContainer) appContainer.classList.add('app-active');

    // Sync role selector in topbar
    const roleSelect = document.getElementById('role-select-box');
    if (roleSelect) roleSelect.value = auditor.role;

    logAudit('AUTH', `Signed in as ${auditor.title} (${auditor.name})`);
    showToast(`Signed in as ${auditor.title} (${auditor.name})`, 'toast-success');
  }

  function signOutToPortal() {
    State.isAuthenticated = false;
    logAudit('AUTH', 'Locked session and returned to Auditor Sign-In Portal');
    if (appContainer) appContainer.classList.remove('app-active');
    if (authPortal) {
      authPortal.classList.remove('portal-hidden');
      authPortal.style.visibility = 'visible';
    }
    showToast('Session locked. Returned to Auditor Sign-In Portal.', 'toast-info');
  }
}

function updateUserBadgeForAuditor(auditor) {
  const nameEl = document.getElementById('current-user-name');
  const roleEl = document.getElementById('current-user-role');
  const avatarEl = document.querySelector('.user-avatar-circle');

  if (nameEl) nameEl.textContent = auditor.name;
  if (roleEl) roleEl.textContent = auditor.title;
  if (avatarEl) avatarEl.textContent = auditor.avatar;
}

// Fluid Easing & Dynamic Metric Counter
function animateCount(target, start, end, duration = 650, isFloat = false, suffix = '') {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;

  const startTime = performance.now();
  const diff = end - start;

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = start + diff * ease;

    el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = (isFloat ? end.toFixed(1) : end) + suffix;
    }
  }

  requestAnimationFrame(step);
}

// Micro-Interaction: Button Ripple Wave Effect
function setupButtonRipples() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, .btn-action, .btn-secondary, .btn-primary, .btn-toggle-sidebar, .tab-pill, .nav-item, .login-button, .social-button, .roleplay-tab');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    circle.classList.add('ripple-circle');

    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;

    const existing = btn.querySelector('.ripple-circle');
    if (existing) existing.remove();

    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
}

// Interactive Floating Chart Tooltip
function showChartTooltip(e, htmlContent) {
  const tip = document.getElementById('chart-floating-tooltip');
  if (!tip) return;
  tip.innerHTML = htmlContent;
  tip.style.left = `${e.clientX}px`;
  tip.style.top = `${e.clientY}px`;
  tip.style.opacity = '1';
  tip.style.transform = 'translate(-50%, -130%) scale(1)';
}

function hideChartTooltip() {
  const tip = document.getElementById('chart-floating-tooltip');
  if (!tip) return;
  tip.style.opacity = '0';
  tip.style.transform = 'translate(-50%, -120%) scale(0.95)';
}

// ==========================================================================
// 3. Role-Based Navigation & Permissions
// ==========================================================================

function setupRoleSwitcher() {
  const roleSelect = document.getElementById('role-select-box');
  const topbarDropdown = document.getElementById('topbar-role-dropdown');
  const topbarBtn = document.getElementById('topbar-role-btn');
  const topbarOpts = document.querySelectorAll('.topbar-role-opt');

  if (topbarBtn && topbarDropdown) {
    topbarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = topbarDropdown.classList.toggle('open');
      topbarBtn.setAttribute('aria-expanded', isOpen);
    });

    topbarOpts.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const role = opt.getAttribute('data-role');
        State.currentRole = role;
        if (roleSelect) roleSelect.value = role;

        topbarOpts.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');

        updateUserBadge();
        applyRoleNavigationVisibility();
        logAudit('AUTH', `Switched persona to ${getRoleDisplayName(State.currentRole)}`);
        topbarDropdown.classList.remove('open');
        topbarBtn.setAttribute('aria-expanded', 'false');
        showToast(`Switched persona to: ${getRoleDisplayName(State.currentRole)}`, 'toast-success');
      });
    });

    document.addEventListener('click', (e) => {
      if (!topbarDropdown.contains(e.target)) {
        topbarDropdown.classList.remove('open');
        topbarBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (roleSelect) {
    roleSelect.value = State.currentRole;
    roleSelect.addEventListener('change', (e) => {
      State.currentRole = e.target.value;
      updateUserBadge();
      applyRoleNavigationVisibility();
      logAudit('AUTH', `Switched persona to ${getRoleDisplayName(State.currentRole)}`);
      showToast(`Active Role changed to: ${getRoleDisplayName(State.currentRole)}`, 'toast-success');
    });
  }

  updateUserBadge();
  applyRoleNavigationVisibility();
}

function getRoleDisplayName(role) {
  switch (role) {
    case 'ADMIN': return 'Examination Controller';
    case 'COORDINATOR': return 'Department Coordinator';
    case 'TEACHER': return 'Teacher / Invigilator';
    case 'STUDENT': return 'Student Examinee';
    default: return role;
  }
}

function updateUserBadge() {
  const nameEl = document.getElementById('current-user-name');
  const roleEl = document.getElementById('current-user-role');
  const avatarEl = document.querySelector('.user-avatar-circle');
  const topbarLabel = document.getElementById('topbar-role-label');
  const topbarOpts = document.querySelectorAll('.topbar-role-opt');

  const roleMap = {
    ADMIN: { name: 'Mr. Md. Ashraful Islam Talukder', title: 'Examination Controller', avatar: 'AT', label: 'ADMIN · Controller' },
    COORDINATOR: { name: 'Dewan Mamun Raza', title: 'Department Coordinator', avatar: 'DR', label: 'COORD · Coordinator' },
    TEACHER: { name: 'Pranto Protim Choudhury', title: 'Faculty / Invigilator', avatar: 'PC', label: 'TEACH · Faculty' },
    STUDENT: { name: 'Fatin Sharhad', title: 'Student Examinee', avatar: 'FS', label: '252-15-869 · Student' }
  };

  const curr = roleMap[State.currentRole] || roleMap['ADMIN'];

  if (nameEl) nameEl.textContent = curr.name;
  if (roleEl) roleEl.textContent = curr.title;
  if (avatarEl) avatarEl.textContent = curr.avatar;
  if (topbarLabel) topbarLabel.innerHTML = `<strong>${curr.label.split('·')[0]}</strong>&middot;${curr.label.split('·')[1]}`;

  if (topbarOpts) {
    topbarOpts.forEach(opt => {
      opt.classList.toggle('selected', opt.getAttribute('data-role') === State.currentRole);
    });
  }
}

function applyRoleNavigationVisibility(opts = {}) {
  const role = State.currentRole;
  const items = document.querySelectorAll('.nav-item');

  items.forEach(item => {
    const rolesAllowed = item.getAttribute('data-roles');
    if (!rolesAllowed || rolesAllowed === 'all') {
      item.style.display = 'flex';
    } else {
      const allowedArr = rolesAllowed.split(',');
      if (allowedArr.includes(role)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    }
  });

  // If active screen is hidden for new role, fallback to overview
  const activeEl = document.querySelector(`.nav-item[data-screen="${State.activeScreen}"]`);
  if (activeEl && activeEl.style.display === 'none') {
    switchScreen('overview');
  } else if (!opts.skipRender) {
    renderActiveScreen();
  }
}

// ==========================================================================
// 4. Sidebar Navigation & Collapse
// ==========================================================================

function setupSidebarNavigation() {
  const toggleBtn = document.getElementById('btn-collapse-sidebar');
  const sidebar = document.getElementById('main-sidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      State.sidebarCollapsed = !State.sidebarCollapsed;
      sidebar.classList.toggle('collapsed', State.sidebarCollapsed);
      toggleBtn.setAttribute('title', State.sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar');
      saveState();
    });
  }

  const navLinks = document.querySelectorAll('.nav-item');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetScreen = link.getAttribute('data-screen');
      if (targetScreen) {
        switchScreen(targetScreen);
      }
    });
  });
}

function switchScreen(screenId, opts = {}) {
  State.activeScreen = screenId;
  if (!opts.skipSave) {
    saveState();
  }

  // Update nav item active states
  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-screen') === screenId);
  });

  // Update panels visibility and re-trigger fresh stagger animation
  document.querySelectorAll('.module-panel').forEach(panel => {
    const isActive = panel.id === `panel-${screenId}`;
    panel.classList.toggle('active-panel', isActive);
    if (isActive) {
      panel.style.animation = 'none';
      panel.offsetHeight; // trigger reflow
      panel.style.animation = '';
    }
  });

  // Update Topbar Title
  const titleEl = document.getElementById('screen-title-text');
  if (titleEl) {
    titleEl.textContent = getScreenTitle(screenId);
  }

  renderActiveScreen();
}

function getScreenTitle(id) {
  const map = {
    overview: 'Examination Dashboard Overview',
    students: 'Student Directory & Records',
    departments: 'Departments & Course Curriculum',
    examScheduling: 'Examination Timetable & Slots',
    rooms: 'Examination Rooms & Seating Plan',
    attendance: 'Examinee Attendance Roll-Call',
    invigilators: 'Faculty Invigilation Roster',
    marks: 'Continuous Assessment & Marks Registry',
    results: 'Semester Results & Transcripts',
    applications: 'Student Grievances & Rechecks',
    reports: 'Institutional Analytics & Reports',
    history: 'System Audit Log & Activity Trail',
    users: 'User Provisioning & Roles',
    settings: 'System Preferences & Data Backup'
  };
  return map[id] || 'Dashboard';
}

// ==========================================================================
// 4.5 Centralized Audit Logger & Live Badge Engine
// ==========================================================================

function logAudit(category, desc, details = '') {
  const now = new Date();
  const timeStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const currentUser = State.users.find(u => u.role === State.currentRole);
  const initiator = currentUser ? `${State.currentRole} (${currentUser.name})` : State.currentRole;

  State.history.unshift({
    id: 'AUD-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    time: timeStr,
    category: category,
    desc: desc,
    initiator: initiator,
    details: details
  });

  saveState();
  updateAuditBadge();
  if (State.activeScreen === 'history') {
    renderHistory();
  }
}

function updateAuditBadge() {
  const badge = document.getElementById('topbar-audit-badge');
  if (badge) {
    badge.textContent = State.history.length;
  }
}

// ==========================================================================
// 5. Screen Renderers & Delete Handlers
// ==========================================================================

function renderActiveScreen() {
  switch (State.activeScreen) {
    case 'overview': renderOverview(); break;
    case 'students': renderStudents(); break;
    case 'departments': renderDepartments(); break;
    case 'examScheduling': renderExams(); break;
    case 'rooms': renderRoomsAndSeating(); break;
    case 'attendance': renderAttendance(); break;
    case 'invigilators': renderInvigilators(); break;
    case 'marks': renderMarks(); break;
    case 'results': renderResults(); break;
    case 'applications': renderApplications(); break;
    case 'reports': renderReports(); break;
    case 'history': renderHistory(); break;
    case 'users': renderUsers(); break;
    case 'settings': renderSettings(); break;
  }
}

// --- 5.1 Overview ---
function renderOverview() {
  const tbodyExams = document.getElementById('overview-recent-exams-tbody');
  const tbodyApps = document.getElementById('overview-recent-apps-tbody');

  // KPI Numbers with Smooth Count-Up Physics
  animateCount('kpi-total-students', 0, State.students.length, 650);
  animateCount('kpi-total-exams', 0, State.exams.length, 650);
  animateCount('kpi-scheduled-exams', 0, State.exams.filter(e => e.status === 'SCHEDULED').length, 650);
  animateCount('kpi-published-results', 0, State.results.filter(r => r.published).length, 650);
  animateCount('kpi-pending-results', 0, State.results.filter(r => !r.published).length, 650);
  animateCount('kpi-pending-apps', 0, State.applications.filter(a => a.status === 'PENDING' || a.status === 'UNDER_REVIEW').length, 650);

  // Recent Exams Table with Micro-Pulse Badge
  if (tbodyExams) {
    if (State.exams.length === 0) {
      tbodyExams.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty-cell">
            <p>No examination sessions scheduled yet.</p>
            <small>Click "+ Schedule Exam" to add your first examination session.</small>
          </td>
        </tr>
      `;
    } else {
      tbodyExams.innerHTML = State.exams.slice(0, 4).map(e => `
        <tr>
          <td><strong>${e.id}</strong></td>
          <td>${e.course}</td>
          <td>${e.date}</td>
          <td>${e.startTime} - ${e.endTime}</td>
          <td><span class="badge badge-info">${e.room}</span></td>
          <td><span class="badge ${e.status === 'CANCELLED' ? 'badge-danger' : 'badge-success'}"><span class="pulse-dot"></span>${e.status}</span></td>
        </tr>
      `).join('');
    }
  }

  // Recent Applications
  if (tbodyApps) {
    if (State.applications.length === 0) {
      tbodyApps.innerHTML = `
        <tr>
          <td colspan="5" class="table-empty-cell">
            <p>No academic grievance applications pending.</p>
            <small>Lodged recheck, retake, or evaluation grievance tickets will appear here.</small>
          </td>
        </tr>
      `;
    } else {
      tbodyApps.innerHTML = State.applications.slice(0, 4).map(a => `
        <tr>
          <td><strong>${a.id}</strong></td>
          <td>${a.studentId}</td>
          <td><span class="badge badge-warning">${a.type}</span></td>
          <td>${a.course || 'N/A'}</td>
          <td><span class="badge ${a.status === 'APPROVED' ? 'badge-success' : (a.status === 'REJECTED' ? 'badge-danger' : 'badge-warning')}">${a.status === 'APPROVED' ? '<span class="pulse-dot"></span>' : ''}${a.status}</span></td>
        </tr>
      `).join('');
    }
  }
}

// --- 5.2 Students ---
function renderStudents() {
  const tbody = document.getElementById('students-table-tbody');
  const search = document.getElementById('student-search-input')?.value.toLowerCase() || '';
  const deptFilter = document.getElementById('student-dept-filter')?.value || 'ALL';

  let list = State.students.filter(s => {
    const matchSearch = s.id.toLowerCase().includes(search) || s.name.toLowerCase().includes(search) || s.email.toLowerCase().includes(search);
    const matchDept = deptFilter === 'ALL' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  if (tbody) {
    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9" class="table-empty-cell">
            <p>No student records found.</p>
            <small>Click "+ Add Student" above to input your own student entry.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = list.map(s => `
        <tr>
          <td><strong>${s.id}</strong></td>
          <td>${s.name}</td>
          <td>${s.email}</td>
          <td><span class="badge badge-info">${s.department}</span></td>
          <td>${s.program}</td>
          <td>Semester ${s.semester}</td>
          <td>${s.contact || '—'}</td>
          <td><span class="badge ${s.active ? 'badge-success' : 'badge-danger'}">${s.active ? 'ACTIVE' : 'INACTIVE'}</span></td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditStudentModal('${s.id}')" title="Update Student Record">Update</button>
              <button class="btn btn-secondary btn-sm" onclick="deactivateStudent('${s.id}')">Toggle</button>
              <button class="btn btn-danger btn-sm" onclick="deleteStudent('${s.id}')" title="Delete Student Record">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }
}

function deactivateStudent(id) {
  const s = State.students.find(x => x.id === id);
  if (s) {
    s.active = !s.active;
    logAudit('STUDENT', `Toggled student status: ${s.name} (${s.id}) to ${s.active ? 'ACTIVE' : 'INACTIVE'}`);
    renderStudents();
    showToast(`Student ${s.name} (${s.id}) status set to ${s.active ? 'ACTIVE' : 'INACTIVE'}`, 'toast-success');
  }
}

function deleteStudent(id) {
  const s = State.students.find(x => x.id === id);
  if (!s) return;
  if (!confirm(`Are you sure you want to delete student '${s.name}' (${id})? This will also remove associated marks and attendance records.`)) return;

  State.students = State.students.filter(x => x.id !== id);
  State.marks = State.marks.filter(x => x.studentId !== id);
  State.attendance = State.attendance.filter(x => x.studentId !== id);
  State.results = State.results.filter(x => x.studentId !== id);

  logAudit('STUDENT', `Deleted student record: ${s.name} (${id})`);
  refreshDatalists();
  renderStudents();
  renderOverview();
  renderAttendance();
  renderMarks();
  renderResults();
  renderReports();
  showToast(`Student ${s.name} (${id}) removed successfully.`, 'toast-warning');
}

// --- 5.3 Courses & Departments ---
function renderDepartments() {
  const courseTbody = document.getElementById('courses-table-tbody');
  const deptTbody = document.getElementById('dept-table-tbody');

  if (courseTbody) {
    if (State.courses.length === 0) {
      courseTbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No curriculum courses registered yet.</p>
            <small>Click "+ Add Course" above to input your course entries.</small>
          </td>
        </tr>
      `;
    } else {
      courseTbody.innerHTML = State.courses.map(c => `
        <tr>
          <td><strong>${c.code}</strong></td>
          <td>${c.name}</td>
          <td><span class="badge badge-info">${c.dept}</span></td>
          <td>${c.credits} Credits</td>
          <td>Semester ${c.semester}</td>
          <td>${c.teacher || 'Unassigned'}</td>
          <td><span class="badge ${c.type === 'LAB' ? 'badge-success' : 'badge-warning'}">${c.type || 'THEORY'}</span></td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditCourseModal('${c.code}')" title="Update Course">Update</button>
              <button class="btn btn-danger btn-sm" onclick="deleteCourse('${c.code}')" title="Delete Course">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  if (deptTbody) {
    if (State.departments.length === 0) {
      deptTbody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty-cell">
            <p>No academic departments registered yet.</p>
            <small>Click "+ Add Department" above to add department entities.</small>
          </td>
        </tr>
      `;
    } else {
      deptTbody.innerHTML = State.departments.map(d => {
        const dynamicCount = State.courses.filter(c => c.dept === d.id).length;
        return `
        <tr>
          <td><strong>${d.id}</strong></td>
          <td>${d.name}</td>
          <td>${d.head || 'Unassigned'}</td>
          <td>${d.programs || '—'}</td>
          <td>${dynamicCount} Courses</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditDeptModal('${d.id}')" title="Update Department">Update</button>
              <button class="btn btn-danger btn-sm" onclick="deleteDepartment('${d.id}')" title="Delete Department">Delete</button>
            </div>
          </td>
        </tr>
      `;
      }).join('');
    }
  }
}

function deleteCourse(code) {
  const c = State.courses.find(x => x.code === code);
  if (!c) return;
  if (!confirm(`Are you sure you want to delete course '${code} — ${c.name}'?`)) return;

  State.courses = State.courses.filter(x => x.code !== code);
  State.marks = State.marks.filter(x => x.course !== code);

  logAudit('CURRICULUM', `Deleted course: ${code} (${c.name})`);
  refreshDatalists();
  renderDepartments();
  renderMarks();
  renderReports();
  showToast(`Course ${code} removed successfully.`, 'toast-warning');
}

function deleteDepartment(id) {
  const d = State.departments.find(x => x.id === id);
  if (!d) return;
  if (!confirm(`Are you sure you want to delete department '${d.name}' (${id})?`)) return;

  State.departments = State.departments.filter(x => x.id !== id);

  logAudit('DEPARTMENT', `Deleted department: ${id} (${d.name})`);
  refreshDatalists();
  renderDepartments();
  renderReports();
  showToast(`Department ${id} removed successfully.`, 'toast-warning');
}

// --- 5.4 Examination Scheduling with Conflict Prevention ---
function renderExams() {
  const tbody = document.getElementById('exams-table-tbody');
  if (tbody) {
    if (State.exams.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="10" class="table-empty-cell">
            <p>No examination slots scheduled yet.</p>
            <small>Click "+ Schedule Exam" above to create an exam slot with automatic conflict detection.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = State.exams.map(e => `
        <tr>
          <td><strong>${e.id}</strong></td>
          <td>${e.course}</td>
          <td><span class="badge badge-info">${e.type}</span></td>
          <td>Semester ${e.semester}</td>
          <td>${e.date}</td>
          <td>${e.startTime} - ${e.endTime}</td>
          <td><span class="badge badge-warning">${e.room}</span></td>
          <td>${e.invigilator}</td>
          <td><span class="badge ${e.status === 'CANCELLED' ? 'badge-danger' : 'badge-success'}">${e.status}</span></td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditExamModal('${e.id}')" title="Update Exam Slot">Update</button>
              ${e.status !== 'CANCELLED' ? `<button class="btn btn-warning btn-sm" onclick="cancelExamSlot('${e.id}')">Cancel</button>` : ''}
              <button class="btn btn-danger btn-sm" onclick="deleteExam('${e.id}')" title="Delete Exam Slot">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }
}

function cancelExamSlot(id) {
  const e = State.exams.find(x => x.id === id);
  if (e) {
    e.status = 'CANCELLED';
    logAudit('SCHEDULING', `Cancelled examination slot: ${e.id} (${e.course} in ${e.room})`);
    renderExams();
    renderOverview();
    showToast(`Exam session ${e.id} cancelled.`, 'toast-warning');
  }
}

function deleteExam(id) {
  const e = State.exams.find(x => x.id === id);
  if (!e) return;
  if (!confirm(`Are you sure you want to delete exam session '${id}' (${e.course})?`)) return;

  State.exams = State.exams.filter(x => x.id !== id);
  logAudit('SCHEDULING', `Deleted examination slot: ${id} (${e.course})`);
  renderExams();
  renderOverview();
  showToast(`Exam session ${id} removed successfully.`, 'toast-warning');
}

// Conflict Detection Engine
function checkSchedulingConflict(room, date, start, end, invigilator, excludeExamId = null) {
  for (let e of State.exams) {
    if (excludeExamId && e.id === excludeExamId) continue;
    if (e.status === 'CANCELLED') continue;
    if (e.date === date) {
      const overlaps = (start < e.endTime && end > e.startTime);
      if (overlaps) {
        if (e.room === room) {
          return `Room Conflict: Venue '${room}' is already booked on ${date} during ${e.startTime} - ${e.endTime} for ${e.course}.`;
        }
        if (invigilator && invigilator !== 'Unassigned' && e.invigilator === invigilator) {
          return `Invigilator Conflict: Faculty '${invigilator}' is already supervising another examination during this slot.`;
        }
      }
    }
  }
  return null;
}

// --- 5.5 Rooms & Seating ---
function renderRoomsAndSeating() {
  const roomTbody = document.getElementById('rooms-table-tbody');
  const seatingTbody = document.getElementById('seating-table-tbody');

  if (roomTbody) {
    if (State.rooms.length === 0) {
      roomTbody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty-cell">
            <p>No examination halls or rooms registered yet.</p>
            <small>Click "+ Add Room" above to input venue details and capacities.</small>
          </td>
        </tr>
      `;
    } else {
      roomTbody.innerHTML = State.rooms.map(r => `
        <tr>
          <td><strong>${r.id}</strong></td>
          <td>${r.building}</td>
          <td>${r.capacity} Seats</td>
          <td><span class="badge ${r.available ? 'badge-success' : 'badge-danger'}">${r.available ? 'AVAILABLE' : 'MAINTENANCE'}</span></td>
          <td>${r.facilities || 'Standard'}</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditRoomModal('${r.id}')" title="Update Room">Update</button>
              <button class="btn btn-danger btn-sm" onclick="deleteRoom('${r.id}')" title="Delete Room">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  if (seatingTbody) {
    if (State.seats.length === 0) {
      seatingTbody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty-cell">
            <p>No seat assignments generated yet.</p>
            <small>Click "+ Assign Seat" above to configure examinee seat allocations.</small>
          </td>
        </tr>
      `;
    } else {
      seatingTbody.innerHTML = State.seats.map(s => {
        const stu = State.students.find(x => x.id === s.studentId);
        return `
          <tr>
            <td><strong>Seat ${s.seatNum}</strong></td>
            <td>${s.studentId}</td>
            <td>${stu ? stu.name : 'N/A'}</td>
            <td>${s.room}</td>
            <td>${s.examId}</td>
            <td>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-primary btn-sm" onclick="openEditSeatModal('${s.seatId}')" title="Update Seat Assignment">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteSeat('${s.seatId}')" title="Remove Seat Assignment">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

function deleteSeat(seatId) {
  const s = State.seats.find(x => x.seatId === seatId);
  if (!s) return;
  if (!confirm(`Are you sure you want to remove Seat ${s.seatNum} for ${s.studentId}?`)) return;

  State.seats = State.seats.filter(x => x.seatId !== seatId);
  logAudit('FACILITY', `Removed seat assignment ${seatId} (Seat ${s.seatNum} — ${s.studentId})`);
  renderRoomsAndSeating();
  showToast(`Seat assignment ${seatId} removed.`, 'toast-warning');
}

function deleteRoom(id) {
  const r = State.rooms.find(x => x.id === id);
  if (!r) return;
  if (!confirm(`Are you sure you want to delete room '${id}' (${r.building})?`)) return;

  State.rooms = State.rooms.filter(x => x.id !== id);
  logAudit('FACILITY', `Deleted examination room: ${id} (${r.building})`);
  refreshDatalists();
  renderRoomsAndSeating();
  showToast(`Room ${id} removed successfully.`, 'toast-warning');
}

// --- 5.6 Attendance ---
function renderAttendance() {
  const tbody = document.getElementById('attendance-table-tbody');
  const presentCount = State.attendance.filter(a => a.status === 'PRESENT').length;
  const absentCount = State.attendance.filter(a => a.status === 'ABSENT').length;
  const lateCount = State.attendance.filter(a => a.status === 'LATE').length;

  animateCount('att-present-card', 0, presentCount, 550);
  animateCount('att-absent-card', 0, absentCount, 550);
  animateCount('att-late-card', 0, lateCount, 550);

  if (tbody) {
    if (State.students.length === 0 && State.attendance.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="table-empty-cell">
            <p>No examinees or attendance records found.</p>
            <small>Click "+ Record Attendance" or register students to begin roll-call verification.</small>
          </td>
        </tr>
      `;
    } else if (State.students.length > 0) {
      tbody.innerHTML = State.students.map(s => {
        const rec = State.attendance.find(a => a.studentId === s.id);
        const status = rec ? rec.status : 'ABSENT';
        const remarks = rec ? (rec.remarks || 'Standard') : 'Unmarked';
        const time = rec ? rec.time : '—';
        const badgeClass = status === 'PRESENT' ? 'badge-success' : (status === 'LATE' ? 'badge-warning' : 'badge-danger');

        return `
          <tr>
            <td><strong>${s.id}</strong></td>
            <td>${s.name}</td>
            <td>${s.department}</td>
            <td><span class="badge ${badgeClass}">${status}</span></td>
            <td>${remarks}</td>
            <td>${time}</td>
            <td>
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button class="btn btn-success btn-sm" onclick="markStudentAttendance('${s.id}', 'PRESENT')">Present</button>
                <button class="btn btn-warning btn-sm" onclick="markStudentAttendance('${s.id}', 'LATE')">Late</button>
                <button class="btn btn-danger btn-sm" onclick="markStudentAttendance('${s.id}', 'ABSENT')">Absent</button>
                <button class="btn btn-primary btn-sm" onclick="openEditAttendanceModal('${s.id}')" title="Update Attendance & Remarks">Update</button>
                ${rec ? `<button class="btn btn-secondary btn-sm" onclick="deleteAttendance('${s.id}')" title="Clear Record">Clear</button>` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');
    } else {
      tbody.innerHTML = State.attendance.map(a => {
        const badgeClass = a.status === 'PRESENT' ? 'badge-success' : (a.status === 'LATE' ? 'badge-warning' : 'badge-danger');
        return `
          <tr>
            <td><strong>${a.studentId}</strong></td>
            <td>Examinee (${a.examId})</td>
            <td>${a.examId}</td>
            <td><span class="badge ${badgeClass}">${a.status}</span></td>
            <td>${a.remarks || 'Verified'}</td>
            <td>${a.time}</td>
            <td>
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button class="btn btn-success btn-sm" onclick="markStudentAttendance('${a.studentId}', 'PRESENT')">Present</button>
                <button class="btn btn-warning btn-sm" onclick="markStudentAttendance('${a.studentId}', 'LATE')">Late</button>
                <button class="btn btn-danger btn-sm" onclick="markStudentAttendance('${a.studentId}', 'ABSENT')">Absent</button>
                <button class="btn btn-primary btn-sm" onclick="openEditAttendanceModal('${a.studentId}')" title="Update Attendance & Remarks">Update</button>
                <button class="btn btn-secondary btn-sm" onclick="deleteAttendance('${a.studentId}')" title="Clear Record">Clear</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

function markStudentAttendance(studentId, status) {
  let rec = State.attendance.find(a => a.studentId === studentId);
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const activeExam = State.exams.length > 0 ? State.exams[0].id : 'EX-2026-001';

  if (rec) {
    rec.status = status;
    rec.time = now;
  } else {
    State.attendance.push({
      id: 'ATT-' + (State.attendance.length + 1),
      examId: activeExam,
      studentId: studentId,
      status: status,
      time: now,
      remarks: 'Hall recorded'
    });
  }

  logAudit('ATTENDANCE', `Recorded attendance: ${studentId} marked ${status} at ${now}`);
  renderAttendance();
  showToast(`Attendance updated: ${studentId} marked ${status}`, 'toast-success');
}

function deleteAttendance(studentId) {
  const rec = State.attendance.find(a => a.studentId === studentId);
  if (!rec) return;

  State.attendance = State.attendance.filter(a => a.studentId !== studentId);
  logAudit('ATTENDANCE', `Cleared attendance record for examinee: ${studentId}`);
  renderAttendance();
  showToast(`Attendance cleared for ${studentId}.`, 'toast-warning');
}

// --- 5.7 Invigilators ---
function renderInvigilators() {
  const tbody = document.getElementById('invigilators-table-tbody');
  const teachers = State.users.filter(u => u.role === 'TEACHER');

  if (tbody) {
    if (teachers.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No invigilators found.</p>
            <small>Click "+ Add Faculty" above to provision a faculty invigilator.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = teachers.map(t => {
        const assigned = State.exams.find(e => e.invigilator && (e.invigilator.includes(t.id) || e.invigilator.includes(t.name)));
        return `
          <tr>
            <td><strong>${t.id}</strong></td>
            <td>${t.name}</td>
            <td>${t.email}</td>
            <td>${t.designation}</td>
            <td>${assigned ? `<span class="badge badge-info">${assigned.id} (${assigned.course})</span>` : 'Available'}</td>
            <td>${assigned ? assigned.room : '—'}</td>
            <td>${assigned ? assigned.date + ' @ ' + assigned.startTime : '—'}</td>
            <td>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-primary btn-sm" onclick="openEditInvigilatorModal('${t.id}')" title="Update Faculty / Assign Exam Duty">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteUser('${t.id}')" title="Remove Faculty">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

// --- 5.8 Marks & Assessment (Theory vs Lab Distributions) ---

function calcTheoryQuizAverage() {
  const q1Val = document.getElementById('marks-q1')?.value.trim() ?? '';
  const q2Val = document.getElementById('marks-q2')?.value.trim() ?? '';
  const q3Val = document.getElementById('marks-q3')?.value.trim() ?? '';

  const vals = [];
  if (q1Val !== '' && !isNaN(q1Val)) vals.push(parseFloat(q1Val));
  if (q2Val !== '' && !isNaN(q2Val)) vals.push(parseFloat(q2Val));
  if (q3Val !== '' && !isNaN(q3Val)) vals.push(parseFloat(q3Val));

  const avgField = document.getElementById('marks-q-avg');
  if (avgField) {
    if (vals.length > 0) {
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      avgField.value = parseFloat(avg.toFixed(2));
    } else {
      avgField.value = '';
    }
  }
}

function toggleMarksDistributionFields() {
  const type = document.getElementById('marks-course-type')?.value || 'THEORY';
  const theoryBox = document.getElementById('marks-theory-container');
  const labBox = document.getElementById('marks-lab-container');
  if (theoryBox && labBox) {
    if (type === 'LAB') {
      theoryBox.style.display = 'none';
      labBox.style.display = 'block';
    } else {
      theoryBox.style.display = 'block';
      labBox.style.display = 'none';
    }
  }
}

function autoDetectCourseType() {
  const code = document.getElementById('marks-course-code')?.value.trim().toUpperCase();
  const c = State.courses.find(x => x.code === code);
  const typeSelect = document.getElementById('marks-course-type');
  if (c && typeSelect) {
    typeSelect.value = c.type || 'THEORY';
    toggleMarksDistributionFields();
  }
}

function renderMarks() {
  const tbody = document.getElementById('marks-table-tbody');
  if (tbody) {
    if (State.marks.length === 0 && State.students.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No continuous assessment marks recorded yet.</p>
            <small>Click "+ Record Marks" above to enter scores for students.</small>
          </td>
        </tr>
      `;
    } else if (State.marks.length > 0) {
      tbody.innerHTML = State.marks.map(m => {
        const stu = State.students.find(x => x.id === m.studentId);
        const isLab = m.type === 'LAB';
        return `
          <tr>
            <td><strong>${m.studentId}</strong></td>
            <td>${stu ? stu.name : (m.studentName || 'Examinee')}</td>
            <td><span class="badge badge-info">${m.course}</span></td>
            <td><span class="badge ${isLab ? 'badge-success' : 'badge-warning'}">${isLab ? 'LAB' : 'THEORY'}</span></td>
            <td>
              ${isLab ? `
                <div style="font-size: 11px; display: flex; gap: 5px; flex-wrap: wrap;">
                  <span class="badge badge-success">Att: ${m.att || 0}/10</span>
                  <span class="badge badge-success">Report: ${m.labRep || 0}/25</span>
                  <span class="badge badge-success">Perf: ${m.labPerf || 0}/25</span>
                  <span class="badge badge-success">Final: ${m.fin || 0}/40</span>
                </div>
              ` : `
                <div style="font-size: 11px; display: flex; gap: 5px; flex-wrap: wrap;">
                  <span class="badge badge-info">Att: ${m.att || 0}/7</span>
                  <span class="badge badge-info">Asg: ${m.asg || 0}/5</span>
                  <span class="badge badge-info" title="Quiz 1: ${m.q1 ?? '—'}, Quiz 2: ${m.q2 ?? '—'}, Quiz 3: ${m.q3 ?? '—'}">Quizzes (Avg): ${m.quizAvg || 0}/15</span>
                  <span class="badge badge-info">Pres: ${m.pres || 0}/8</span>
                  <span class="badge badge-info">Mid: ${m.mid || 0}/25</span>
                  <span class="badge badge-info">Final: ${m.fin || 0}/40</span>
                </div>
              `}
            </td>
            <td><strong>${m.total} / 100</strong></td>
            <td><span class="badge badge-success">${m.grade}</span></td>
            <td>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-primary btn-sm" onclick="openMarksModal('${m.studentId}', '${m.course}')">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteMarks('${m.studentId}', '${m.course}')" title="Delete Marks">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    } else {
      tbody.innerHTML = State.students.map(s => `
        <tr>
          <td><strong>${s.id}</strong></td>
          <td>${s.name}</td>
          <td>—</td>
          <td>—</td>
          <td>—</td>
          <td><strong>— / 100</strong></td>
          <td><span class="badge badge-warning">AWAITING</span></td>
          <td>
            <button class="btn btn-primary btn-sm" onclick="openMarksModal('${s.id}')">Enter Marks</button>
          </td>
        </tr>
      `).join('');
    }
  }
}

function deleteMarks(studentId, course) {
  const m = State.marks.find(x => x.studentId === studentId && x.course === course);
  if (!m) return;
  if (!confirm(`Are you sure you want to delete assessment marks for student '${studentId}' in '${course}'?`)) return;

  State.marks = State.marks.filter(x => !(x.studentId === studentId && x.course === course));
  logAudit('ASSESSMENT', `Deleted assessment marks for examinee ${studentId} in course ${course}`);
  renderMarks();
  renderOverview();
  renderReports();
  showToast(`Marks deleted for ${studentId} (${course}).`, 'toast-warning');
}

function openNewMarksModal() {
  document.getElementById('marks-modal-title').textContent = 'Record Assessment Marks';
  const submitBtn = document.getElementById('marks-submit-btn');
  if (submitBtn) submitBtn.textContent = 'Save Assessment';
  document.getElementById('marks-student-id').value = '';
  const firstCourse = State.courses.length > 0 ? State.courses[0] : null;
  const courseCode = firstCourse ? firstCourse.code : 'CSE221';
  document.getElementById('marks-course-code').value = courseCode;

  const typeSelect = document.getElementById('marks-course-type');
  if (typeSelect) {
    typeSelect.value = firstCourse ? (firstCourse.type || 'THEORY') : 'THEORY';
  }

  // Clear Theory inputs
  document.getElementById('marks-att').value = '';
  document.getElementById('marks-asg').value = '';
  const q1Input = document.getElementById('marks-q1'); if (q1Input) q1Input.value = '';
  const q2Input = document.getElementById('marks-q2'); if (q2Input) q2Input.value = '';
  const q3Input = document.getElementById('marks-q3'); if (q3Input) q3Input.value = '';
  const qAvgInput = document.getElementById('marks-q-avg'); if (qAvgInput) qAvgInput.value = '';
  document.getElementById('marks-pres').value = '';
  document.getElementById('marks-mid').value = '';
  document.getElementById('marks-fin').value = '';

  // Clear Lab inputs
  document.getElementById('marks-lab-att').value = '';
  document.getElementById('marks-lab-rep').value = '';
  document.getElementById('marks-lab-perf').value = '';
  document.getElementById('marks-lab-fin').value = '';

  toggleMarksDistributionFields();
  openModal('modal-enter-marks');
}

function openMarksModal(studentId, courseCode) {
  const stu = State.students.find(x => x.id === studentId);
  const targetCourse = courseCode || (State.courses.length > 0 ? State.courses[0].code : 'CSE221');
  const courseObj = State.courses.find(x => x.code === targetCourse);
  const m = State.marks.find(x => x.studentId === studentId && (!courseCode || x.course === courseCode));

  const scheme = m ? (m.type || 'THEORY') : (courseObj ? (courseObj.type || 'THEORY') : 'THEORY');

  document.getElementById('marks-modal-title').textContent = `Update Marks — ${stu ? stu.name : studentId} (${targetCourse})`;
  const submitBtn = document.getElementById('marks-submit-btn');
  if (submitBtn) submitBtn.textContent = m ? 'Update Assessment' : 'Save Assessment';
  document.getElementById('marks-student-id').value = studentId;
  document.getElementById('marks-course-code').value = targetCourse;

  const typeSelect = document.getElementById('marks-course-type');
  if (typeSelect) typeSelect.value = scheme;

  // Theory fields
  document.getElementById('marks-att').value = m ? (m.att ?? '') : '';
  document.getElementById('marks-asg').value = m ? (m.asg ?? '') : '';
  const q1Field = document.getElementById('marks-q1'); if (q1Field) q1Field.value = m ? (m.q1 ?? '') : '';
  const q2Field = document.getElementById('marks-q2'); if (q2Field) q2Field.value = m ? (m.q2 ?? '') : '';
  const q3Field = document.getElementById('marks-q3'); if (q3Field) q3Field.value = m ? (m.q3 ?? '') : '';
  const qAvgField = document.getElementById('marks-q-avg'); if (qAvgField) qAvgField.value = m ? (m.quizAvg ?? '') : '';
  document.getElementById('marks-pres').value = m ? (m.pres ?? '') : '';
  document.getElementById('marks-mid').value = m ? (m.mid ?? '') : '';
  document.getElementById('marks-fin').value = m ? (m.fin ?? '') : '';

  // Lab fields
  document.getElementById('marks-lab-att').value = m ? (m.att ?? '') : '';
  document.getElementById('marks-lab-rep').value = m ? (m.labRep ?? '') : '';
  document.getElementById('marks-lab-perf').value = m ? (m.labPerf ?? '') : '';
  document.getElementById('marks-lab-fin').value = m ? (m.fin ?? '') : '';

  toggleMarksDistributionFields();
  openModal('modal-enter-marks');
}

// --- 5.9 Results & Transcripts ---
function renderResults() {
  const tbody = document.getElementById('results-table-tbody');
  const publishBtn = document.getElementById('publish-batch-btn');
  if (publishBtn) {
    publishBtn.style.display = State.currentRole === 'ADMIN' ? 'inline-flex' : 'none';
  }

  if (tbody) {
    if (State.results.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No semester results computed yet.</p>
            <small>Record student assessment marks and click "+ Process Results" to compute GPA/CGPA.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = State.results.map(r => {
        const stu = State.students.find(x => x.id === r.studentId);
        return `
          <tr>
            <td><strong>${r.resultId}</strong></td>
            <td>${r.studentId}</td>
            <td>${stu ? stu.name : 'Examinee'}</td>
            <td>Semester ${r.semester}</td>
            <td><strong>${Number(r.gpa).toFixed(2)}</strong></td>
            <td><strong>${Number(r.cgpa).toFixed(2)}</strong></td>
            <td>
              <span class="badge ${r.published ? 'badge-success' : 'badge-warning'}">
                ${r.published ? 'PUBLISHED' : 'UNPUBLISHED (DRAFT)'}
              </span>
            </td>
            <td>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-secondary btn-sm" onclick="viewTranscript('${r.studentId}')">Transcript</button>
                <button class="btn btn-primary btn-sm" onclick="openEditResultModal('${r.resultId}')" title="Update Semester Result">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteResult('${r.resultId}')" title="Delete Result">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

function deleteResult(resultId) {
  const r = State.results.find(x => x.resultId === resultId);
  if (!r) return;
  if (!confirm(`Are you sure you want to delete result record '${resultId}'?`)) return;

  State.results = State.results.filter(x => x.resultId !== resultId);
  logAudit('RESULTS', `Deleted result record: ${resultId} (Student: ${r.studentId})`);
  renderResults();
  renderOverview();
  renderReports();
  showToast(`Result record ${resultId} deleted.`, 'toast-warning');
}

function processSemesterResults() {
  if (State.marks.length === 0) {
    showToast('No assessment marks found! Please record marks first.', 'toast-warning');
    return;
  }

  const gradeToGpa = (grade) => {
    switch (grade) {
      case 'A+': return 4.00;
      case 'A': return 3.75;
      case 'A-': return 3.50;
      case 'B+': return 3.25;
      case 'B': return 3.00;
      case 'B-': return 2.75;
      case 'C+': return 2.50;
      case 'C': return 2.25;
      case 'D': return 2.00;
      default: return 0.00;
    }
  };

  const studentMap = {};
  State.marks.forEach(m => {
    if (!studentMap[m.studentId]) studentMap[m.studentId] = [];
    studentMap[m.studentId].push(m);
  });

  let processedCount = 0;
  Object.keys(studentMap).forEach(sid => {
    const list = studentMap[sid];
    let totalWeightedPoints = 0;
    let totalCredits = 0;
    list.forEach(item => {
      const courseObj = State.courses.find(c => c.code === item.course);
      const credits = courseObj ? (courseObj.credits || 3.0) : 3.0;
      const gp = gradeToGpa(item.grade);
      totalWeightedPoints += gp * credits;
      totalCredits += credits;
    });
    const avgGpa = totalCredits > 0 ? parseFloat((totalWeightedPoints / totalCredits).toFixed(2)) : 0.0;

    let res = State.results.find(r => r.studentId === sid);
    if (res) {
      res.gpa = avgGpa;
      res.cgpa = avgGpa;
    } else {
      const stuObj = State.students.find(s => s.id === sid);
      State.results.push({
        resultId: `RES-2026-00${State.results.length + 1}`,
        studentId: sid,
        semester: stuObj ? stuObj.semester : 5,
        gpa: avgGpa,
        cgpa: avgGpa,
        published: false
      });
    }
    processedCount++;
  });

  logAudit('RESULTS', `Processed semester results for ${processedCount} examinee(s)`);
  renderResults();
  renderOverview();
  renderReports();
  showToast(`Successfully processed results for ${processedCount} student(s)!`, 'toast-success');
}

function togglePublishResults() {
  if (State.currentRole !== 'ADMIN') {
    showToast('Permission Denied: Only Examination Controller can publish results.', 'toast-error');
    return;
  }

  if (State.results.length === 0) {
    showToast('No results to publish! Please process results first.', 'toast-warning');
    return;
  }

  const allPublished = State.results.every(r => r.published);
  State.results.forEach(r => r.published = !allPublished);

  logAudit('RESULTS', allPublished ? 'Unpublished semester results to draft' : 'Officially published semester results release');
  renderResults();
  renderOverview();
  showToast(allPublished ? 'Results unpublished to DRAFT mode.' : 'Semester Results have been officially PUBLISHED!', 'toast-success');
}

function calculateGrade(percentage) {
  if (percentage >= 80.0) return 'A+';
  if (percentage >= 75.0) return 'A';
  if (percentage >= 70.0) return 'A-';
  if (percentage >= 65.0) return 'B+';
  if (percentage >= 60.0) return 'B';
  if (percentage >= 55.0) return 'B-';
  if (percentage >= 50.0) return 'C+';
  if (percentage >= 45.0) return 'C';
  if (percentage >= 40.0) return 'D';
  return 'F';
}

function getGradePoint(grade) {
  switch ((grade || '').trim().toUpperCase()) {
    case 'A+': return 4.00;
    case 'A': return 3.75;
    case 'A-': return 3.50;
    case 'B+': return 3.25;
    case 'B': return 3.00;
    case 'B-': return 2.75;
    case 'C+': return 2.50;
    case 'C': return 2.25;
    case 'D': return 2.00;
    default: return 0.00;
  }
}

function getGradeRemark(grade) {
  switch ((grade || '').trim().toUpperCase()) {
    case 'A+': return 'Outstanding';
    case 'A': return 'Excellent';
    case 'A-': return 'Very Good';
    case 'B+': return 'Good';
    case 'B': return 'Satisfactory';
    case 'B-': return 'Above Average';
    case 'C+': return 'Average';
    case 'C': return 'Below Average';
    case 'D': return 'Pass';
    case 'F':
    default: return 'Fail';
  }
}

function viewTranscript(studentId) {
  const stu = State.students.find(x => x.id === studentId);
  const res = State.results.find(x => x.studentId === studentId);
  const studentMarks = State.marks.filter(x => x.studentId === studentId);

  document.getElementById('transcript-student-name').textContent = stu ? stu.name : studentId;
  document.getElementById('transcript-student-id').textContent = studentId;
  document.getElementById('transcript-student-dept').textContent = stu ? stu.department : 'Academic Dept';
  document.getElementById('transcript-gpa').textContent = res ? Number(res.gpa).toFixed(2) : '0.00';
  document.getElementById('transcript-cgpa').textContent = res ? Number(res.cgpa).toFixed(2) : '0.00';

  const tbody = document.querySelector('#modal-transcript table tbody');
  if (tbody) {
    if (studentMarks.length > 0) {
      tbody.innerHTML = studentMarks.map(m => {
        const c = State.courses.find(x => x.code === m.course);
        return `
          <tr>
            <td>${m.course} — ${c ? c.name : 'Course Assessment'}</td>
            <td>${c ? c.credits : 3}</td>
            <td>${getGradePoint(m.grade).toFixed(2)}</td>
            <td><span class="badge badge-success">${m.grade}</span></td>
            <td><strong>${getGradeRemark(m.grade)}</strong></td>
          </tr>
        `;
      }).join('');
    } else {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 16px;">
            No course marks registered for this student yet.
          </td>
        </tr>
      `;
    }
  }

  openModal('modal-transcript');
}

// --- 5.10 Applications ---
function renderApplications() {
  const tbody = document.getElementById('apps-table-tbody');
  if (tbody) {
    if (State.applications.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No grievance or recheck applications lodged.</p>
            <small>Click "+ Submit Application" above to lodge an application ticket.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = State.applications.map(a => `
        <tr>
          <td><strong>${a.id}</strong></td>
          <td>${a.studentId}</td>
          <td><span class="badge badge-warning">${a.type}</span></td>
          <td>${a.course || 'N/A'}</td>
          <td>${a.desc}</td>
          <td><span class="badge ${a.status === 'APPROVED' ? 'badge-success' : (a.status === 'REJECTED' ? 'badge-danger' : 'badge-warning')}">${a.status}</span></td>
          <td>${a.comments || '—'}</td>
          <td>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              ${(State.currentRole === 'ADMIN' || State.currentRole === 'COORDINATOR') && a.status === 'PENDING' ? `
                <button class="btn btn-success btn-sm" onclick="decideApp('${a.id}', 'APPROVED')">Approve</button>
                <button class="btn btn-danger btn-sm" onclick="decideApp('${a.id}', 'REJECTED')">Reject</button>
              ` : ''}
              <button class="btn btn-primary btn-sm" onclick="openEditAppModal('${a.id}')" title="Update / Review Application">Update</button>
              <button class="btn btn-secondary btn-sm" onclick="deleteApplication('${a.id}')" title="Delete Application">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }
}

function decideApp(id, status) {
  const app = State.applications.find(a => a.id === id);
  if (app) {
    app.status = status;
    app.comments = status === 'APPROVED' ? 'Verified by Controller' : 'Grievance denied after review';
    logAudit('GRIEVANCE', `Application ${id} decision updated to: ${status}`);
    renderApplications();
    renderOverview();
    showToast(`Application ${id} status set to ${status}`, 'toast-success');
  }
}

function deleteApplication(id) {
  const a = State.applications.find(x => x.id === id);
  if (!a) return;
  if (!confirm(`Are you sure you want to delete grievance application '${id}'?`)) return;

  State.applications = State.applications.filter(x => x.id !== id);
  logAudit('GRIEVANCE', `Deleted application: ${id} (${a.type})`);
  renderApplications();
  renderOverview();
  showToast(`Application ${id} removed.`, 'toast-warning');
}

// --- 5.11 Reports & Analytics ---
function renderReports() {
  renderCharts();
}

function renderCharts() {
  // 1. Interactive SVG Donut Chart (Pass vs Fail Distribution)
  const donutContainer = document.getElementById('pass-fail-donut-chart');
  if (donutContainer) {
    const totalResults = State.results.length;
    let passRate = 0;
    let failRate = 0;
    let passCount = 0;
    let failCount = 0;

    if (totalResults > 0) {
      passCount = State.results.filter(r => r.gpa >= 2.0).length;
      failCount = totalResults - passCount;
      passRate = parseFloat(((passCount / totalResults) * 100).toFixed(1));
      failRate = parseFloat((100 - passRate).toFixed(1));
    }

    const circumference = 440;
    const passOffset = circumference - (circumference * passRate / 100);

    donutContainer.innerHTML = `
      <svg viewBox="0 0 200 200" width="190" height="190" style="overflow: visible;">
        <!-- Base track / Fail portion -->
        <circle class="donut-segment" cx="100" cy="100" r="70" fill="transparent"
                stroke="var(--color-danger)" stroke-width="24"
                onmousemove="showChartTooltip(event, '<b>Failing / Backlog:</b> ${failRate}%<br>${failCount} examinee(s)')"
                onmouseleave="hideChartTooltip()" />
        <!-- Pass portion -->
        <circle id="donut-pass-circle" class="donut-segment" cx="100" cy="100" r="70" fill="transparent"
                stroke="var(--color-success)" stroke-width="24"
                stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"
                transform="rotate(-90 100 100)" stroke-linecap="round"
                onmousemove="showChartTooltip(event, '<b>Passing Examinees:</b> ${passRate}%<br>${passCount} cleared assessments')"
                onmouseleave="hideChartTooltip()" />
        <text id="donut-pass-text" x="100" y="96" text-anchor="middle" font-size="24" font-weight="800" fill="var(--text-primary)">0.0%</text>
        <text x="100" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">Pass Rate</text>
      </svg>
    `;

    requestAnimationFrame(() => {
      setTimeout(() => {
        const circle = document.getElementById('donut-pass-circle');
        if (circle) circle.style.strokeDashoffset = `${passOffset}`;
        animateCount('donut-pass-text', 0, passRate, 900, true, '%');
      }, 50);
    });
  }

  // 2. Interactive SVG Bar Chart (Department CGPA Comparison)
  const barContainer = document.getElementById('dept-cgpa-bar-chart');
  if (barContainer) {
    const depts = State.departments.length > 0 ? State.departments : [
      { id: 'CSE', name: 'Computer Science' },
      { id: 'SWE', name: 'Software Engineering' },
      { id: 'EEE', name: 'Electrical Engineering' }
    ];

    const deptStats = depts.map(d => {
      const stuIds = State.students.filter(s => s.department === d.id).map(s => s.id);
      const deptResults = State.results.filter(r => stuIds.includes(r.studentId));
      const avg = deptResults.length > 0
        ? parseFloat((deptResults.reduce((sum, r) => sum + r.cgpa, 0) / deptResults.length).toFixed(2))
        : 0.00;
      return { id: d.id, name: d.name, cgpa: avg, count: stuIds.length };
    });

    const colors = ['var(--primary-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-info)'];

    barContainer.innerHTML = `
      <svg viewBox="0 0 320 180" width="100%" height="180" style="overflow: visible;">
        <!-- Base line -->
        <line x1="20" y1="140" x2="300" y2="140" stroke="var(--border-subtle)" stroke-width="1.5" stroke-dasharray="4" />
        ${deptStats.map((ds, idx) => {
          const x = 40 + idx * 95;
          const h = (ds.cgpa / 4.0) * 110;
          const col = colors[idx % colors.length];
          return `
            <rect id="bar-dept-${idx}" class="chart-bar-rect" x="${x}" y="140" width="45" height="0" rx="6" fill="${col}"
                  onmousemove="showChartTooltip(event, '<b>${ds.id} Department</b><br>Average CGPA: ${ds.cgpa.toFixed(2)} / 4.00<br>Total Examinees: ${ds.count}')"
                  onmouseleave="hideChartTooltip()" />
            <text id="bar-dept-val-${idx}" x="${x + 22}" y="${130 - h}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text-primary)" style="opacity: 0; transition: opacity 0.4s ease 0.4s;">${ds.cgpa.toFixed(2)}</text>
            <text x="${x + 22}" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">${ds.id}</text>
          `;
        }).join('')}
      </svg>
    `;

    requestAnimationFrame(() => {
      setTimeout(() => {
        deptStats.forEach((ds, idx) => {
          const h = (ds.cgpa / 4.0) * 110;
          const rect = document.getElementById(`bar-dept-${idx}`);
          const txt = document.getElementById(`bar-dept-val-${idx}`);
          if (rect) {
            rect.setAttribute('y', 140 - h);
            rect.setAttribute('height', h);
          }
          if (txt) txt.style.opacity = '1';
        });
      }, 60);
    });
  }

  // 3. Course Performance Horizontal Progress Bars (.hbars)
  const hbarsContainer = document.getElementById('course-performance-hbars');
  if (hbarsContainer) {
    if (State.courses.length === 0) {
      hbarsContainer.innerHTML = `
        <div class="table-empty-cell" style="padding: 24px;">
          <p>No curriculum courses registered yet.</p>
          <small>Course performance metrics will generate once courses and marks are recorded.</small>
        </div>
      `;
    } else {
      const colors = ['var(--primary-accent)', 'var(--color-info)', 'var(--color-success)', 'var(--color-warning)'];
      const courseStats = State.courses.map((c, i) => {
        const cMarks = State.marks.filter(m => m.course === c.code);
        const passCount = cMarks.filter(m => m.grade !== 'F').length;
        const pass = cMarks.length > 0 ? parseFloat(((passCount / cMarks.length) * 100).toFixed(1)) : 0.0;
        return {
          code: c.code,
          name: c.name,
          pass: pass,
          students: cMarks.length,
          color: colors[i % colors.length]
        };
      });

      hbarsContainer.innerHTML = courseStats.map((c, i) => `
        <div class="hbars__row" onmousemove="showChartTooltip(event, '<b>${c.code}</b> — ${c.pass}% Pass Rate<br>${c.students} Recorded Marks')" onmouseleave="hideChartTooltip()">
          <div class="hbars__name">
            ${c.code}
            <small>${c.name}</small>
          </div>
          <div class="hbars__track">
            <div class="hbars__bar" id="hbar-${i}" style="background: linear-gradient(90deg, color-mix(in srgb, ${c.color} 40%, transparent), ${c.color}); box-shadow: 0 0 12px -2px ${c.color};"></div>
          </div>
          <div class="hbars__val" id="hbar-val-${i}">0.0%</div>
        </div>
      `).join('');

      requestAnimationFrame(() => {
        courseStats.forEach((c, i) => {
          setTimeout(() => {
            const bar = document.getElementById(`hbar-${i}`);
            if (bar) bar.style.width = `${c.pass}%`;
            animateCount(`hbar-val-${i}`, 0, c.pass, 800, true, '%');
          }, i * 120 + 80);
        });
      });
    }
  }
}

function exportAuditReport() {
  showToast('Generating Institutional Audit Report in background...', 'toast-info');
  setTimeout(() => {
    const totalResults = State.results.length;
    const passedCount = State.results.filter(r => r.gpa >= 2.0).length;
    const passRateStr = totalResults > 0 ? ((passedCount / totalResults) * 100).toFixed(1) + '%' : '0.0% (No results processed)';

    const blob = new Blob([
      `========================================================================\n` +
      `          EduAsset — University Examination Controller's Office        \n` +
      `                  Institutional Assessment Summary Report               \n` +
      `========================================================================\n` +
      `Generated On: ${new Date().toISOString()}\n\n` +
      `1. CORE METRICS:\n` +
      `   - Total Registered Students:   ${State.students.length}\n` +
      `   - Total Curriculum Courses:    ${State.courses.length}\n` +
      `   - Total Examination Venues:    ${State.rooms.length}\n` +
      `   - Total Examinations:          ${State.exams.length}\n` +
      `   - Scheduled Examinations:      ${State.exams.filter(e => e.status === 'SCHEDULED').length}\n` +
      `   - Processed Results Batches:   ${State.results.length}\n` +
      `   - Published Result Batches:    ${State.results.filter(r => r.published).length}\n` +
      `   - Institutional Pass Rate:     ${passRateStr}\n\n` +
      `2. REGISTERED DEPARTMENTS:\n` +
      (State.departments.length > 0
        ? State.departments.map(d => `   - ${d.id}: ${d.name} (${d.head || 'Unassigned'})`).join('\n')
        : '   - (No departments registered yet)\n')
    ], { type: 'text/plain' });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduAsset_Institutional_Report_${Date.now()}.txt`;
    a.click();
    showToast('Report downloaded successfully!', 'toast-success');
  }, 600);
}

// --- 5.12 History of Every Audit ---
function renderHistory() {
  const tbody = document.getElementById('history-table-tbody');
  const search = document.getElementById('history-search-input')?.value.toLowerCase() || '';
  const catFilter = document.getElementById('history-category-filter')?.value || 'ALL';

  let list = State.history.filter(h => {
    const matchSearch = h.desc.toLowerCase().includes(search) || h.initiator.toLowerCase().includes(search) || h.category.toLowerCase().includes(search) || h.time.toLowerCase().includes(search);
    const matchCat = catFilter === 'ALL' || h.category === catFilter;
    return matchSearch && matchCat;
  });

  updateAuditBadge();

  if (tbody) {
    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="table-empty-cell">
            <p>No audit activity matching criteria.</p>
            <small>All operations across students, curriculum, scheduling, attendance, marks, and security are logged automatically.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = list.map((h, idx) => {
        let badgeClass = 'badge-info';
        if (h.category === 'STUDENT') badgeClass = 'badge-info';
        else if (h.category === 'CURRICULUM' || h.category === 'DEPARTMENT') badgeClass = 'badge-success';
        else if (h.category === 'SCHEDULING' || h.category === 'ASSESSMENT') badgeClass = 'badge-warning';
        else if (h.category === 'RESULTS') badgeClass = 'badge-success';
        else if (h.category === 'GRIEVANCE') badgeClass = 'badge-warning';
        else if (h.category === 'AUTH') badgeClass = 'badge-info';

        return `
          <tr>
            <td><strong>${h.time}</strong></td>
            <td><span class="badge ${badgeClass}">${h.category}</span></td>
            <td>${h.desc}</td>
            <td>${h.initiator}</td>
            <td>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-primary btn-sm" onclick="openEditHistoryModal('${h.id}')" title="Update this audit entry">Update</button>
                <button class="btn btn-secondary btn-sm" onclick="deleteHistoryEntry('${h.id}')" title="Remove this log entry">Remove</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

function deleteHistoryEntry(id) {
  const idx = State.history.findIndex(x => x.id === id);
  if (idx !== -1) {
    State.history.splice(idx, 1);
    saveState();
    updateAuditBadge();
    renderHistory();
    showToast('Audit log entry removed and saved.', 'toast-info');
  }
}

function clearAuditHistory() {
  if (State.history.length === 0) {
    showToast('Audit log is already empty.', 'toast-info');
    return;
  }
  if (!confirm('Are you sure you want to clear the entire audit trail?')) return;

  State.history = [];
  saveState();
  updateAuditBadge();
  renderHistory();
  showToast('Audit trail cleared and saved.', 'toast-warning');
}

function exportAuditTrail() {
  if (State.history.length === 0) {
    showToast('No audit entries to export.', 'toast-info');
    return;
  }

  const lines = [
    `========================================================================`,
    `               EduAsset — Institutional Audit Trail Log                `,
    `========================================================================`,
    `Exported On: ${new Date().toISOString()}`,
    `Total Logged Events: ${State.history.length}\n`,
    `TIMESTAMP           | CATEGORY     | INITIATOR / SCOPE        | EVENT DESCRIPTION`,
    `--------------------+--------------+--------------------------+--------------------------------------------------`
  ];

  State.history.forEach(h => {
    lines.push(`${h.time.padEnd(19)} | ${h.category.padEnd(12)} | ${h.initiator.padEnd(24)} | ${h.desc}`);
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `EduAsset_Audit_Trail_${Date.now()}.txt`;
  a.click();
  showToast('Audit trail exported successfully!', 'toast-success');
}

// --- 5.13 Users Management ---
function renderUsers() {
  const tbody = document.getElementById('users-table-tbody');
  if (tbody) {
    if (State.users.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="table-empty-cell">
            <p>No user accounts configured.</p>
            <small>Click "+ Provision User" above to add an account.</small>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = State.users.map(u => `
        <tr>
          <td><strong>${u.id}</strong></td>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td><span class="badge badge-info">${u.role}</span></td>
          <td>${u.designation}</td>
          <td><span class="badge ${u.active ? 'badge-success' : 'badge-danger'}">${u.active ? 'ACTIVE' : 'DEACTIVATED'}</span></td>
          <td>${u.created}</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-primary btn-sm" onclick="openEditUserModal('${u.id}')" title="Update Account">Update</button>
              <button class="btn btn-secondary btn-sm" onclick="toggleUserStatus('${u.id}')" title="Toggle Active Status">Toggle</button>
              <button class="btn btn-danger btn-sm" onclick="deleteUser('${u.id}')" title="Delete User">Delete</button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }
}

function toggleUserStatus(userId) {
  const u = State.users.find(x => x.id === userId);
  if (!u) return;
  u.active = !u.active;
  logAudit('AUTH', `Toggled user account status: ${u.name} (${u.id}) to ${u.active ? 'ACTIVE' : 'DEACTIVATED'}`);
  renderUsers();
  showToast(`User ${u.name} status set to ${u.active ? 'ACTIVE' : 'DEACTIVATED'}.`, 'toast-success');
}

function deleteUser(userId) {
  const u = State.users.find(x => x.id === userId);
  if (!u) return;
  if (!confirm(`Are you sure you want to remove user account '${u.name}' (${userId})?`)) return;

  State.users = State.users.filter(x => x.id !== userId);
  logAudit('AUTH', `Removed user account: ${u.name} (${userId})`);
  renderUsers();
  renderInvigilators();
  showToast(`User ${u.name} removed.`, 'toast-warning');
}

// --- 5.14 Settings ---
function renderSettings() {
  const currentModeEl = document.getElementById('settings-active-mode-label');
  if (currentModeEl) {
    currentModeEl.textContent = 'Light Porcelain Theme (Glassmorphic)';
  }
  updatePersistenceStatusLabel();
}

function toggleTheme() {
  showToast('Light Glassmorphic theme is permanently enforced as institutional standard.', 'toast-info');
}

function triggerLocalBackup() {
  logAudit('SYSTEM', 'Created local JSON data & audit history snapshot backup');
  try {
    const blob = new Blob([JSON.stringify({
      exportedAt: new Date().toISOString(),
      state: State
    }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduAsset_Backup_${Date.now()}.json`;
    a.click();
    showToast('Full system & audit history snapshot saved locally and downloaded!', 'toast-success');
  } catch (e) {
    showToast('Snapshot saved to browser localStorage!', 'toast-success');
  }
}

function loadSampleDataset(showNotification = true) {
  const fresh = createSampleDataset();
  State.users = fresh.users;
  State.students = fresh.students;
  State.departments = fresh.departments;
  State.courses = fresh.courses;
  State.rooms = fresh.rooms;
  State.exams = fresh.exams;
  State.seats = fresh.seats;
  State.attendance = fresh.attendance;
  State.marks = fresh.marks;
  State.results = fresh.results;
  State.applications = fresh.applications;
  State.history = fresh.history;

  logAudit('SYSTEM', 'Restored full institutional demonstration sample dataset (50 CSE students, 6 courses, 5 exams, 10 marks)');
  refreshDatalists();
  updateAuditBadge();
  renderActiveScreen();
  if (showNotification) {
    showToast('Sample demonstration dataset loaded across all modules!', 'toast-success');
  }
}

function clearWorkspaceData() {
  if (!confirm('Clear all current sample records and switch to an empty workspace? (You can restore the sample dataset anytime.)')) return;

  State.students = [];
  State.departments = [];
  State.courses = [];
  State.rooms = [];
  State.exams = [];
  State.seats = [];
  State.attendance = [];
  State.marks = [];
  State.results = [];
  State.applications = [];

  logAudit('SYSTEM', 'Cleared workspace records to clean blank state for manual demonstration');
  refreshDatalists();
  updateAuditBadge();
  renderActiveScreen();
  showToast('Workspace cleared. Ready for live manual data entry.', 'toast-info');
}

// Helper: Refresh Dynamic Datalists & Form Selects
function refreshDatalists() {
  const courseList = document.getElementById('courses-datalist');
  if (courseList) {
    courseList.innerHTML = State.courses.map(c => `<option value="${c.code}">${c.name} (${c.dept}) - ${c.type || 'THEORY'}</option>`).join('');
  }

  const roomList = document.getElementById('rooms-datalist');
  if (roomList) {
    roomList.innerHTML = State.rooms.map(r => `<option value="${r.id}">${r.building} (${r.capacity} Seats)</option>`).join('');
  }

  const studentList = document.getElementById('students-datalist');
  if (studentList) {
    studentList.innerHTML = State.students.map(s => `<option value="${s.id}">${s.name} (${s.department})</option>`).join('');
  }

  const grievanceCourse = document.getElementById('grievance-course');
  if (grievanceCourse && State.courses.length > 0) {
    grievanceCourse.innerHTML = State.courses.map(c => `<option value="${c.code}">${c.code} — ${c.name}</option>`).join('');
  }

  const studentDept = document.getElementById('add-student-dept');
  if (studentDept && State.departments.length > 0) {
    studentDept.innerHTML = State.departments.map(d => `<option value="${d.id}">${d.id} — ${d.name}</option>`).join('');
  }
}

// ==========================================================================
// 6. Modal Dialogs & Form Actions
// ==========================================================================

function setupModals() {
  document.querySelectorAll('.btn-close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-backdrop');
      if (modal) closeModal(modal.id);
    });
  });

  // Modal Backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  const marksCourseInput = document.getElementById('marks-course-code');
  if (marksCourseInput) {
    marksCourseInput.addEventListener('input', autoDetectCourseType);
    marksCourseInput.addEventListener('change', autoDetectCourseType);
  }

  ['marks-q1', 'marks-q2', 'marks-q3'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', calcTheoryQuizAverage);
      el.addEventListener('change', calcTheoryQuizAverage);
    }
  });

  // Add / Update Student Form
  const formAddStudent = document.getElementById('form-add-student');
  if (formAddStudent) {
    formAddStudent.addEventListener('submit', (e) => {
      e.preventDefault();
      const origId = document.getElementById('edit-student-orig-id')?.value.trim() || '';
      const id = document.getElementById('add-student-id').value.trim();
      const name = document.getElementById('add-student-name').value.trim();
      const email = document.getElementById('add-student-email').value.trim();
      const dept = document.getElementById('add-student-dept').value;
      const progInput = document.getElementById('add-student-program')?.value.trim();
      const program = progInput || `B.Sc. in ${dept}`;
      const sem = parseInt(document.getElementById('add-student-sem').value);
      const activeVal = document.getElementById('add-student-active')?.value;
      const active = activeVal !== 'false';
      const contact = document.getElementById('add-student-contact').value.trim();

      if (origId) {
        if (id !== origId && State.students.some(s => s.id === id)) {
          showToast(`Error: Student ID '${id}' already exists!`, 'toast-error');
          return;
        }
        const stu = State.students.find(s => s.id === origId);
        if (!stu) return;

        stu.id = id;
        stu.name = name;
        stu.email = email;
        stu.department = dept;
        stu.program = program;
        stu.semester = sem;
        stu.active = active;
        stu.contact = contact;

        if (id !== origId) {
          State.marks.forEach(m => { if (m.studentId === origId) m.studentId = id; });
          State.attendance.forEach(a => { if (a.studentId === origId) a.studentId = id; });
          State.results.forEach(r => { if (r.studentId === origId) r.studentId = id; });
          State.seats.forEach(s => { if (s.studentId === origId) s.studentId = id; });
          State.applications.forEach(a => { if (a.studentId === origId) a.studentId = id; });
        }

        const linkedUser = State.users.find(u => u.id === origId);
        if (linkedUser) {
          linkedUser.id = id;
          linkedUser.name = name;
          linkedUser.email = email;
          linkedUser.active = active;
        }

        logAudit('STUDENT', `Updated student record: ${name} (${id}, Dept: ${dept}, Sem: ${sem})`);
      } else {
        if (State.students.some(s => s.id === id)) {
          showToast(`Error: Student ID '${id}' already exists!`, 'toast-error');
          return;
        }
        State.students.push({ id, name, email, department: dept, program, semester: sem, contact, active });
        logAudit('STUDENT', `Enrolled new student: ${name} (${id}, Dept: ${dept}, Sem: ${sem})`);
      }

      closeModal('modal-add-student');
      formAddStudent.reset();
      refreshDatalists();
      renderStudents();
      renderOverview();
      renderAttendance();
      renderMarks();
      renderResults();
      renderRoomsAndSeating();
      renderUsers();
      renderReports();
      showToast(origId ? `Student ${id} updated successfully!` : 'Student record created successfully!', 'toast-success');
    });
  }

  // Add / Update Course Form
  const formAddCourse = document.getElementById('form-add-course');
  if (formAddCourse) {
    formAddCourse.addEventListener('submit', (e) => {
      e.preventDefault();
      const origCode = document.getElementById('edit-course-orig-code')?.value.trim().toUpperCase() || '';
      const code = document.getElementById('add-course-code').value.trim().toUpperCase();
      const name = document.getElementById('add-course-title').value.trim();
      const dept = document.getElementById('add-course-dept').value.trim().toUpperCase();
      const credits = parseFloat(document.getElementById('add-course-credits').value) || 3.0;
      const type = document.getElementById('add-course-type')?.value || 'THEORY';
      const sem = parseInt(document.getElementById('add-course-sem').value) || 1;
      const teacher = document.getElementById('add-course-teacher').value.trim() || 'Prof. Faculty';

      if (origCode) {
        if (code !== origCode && State.courses.some(c => c.code === code)) {
          showToast(`Error: Course code '${code}' already exists!`, 'toast-error');
          return;
        }
        const course = State.courses.find(c => c.code === origCode);
        if (!course) return;

        course.code = code;
        course.name = name;
        course.dept = dept;
        course.credits = credits;
        course.type = type;
        course.semester = sem;
        course.teacher = teacher;

        if (code !== origCode) {
          State.marks.forEach(m => { if (m.course === origCode) m.course = code; });
          State.exams.forEach(ex => { if (ex.course === origCode) ex.course = code; });
          State.applications.forEach(ap => { if (ap.course === origCode) ap.course = code; });
        }

        logAudit('CURRICULUM', `Updated ${type} course: ${code} - ${name} (${credits} Credits, Sem ${sem})`);
      } else {
        if (State.courses.some(c => c.code === code)) {
          showToast(`Error: Course code '${code}' already exists!`, 'toast-error');
          return;
        }
        State.courses.push({ code, name, dept, credits, type, semester: sem, teacher, enrolledCount: 0 });
        logAudit('CURRICULUM', `Created ${type} course: ${code} - ${name} (${credits} Credits, Sem ${sem})`);
      }

      closeModal('modal-add-course');
      formAddCourse.reset();
      refreshDatalists();
      renderDepartments();
      renderExams();
      renderMarks();
      renderReports();
      showToast(origCode ? `Course ${code} updated successfully!` : `Course ${code} registered successfully!`, 'toast-success');
    });
  }

  // Add / Update Department Form
  const formAddDept = document.getElementById('form-add-dept');
  if (formAddDept) {
    formAddDept.addEventListener('submit', (e) => {
      e.preventDefault();
      const origId = document.getElementById('edit-dept-orig-id')?.value.trim().toUpperCase() || '';
      const id = document.getElementById('add-dept-id').value.trim().toUpperCase();
      const name = document.getElementById('add-dept-name').value.trim();
      const head = document.getElementById('add-dept-head').value.trim() || 'Department Head';
      const programs = document.getElementById('add-dept-programs').value.trim() || `B.Sc. in ${id}`;

      if (origId) {
        if (id !== origId && State.departments.some(d => d.id === id)) {
          showToast(`Error: Department ID '${id}' already exists!`, 'toast-error');
          return;
        }
        const deptObj = State.departments.find(d => d.id === origId);
        if (!deptObj) return;

        deptObj.id = id;
        deptObj.name = name;
        deptObj.head = head;
        deptObj.programs = programs;

        if (id !== origId) {
          State.students.forEach(s => { if (s.department === origId) s.department = id; });
          State.courses.forEach(c => { if (c.dept === origId) c.dept = id; });
        }

        logAudit('DEPARTMENT', `Updated department: ${id} - ${name} (Head: ${head})`);
      } else {
        if (State.departments.some(d => d.id === id)) {
          showToast(`Error: Department ID '${id}' already exists!`, 'toast-error');
          return;
        }
        State.departments.push({ id, name, head, programs, coursesCount: 0 });
        logAudit('DEPARTMENT', `Created department: ${id} - ${name} (Head: ${head})`);
      }

      closeModal('modal-add-dept');
      formAddDept.reset();
      refreshDatalists();
      renderDepartments();
      renderStudents();
      renderReports();
      showToast(origId ? `Department ${id} updated successfully!` : `Department ${id} added successfully!`, 'toast-success');
    });
  }

  // Add / Update Room Form
  const formAddRoom = document.getElementById('form-add-room');
  if (formAddRoom) {
    formAddRoom.addEventListener('submit', (e) => {
      e.preventDefault();
      const origId = document.getElementById('edit-room-orig-id')?.value.trim().toUpperCase() || '';
      const id = document.getElementById('add-room-id').value.trim().toUpperCase();
      const building = document.getElementById('add-room-building').value.trim();
      const capacity = parseInt(document.getElementById('add-room-capacity').value) || 40;
      const availVal = document.getElementById('add-room-status')?.value;
      const available = availVal !== 'false';
      const facilities = document.getElementById('add-room-facilities').value.trim() || 'Standard';

      if (origId) {
        if (id !== origId && State.rooms.some(r => r.id === id)) {
          showToast(`Error: Room code '${id}' already exists!`, 'toast-error');
          return;
        }
        const roomObj = State.rooms.find(r => r.id === origId);
        if (!roomObj) return;

        roomObj.id = id;
        roomObj.building = building;
        roomObj.capacity = capacity;
        roomObj.available = available;
        roomObj.facilities = facilities;

        if (id !== origId) {
          State.exams.forEach(ex => { if (ex.room === origId) ex.room = id; });
          State.seats.forEach(s => { if (s.room === origId) s.room = id; });
        }

        logAudit('FACILITY', `Updated examination room: ${id} in ${building} (${capacity} Seats, ${available ? 'AVAILABLE' : 'MAINTENANCE'})`);
      } else {
        if (State.rooms.some(r => r.id === id)) {
          showToast(`Error: Room code '${id}' already exists!`, 'toast-error');
          return;
        }
        State.rooms.push({ id, building, capacity, available, facilities });
        logAudit('FACILITY', `Registered room: ${id} in ${building} (${capacity} Seats)`);
      }

      closeModal('modal-add-room');
      formAddRoom.reset();
      refreshDatalists();
      renderRoomsAndSeating();
      renderExams();
      showToast(origId ? `Room ${id} updated successfully!` : `Examination room ${id} added successfully!`, 'toast-success');
    });
  }

  // Assign / Update Seat Form
  const formEditSeat = document.getElementById('form-edit-seat');
  if (formEditSeat) {
    formEditSeat.addEventListener('submit', (e) => {
      e.preventDefault();
      const editSeatId = document.getElementById('edit-seat-id')?.value.trim() || '';
      const examId = document.getElementById('seat-exam-id').value.trim().toUpperCase();
      const room = document.getElementById('seat-room-id').value.trim().toUpperCase();
      const studentId = document.getElementById('seat-student-id').value.trim();
      const seatNum = parseInt(document.getElementById('seat-number').value) || 1;

      const seatConflict = State.seats.find(s => s.seatId !== editSeatId && s.examId === examId && s.room === room && Number(s.seatNum) === seatNum);
      if (seatConflict) {
        showToast(`Seat ${seatNum} in ${room} for ${examId} is already occupied by ${seatConflict.studentId}!`, 'toast-error');
        return;
      }

      if (editSeatId) {
        const seatObj = State.seats.find(s => s.seatId === editSeatId);
        if (!seatObj) return;
        seatObj.examId = examId;
        seatObj.room = room;
        seatObj.studentId = studentId;
        seatObj.seatNum = seatNum;
        logAudit('FACILITY', `Updated seat assignment ${editSeatId}: Seat ${seatNum} for ${studentId} (${room} / ${examId})`);
      } else {
        const newSeatId = `SA-${String(State.seats.length + 1).padStart(3, '0')}`;
        State.seats.push({ seatId: newSeatId, examId, room, studentId, seatNum });
        logAudit('FACILITY', `Assigned ${newSeatId}: Seat ${seatNum} to ${studentId} in ${room} (${examId})`);
      }

      closeModal('modal-edit-seat');
      formEditSeat.reset();
      renderRoomsAndSeating();
      showToast(editSeatId ? `Seat ${seatNum} updated!` : `Seat ${seatNum} assigned to ${studentId}!`, 'toast-success');
    });
  }

  // Record / Update Attendance Form
  const formAttendance = document.getElementById('form-record-attendance');
  if (formAttendance) {
    formAttendance.addEventListener('submit', (e) => {
      e.preventDefault();
      const origStudent = document.getElementById('edit-att-orig-student')?.value.trim() || '';
      const origExam = document.getElementById('edit-att-orig-exam')?.value.trim() || '';
      const examId = document.getElementById('att-exam-id').value.trim();
      const studentId = document.getElementById('att-student-id').value.trim();
      const status = document.getElementById('att-status').value;
      const remarks = document.getElementById('att-remarks').value.trim() || 'Verified';
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      let rec = origStudent
        ? State.attendance.find(a => a.studentId === origStudent && (!origExam || a.examId === origExam))
        : State.attendance.find(a => a.studentId === studentId && a.examId === examId);

      if (rec) {
        rec.examId = examId;
        rec.studentId = studentId;
        rec.status = status;
        rec.time = now;
        rec.remarks = remarks;
        logAudit('ATTENDANCE', `Updated attendance: ${studentId} marked ${status} for ${examId} (${remarks})`);
      } else {
        State.attendance.push({
          id: 'ATT-' + String(State.attendance.length + 1).padStart(3, '0'),
          examId: examId,
          studentId: studentId,
          status: status,
          time: now,
          remarks: remarks
        });
        logAudit('ATTENDANCE', `Recorded attendance: ${studentId} marked ${status} for ${examId}`);
      }

      closeModal('modal-record-attendance');
      formAttendance.reset();
      renderAttendance();
      showToast(`Attendance saved: ${studentId} marked ${status}`, 'toast-success');
    });
  }

  // Update Invigilator / Duty Roster Form
  const formEditInvig = document.getElementById('form-edit-invigilator');
  if (formEditInvig) {
    formEditInvig.addEventListener('submit', (e) => {
      e.preventDefault();
      const teacherId = document.getElementById('edit-invig-id').value.trim();
      const name = document.getElementById('invig-name').value.trim();
      const email = document.getElementById('invig-email').value.trim();
      const designation = document.getElementById('invig-designation').value.trim();
      const assignedExamId = document.getElementById('invig-exam-select').value;

      const user = State.users.find(u => u.id === teacherId);
      if (!user) return;

      const oldLabel = `${user.name} (${user.id})`;
      const newLabel = `${name} (${user.id})`;
      user.name = name;
      user.email = email;
      user.designation = designation;

      State.exams.forEach(ex => {
        if (ex.invigilator && (ex.invigilator.includes(teacherId) || ex.invigilator === oldLabel)) {
          if (assignedExamId === 'NONE' || ex.id !== assignedExamId) {
            ex.invigilator = 'Unassigned';
          } else {
            ex.invigilator = newLabel;
          }
        }
      });

      if (assignedExamId && assignedExamId !== 'NONE') {
        const targetExam = State.exams.find(ex => ex.id === assignedExamId);
        if (targetExam) {
          targetExam.invigilator = newLabel;
        }
      }

      logAudit('SCHEDULING', `Updated invigilator ${name} (${teacherId}) — Duty: ${assignedExamId === 'NONE' ? 'Available' : assignedExamId}`);

      closeModal('modal-edit-invigilator');
      renderInvigilators();
      renderExams();
      renderUsers();
      showToast(`Invigilator ${name} updated successfully!`, 'toast-success');
    });
  }

  // Schedule / Update Exam Form with Conflict Engine
  const formScheduleExam = document.getElementById('form-schedule-exam');
  if (formScheduleExam) {
    formScheduleExam.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('edit-exam-id')?.value.trim() || '';
      const course = document.getElementById('exam-course').value.trim().toUpperCase();
      const type = document.getElementById('exam-type').value;
      const sem = parseInt(document.getElementById('exam-sem').value);
      const date = document.getElementById('exam-date').value;
      const start = document.getElementById('exam-start').value;
      const end = document.getElementById('exam-end').value;
      const room = document.getElementById('exam-room').value.trim().toUpperCase();
      const invigilator = document.getElementById('exam-invigilator').value.trim() || 'Unassigned';
      const status = document.getElementById('exam-status')?.value || 'SCHEDULED';

      if (start >= end) {
        showToast('Invalid Time Order: Start time must precede end time!', 'toast-error');
        return;
      }

      if (status !== 'CANCELLED') {
        const conflict = checkSchedulingConflict(room, date, start, end, invigilator, editId || null);
        if (conflict) {
          showToast(conflict, 'toast-error');
          return;
        }
      }

      if (editId) {
        const examObj = State.exams.find(ex => ex.id === editId);
        if (!examObj) return;
        examObj.course = course;
        examObj.type = type;
        examObj.semester = sem;
        examObj.date = date;
        examObj.startTime = start;
        examObj.endTime = end;
        examObj.room = room;
        examObj.invigilator = invigilator;
        examObj.status = status;
        logAudit('SCHEDULING', `Updated exam slot ${editId} (${course} in ${room}, ${date} ${start}-${end}, ${status})`);
      } else {
        const newId = `EX-2026-${String(State.exams.length + 1).padStart(3, '0')}`;
        State.exams.push({ id: newId, course, type, semester: sem, date, startTime: start, endTime: end, room, invigilator, status });
        logAudit('SCHEDULING', `Scheduled exam slot ${newId} (${course} in ${room}, ${date} ${start}-${end})`);
      }

      closeModal('modal-schedule-exam');
      formScheduleExam.reset();
      renderExams();
      renderInvigilators();
      renderOverview();
      showToast(editId ? `Examination slot ${editId} updated cleanly!` : 'Examination slot confirmed without conflicts!', 'toast-success');
    });
  }

  // Enter / Update Marks Form with Theory vs Lab Boundary Enforcement
  const formMarks = document.getElementById('form-enter-marks');
  if (formMarks) {
    formMarks.addEventListener('submit', (e) => {
      e.preventDefault();
      const sid = document.getElementById('marks-student-id').value.trim();
      const course = document.getElementById('marks-course-code').value.trim().toUpperCase() || 'CSE221';
      const scheme = document.getElementById('marks-course-type')?.value || 'THEORY';

      let total = 0;
      let att = 0, asg = 0, pres = 0, mid = 0, fin = 0, labRep = 0, labPerf = 0;
      let q1 = null, q2 = null, q3 = null, quizAvg = 0;

      if (scheme === 'LAB') {
        att = parseFloat(document.getElementById('marks-lab-att').value) || 0;
        labRep = parseFloat(document.getElementById('marks-lab-rep').value) || 0;
        labPerf = parseFloat(document.getElementById('marks-lab-perf').value) || 0;
        fin = parseFloat(document.getElementById('marks-lab-fin').value) || 0;

        if (att < 0 || att > 10) { showToast('Lab Attendance score must be between 0 and 10.0', 'toast-error'); return; }
        if (labRep < 0 || labRep > 25) { showToast('Lab Report score must be between 0 and 25.0', 'toast-error'); return; }
        if (labPerf < 0 || labPerf > 25) { showToast('Lab Performance score must be between 0 and 25.0', 'toast-error'); return; }
        if (fin < 0 || fin > 40) { showToast('Lab Final Exam score must be between 0 and 40.0', 'toast-error'); return; }

        total = parseFloat((att + labRep + labPerf + fin).toFixed(2));
      } else {
        // THEORY: Attendance (7), Assignment (5), Quizzes 1,2,3 (15 each, avg 15), Presentation (8), Midterm (25), Final Exam (40) = 100
        att = parseFloat(document.getElementById('marks-att').value) || 0;
        asg = parseFloat(document.getElementById('marks-asg').value) || 0;

        const q1Val = document.getElementById('marks-q1')?.value.trim();
        const q2Val = document.getElementById('marks-q2')?.value.trim();
        const q3Val = document.getElementById('marks-q3')?.value.trim();
        if (q1Val !== '' && !isNaN(q1Val)) q1 = parseFloat(q1Val);
        if (q2Val !== '' && !isNaN(q2Val)) q2 = parseFloat(q2Val);
        if (q3Val !== '' && !isNaN(q3Val)) q3 = parseFloat(q3Val);

        const qAvgVal = document.getElementById('marks-q-avg')?.value.trim();
        if (qAvgVal !== '' && !isNaN(qAvgVal)) {
          quizAvg = parseFloat(qAvgVal);
        } else {
          const vals = [q1, q2, q3].filter(v => v !== null && !isNaN(v));
          quizAvg = vals.length > 0 ? parseFloat((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2)) : 0;
        }

        pres = parseFloat(document.getElementById('marks-pres').value) || 0;
        mid = parseFloat(document.getElementById('marks-mid').value) || 0;
        fin = parseFloat(document.getElementById('marks-fin').value) || 0;

        if (att < 0 || att > 7) { showToast('Theory Attendance score must be between 0 and 7.0', 'toast-error'); return; }
        if (asg < 0 || asg > 5) { showToast('Assignment score must be between 0 and 5.0', 'toast-error'); return; }
        if (q1 !== null && (q1 < 0 || q1 > 15)) { showToast('Quiz 1 score must be between 0 and 15.0', 'toast-error'); return; }
        if (q2 !== null && (q2 < 0 || q2 > 15)) { showToast('Quiz 2 score must be between 0 and 15.0', 'toast-error'); return; }
        if (q3 !== null && (q3 < 0 || q3 > 15)) { showToast('Quiz 3 score must be between 0 and 15.0', 'toast-error'); return; }
        if (quizAvg < 0 || quizAvg > 15) { showToast('Quiz Average score must be between 0 and 15.0', 'toast-error'); return; }
        if (pres < 0 || pres > 8) { showToast('Presentation score must be between 0 and 8.0', 'toast-error'); return; }
        if (mid < 0 || mid > 25) { showToast('Midterm score must be between 0 and 25.0', 'toast-error'); return; }
        if (fin < 0 || fin > 40) { showToast('Final Exam score must be between 0 and 40.0', 'toast-error'); return; }

        total = parseFloat((att + asg + quizAvg + pres + mid + fin).toFixed(2));
      }

      const maxScore = 100.0;
      const percentage = (total / maxScore) * 100.0;
      const grade = calculateGrade(percentage);
      const remark = getGradeRemark(grade);
      const point = getGradePoint(grade);

      let m = State.marks.find(x => x.studentId === sid && x.course === course);
      const isUpdate = Boolean(m);
      if (m) {
        m.type = scheme;
        m.att = att;
        m.asg = asg;
        m.q1 = q1;
        m.q2 = q2;
        m.q3 = q3;
        m.quizAvg = quizAvg;
        m.pres = pres;
        m.mid = mid;
        m.fin = fin;
        m.labRep = labRep;
        m.labPerf = labPerf;
        m.total = total;
        m.grade = grade;
      } else {
        State.marks.push({
          course,
          studentId: sid,
          type: scheme,
          att,
          asg,
          q1,
          q2,
          q3,
          quizAvg,
          pres,
          mid,
          fin,
          labRep,
          labPerf,
          total,
          grade
        });
      }

      logAudit('ASSESSMENT', `${isUpdate ? 'Updated' : 'Recorded'} ${scheme} assessment marks for examinee ${sid} in ${course}: Total ${total}/${maxScore} (${percentage.toFixed(1)}% - Grade: ${grade} [${point.toFixed(2)}, ${remark}])`);

      closeModal('modal-enter-marks');
      formMarks.reset();
      renderMarks();
      renderOverview();
      renderReports();
      showToast(`${isUpdate ? 'Marks updated!' : 'Marks saved!'} Total: ${total} / 100 (${percentage.toFixed(1)}%) — Grade: ${grade} (${point.toFixed(2)} - ${remark})`, 'toast-success');
    });
  }

  // Update Result Form
  const formEditResult = document.getElementById('form-edit-result');
  if (formEditResult) {
    formEditResult.addEventListener('submit', (e) => {
      e.preventDefault();
      const resultId = document.getElementById('edit-result-id').value.trim();
      const sem = parseInt(document.getElementById('res-edit-sem').value) || 5;
      const gpa = parseFloat(document.getElementById('res-edit-gpa').value);
      const cgpa = parseFloat(document.getElementById('res-edit-cgpa').value);
      const published = document.getElementById('res-edit-published').value === 'true';

      if (isNaN(gpa) || gpa < 0 || gpa > 4.0 || isNaN(cgpa) || cgpa < 0 || cgpa > 4.0) {
        showToast('GPA and CGPA must be between 0.00 and 4.00', 'toast-error');
        return;
      }

      const res = State.results.find(r => r.resultId === resultId);
      if (!res) return;

      res.semester = sem;
      res.gpa = parseFloat(gpa.toFixed(2));
      res.cgpa = parseFloat(cgpa.toFixed(2));
      res.published = published;

      logAudit('RESULTS', `Updated semester result ${resultId} (${res.studentId}): GPA ${res.gpa.toFixed(2)}, CGPA ${res.cgpa.toFixed(2)}, ${published ? 'PUBLISHED' : 'DRAFT'}`);

      closeModal('modal-edit-result');
      renderResults();
      renderOverview();
      renderReports();
      showToast(`Result ${resultId} updated successfully!`, 'toast-success');
    });
  }

  // Submit / Update Grievance Form
  const formGrievance = document.getElementById('form-submit-grievance');
  if (formGrievance) {
    formGrievance.addEventListener('submit', (e) => {
      e.preventDefault();
      const editAppId = document.getElementById('edit-app-id')?.value.trim() || '';
      const studentId = document.getElementById('grievance-student-id')?.value.trim() || '252-15-869';
      const type = document.getElementById('grievance-type').value;
      const course = document.getElementById('grievance-course').value;
      const desc = document.getElementById('grievance-desc').value.trim();

      if (editAppId) {
        const appObj = State.applications.find(a => a.id === editAppId);
        if (!appObj) return;
        const status = document.getElementById('grievance-status')?.value || appObj.status;
        const comments = document.getElementById('grievance-comments')?.value.trim() || appObj.comments;

        appObj.studentId = studentId;
        appObj.type = type;
        appObj.course = course;
        appObj.desc = desc;
        appObj.status = status;
        appObj.comments = comments;

        logAudit('GRIEVANCE', `Updated application ${editAppId} (${type} for ${course}, Status: ${status})`);
      } else {
        const newId = `APP-2026-${String(State.applications.length + 1).padStart(3, '0')}`;
        State.applications.push({
          id: newId,
          studentId: studentId,
          type: type,
          course: course,
          desc: desc,
          status: 'PENDING',
          date: new Date().toISOString().split('T')[0],
          comments: 'Submitted by student'
        });
        logAudit('GRIEVANCE', `Lodged application ${newId} (${type} for ${course})`);
      }

      closeModal('modal-submit-grievance');
      formGrievance.reset();
      renderApplications();
      renderOverview();
      showToast(editAppId ? `Application ${editAppId} updated successfully!` : 'Application lodged successfully!', 'toast-success');
    });
  }

  // Update Audit History Form
  const formEditHistory = document.getElementById('form-edit-history');
  if (formEditHistory) {
    formEditHistory.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('edit-history-id').value.trim();
      const entry = State.history.find(h => h.id === id);
      if (!entry) return;

      entry.time = document.getElementById('hist-edit-time').value.trim();
      entry.category = document.getElementById('hist-edit-cat').value;
      entry.desc = document.getElementById('hist-edit-desc').value.trim();
      entry.initiator = document.getElementById('hist-edit-init').value.trim();

      saveState();
      updateAuditBadge();
      renderHistory();
      closeModal('modal-edit-history');
      showToast('Audit log entry updated and saved!', 'toast-success');
    });
  }

  // Provision / Update User Form
  const formEditUser = document.getElementById('form-edit-user');
  if (formEditUser) {
    formEditUser.addEventListener('submit', (e) => {
      e.preventDefault();
      const origId = document.getElementById('edit-user-orig-id')?.value.trim() || '';
      const id = document.getElementById('user-form-id').value.trim();
      const name = document.getElementById('user-form-name').value.trim();
      const email = document.getElementById('user-form-email').value.trim();
      const role = document.getElementById('user-form-role').value;
      const active = document.getElementById('user-form-active').value === 'true';
      const designation = document.getElementById('user-form-designation').value.trim();

      if (origId) {
        if (id !== origId && State.users.some(u => u.id === id)) {
          showToast(`Error: User ID '${id}' already exists!`, 'toast-error');
          return;
        }
        const userObj = State.users.find(u => u.id === origId);
        if (!userObj) return;

        userObj.id = id;
        userObj.name = name;
        userObj.email = email;
        userObj.role = role;
        userObj.active = active;
        userObj.designation = designation;

        const linkedStu = State.students.find(s => s.id === origId);
        if (linkedStu) {
          linkedStu.id = id;
          linkedStu.name = name;
          linkedStu.email = email;
          linkedStu.active = active;
        }

        logAudit('AUTH', `Updated user account: ${name} (${id}, Role: ${role})`);
      } else {
        if (State.users.some(u => u.id === id)) {
          showToast(`Error: User ID '${id}' already exists!`, 'toast-error');
          return;
        }
        State.users.push({
          id,
          name,
          email,
          role,
          designation,
          active,
          created: new Date().toISOString().split('T')[0]
        });
        logAudit('AUTH', `Provisioned new user account: ${name} (${id}, Role: ${role})`);
      }

      closeModal('modal-edit-user');
      formEditUser.reset();
      updateUserBadge();
      renderUsers();
      renderInvigilators();
      renderStudents();
      showToast(origId ? `User ${name} updated!` : `User ${name} provisioned!`, 'toast-success');
    });
  }
}

// --- Modal Openers for Add & Update Modes across All Sections ---

function openNewStudentModal() {
  document.getElementById('edit-student-orig-id').value = '';
  document.getElementById('student-modal-title').textContent = 'Add New Student Record';
  document.getElementById('student-submit-btn').textContent = 'Save Student';
  document.getElementById('form-add-student').reset();
  document.getElementById('add-student-active').value = 'true';
  openModal('modal-add-student');
}

function openEditStudentModal(id) {
  const s = State.students.find(x => x.id === id);
  if (!s) return;
  document.getElementById('edit-student-orig-id').value = s.id;
  document.getElementById('student-modal-title').textContent = `Update Student Record — ${s.id}`;
  document.getElementById('student-submit-btn').textContent = 'Update Student';
  document.getElementById('add-student-id').value = s.id;
  document.getElementById('add-student-name').value = s.name;
  document.getElementById('add-student-email').value = s.email;
  document.getElementById('add-student-dept').value = s.department;
  document.getElementById('add-student-program').value = s.program || `B.Sc. in ${s.department}`;
  document.getElementById('add-student-sem').value = s.semester;
  document.getElementById('add-student-active').value = String(Boolean(s.active));
  document.getElementById('add-student-contact').value = s.contact || '';
  openModal('modal-add-student');
}

function openNewCourseModal() {
  document.getElementById('edit-course-orig-code').value = '';
  document.getElementById('course-modal-title').textContent = 'Add Curriculum Course';
  document.getElementById('course-submit-btn').textContent = 'Save Course';
  document.getElementById('form-add-course').reset();
  openModal('modal-add-course');
}

function openEditCourseModal(code) {
  const c = State.courses.find(x => x.code === code);
  if (!c) return;
  document.getElementById('edit-course-orig-code').value = c.code;
  document.getElementById('course-modal-title').textContent = `Update Course — ${c.code}`;
  document.getElementById('course-submit-btn').textContent = 'Update Course';
  document.getElementById('add-course-code').value = c.code;
  document.getElementById('add-course-title').value = c.name;
  document.getElementById('add-course-dept').value = c.dept;
  document.getElementById('add-course-credits').value = c.credits;
  document.getElementById('add-course-type').value = c.type || 'THEORY';
  document.getElementById('add-course-sem').value = c.semester;
  document.getElementById('add-course-teacher').value = c.teacher || '';
  openModal('modal-add-course');
}

function openNewDeptModal() {
  document.getElementById('edit-dept-orig-id').value = '';
  document.getElementById('dept-modal-title').textContent = 'Add Academic Department';
  document.getElementById('dept-submit-btn').textContent = 'Save Department';
  document.getElementById('form-add-dept').reset();
  openModal('modal-add-dept');
}

function openEditDeptModal(id) {
  const d = State.departments.find(x => x.id === id);
  if (!d) return;
  document.getElementById('edit-dept-orig-id').value = d.id;
  document.getElementById('dept-modal-title').textContent = `Update Department — ${d.id}`;
  document.getElementById('dept-submit-btn').textContent = 'Update Department';
  document.getElementById('add-dept-id').value = d.id;
  document.getElementById('add-dept-name').value = d.name;
  document.getElementById('add-dept-head').value = d.head || '';
  document.getElementById('add-dept-programs').value = d.programs || '';
  openModal('modal-add-dept');
}

function openNewExamModal() {
  document.getElementById('edit-exam-id').value = '';
  document.getElementById('exam-modal-title').textContent = 'Schedule Examination Slot';
  document.getElementById('exam-submit-btn').textContent = 'Confirm Schedule';
  document.getElementById('form-schedule-exam').reset();
  document.getElementById('exam-status').value = 'SCHEDULED';
  openModal('modal-schedule-exam');
}

function openEditExamModal(id) {
  const ex = State.exams.find(x => x.id === id);
  if (!ex) return;
  document.getElementById('edit-exam-id').value = ex.id;
  document.getElementById('exam-modal-title').textContent = `Update Examination Slot — ${ex.id}`;
  document.getElementById('exam-submit-btn').textContent = 'Update Schedule';
  document.getElementById('exam-course').value = ex.course;
  document.getElementById('exam-type').value = ex.type;
  document.getElementById('exam-sem').value = ex.semester;
  document.getElementById('exam-date').value = ex.date;
  document.getElementById('exam-start').value = ex.startTime;
  document.getElementById('exam-end').value = ex.endTime;
  document.getElementById('exam-room').value = ex.room;
  document.getElementById('exam-invigilator').value = ex.invigilator || 'Unassigned';
  document.getElementById('exam-status').value = ex.status || 'SCHEDULED';
  openModal('modal-schedule-exam');
}

function openNewRoomModal() {
  document.getElementById('edit-room-orig-id').value = '';
  document.getElementById('room-modal-title').textContent = 'Add Examination Room';
  document.getElementById('room-submit-btn').textContent = 'Save Room';
  document.getElementById('form-add-room').reset();
  document.getElementById('add-room-status').value = 'true';
  openModal('modal-add-room');
}

function openEditRoomModal(id) {
  const r = State.rooms.find(x => x.id === id);
  if (!r) return;
  document.getElementById('edit-room-orig-id').value = r.id;
  document.getElementById('room-modal-title').textContent = `Update Examination Room — ${r.id}`;
  document.getElementById('room-submit-btn').textContent = 'Update Room';
  document.getElementById('add-room-id').value = r.id;
  document.getElementById('add-room-building').value = r.building;
  document.getElementById('add-room-capacity').value = r.capacity;
  document.getElementById('add-room-status').value = String(Boolean(r.available));
  document.getElementById('add-room-facilities').value = r.facilities || '';
  openModal('modal-add-room');
}

function openNewSeatModal() {
  document.getElementById('edit-seat-id').value = '';
  document.getElementById('seat-modal-title').textContent = 'Assign Examinee Seat';
  document.getElementById('seat-submit-btn').textContent = 'Save Seat Assignment';
  document.getElementById('form-edit-seat').reset();
  if (State.exams.length > 0) document.getElementById('seat-exam-id').value = State.exams[0].id;
  if (State.rooms.length > 0) document.getElementById('seat-room-id').value = State.rooms[0].id;
  document.getElementById('seat-number').value = State.seats.length + 1;
  openModal('modal-edit-seat');
}

function openEditSeatModal(seatId) {
  const s = State.seats.find(x => x.seatId === seatId);
  if (!s) return;
  document.getElementById('edit-seat-id').value = s.seatId;
  document.getElementById('seat-modal-title').textContent = `Update Seat Assignment — ${s.seatId}`;
  document.getElementById('seat-submit-btn').textContent = 'Update Seat';
  document.getElementById('seat-exam-id').value = s.examId;
  document.getElementById('seat-room-id').value = s.room;
  document.getElementById('seat-student-id').value = s.studentId;
  document.getElementById('seat-number').value = s.seatNum;
  openModal('modal-edit-seat');
}

function openNewAttendanceModal() {
  document.getElementById('edit-att-orig-student').value = '';
  document.getElementById('edit-att-orig-exam').value = '';
  document.getElementById('att-modal-title').textContent = 'Record Examinee Attendance';
  document.getElementById('att-submit-btn').textContent = 'Save Attendance';
  document.getElementById('form-record-attendance').reset();
  if (State.exams.length > 0) document.getElementById('att-exam-id').value = State.exams[0].id;
  openModal('modal-record-attendance');
}

function openEditAttendanceModal(studentId) {
  const rec = State.attendance.find(a => a.studentId === studentId);
  const defaultExam = rec ? rec.examId : (State.exams.length > 0 ? State.exams[0].id : 'EX-2026-001');
  document.getElementById('edit-att-orig-student').value = rec ? rec.studentId : '';
  document.getElementById('edit-att-orig-exam').value = rec ? rec.examId : '';
  document.getElementById('att-modal-title').textContent = `Update Attendance — ${studentId}`;
  document.getElementById('att-submit-btn').textContent = 'Update Attendance';
  document.getElementById('att-exam-id').value = defaultExam;
  document.getElementById('att-student-id').value = studentId;
  document.getElementById('att-status').value = rec ? rec.status : 'PRESENT';
  document.getElementById('att-remarks').value = rec ? (rec.remarks || '') : 'Hall verified';
  openModal('modal-record-attendance');
}

function openEditInvigilatorModal(teacherId) {
  const t = State.users.find(u => u.id === teacherId);
  if (!t) return;
  document.getElementById('edit-invig-id').value = t.id;
  document.getElementById('invig-id').value = t.id;
  document.getElementById('invig-name').value = t.name;
  document.getElementById('invig-email').value = t.email;
  document.getElementById('invig-designation').value = t.designation;

  const examSel = document.getElementById('invig-exam-select');
  if (examSel) {
    examSel.innerHTML = `<option value="NONE">— Available (Unassigned) —</option>` +
      State.exams.map(e => `<option value="${e.id}">${e.id} · ${e.course} (${e.date} ${e.startTime}, ${e.room})</option>`).join('');
    const currentAssigned = State.exams.find(e => e.invigilator && (e.invigilator.includes(t.id) || e.invigilator.includes(t.name)));
    examSel.value = currentAssigned ? currentAssigned.id : 'NONE';
  }
  openModal('modal-edit-invigilator');
}

function openEditResultModal(resultId) {
  const r = State.results.find(x => x.resultId === resultId);
  if (!r) return;
  document.getElementById('edit-result-id').value = r.resultId;
  document.getElementById('res-edit-id').value = r.resultId;
  document.getElementById('res-edit-student').value = r.studentId;
  document.getElementById('res-edit-sem').value = r.semester;
  document.getElementById('res-edit-gpa').value = Number(r.gpa).toFixed(2);
  document.getElementById('res-edit-cgpa').value = Number(r.cgpa).toFixed(2);
  document.getElementById('res-edit-published').value = String(Boolean(r.published));
  openModal('modal-edit-result');
}

function openNewAppModal() {
  document.getElementById('edit-app-id').value = '';
  document.getElementById('grievance-modal-title').textContent = 'Submit Academic Grievance or Recheck';
  document.getElementById('grievance-submit-btn').textContent = 'Submit Application';
  document.getElementById('form-submit-grievance').reset();
  const reviewFields = document.getElementById('grievance-review-fields');
  if (reviewFields) reviewFields.style.display = 'none';
  const defaultSid = State.currentRole === 'STUDENT' ? '252-15-869' : (State.students.length > 0 ? State.students[0].id : '252-15-869');
  document.getElementById('grievance-student-id').value = defaultSid;
  openModal('modal-submit-grievance');
}

function openEditAppModal(appId) {
  const a = State.applications.find(x => x.id === appId);
  if (!a) return;
  document.getElementById('edit-app-id').value = a.id;
  document.getElementById('grievance-modal-title').textContent = `Update / Review Application — ${a.id}`;
  document.getElementById('grievance-submit-btn').textContent = 'Update Application';
  document.getElementById('grievance-student-id').value = a.studentId;
  document.getElementById('grievance-type').value = a.type;
  document.getElementById('grievance-course').value = a.course || 'CSE221';
  document.getElementById('grievance-desc').value = a.desc;
  document.getElementById('grievance-status').value = a.status;
  document.getElementById('grievance-comments').value = a.comments || '';
  const reviewFields = document.getElementById('grievance-review-fields');
  if (reviewFields) reviewFields.style.display = 'block';
  openModal('modal-submit-grievance');
}

function openEditHistoryModal(id) {
  const h = State.history.find(x => x.id === id);
  if (!h) return;
  document.getElementById('edit-history-id').value = h.id;
  document.getElementById('hist-edit-time').value = h.time;
  document.getElementById('hist-edit-cat').value = h.category;
  document.getElementById('hist-edit-desc').value = h.desc;
  document.getElementById('hist-edit-init').value = h.initiator;
  openModal('modal-edit-history');
}

function openNewUserModal(defaultRole = 'TEACHER') {
  document.getElementById('edit-user-orig-id').value = '';
  document.getElementById('user-modal-title').textContent = 'Provision User Account';
  document.getElementById('user-submit-btn').textContent = 'Save User';
  document.getElementById('form-edit-user').reset();
  document.getElementById('user-form-role').value = defaultRole;
  document.getElementById('user-form-active').value = 'true';
  openModal('modal-edit-user');
}

function openEditUserModal(userId) {
  const u = State.users.find(x => x.id === userId);
  if (!u) return;
  document.getElementById('edit-user-orig-id').value = u.id;
  document.getElementById('user-modal-title').textContent = `Update User Account — ${u.id}`;
  document.getElementById('user-submit-btn').textContent = 'Update User';
  document.getElementById('user-form-id').value = u.id;
  document.getElementById('user-form-name').value = u.name;
  document.getElementById('user-form-email').value = u.email;
  document.getElementById('user-form-role').value = u.role;
  document.getElementById('user-form-active').value = String(Boolean(u.active));
  document.getElementById('user-form-designation').value = u.designation || '';
  openModal('modal-edit-user');
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'flex';
  requestAnimationFrame(() => {
    el.classList.add('open');
  });
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => {
    if (!el.classList.contains('open')) {
      el.style.display = 'none';
    }
  }, 260);
}

// Toast Alert with fluid spring timing
let toastTimer = null;
function showToast(message, type = 'toast-info') {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;

  if (toastTimer) clearTimeout(toastTimer);

  toast.textContent = message;
  toast.className = '';
  toast.classList.add('show', type);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
