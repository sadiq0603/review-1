export const getWeakStudents = (students, assessments)=>{

return students.filter(student=>{

const studentMarks =
assessments.filter(
a=>a.studentId===student.id
);

const avg =
studentMarks.reduce(
(sum,a)=>sum+a.marks,0
)/studentMarks.length || 0;

return avg < 40;

});

};