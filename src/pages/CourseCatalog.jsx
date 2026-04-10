import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { Search, Star, Clock, Users, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const allCategories = ["All", "AI & ML", "Cloud Computing", "Data Science", "DevOps", "React Development", "Cyber Security"];
const CourseCatalog = () => {
    const courses = useAppSelector((s) => s.courses.courses);
    const trainers = useAppSelector((s) => s.courses.trainers);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("popular");
    const filtered = useMemo(() => {
        let result = courses.filter((c) => c.status === "active");
        if (category !== "All")
            result = result.filter((c) => c.category === category);
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter((c) => c.title.toLowerCase().includes(q) ||
                c.category.toLowerCase().includes(q) ||
                trainers.find((t) => t.id === c.trainerId)?.name.toLowerCase().includes(q));
        }
        switch (sortBy) {
            case "rating": return [...result].sort((a, b) => b.rating - a.rating);
            case "price-low": return [...result].sort((a, b) => a.price - b.price);
            case "price-high": return [...result].sort((a, b) => b.price - a.price);
            case "popular": return [...result].sort((a, b) => b.enrolled - a.enrolled);
            default: return result;
        }
    }, [courses, trainers, search, category, sortBy]);
    return (_jsxs("div", { className: "min-h-screen flex flex-col", children: [_jsx(Navbar, {}), _jsxs("main", { className: "flex-1", children: [_jsx("section", { className: "bg-hero py-12", children: _jsxs("div", { className: "container text-center", children: [_jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-hero-foreground", children: "Explore Courses" }), _jsx("p", { className: "mt-2 text-hero-muted", children: "Find the perfect course to level up your skills" }), _jsxs("div", { className: "mx-auto mt-6 max-w-lg relative", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), _jsx(Input, { placeholder: "Search courses, topics, or trainers...", value: search, onChange: (e) => setSearch(e.target.value), className: "pl-10 bg-card border-border" })] })] }) }), _jsxs("section", { className: "container py-8", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-6", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Filter, { className: "h-4 w-4" }), " Category:"] }), allCategories.map((cat) => (_jsx("button", { onClick: () => setCategory(cat), className: `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${category === cat
                                            ? "bg-accent text-accent-foreground"
                                            : "bg-muted text-muted-foreground hover:text-foreground"}`, children: cat }, cat))), _jsxs("select", { value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "ml-auto rounded-lg border bg-card px-3 py-1.5 text-sm text-foreground", children: [_jsx("option", { value: "popular", children: "Most Popular" }), _jsx("option", { value: "rating", children: "Highest Rated" }), _jsx("option", { value: "price-low", children: "Price: Low \u2192 High" }), _jsx("option", { value: "price-high", children: "Price: High \u2192 Low" })] })] }), _jsxs("p", { className: "text-sm text-muted-foreground mb-4", children: [filtered.length, " courses found"] }), _jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((course) => {
                                    const trainer = trainers.find((t) => t.id === course.trainerId);
                                    return (_jsxs(Link, { to: `/course/${course.id}`, className: "group rounded-xl border bg-card p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all", children: [_jsx("span", { className: "inline-block rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent", children: course.category }), _jsx("h3", { className: "mt-3 font-display text-lg font-bold text-card-foreground group-hover:text-accent transition-colors", children: course.title }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground line-clamp-2", children: course.description }), _jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [trainer?.name, " \u00B7 ", trainer?.company] }), _jsxs("div", { className: "mt-3 flex items-center gap-4 text-sm", children: [_jsxs("span", { className: "flex items-center gap-1 text-star", children: [_jsx(Star, { className: "h-3.5 w-3.5 fill-current" }), " ", course.rating] }), _jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [_jsx(Clock, { className: "h-3.5 w-3.5" }), " ", course.duration] }), _jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [_jsx(Users, { className: "h-3.5 w-3.5" }), " ", course.enrolled.toLocaleString()] })] }), _jsxs("div", { className: "mt-3 flex items-center justify-between border-t pt-3", children: [_jsxs("span", { className: "font-display text-xl font-bold text-foreground", children: ["\u20B9", course.price] }), _jsx("span", { className: "text-sm font-medium text-accent", children: "View Details \u2192" })] })] }, course.id));
                                }) }), filtered.length === 0 && (_jsx("div", { className: "py-20 text-center", children: _jsx("p", { className: "text-lg text-muted-foreground", children: "No courses found matching your criteria." }) }))] })] }), _jsx(Footer, {})] }));
};
export default CourseCatalog;
