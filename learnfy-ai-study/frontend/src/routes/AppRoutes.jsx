import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import Home from "../pages/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";

import NotesList from "../pages/Notes/NotesList";
import NoteDetails from "../pages/Notes/NoteDetails";
import CreateNote from "../pages/Notes/CreateNote";
import EditNote from "../pages/Notes/EditNote";

import Dashboard from "../pages/Student/Dashboard";
import Profile from "../pages/Student/Profile";
import ProgressPage from "../pages/Student/Progress";
import Settings from "../pages/Student/Settings";

import TeacherDashboard from "../pages/Teacher/Dashboard";
import AdminDashboard from "../pages/Admin/AdminDashboard";

import AIChat from "../pages/AI/AIChat";
import PDFSummary from "../pages/AI/PDFSummary";
import QuizGenerator from "../pages/AI/QuizGenerator";
import StudyPlanner from "../pages/AI/StudyPlanner";
import Flashcards from "../pages/AI/Flashcards";

import StudyGroups from "../pages/Community/StudyGroups";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public pages with navbar + footer */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<NotesList />} />
        <Route path="/notes/:id" element={<NoteDetails />} />
      </Route>

      {/* Auth pages (split-screen branding layout) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Authenticated app (sidebar + navbar) */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="/notes/upload" element={<CreateNote />} />
        <Route path="/notes/:id/edit" element={<EditNote />} />

        <Route path="/ai/chat" element={<AIChat />} />
        <Route path="/ai/summary" element={<PDFSummary />} />
        <Route path="/ai/quiz" element={<QuizGenerator />} />
        <Route path="/ai/planner" element={<StudyPlanner />} />
        <Route path="/ai/flashcards" element={<Flashcards />} />

        <Route path="/groups" element={<StudyGroups />} />

        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute allowedRoles={["teacher", "admin"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Home />} />
    </Routes>
  );
}
