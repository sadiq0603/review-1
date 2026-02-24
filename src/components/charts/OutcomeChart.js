import React from "react";
import { PieChart, Pie } from "recharts";

function OutcomeChart({ data }) {

  return (

    <PieChart width={400} height={300}>

      <Pie
        data={data}
        dataKey="achievement"
        nameKey="name"
        outerRadius={100}
      />

    </PieChart>

  );

}

export default OutcomeChart;