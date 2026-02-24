import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

function StudentManager(){

const { studentList, addStudent, deleteStudent } =
useContext(AppContext);

const [name, setName] = useState("");
const [email, setEmail] = useState("");

const handleAdd = () => {

addStudent({
id: Date.now().toString(),
name,
email
});

};

return(

<DashboardLayout>

<h2>Student Manager</h2>

<input
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<button onClick={handleAdd}>
Add Student
</button>

<h3>Student List</h3>

{studentList.map(student=>(

<div key={student.id}>

{student.name}

<button
onClick={()=>deleteStudent(student.id)}
>
Delete
</button>

</div>

))}

</DashboardLayout>

);

}

export default StudentManager;