import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { BookOpen, Users, DollarSign, TrendingUp, ShieldCheck, BarChart3, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const AdminDashboard = () => {
    const navigate = useNavigate();
    const { userName } = useAppSelector((s) => s.auth);
    const courses = useAppSelector((s) => s.courses.courses);
    const trainers = useAppSelector((s) => s.courses.trainers);
    const totalStudents = courses.reduce((sum, c) => sum + c.enrolled, 0);
    const totalRevenue = courses.reduce((sum, c) => sum + c.price * c.enrolled, 0);
    const stats = [
        { label: "Total Courses", value: courses.length, icon: BookOpen, color: "text-info" },
        { label: "Total Students", value: totalStudents.toLocaleString(), icon: Users, color: "text-success" },
        { label: "Total Trainers", value: trainers.length, icon: ShieldCheck, color: "text-accent" },
        { label: "Revenue", value: `₹${(totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign, color: "text-warning" },
    ];
    return (_jsxs("div", { className: "space-y-8 animate-fade-in-up pb-12", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Overview \uD83D\uDC51" }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Platform-wide statistics and management" })] }), _jsxs(Button, { variant: "outline", size: "sm", className: "gap-2 border-accent/20 text-accent hover:bg-accent/10", onClick: () => navigate('/admin/analytics'), children: [_jsx(BarChart3, { className: "h-4 w-4" }), " View Detailed Analytics ", _jsx(ChevronRight, { className: "h-4 w-4" })] })] }), _jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: stats.map((stat) => (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: stat.label }), _jsx(stat.icon, { className: `h-5 w-5 ${stat.color}` })] }), _jsx("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: stat.value })] }, stat.label))) }), _jsxs("div", { children: [_jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-4", children: "All Courses" }), _jsx("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b bg-muted/50", children: [_jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Course" }), _jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground hidden sm:table-cell", children: "Trainer" }), _jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground hidden md:table-cell", children: "Category" }), _jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Enrolled" }), _jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Price" })] }) }), _jsx("tbody", { children: courses.map((course) => {
                                        const trainer = trainers.find((t) => t.id === course.trainerId);
                                        return (_jsxs("tr", { className: "border-b last:border-0 hover:bg-muted/30 transition-colors", children: [_jsx("td", { className: "px-4 py-3 font-medium text-card-foreground", children: course.title }), _jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: trainer?.name }), _jsx("td", { className: "px-4 py-3 hidden md:table-cell", children: _jsx("span", { className: "rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent", children: course.category }) }), _jsx("td", { className: "px-4 py-3 text-right text-card-foreground", children: course.enrolled }), _jsxs("td", { className: "px-4 py-3 text-right text-card-foreground", children: ["\u20B9", course.price] })] }, course.id));
                                    }) })] }) })] })] }));
};
export default AdminDashboard;
