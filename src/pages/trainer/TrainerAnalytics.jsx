import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppSelector } from "@/hooks/useRedux";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, BookOpen, Star, DollarSign } from "lucide-react";
const COLORS = ["hsl(45, 88%, 62%)", "hsl(142, 72%, 40%)", "hsl(210, 92%, 55%)"];
const TrainerAnalytics = () => {
    const courses = useAppSelector((s) => s.courses.courses);
    const trainerCourses = courses.filter((c) => c.trainerId === "t1");
    const enrollmentData = trainerCourses.map((c) => ({
        name: c.title.slice(0, 20),
        students: c.enrolled,
    }));
    const revenueData = trainerCourses.map((c) => ({
        name: c.title.slice(0, 20),
        revenue: Math.round((c.price * c.enrolled) / 1000),
    }));
    const totalStudents = trainerCourses.reduce((s, c) => s + c.enrolled, 0);
    const totalRevenue = trainerCourses.reduce((s, c) => s + c.price * c.enrolled, 0);
    // Rating distribution (mock)
    const ratingData = [
        { name: "5 ★", value: 45 },
        { name: "4 ★", value: 35 },
        { name: "3 ★", value: 15 },
        { name: "< 3 ★", value: 5 },
    ];
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Your Analytics \uD83D\uDCC8" }), _jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
                    { label: "Total Students", value: totalStudents.toLocaleString(), icon: Users, color: "text-info" },
                    { label: "Active Courses", value: trainerCourses.length, icon: BookOpen, color: "text-success" },
                    { label: "Avg Rating", value: "4.6", icon: Star, color: "text-star" },
                    { label: "Revenue", value: `₹${(totalRevenue / 1000).toFixed(0)}K`, icon: DollarSign, color: "text-accent" },
                ].map((stat) => (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: stat.label }), _jsx(stat.icon, { className: `h-5 w-5 ${stat.color}` })] }), _jsx("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: stat.value })] }, stat.label))) }), _jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Students per Course" }), _jsx(ResponsiveContainer, { width: "100%", height: 240, children: _jsxs(BarChart, { data: enrollmentData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(214, 20%, 88%)" }), _jsx(XAxis, { dataKey: "name", tick: { fontSize: 10 } }), _jsx(YAxis, { tick: { fontSize: 11 } }), _jsx(Tooltip, {}), _jsx(Bar, { dataKey: "students", fill: "hsl(45, 88%, 62%)", radius: [4, 4, 0, 0] })] }) })] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Revenue per Course (\u20B9K)" }), _jsx(ResponsiveContainer, { width: "100%", height: 240, children: _jsxs(BarChart, { data: revenueData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(214, 20%, 88%)" }), _jsx(XAxis, { dataKey: "name", tick: { fontSize: 10 } }), _jsx(YAxis, { tick: { fontSize: 11 } }), _jsx(Tooltip, {}), _jsx(Bar, { dataKey: "revenue", fill: "hsl(142, 72%, 40%)", radius: [4, 4, 0, 0] })] }) })] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Rating Distribution" }), _jsx(ResponsiveContainer, { width: "100%", height: 240, children: _jsxs(PieChart, { children: [_jsx(Pie, { data: ratingData, cx: "50%", cy: "50%", innerRadius: 55, outerRadius: 90, paddingAngle: 4, dataKey: "value", label: ({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`, children: ratingData.map((_, i) => (_jsx(Cell, { fill: COLORS[i % COLORS.length] }, i))) }), _jsx(Tooltip, {})] }) })] })] })] }));
};
export default TrainerAnalytics;
