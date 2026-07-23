import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";



function App() {
  return (
    <BrowserRouter>
      
 <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />
                 <Route path="/register" element={<Register />} />

<Route
    path="/profile"
    element={<Profile />}
/>
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/users" element={<Users />} />

                <Route path="/reports" element={<Reports />} />

                <Route path="/settings" element={<Settings />} />

                <Route path="*" element={<NotFound />} />

            </Routes>
    </BrowserRouter>
  );
}

export default App;