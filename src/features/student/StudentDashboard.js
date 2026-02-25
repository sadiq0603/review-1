import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import Card from "../../components/ui/Card";

function StudentDashboard(){

  const {
    assessmentList,
    getStudentAverage
  } = useContext(AppContext);

  const studentId = "S001";

  const avg = getStudentAverage(studentId);

  return(

    <DashboardLayout>

      <h2>Your Performance</h2>

      <Card title="Average Marks" value={avg} />

      {assessmentList
        .filter(a => a.studentId === studentId)
        .map(a => (
          <div key={a.id}>
            {a.name} : {a.marks}
          </div>
      ))}

    </DashboardLayout>

  );

}

export default StudentDashboard;