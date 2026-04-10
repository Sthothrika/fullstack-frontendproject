import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { markAttendance } from "@/store/slices/quizSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, BarChart3 } from "lucide-react";
// Mock student list per course
const mockStudentList = [
    { id: "s1", name: "Aisha Bano" },
    { id: "s2", name: "Rohit Mehta" },
    { id: "s3", name: "Divya Krishnan" },
    { id: "s4", name: "Suresh Yadav" },
    { id: "s5", name: "Priya Nair" },
    { id: "s6", name: "Arjun Das" },
];
const TrainerStudents = () => {
    const courses = useAppSelector((s) => s.courses.courses);
    const attendance = useAppSelector((s) => s.quiz.attendance);
    const dispatch = useAppDispatch();
    const trainerCourses = courses.filter((c) => c.trainerId === "t1");
    const [selectedCourse, setSelectedCourse] = useState(trainerCourses[0]?.id || "");
    const [presentStudents, setPresentStudents] = useState([]);
    const [saved, setSaved] = useState(false);
    const toggleStudent = (id) => {
        setPresentStudents((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
        setSaved(false);
    };
    const saveAttendance = () => {
        const percentage = Math.round((presentStudents.length / mockStudentList.length) * 100);
        dispatch(markAttendance({ courseId: selectedCourse, percentage }));
        dispatch(addNotification({
            message: `Attendance marked for ${courses.find(c => c.id === selectedCourse)?.title}: ${percentage}%`,
            type: "success",
            read: false,
        }));
        setSaved(true);
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Student Management" }), _jsx("p", { className: "text-muted-foreground", children: "Mark attendance and view student progress" })] }), _jsx("div", { className: "flex flex-wrap gap-2", children: trainerCourses.map((c) => (_jsx("button", { onClick: () => { setSelectedCourse(c.id); setPresentStudents([]); setSaved(false); }, className: `rounded-full px-4 py-2 text-sm font-medium transition-colors ${selectedCourse === c.id
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"}`, children: c.title.slice(0, 25) }, c.id))) }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: "Total Students" }), _jsx(Users, { className: "h-5 w-5 text-info" })] }), _jsx("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: mockStudentList.length })] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: "Present Today" }), _jsx(CheckCircle, { className: "h-5 w-5 text-success" })] }), _jsx("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: presentStudents.length })] }), _jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: "Overall Attendance" }), _jsx(BarChart3, { className: "h-5 w-5 text-accent" })] }), _jsxs("p", { className: "mt-2 font-display text-2xl font-bold text-card-foreground", children: [attendance[selectedCourse] || 0, "%"] })] })] }), _jsxs("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: [_jsxs("div", { className: "p-4 border-b bg-muted/30 flex items-center justify-between", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground", children: "Mark Attendance" }), _jsx(Button, { size: "sm", onClick: () => setPresentStudents(presentStudents.length === mockStudentList.length ? [] : mockStudentList.map(s => s.id)), variant: "outline", children: presentStudents.length === mockStudentList.length ? "Unselect All" : "Select All" })] }), _jsx("div", { className: "divide-y", children: mockStudentList.map((student) => {
                            const isPresent = presentStudents.includes(student.id);
                            return (_jsxs("button", { onClick: () => toggleStudent(student.id), className: "w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors text-left", children: [_jsx("div", { className: `h-5 w-5 rounded-md border-2 flex items-center justify-center transition-colors ${isPresent ? "bg-success border-success" : "border-border"}`, children: isPresent && _jsx(CheckCircle, { className: "h-3.5 w-3.5 text-success-foreground" }) }), _jsx("img", { src: `https://api.dicebear.com/7.x/personas/svg?seed=${student.name.toLowerCase().replace(" ", "")}`, alt: "", className: "h-8 w-8 rounded-full bg-muted" }), _jsx("span", { className: "text-sm font-medium text-card-foreground", children: student.name }), _jsx("span", { className: `ml-auto text-xs font-medium ${isPresent ? "text-success" : "text-muted-foreground"}`, children: isPresent ? "Present" : "Absent" })] }, student.id));
                        }) }), _jsx("div", { className: "p-4 border-t", children: _jsx(Button, { onClick: saveAttendance, disabled: saved, className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: saved ? "✓ Attendance Saved" : `Save Attendance (${presentStudents.length}/${mockStudentList.length})` }) })] })] }));
};
export default TrainerStudents;
