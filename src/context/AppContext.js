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

  // STUDENT MANAGEMENT

  const addStudent = (student) => {
    setStudentList([...studentList, student]);
  };

  const deleteStudent = (id) => {
    setStudentList(studentList.filter(s => s.id !== id));
  };

  // COURSE MANAGEMENT

  const addCourse = (course) => {
    setCourseList([...courseList, course]);
  };

  // ASSESSMENT MANAGEMENT

  const addAssessment = (assessment) => {
    setAssessmentList([...assessmentList, assessment]);
  };

  // OUTCOME MANAGEMENT

  const addOutcome = (outcome) => {
    setOutcomeList([...outcomeList, outcome]);
  };

  return (
    <AppContext.Provider value={{

      studentList,
      courseList,
      assessmentList,
      outcomeList,

      addStudent,
      deleteStudent,

      addCourse,

      addAssessment,

      addOutcome

    }}>
      {children}
    </AppContext.Provider>
  );
};