import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

const StudentManager = () => {

  const { studentList, addStudent, deleteStudent } =
    useContext(AppContext);

  const [name, setName] = useState("");

  const handleAdd = () => {
    addStudent({
      id: Date.now().toString(),
      name
    });
    setName("");
  };

  return (
    <DashboardLayout>

      <h2>Student Manager</h2>

      <input
        placeholder="Student Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      {studentList.map(s => (
        <div key={s.id}>
          {s.name}
          <button onClick={() => deleteStudent(s.id)}>
            Delete
          </button>
        </div>
      ))}

    </DashboardLayout>
  );
};

export default StudentManager;