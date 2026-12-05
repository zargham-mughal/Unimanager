import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import Universities from "./Universities";
import Students from "./Students";
import Courses from "./Courses";
import Home from "./Home";
import Login from "./Loginpage";
function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/universities" element={<Universities />} />
                <Route path="/students" element={<Students />} />
                <Route path="/courses" element={<Courses />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
