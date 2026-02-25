import React, { createContext, useState } from "react";
import {
  students,
  courses,
  assessments,
  outcomes
} from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [studentList, setStudentList] = useState(students);
  const [courseList, setCourseList] = useState(courses);
  const [assessmentList, setAssessmentList] = useState(assessments);
  const [outcomeList, setOutcomeList] = useState(outcomes);

  // ---------------- STUDENT MANAGEMENT ----------------

  const addStudent = (student) => {
    setStudentList([...studentList, student]);
  };

  const deleteStudent = (id) => {
    setStudentList(studentList.filter(s => s.id !== id));
  };

  // ---------------- COURSE MANAGEMENT ----------------

  const addCourse = (course) => {
    setCourseList([...courseList, course]);
  };

  const deleteCourse = (id) => {
    setCourseList(courseList.filter(c => c.id !== id));
  };

  // ---------------- ASSESSMENT MANAGEMENT ----------------

  const addAssessment = (assessment) => {
    setAssessmentList([...assessmentList, assessment]);
  };

  const updateMarks = (id, marks) => {
    setAssessmentList(
      assessmentList.map(a =>
        a.id === id ? { ...a, marks } : a
      )
    );
  };

  // ---------------- OUTCOME MANAGEMENT ----------------

  const addOutcome = (outcome) => {
    setOutcomeList([...outcomeList, outcome]);
  };

  // ---------------- ANALYTICS ----------------

  const getStudentAverage = (studentId) => {
    const studentMarks = assessmentList.filter(
      a => a.studentId === studentId
    );

    if (studentMarks.length === 0) return 0;

    return (
      studentMarks.reduce((sum, a) => sum + a.marks, 0) /
      studentMarks.length
    );
  };

  const getWeakStudents = () => {
    return studentList.filter(
      s => getStudentAverage(s.id) < 40
    );
  };

  return (
    <AppContext.Provider
      value={{
        studentList,
        courseList,
        assessmentList,
        outcomeList,

        addStudent,
        deleteStudent,

        addCourse,
        deleteCourse,

        addAssessment,
        updateMarks,

        addOutcome,

        getStudentAverage,
        getWeakStudents
      }}
    >
      {children}
    </AppContext.Provider>
  );
};