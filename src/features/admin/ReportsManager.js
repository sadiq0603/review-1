import React, { useContext } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { AppContext } from "../../context/AppContext";

function ReportsManager() {

  const {
    studentList,
    assessmentList,
    courseList
  } = useContext(AppContext);

  // calculate average marks per student

  const getStudentAverage = (studentId) => {

    const studentMarks = assessmentList.filter(
      a => a.studentId === studentId
    );

    if (studentMarks.length === 0)
      return 0;

    const total =
      studentMarks.reduce(
        (sum, a) => sum + a.marks,
        0
      );

    return (total / studentMarks.length).toFixed(2);

  };

  // weak students

  const weakStudents =
    studentList.filter(student =>
      getStudentAverage(student.id) < 40
    );

  // overall average

  const overallAverage =
    assessmentList.length === 0
      ? 0
      :
      (
        assessmentList.reduce(
          (sum, a) => sum + a.marks,
          0
        ) / assessmentList.length
      ).toFixed(2);

  return (

    <DashboardLayout>

      <h1>Academic Reports</h1>

      <h3>Overall Average: {overallAverage}%</h3>

      <h3>Total Students: {studentList.length}</h3>

      <h3>Total Courses: {courseList.length}</h3>

      <hr />

      <h2>Student Performance Report</h2>

      {studentList.map(student => (

        <div key={student.id}
          style={{
            padding: "10px",
            border: "1px solid gray",
            margin: "10px"
          }}>

          <p>Name: {student.name}</p>

          <p>ID: {student.id}</p>

          <p>
            Average Marks:
            {getStudentAverage(student.id)}%
          </p>

        </div>

      ))}

      <hr />

      <h2>Weak Students (Below 40%)</h2>

      {weakStudents.length === 0
        ?
        <p>No weak students</p>
        :
        weakStudents.map(student => (

          <div key={student.id}
            style={{
              padding: "10px",
              background: "#ffe4e6",
              margin: "10px"
            }}>

            {student.name}

          </div>

        ))
      }

    </DashboardLayout>

  );

}

export default ReportsManager;