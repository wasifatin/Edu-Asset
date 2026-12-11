package com.examsphere.service;

import com.examsphere.model.Course;
import com.examsphere.model.Department;
import com.examsphere.storage.FileStorageService;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service managing departments, academic programs, courses, credit allocations,
 * instructor assignments, and student enrollments.
 *
 * @author EduAsset Team
 * @version 1.0
 */
public class CourseService {

    private static CourseService instance;

    private final FileStorageService storage;
    private final List<Department> departments;
    private final List<Course> courses;

    private CourseService() {
        this.storage = FileStorageService.getInstance();
        this.departments = new ArrayList<>(storage.loadDepartments());
        this.courses = new ArrayList<>(storage.loadCourses());
        if (this.departments.isEmpty() && this.courses.isEmpty()) {
            seedInitialData();
        }
    }

    public static synchronized CourseService getInstance() {
        if (instance == null) {
            instance = new CourseService();
        }
        return instance;
    }

    public synchronized void resetToSampleData() {
        this.departments.clear();
        this.courses.clear();
        seedInitialData();
    }

    private void seedInitialData() {
        // Seed departments
        Department cse = new Department("CSE", "Computer Science and Engineering");
        cse.setHeadOfDepartment("Dr. Sheak Rashed Haider");
        cse.addProgram("B.Sc. in CSE");
        cse.addProgram("M.Sc. in CSE");

        Department swe = new Department("SWE", "Software Engineering");
        swe.setHeadOfDepartment("Dr. Imran Mahmud");
        swe.addProgram("B.Sc. in SWE");

        Department eee = new Department("EEE", "Electrical and Electronic Engineering");
        eee.setHeadOfDepartment("Dr. Md. Shahid Ullah");
        eee.addProgram("B.Sc. in EEE");

        departments.add(cse);
        departments.add(swe);
        departments.add(eee);

        // Seed courses (demonstrating both fractional credits & Theory/Lab distributions)
        Course c1 = new Course("CSE221", "Object Oriented Programming", "CSE", 3.0, 5);
        c1.setCourseType("THEORY");
        c1.setTeacherId("TCH001");

        Course c2 = new Course("CSE222", "Object Oriented Programming Lab", "CSE", 1.5, 5);
        c2.setCourseType("LAB");
        c2.setTeacherId("TCH001");

        Course c3 = new Course("CSE223", "Database Management Systems", "CSE", 3.0, 5);
        c3.setCourseType("THEORY");
        c3.setTeacherId("TCH001");

        Course c4 = new Course("CSE224", "Database Management Systems Lab", "CSE", 1.5, 5);
        c4.setCourseType("LAB");
        c4.setTeacherId("TCH001");

        String[] cseRolls = {
                "252-15-035", "252-15-070", "252-15-170", "252-15-201", "252-15-223",
                "252-15-268", "252-15-273", "252-15-293", "252-15-331", "252-15-433",
                "252-15-471", "252-15-475", "252-15-489", "252-15-503", "252-15-532",
                "252-15-533", "252-15-594", "252-15-595", "252-15-599", "252-15-610",
                "252-15-620", "252-15-625", "252-15-635", "252-15-636", "252-15-730",
                "252-15-732", "252-15-764", "252-15-835", "252-15-852", "252-15-856",
                "252-15-859", "252-15-866", "252-15-869", "252-15-870", "252-15-871",
                "252-15-879", "252-15-880", "252-15-882", "252-15-884", "252-15-885",
                "252-15-888", "252-15-889", "252-15-892", "252-15-894", "252-15-896",
                "252-15-906", "252-15-911", "252-15-916", "252-15-970", "252-15-973"
        };
        for (String roll : cseRolls) {
            c1.enrollStudent(roll);
            c2.enrollStudent(roll);
            c3.enrollStudent(roll);
            c4.enrollStudent(roll);
        }

        Course c5 = new Course("SWE211", "Software Requirements and Modeling", "SWE", 3.0, 4);
        c5.setCourseType("THEORY");
        c5.setTeacherId("COORD001");

        Course c6 = new Course("EEE201", "Digital Logic & Electronic Circuits", "EEE", 3.0, 6);
        c6.setCourseType("THEORY");
        c6.setTeacherId("TCH002");

        courses.add(c1);
        courses.add(c2);
        courses.add(c3);
        courses.add(c4);
        courses.add(c5);
        courses.add(c6);

        cse.addCourse("CSE221");
        cse.addCourse("CSE222");
        cse.addCourse("CSE223");
        cse.addCourse("CSE224");
        swe.addCourse("SWE211");
        eee.addCourse("EEE201");

        storage.saveDepartments(departments);
        storage.saveCourses(courses);
    }

    // ─── Department Operations ──────────────────────────────────────────

    public synchronized void addDepartment(Department dept) {
        if (dept == null || dept.getDepartmentId() == null) return;
        if (getDepartmentById(dept.getDepartmentId()) == null) {
            departments.add(dept);
            storage.saveDepartments(departments);
        }
    }

    public synchronized void updateDepartment(Department dept) {
        if (dept == null) return;
        for (int i = 0; i < departments.size(); i++) {
            if (departments.get(i).getDepartmentId().equalsIgnoreCase(dept.getDepartmentId())) {
                departments.set(i, dept);
                storage.saveDepartments(departments);
                return;
            }
        }
    }

    public synchronized void deleteDepartment(String deptId) {
        if (deptId == null) return;
        departments.removeIf(d -> d.getDepartmentId().equalsIgnoreCase(deptId.trim()));
        storage.saveDepartments(departments);
    }

    public synchronized List<Department> getAllDepartments() {
        return new ArrayList<>(departments);
    }

    public synchronized Department getDepartmentById(String deptId) {
        if (deptId == null) return null;
        for (Department d : departments) {
            if (d.getDepartmentId().equalsIgnoreCase(deptId.trim())) {
                return d;
            }
        }
        return null;
    }

    // ─── Course Operations ──────────────────────────────────────────────

    public synchronized void addCourse(Course course) {
        if (course == null || course.getCourseCode() == null) return;
        if (getCourseByCode(course.getCourseCode()) == null) {
            courses.add(course);
            storage.saveCourses(courses);

            Department d = getDepartmentById(course.getDepartmentId());
            if (d != null) {
                d.addCourse(course.getCourseCode());
                storage.saveDepartments(departments);
            }
        }
    }

    public synchronized void updateCourse(Course course) {
        if (course == null) return;
        for (int i = 0; i < courses.size(); i++) {
            if (courses.get(i).getCourseCode().equalsIgnoreCase(course.getCourseCode())) {
                courses.set(i, course);
                storage.saveCourses(courses);
                return;
            }
        }
    }

    public synchronized void deleteCourse(String courseCode) {
        if (courseCode == null) return;
        courses.removeIf(c -> c.getCourseCode().equalsIgnoreCase(courseCode.trim()));
        for (Department d : departments) {
            d.removeCourse(courseCode);
        }
        storage.saveDepartments(departments);
        storage.saveCourses(courses);
    }

    public synchronized Course getCourseByCode(String courseCode) {
        if (courseCode == null) return null;
        for (Course c : courses) {
            if (c.getCourseCode().equalsIgnoreCase(courseCode.trim())) {
                return c;
            }
        }
        return null;
    }

    public synchronized List<Course> getAllCourses() {
        return new ArrayList<>(courses);
    }

    public synchronized List<Course> getCoursesByDepartment(String departmentId) {
        if (departmentId == null || departmentId.trim().isEmpty() || "ALL".equalsIgnoreCase(departmentId)) {
            return getAllCourses();
        }
        return courses.stream()
                .filter(c -> departmentId.equalsIgnoreCase(c.getDepartmentId()))
                .collect(Collectors.toList());
    }

    public synchronized List<Course> getCoursesBySemester(int semester) {
        if (semester <= 0) return getAllCourses();
        return courses.stream()
                .filter(c -> c.getSemester() == semester)
                .collect(Collectors.toList());
    }

    public synchronized void enrollStudent(String courseCode, String studentId) {
        Course c = getCourseByCode(courseCode);
        if (c != null && studentId != null) {
            c.enrollStudent(studentId);
            storage.saveCourses(courses);
        }
    }

    public synchronized void removeStudentFromCourse(String courseCode, String studentId) {
        Course c = getCourseByCode(courseCode);
        if (c != null && studentId != null) {
            c.removeStudent(studentId);
            storage.saveCourses(courses);
        }
    }

    public synchronized void assignTeacher(String courseCode, String teacherId) {
        Course c = getCourseByCode(courseCode);
        if (c != null) {
            c.setTeacherId(teacherId);
            storage.saveCourses(courses);
        }
    }
}

