import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
const courses = [
    { id: "c1", category: "AI & ML", title: "Complete Machine Learning Bootcamp", trainer: "Dr. Ananya Sharma", org: "TechCorp India", rating: 4.6, price: "₹2499" },
    { id: "c2", category: "AI & ML", title: "Deep Learning with TensorFlow", trainer: "Karthik Iyer", org: "DataVerse Analytics", rating: 4.6, price: "₹2999" },
    { id: "c3", category: "Cloud Computing", title: "AWS Cloud Practitioner Masterclass", trainer: "Rajesh Kumar", org: "CloudPro Solutions", rating: 4.4, price: "₹1999" },
    { id: "c4", category: "DevOps", title: "Azure DevOps Complete Guide", trainer: "Rajesh Kumar", org: "CloudPro Solutions", rating: 4.7, price: "₹2299" },
    { id: "c5", category: "Data Science", title: "Data Science with Python", trainer: "Karthik Iyer", org: "DataVerse Analytics", rating: 4.5, price: "₹1799" },
    { id: "c6", category: "React Development", title: "React 18 - The Complete Guide", trainer: "Priya Patel", org: "WebForge Labs", rating: 4.9, price: "₹1599" },
];
const CoursesSection = () => {
    return (_jsx("section", { className: "py-16 md:py-20 bg-secondary/50", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "font-display text-3xl font-bold text-foreground", children: "Featured Courses" }), _jsx("p", { className: "mt-2 text-muted-foreground", children: "Handpicked by our team for maximum impact" })] }), _jsx("div", { className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: courses.map((course) => (_jsxs(Link, { to: `/course/${course.id}`, className: "group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1", children: [_jsx("span", { className: "inline-block rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent", children: course.category }), _jsx("h3", { className: "mt-3 font-display text-lg font-bold text-card-foreground group-hover:text-accent transition-colors", children: course.title }), _jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [course.trainer, " \u00B7 ", course.org] }), _jsxs("div", { className: "mt-3 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-1 text-star", children: [_jsx(Star, { className: "h-4 w-4 fill-current" }), _jsx("span", { className: "text-sm font-semibold", children: course.rating })] }), _jsx("span", { className: "font-display text-lg font-bold text-foreground", children: course.price })] })] }, course.id))) }), _jsx("div", { className: "mt-10 text-center", children: _jsx(Link, { to: "/courses", children: _jsx(Button, { variant: "outline", size: "lg", children: "View All Courses" }) }) })] }) }));
};
export default CoursesSection;
