import { Route, Routes, Navigate } from 'react-router'
import SignupPage from '../assets/pages/SignupPage'
import LoginPage from '../assets/pages/LoginPage'
import UserDashboardPage from '../assets/pages/UserDashboardPage'
import AdminDashboardPage from '../assets/pages/AdminDashboardPage'

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path='/login' element={<LoginPage />} />
                <Route path='/signup' element={<SignupPage />} />
                <Route path='/user/dashboard' element={<UserDashboardPage />} />
                <Route path='/admin/dashboard' element={<AdminDashboardPage />} />
                <Route path='/*' element={<Navigate to={'/login'} />} />

            </Routes>
        </>
    )
}

export default AppRoutes
