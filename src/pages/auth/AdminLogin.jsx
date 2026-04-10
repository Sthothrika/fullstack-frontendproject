import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch } from "@/hooks/useRedux";
import { login } from "@/store/slices/authSlice";
import { mockAdmins } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, ShieldCheck, RefreshCw } from "lucide-react";
const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let result = "";
    for (let i = 0; i < 6; i++)
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    return result;
};
const AdminLogin = () => {
    const [email, setEmail] = useState("admin@workshop.hub");
    const [password, setPassword] = useState("demo123");
    const [captchaInput, setCaptchaInput] = useState("");
    const [captcha, setCaptcha] = useState(generateCaptcha());
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const refreshCaptcha = useCallback(() => {
        setCaptcha(generateCaptcha());
        setCaptchaInput("");
    }, []);
    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please fill all fields.");
            return;
        }
        if (captchaInput !== captcha) {
            setError("CAPTCHA mismatch. Try again.");
            refreshCaptcha();
            return;
        }
        const user = mockAdmins[0];
        dispatch(login({ role: "admin", userId: user.id, userName: user.name, email: user.email, avatar: user.avatar }));
        navigate("/admin");
    };
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-hero p-4", children: _jsxs("div", { className: "w-full max-w-md animate-fade-in-up", children: [_jsxs("div", { className: "mb-8 flex items-center justify-center gap-2", children: [_jsx(Rocket, { className: "h-8 w-8 text-accent" }), _jsx("span", { className: "font-display text-2xl font-bold text-hero-foreground", children: "Workshop Hub" })] }), _jsxs("div", { className: "rounded-xl border border-sidebar-border bg-card p-8 shadow-2xl", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-6", children: [_jsx(ShieldCheck, { className: "h-6 w-6 text-accent" }), _jsx("h2", { className: "font-display text-xl font-bold text-card-foreground", children: "Admin Login" })] }), _jsxs("form", { onSubmit: handleLogin, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-card-foreground", children: "Email" }), _jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "password", className: "text-card-foreground", children: "Password" }), _jsx(Input, { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { className: "text-card-foreground", children: "CAPTCHA Verification" }), _jsxs("div", { className: "mt-1 flex items-center gap-3", children: [_jsx("div", { className: "flex-1 rounded-md bg-muted px-4 py-2.5 font-mono text-lg tracking-[0.3em] text-foreground select-none text-center line-through decoration-muted-foreground/30", children: captcha }), _jsx("button", { type: "button", onClick: refreshCaptcha, className: "rounded-md bg-muted p-2.5 text-muted-foreground hover:text-foreground transition-colors", children: _jsx(RefreshCw, { className: "h-4 w-4" }) })] }), _jsx(Input, { className: "mt-2", placeholder: "Enter CAPTCHA", value: captchaInput, onChange: (e) => setCaptchaInput(e.target.value) })] }), error && _jsx("p", { className: "text-sm text-destructive", children: error }), _jsx(Button, { type: "submit", className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: "Sign In as Admin" })] }), _jsx("p", { className: "mt-2 text-center text-xs text-muted-foreground", children: "Admin access requires CAPTCHA verification." })] }), _jsxs("div", { className: "mt-4 flex items-center justify-center gap-4", children: [_jsx("button", { onClick: () => navigate("/"), className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "\u2190 Home" }), _jsx("span", { className: "text-hero-muted", children: "\u00B7" }), _jsx(Link, { to: "/login/student", className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "Student Login" }), _jsx("span", { className: "text-hero-muted", children: "\u00B7" }), _jsx(Link, { to: "/login/trainer", className: "text-sm text-hero-muted hover:text-hero-foreground transition-colors", children: "Trainer Login" })] })] }) }));
};
export default AdminLogin;
