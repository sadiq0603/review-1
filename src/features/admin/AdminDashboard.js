import React,{useContext} from "react";
import {AppContext} from "../../context/AppContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";

function AdminDashboard(){

const {studentList,assessmentList} =
useContext(AppContext);

const avg =
assessmentList.reduce(
(sum,a)=>sum+a.marks,0
)/assessmentList.length || 0;

return(

<DashboardLayout>

<h1>Admin Analytics Dashboard</h1>

<h3>Total Students: {studentList.length}</h3>

<h3>Average Marks: {avg.toFixed(2)}</h3>

</DashboardLayout>

);

}

export default AdminDashboard;