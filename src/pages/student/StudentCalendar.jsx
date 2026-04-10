import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { useAppSelector } from "@/hooks/useRedux";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
const COLORS = ["hsl(45, 88%, 62%)", "hsl(142, 72%, 40%)", "hsl(210, 92%, 55%)", "hsl(0, 84%, 60%)"];
const StudentCalendar = () => {
    const quizResults = useAppSelector((s) => s.quiz.results);
    const attendance = useAppSelector((s) => s.quiz.attendance);
    const enrolledIds = useAppSelector((s) => s.courses.enrolledCourseIds);
    const courses = useAppSelector((s) => s.courses.courses);
    const calendarEvents = useAppSelector((s) => s.quiz.calendarEvents);
    const quizEnabled = useAppSelector((s) => s.quiz.quizEnabled);
    const enrolledCourses = courses.filter((c) => enrolledIds.includes(c.id));
    // Quiz performance chart data
    const quizChartData = quizResults.map((r) => {
        const course = courses.find((c) => c.id === r.courseId);
        return { name: course?.title?.slice(0, 20) || r.courseId, score: r.percentage };
    });
    // Attendance chart data
    const attendanceData = enrolledCourses.map((c) => ({
        name: c.title.slice(0, 15),
        attendance: attendance[c.id] || 0,
    }));
    // Completion donut data
    const completedCount = enrolledCourses.filter((c) => c.id === "c6").length;
    const inProgressCount = enrolledCourses.length - completedCount;
    const completionData = [
        { name: "Completed", value: completedCount },
        { name: "In Progress", value: inProgressCount },
    ];
    // Upcoming events
    const today = new Date().toISOString().split("T")[0];
    const upcomingEvents = calendarEvents
        .filter((e) => e.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 8);
    const eventColors = {
        class: "bg-success",
        quiz: "bg-info",
        assignment: "bg-destructive",
        exam: "bg-accent",
    };
    const eventLabels = {
        class: "🟢 Class",
        quiz: "🔵 Quiz",
        assignment: "🔴 Assignment",
        exam: "🟡 Exam",
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Calendar & Analytics" }), _jsxs("div", { children: [_jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-3", children: "Upcoming Events" }), _jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [upcomingEvents.map((event) => (_jsxs("div", { className: "flex items-center gap-3 rounded-xl border bg-card p-4 shadow-sm", children: [_jsx("div", { className: `h-3 w-3 rounded-full ${eventColors[event.type]} shrink-0` }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "text-sm font-medium text-card-foreground truncate", children: event.title }), _jsx("p", { className: "text-xs text-muted-foreground", children: new Date(event.date).toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" }) })] }), _jsx("span", { className: "text-xs text-muted-foreground", children: eventLabels[event.type] })] }, event.id))), upcomingEvents.length === 0 && _jsx("p", { className: "text-muted-foreground text-sm", children: "No upcoming events" })] }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground", children: [_jsx("span", { children: "\uD83D\uDFE2 Class" }), _jsx("span", { children: "\uD83D\uDD35 Quiz" }), _jsx("span", { children: "\uD83D\uDD34 Assignment" }), _jsx("span", { children: "\uD83D\uDFE1 Exam" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-3", children: "Available Quizzes" }), _jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: enrolledCourses.map((course) => {
                            const enabled = quizEnabled[course.id];
                            const taken = quizResults.some((r) => r.courseId === course.id);
                            const result = quizResults.find((r) => r.courseId === course.id);
                            return (_jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm", children: [_jsx("h4", { className: "font-display font-bold text-card-foreground text-sm", children: course.title }), taken && result ? (_jsxs("p", { className: "mt-2 text-sm text-success font-medium", children: ["Completed: ", result.percentage, "%"] })) : enabled ? (_jsx(Link, { to: `/student/quiz/${course.id}`, children: _jsx(Button, { size: "sm", className: "mt-2 bg-accent text-accent-foreground hover:bg-accent/90 text-xs", children: "Take Quiz (15 min)" }) })) : (_jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Quiz not enabled yet" }))] }, course.id));
                        }) })] }), _jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Quiz Performance" }), quizChartData.length > 0 ? (_jsx(ResponsiveContainer, { width: "100%", height: 220, children: _jsxs(BarChart, { data: quizChartData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(214, 20%, 88%)" }), _jsx(XAxis, { dataKey: "name", tick: { fontSize: 11 } }), _jsx(YAxis, { domain: [0, 100], tick: { fontSize: 11 } }), _jsx(Tooltip, {}), _jsx(Bar, { dataKey: "score", fill: "hsl(45, 88%, 62%)", radius: [4, 4, 0, 0] })] }) })) : (_jsx("p", { className: "text-sm text-muted-foreground py-8 text-center", children: "No quiz results yet" }))] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Attendance by Course" }), _jsx(ResponsiveContainer, { width: "100%", height: 220, children: _jsxs(BarChart, { data: attendanceData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(214, 20%, 88%)" }), _jsx(XAxis, { dataKey: "name", tick: { fontSize: 11 } }), _jsx(YAxis, { domain: [0, 100], tick: { fontSize: 11 } }), _jsx(Tooltip, {}), _jsx(Bar, { dataKey: "attendance", fill: "hsl(142, 72%, 40%)", radius: [4, 4, 0, 0] })] }) })] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Course Completion" }), _jsx(ResponsiveContainer, { width: "100%", height: 220, children: _jsxs(PieChart, { children: [_jsx(Pie, { data: completionData, cx: "50%", cy: "50%", innerRadius: 60, outerRadius: 90, paddingAngle: 5, dataKey: "value", label: ({ name, value }) => `${name}: ${value}`, children: completionData.map((_, i) => (_jsx(Cell, { fill: COLORS[i] }, i))) }), _jsx(Tooltip, {})] }) })] })] })] }));
};
export default StudentCalendar;
