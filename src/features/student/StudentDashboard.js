import React,{useContext} from "react";
import {AppContext} from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

function StudentDashboard(){

const {assessmentList} =
useContext(AppContext);

return(

<DashboardLayout>

<h2>Your Performance</h2>

{assessmentList.map(a=>(
<div key={a.id}>
Marks: {a.marks}
</div>
))}

</DashboardLayout>

);

}

export default StudentDashboard;