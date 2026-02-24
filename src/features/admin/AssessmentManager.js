import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

function AssessmentManager(){

const { assessmentList, addAssessment } =
useContext(AppContext);

const [marks,setMarks]=useState("");

return(

<DashboardLayout>

<h2>Assessments</h2>

<input
placeholder="Marks"
onChange={(e)=>setMarks(e.target.value)}
/>

<button onClick={()=>addAssessment({
id:Date.now().toString(),
marks:Number(marks)
})}>
Add Marks
</button>

{assessmentList.map(a=>(
<div key={a.id}>
Marks: {a.marks}
</div>
))}

</DashboardLayout>

);

}

export default AssessmentManager;