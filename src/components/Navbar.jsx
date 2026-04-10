import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
const Navbar = () => {
    return (_jsx("nav", { className: "sticky top-0 z-50 glass-nav", children: _jsxs("div", { className: "container flex h-16 items-center justify-between", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2 font-display text-xl font-bold text-foreground", children: [_jsx(Rocket, { className: "h-5 w-5 text-accent" }), "Workshop Hub"] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Link, { to: "/courses", className: "hidden text-sm font-medium text-muted-foreground hover:text-foreground transition-colors sm:inline-block", children: "Courses" }), _jsx(Link, { to: "/login/student", children: _jsx(Button, { variant: "outline", size: "sm", children: "Student Login" }) }), _jsx(Link, { to: "/login/trainer", children: _jsx(Button, { size: "sm", className: "bg-primary text-primary-foreground hover:bg-primary/90", children: "Trainer Login" }) }), _jsx(Link, { to: "/login/admin", className: "hidden sm:inline-block", children: _jsx(Button, { variant: "ghost", size: "sm", children: "Admin" }) })] })] }) }));
};
export default Navbar;
