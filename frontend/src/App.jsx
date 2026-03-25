import Logo from './assets/Icon/logoGame.svg';
import GuestPage from "./pages/GuestPage/GuestPage";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/AuthPage/LoginForm/Login";
import Register from "./pages/AuthPage/RegisterForm/Register";
import Dashboard from "./pages/DashboardPage/Dashboard";
import { useAuth } from "./hooks";



function App() {

  const ProtectedRoute = ({ children }) => {
      const { isAuth, loading } = useAuth();

      if (loading) return <p>Загрузка...</p>;

      return isAuth ? children : <Navigate to="/login" />;
  };

  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<GuestPage logo={Logo} />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
