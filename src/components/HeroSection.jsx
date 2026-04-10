import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
const stats = [
    { value: "20+", label: "Courses" },
    { value: "8+", label: "Expert Trainers" },
    { value: "25K+", label: "Students" },
];
const HeroSection = () => {
    return (_jsx("section", { className: "bg-hero text-hero-foreground", children: _jsx("div", { className: "container py-16 md:py-24", children: _jsxs("div", { className: "grid gap-10 lg:grid-cols-2 lg:gap-16 items-center", children: [_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsx("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-accent", children: "\uD83D\uDE80 Learn from Industry Experts" }), _jsxs("h1", { className: "font-display text-4xl font-bold leading-tight md:text-5xl lg:text-[3.5rem]", children: ["Master New Skills with", " ", _jsx("span", { className: "text-accent", children: "Live Workshops" })] }), _jsx("p", { className: "max-w-lg text-hero-muted text-lg", children: "Join 25,000+ professionals upgrading their skills through expert-led workshops in AI, Cloud, Web Dev, and more." }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsx(Link, { to: "/courses", children: _jsxs(Button, { size: "lg", className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: ["Explore Courses ", _jsx(ArrowRight, { className: "ml-2 h-4 w-4" })] }) }), _jsx(Link, { to: "/login", children: _jsx(Button, { size: "lg", variant: "outline", className: "border-hero-muted/30 text-hero-foreground hover:bg-hero-foreground/10", children: "Join as Student" }) })] }), _jsx("div", { className: "flex gap-8 pt-2", children: stats.map((stat) => (_jsxs("div", { children: [_jsx("div", { className: "font-display text-2xl font-bold", children: stat.value }), _jsx("div", { className: "text-sm text-hero-muted", children: stat.label })] }, stat.label))) })] }), _jsx("div", { className: "animate-fade-in-up", style: { animationDelay: "0.2s" }, children: _jsx("img", { src: heroImage, alt: "Professionals collaborating in online workshop", className: "rounded-xl shadow-2xl w-full object-cover aspect-[4/3]" }) })] }) }) }));
};
export default HeroSection;
