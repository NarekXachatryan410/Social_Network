import { createBrowserRouter, Navigate } from "react-router-dom";
import SignupPage from "../pages/auth/Signup";

export const router = createBrowserRouter([
    { path: '/', element: <Navigate to={"/signup"}/> },
    { path: '/signup', element: <SignupPage/> }
])