import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch } from "@/hooks/useRedux";
import { login } from "@/store/slices/authSlice";
import { mockStudents } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, GraduationCap } from "lucide-react";
const StudentLogin = () => {
    const [email, setEmail] = useState("student@demo.com");
    const [password, setPassword] = useState("demo123");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please fill all fields.");
            return;
        }
        const user = mockStudents[0];
        dispatch(login({ role: "student", userId: user.id, userName: user.name, email: user.email, avatar: user.avatar }));
        navigate("/student");
    };
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-hero p-4", children: _jsxs("div", { className: "w-full max-w-md animate-fade-in-up", children: [_jsxs("div", { className: "mb-8 flex items-center justify-center gap-2", children: [_jsx(Rocket, { className: "h-8 w-8 text-accent" }), _jsx("span", { className: "font-display text-2xl font-bold text-hero-foreground", children: "Workshop Hub" })] }), _jsxs("div", { className: "rounded-xl border border-sidebar-border bg-card p-8 shadow-2xl", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-6", children: [_jsx(GraduationCap, { className: "h-6 w-6 text-accent" }), _jsx("h2", { className: "font-display text-xl font-bold text-card-foreground", children: "Student Login" })] }), _jsxs("form", { onSubmit: handleLogin, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-card-foreground", children: "Email" }), _jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "password", className: "text-card-foreground", children: "Password" }), _jsx(Input, { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1" })] }), error && _jsx("p", { className: "text-sm text-destructive", children: error }), _jsx(Button, { type: "submit", className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: "Sign In" })] }), _jsxs("p", { className: "mt-4 text-center text-sm text-muted-foreground", children: ["Don't have an account?", " ", _jsx(Link, { to: "/signup/student", className: "text-accent hover:underline font-medium", children: "Sign Up" })] }), _jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Demo credentials are pre-filled." })] }), _jsxs("div", { className: "mt-4 flex items-center justify-center gap-4", children: [_jsx("button", { onClick: () => navigate("/"), className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "\u2190 Home" }), _jsx("span", { className: "text-hero-muted", children: "\u00B7" }), _jsx(Link, { to: "/login/trainer", className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "Trainer Login" }), _jsx("span", { className: "text-hero-muted", children: "\u00B7" }), _jsx(Link, { to: "/login/admin", className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "Admin Login" })] })] }) }));
};
export default StudentLogin;
