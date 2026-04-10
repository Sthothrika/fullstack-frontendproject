import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch } from "@/hooks/useRedux";
import { login } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, GraduationCap } from "lucide-react";
const StudentSignup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const handleSignup = (e) => {
        e.preventDefault();
        if (!name.trim() || !email || !password) {
            setError("Please fill all fields.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        // Simulate registration
        dispatch(login({
            role: "student",
            userId: `s${Date.now()}`,
            userName: name.trim(),
            email,
            avatar: `https://api.dicebear.com/7.x/personas/svg?seed=${encodeURIComponent(name.trim())}`,
        }));
        navigate("/student");
    };
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-hero p-4", children: _jsxs("div", { className: "w-full max-w-md animate-fade-in-up", children: [_jsxs("div", { className: "mb-8 flex items-center justify-center gap-2", children: [_jsx(Rocket, { className: "h-8 w-8 text-accent" }), _jsx("span", { className: "font-display text-2xl font-bold text-hero-foreground", children: "Workshop Hub" })] }), _jsxs("div", { className: "rounded-xl border border-sidebar-border bg-card p-8 shadow-2xl", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-6", children: [_jsx(GraduationCap, { className: "h-6 w-6 text-accent" }), _jsx("h2", { className: "font-display text-xl font-bold text-card-foreground", children: "Student Sign Up" })] }), _jsxs("form", { onSubmit: handleSignup, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "name", className: "text-card-foreground", children: "Full Name" }), _jsx(Input, { id: "name", placeholder: "Your full name", value: name, onChange: (e) => setName(e.target.value), className: "mt-1", maxLength: 100 })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-card-foreground", children: "Email" }), _jsx(Input, { id: "email", type: "email", placeholder: "student@example.com", value: email, onChange: (e) => setEmail(e.target.value), className: "mt-1", maxLength: 255 })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "password", className: "text-card-foreground", children: "Password" }), _jsx(Input, { id: "password", type: "password", placeholder: "Min 6 characters", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "confirmPassword", className: "text-card-foreground", children: "Confirm Password" }), _jsx(Input, { id: "confirmPassword", type: "password", placeholder: "Re-enter password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), className: "mt-1" })] }), error && _jsx("p", { className: "text-sm text-destructive", children: error }), _jsx(Button, { type: "submit", className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: "Create Account" })] }), _jsxs("p", { className: "mt-4 text-center text-sm text-muted-foreground", children: ["Already have an account?", " ", _jsx(Link, { to: "/login/student", className: "text-accent hover:underline font-medium", children: "Sign In" })] })] }), _jsx("div", { className: "mt-4 flex items-center justify-center gap-4", children: _jsx("button", { onClick: () => navigate("/"), className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "\u2190 Home" }) })] }) }));
};
export default StudentSignup;
