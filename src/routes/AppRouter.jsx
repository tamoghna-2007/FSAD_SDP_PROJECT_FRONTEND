import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminRoute } from '../components/auth/AdminRoute'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { PublicOnlyRoute } from '../components/auth/PublicOnlyRoute'
import { AppLayout } from '../components/layout/AppLayout'
import { ROUTES } from '../constants/routes'
import { LoginPage } from '../pages/auth/LoginPage'
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { DashboardPage } from '../pages/dashboard/DashboardPage'
import { GroupsPage } from '../pages/groups/GroupsPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProjectsPage } from '../pages/projects/ProjectsPage'
import { SubmissionsPage } from '../pages/submissions/SubmissionsPage'
import { TasksPage } from '../pages/tasks/TasksPage'
import { UsersPage } from '../pages/users/UsersPage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path="/" element={<Navigate to={ROUTES.login} replace />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
        <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.dashboard} element={<DashboardPage />} />
          <Route element={<AdminRoute />}>
            <Route path={ROUTES.users} element={<UsersPage />} />
            <Route path={ROUTES.groups} element={<GroupsPage />} />
          </Route>
          <Route path={ROUTES.projects} element={<ProjectsPage />} />
          <Route path={ROUTES.tasks} element={<TasksPage />} />
          <Route path={ROUTES.submissions} element={<SubmissionsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
