import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const testimonials = [
    {
        quote: "The React bootcamp transformed my career. I landed my dream job within 2 months of completing the course!",
        name: "Aisha Bano",
        role: "Software Engineer at Infosys",
    },
    {
        quote: "Dr. Sharma's ML course is the most practical and well-structured course I've ever taken. Highly recommended!",
        name: "Rohit Mehta",
        role: "Data Analyst at Wipro",
    },
    {
        quote: "The AWS certification prep was exactly what I needed. Passed on my first attempt thanks to this platform.",
        name: "Divya Krishnan",
        role: "Cloud Engineer at TCS",
    },
    {
        quote: "Affordable, high-quality courses with real industry experts. This platform is a game-changer for Indian tech education.",
        name: "Suresh Yadav",
        role: "Freelance Developer",
    },
];
const TestimonialsSection = () => {
    return (_jsx("section", { className: "py-16 md:py-20 bg-secondary/50", children: _jsxs("div", { className: "container", children: [_jsx("h2", { className: "font-display text-3xl font-bold text-foreground text-center", children: "What Our Students Say" }), _jsx("div", { className: "mt-10 grid gap-6 sm:grid-cols-2", children: testimonials.map((t) => (_jsxs("div", { className: "rounded-xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("p", { className: "text-foreground italic leading-relaxed", children: ["\"", t.quote, "\""] }), _jsxs("div", { className: "mt-4", children: [_jsx("p", { className: "font-display font-bold text-card-foreground", children: t.name }), _jsx("p", { className: "text-sm text-muted-foreground", children: t.role })] })] }, t.name))) })] }) }));
};
export default TestimonialsSection;
