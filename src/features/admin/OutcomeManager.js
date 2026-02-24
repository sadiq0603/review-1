import React, { useContext, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { AppContext } from "../../context/AppContext";

function OutcomeManager() {

  const { outcomeList, addOutcome } = useContext(AppContext);

  const [courseId, setCourseId] = useState("");
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");

  const handleAddOutcome = () => {

    if (!courseId || !name || !target) {
      alert("Please fill all fields");
      return;
    }

    addOutcome({
      id: Date.now().toString(),
      courseId,
      name,
      target: Number(target)
    });

    setCourseId("");
    setName("");
    setTarget("");

  };

  return (

    <DashboardLayout>

      <h2>Outcome Manager</h2>

      <div style={{ marginBottom: "20px" }}>

        <input
          placeholder="Course ID"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        />

        <input
          placeholder="Outcome Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Target %"
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />

        <button onClick={handleAddOutcome}>
          Add Outcome
        </button>

      </div>

      <h3>Outcome List</h3>

      {outcomeList.map(outcome => (

        <div key={outcome.id}
          style={{
            padding: "10px",
            margin: "10px",
            border: "1px solid gray"
          }}>

          <p><b>Course:</b> {outcome.courseId}</p>

          <p><b>Name:</b> {outcome.name}</p>

          <p><b>Target:</b> {outcome.target}%</p>

        </div>

      ))}

    </DashboardLayout>

  );

}

export default OutcomeManager;