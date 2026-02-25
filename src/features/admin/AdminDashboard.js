import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import Card from "../../components/ui/Card";

const AdminDashboard = () => {

  const {
    studentList,
    assessmentList,
    getWeakStudents
  } = useContext(AppContext);

  const weakStudents = getWeakStudents();

  return (
    <DashboardLayout>

      <h2>Admin Dashboard</h2>

      <div style={{ display: "flex" }}>
        <Card title="Total Students" value={studentList.length} />
        <Card title="Total Assessments" value={assessmentList.length} />
        <Card title="Weak Students" value={weakStudents.length} />
      </div>

      <h3>Weak Students</h3>
      {weakStudents.map(s => (
        <div key={s.id}>{s.name}</div>
      ))}

    </DashboardLayout>
  );
};

export default AdminDashboard;