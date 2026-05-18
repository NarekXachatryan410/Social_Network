import { createBrowserRouter, Navigate } from "react-router-dom";
import SignupPage from "../pages/auth/Signup";
import SigninPage from "../pages/auth/Signin";

export const router = createBrowserRouter([
    { path: '/', element: <Navigate to={"/signup"}/> },
    { path: '/signup', element: <SignupPage/> },
    { path: '/signin', element: <SigninPage/> }
])