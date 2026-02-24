import React from "react";
import { BarChart, Bar, XAxis, YAxis } from "recharts";

function PerformanceChart({ data }) {

  return (

    <BarChart width={400} height={300} data={data}>
      <XAxis dataKey="student" />
      <YAxis />
      <Bar dataKey="marks" fill="#2563eb"/>
    </BarChart>

  );

}

export default PerformanceChart;