import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useAppSelector } from "@/hooks/useRedux";
import { BookOpen, Users, Star, TrendingUp, DollarSign, BarChart3 } from "lucide-react";
const TrainerDashboard = () => {
    const { userName, userId } = useAppSelector((s) => s.auth);
    const courses = useAppSelector((s) => s.courses.courses);
    const trainerCourses = courses.filter((c) => c.trainerId === "t1"); // mock: use first trainer
    const totalStudents = trainerCourses.reduce((sum, c) => sum + c.enrolled, 0);
    const totalRevenue = trainerCourses.reduce((sum, c) => sum + c.price * c.enrolled, 0);
    const avgRating = (trainerCourses.reduce((sum, c) => sum + c.rating, 0) / (trainerCourses.length || 1)).toFixed(1);
    const stats = [
        { label: "My Courses", value: trainerCourses.length, icon: BookOpen, color: "text-info" },
        { label: "Total Students", value: totalStudents.toLocaleString(), icon: Users, color: "text-success" },
        { label: "Avg Rating", value: avgRating, icon: Star, color: "text-star" },
        { label: "Revenue", value: `₹${(totalRevenue / 1000).toFixed(0)}K`, icon: DollarSign, color: "text-accent" },
    ];
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground", children: ["Welcome, ", userName?.split(" ")[0], "! \uD83C\uDF93"] }), _jsx("p", { className: "text-muted-foreground", children: "Your teaching overview" })] }), _jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: stats.map((stat) => (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: stat.label }), _jsx(stat.icon, { className: `h-5 w-5 ${stat.color}` })] }), _jsx("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: stat.value })] }, stat.label))) }), _jsxs("div", { children: [_jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-4", children: "Your Courses" }), _jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: trainerCourses.map((course) => (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { children: [_jsx("span", { className: "inline-block rounded-md bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent", children: course.category }), _jsx("h4", { className: "mt-2 font-display font-bold text-card-foreground", children: course.title })] }), _jsx("span", { className: `rounded-full px-2 py-0.5 text-xs font-medium ${course.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`, children: course.status })] }), _jsxs("div", { className: "mt-3 flex items-center gap-4 text-sm text-muted-foreground", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Users, { className: "h-3.5 w-3.5" }), " ", course.enrolled] }), _jsxs("span", { className: "flex items-center gap-1 text-star", children: [_jsx(Star, { className: "h-3.5 w-3.5 fill-current" }), " ", course.rating] }), _jsxs("span", { children: ["\u20B9", course.price] })] })] }, course.id))) })] })] }));
};
export default TrainerDashboard;
