import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
const categories = [
    "AI & ML", "Cloud Computing", "Data Science", "Cyber Security",
    "Web Development", "React Development", "HTML & CSS", "DevOps",
    "Blockchain", "Mobile App Development", "Software Engineering",
    "Networking", "Database Systems", "Operating Systems", "UI/UX Design",
];
const CategoriesSection = () => {
    return (_jsx("section", { className: "py-16 md:py-20 bg-background", children: _jsxs("div", { className: "container text-center", children: [_jsx("h2", { className: "font-display text-3xl font-bold text-foreground", children: "Browse by Category" }), _jsx("p", { className: "mt-2 text-muted-foreground", children: "15 specialized domains to choose from" }), _jsx("div", { className: "mt-8 flex flex-wrap justify-center gap-3", children: categories.map((cat) => (_jsx(Link, { to: `/courses?category=${encodeURIComponent(cat)}`, className: "rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground hover:border-accent", children: cat }, cat))) })] }) }));
};
export default CategoriesSection;
