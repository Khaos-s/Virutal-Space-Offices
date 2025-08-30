import './App.css'
import { Routes, Route } from 'react-router-dom';
import { Toaster, toast } from 'sonner';

import PublicLayout from './layout/MainLayout';
import Home from './pages/Home'
import Register from './auth/Register';
import Login from './auth/Login';
import ProtectedRoutes from './context/ProtectedRoutes';

import AdminLayout from './layout/AdminLayout';
import Dashboard from './admin/Dashboard';
import AddNewOffice from './admin/AddNewOffice';
import Bookings from './admin/Bookings';
import ManageUsers from './admin/ManageUsers';
import ManageOffices from './admin/ManageOffices';
import Messages from './admin/Messages';
import Settings from './admin/Settings';
import Sidebar from './layout/SideBarLayout';





function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <Routes>

        {/* Admin routes */}
        <Route path="/admin" element={<ProtectedRoutes roles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manage" element={<ManageOffices />} />
            <Route path="manageuser" element={<ManageUsers />} />
            <Route path="add" element={<AddNewOffice />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Office Owner routes */}
        <Route path="/owner" element={<ProtectedRoutes roles={['OfficeOwner']} />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manage" element={<ManageOffices />} />
            <Route path="add" element={<AddNewOffice />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* User Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

      </Routes>
    </div>
  )
}

export default App
