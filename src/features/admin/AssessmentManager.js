import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

const AssessmentManager = () => {

  const { addAssessment } = useContext(AppContext);

  const [marks, setMarks] = useState("");

  const handleAdd = () => {
    addAssessment({
      id: Date.now().toString(),
      studentId: "S001",
      courseId: "C001",
      name: "Test",
      marks: Number(marks)
    });
    setMarks("");
  };

  return (
    <DashboardLayout>

      <h2>Assessment Manager</h2>

      <input
        placeholder="Marks"
        value={marks}
        onChange={e => setMarks(e.target.value)}
      />

      <button onClick={handleAdd}>Add Assessment</button>

    </DashboardLayout>
  );
};

export default AssessmentManager;