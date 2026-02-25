import AdminDashboard from "../features/admin/AdminDashboard";
import StudentDashboard from "../features/student/StudentDashboard";
import LoginPage from "../features/auth/LoginPage";
import StudentManager from "../features/admin/StudentManager";
import AssessmentManager from "../features/admin/AssessmentManager";
import CourseManager from "../features/admin/CourseManager";
import OutcomeManager from "../features/admin/OutcomeManager";
import ReportsManager from "../features/admin/ReportsManager";

const routes = [

  { path: "/", element: <LoginPage /> },

  { path: "/admin", element: <AdminDashboard /> },

  { path: "/admin/students", element: <StudentManager /> },

  { path: "/admin/assessments", element: <AssessmentManager /> },

  { path: "/admin/courses", element: <CourseManager /> },

  { path: "/admin/outcomes", element: <OutcomeManager /> },

  { path: "/admin/reports", element: <ReportsManager /> },

  { path: "/student", element: <StudentDashboard /> }

];

export default routes;