import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import LectorDashboard from './pages/LectorDashboard';
import BibliotecarioDashboard from './pages/BibliotecarioDashboard';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login"    element={!user ? <Login />    : <Navigate to="/" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

      <Route path="/" element={
        <PrivateRoute>
          {user?.rol === 'bibliotecario'
            ? <BibliotecarioDashboard />
            : <LectorDashboard />}
        </PrivateRoute>
      } />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;