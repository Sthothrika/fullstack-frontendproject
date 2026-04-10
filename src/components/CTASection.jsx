import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
const CTASection = () => {
    return (_jsx("section", { className: "bg-hero py-16 md:py-20 text-hero-foreground", children: _jsxs("div", { className: "container text-center", children: [_jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold", children: "Ready to Start Learning?" }), _jsx("p", { className: "mx-auto mt-3 max-w-xl text-hero-muted text-lg", children: "Join thousands of professionals building their future with Workshop Hub" }), _jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-4", children: [_jsx(Link, { to: "/courses", children: _jsxs(Button, { size: "lg", className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: ["Browse Courses ", _jsx(ArrowRight, { className: "ml-2 h-4 w-4" })] }) }), _jsx(Link, { to: "/login", children: _jsx(Button, { size: "lg", variant: "outline", className: "border-hero-muted/30 text-hero-foreground hover:bg-hero-foreground/10", children: "Become a Trainer" }) })] })] }) }));
};
export default CTASection;
