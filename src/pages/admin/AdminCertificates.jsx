import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { generateCertificate, addEmailLog } from "@/store/slices/forumSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Award, Download, Mail, Plus, CheckCircle } from "lucide-react";
const AdminCertificates = () => {
    const certificates = useAppSelector((s) => s.forum.certificates);
    const courses = useAppSelector((s) => s.courses.courses);
    const trainers = useAppSelector((s) => s.courses.trainers);
    const emailLogs = useAppSelector((s) => s.forum.emailLogs);
    const dispatch = useAppDispatch();
    const [showGenerate, setShowGenerate] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || "");
    const [studentName, setStudentName] = useState("Aisha Bano");
    const handleGenerate = () => {
        const course = courses.find((c) => c.id === selectedCourse);
        const trainer = trainers.find((t) => t.id === course?.trainerId);
        if (!course || !trainer)
            return;
        dispatch(generateCertificate({
            studentName,
            courseId: course.id,
            courseTitle: course.title,
            instructorName: trainer.name,
            completionDate: new Date().toISOString().split("T")[0],
        }));
        dispatch(addEmailLog({
            to: "student@demo.com",
            subject: `Certificate Generated — ${course.title}`,
            body: `Congratulations ${studentName}! Your certificate for ${course.title} has been generated. Download it from your dashboard.`,
        }));
        dispatch(addNotification({ message: `Certificate generated for ${course.title}!`, type: "success", read: false }));
        setShowGenerate(false);
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(Award, { className: "h-6 w-6 text-accent" }), " Certificate Management"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Generate and manage course completion certificates" })] }), _jsxs(Button, { onClick: () => setShowGenerate(!showGenerate), className: "gap-2", children: [_jsx(Plus, { className: "h-4 w-4" }), " Generate Certificate"] })] }), showGenerate && (_jsxs("div", { className: "rounded-xl border bg-card p-5 space-y-3", children: [_jsx("input", { className: "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground", placeholder: "Student Name", value: studentName, onChange: (e) => setStudentName(e.target.value) }), _jsx("select", { value: selectedCourse, onChange: (e) => setSelectedCourse(e.target.value), className: "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground", children: courses.map((c) => (_jsx("option", { value: c.id, children: c.title }, c.id))) }), _jsxs("div", { className: "flex gap-2 justify-end", children: [_jsx(Button, { variant: "outline", size: "sm", onClick: () => setShowGenerate(false), children: "Cancel" }), _jsx(Button, { size: "sm", onClick: handleGenerate, children: "Generate & Notify" })] })] })), _jsx("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b bg-muted/50", children: [_jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Student" }), _jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground hidden sm:table-cell", children: "Course" }), _jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground hidden md:table-cell", children: "Code" }), _jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground hidden md:table-cell", children: "Date" }), _jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Status" })] }) }), _jsx("tbody", { children: certificates.map((cert) => (_jsxs("tr", { className: "border-b last:border-0", children: [_jsx("td", { className: "px-4 py-3 text-card-foreground", children: cert.studentName }), _jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: cert.courseTitle }), _jsx("td", { className: "px-4 py-3 text-xs font-mono text-muted-foreground hidden md:table-cell", children: cert.certificateCode }), _jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: cert.completionDate }), _jsx("td", { className: "px-4 py-3 text-right", children: _jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success", children: [_jsx(CheckCircle, { className: "h-3 w-3" }), " Generated"] }) })] }, cert.id))) })] }) }), _jsxs("div", { children: [_jsxs("h3", { className: "font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2", children: [_jsx(Mail, { className: "h-5 w-5 text-accent" }), " Email Simulation Log"] }), _jsx("div", { className: "space-y-2", children: emailLogs.map((em) => (_jsxs("div", { className: "rounded-xl border bg-card p-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("p", { className: "text-sm font-medium text-card-foreground", children: em.subject }), _jsx("p", { className: "text-xs text-muted-foreground", children: new Date(em.timestamp).toLocaleString() })] }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: ["To: ", em.to] }), _jsx("p", { className: "text-sm text-muted-foreground mt-1", children: em.body })] }, em.id))) })] })] }));
};
export default AdminCertificates;
