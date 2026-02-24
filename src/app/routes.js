import AdminDashboard from "../features/admin/AdminDashboard";
import StudentDashboard from "../features/student/StudentDashboard";
import LoginPage from "../features/auth/LoginPage";
import StudentManager from "../features/admin/StudentManager";
import AssessmentManager from "../features/admin/AssessmentManager";

const routes = [

  {
    path: "/",
    element: <LoginPage />
  },

  {
    path: "/admin",
    element: <AdminDashboard />
  },

  {
    path: "/admin/students",
    element: <StudentManager />
  },

  {
    path: "/admin/assessments",
    element: <AssessmentManager />
  },

  {
    path: "/student",
    element: <StudentDashboard />
  }

];

export default routes;