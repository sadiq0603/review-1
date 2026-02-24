import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layout/DashboardLayout";

function CourseManager(){

const { courseList, addCourse } =
useContext(AppContext);

const [name,setName]=useState("");

return(

<DashboardLayout>

<h2>Courses</h2>

<input
placeholder="Course Name"
onChange={(e)=>setName(e.target.value)}
/>

<button onClick={()=>addCourse({
id:Date.now().toString(),
name
})}>
Add Course
</button>

{courseList.map(course=>(
<div key={course.id}>
{course.name}
</div>
))}

</DashboardLayout>

);

}

export default CourseManager;