import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import History from "./pages/History";
import Profile from "./pages/profile";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import OfflineMap from "./pages/OfflineMap";
import MainLayout from "./layouts/MainLayout";
import Admin from "./pages/Admin";
import AdminRoute from "./components/AdminRoute";
import UserManagement from "./pages/UserManagement";

function App() {
  return (
    <>
      <ToastContainer />

      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

 <Route
  element={
    <ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>
  }
>

  <Route path="/dashboard" element={<Dashboard />} />

  <Route path="/contacts" element={<Contacts />} />

  <Route path="/history" element={<History />} />

  <Route path="/offline-map" element={<OfflineMap />} />

  <Route path="/profile" element={<Profile />} />

  <Route
  path="/admin"
  element={
    <AdminRoute>
      <Admin />
    </AdminRoute>
  }
/>

<Route
  path="/admin/users"
  element={
    <AdminRoute>
      <UserManagement />
    </AdminRoute>
  }
/>

</Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;