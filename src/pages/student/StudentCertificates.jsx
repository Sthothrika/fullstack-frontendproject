import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppSelector } from "@/hooks/useRedux";
import { Award, Download, QrCode, Calendar, User, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
const StudentCertificates = () => {
    const certificates = useAppSelector((s) => s.forum.certificates);
    const studentCerts = certificates.filter((c) => c.studentName === "Aisha Bano");
    const handleDownload = (cert) => {
        // Simulate PDF download
        const content = `
========================================
       WORKSHOP HUB - CERTIFICATE
========================================

This is to certify that

        ${cert.studentName}

has successfully completed the course

        ${cert.courseTitle}

Instructor: ${cert.instructorName}
Date of Completion: ${cert.completionDate}
Certificate ID: ${cert.certificateCode}

========================================
    `;
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Certificate-${cert.certificateCode}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(Award, { className: "h-6 w-6 text-accent" }), " My Certificates"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Download your course completion certificates" })] }), studentCerts.length === 0 ? (_jsxs("div", { className: "py-16 text-center rounded-xl border bg-card", children: [_jsx(Award, { className: "h-12 w-12 text-muted-foreground mx-auto mb-3" }), _jsx("p", { className: "text-muted-foreground", children: "No certificates yet. Complete a course to earn one!" })] })) : (_jsx("div", { className: "grid gap-5 sm:grid-cols-2", children: studentCerts.map((cert) => (_jsxs("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: [_jsxs("div", { className: "bg-primary p-6 text-center space-y-2 relative", children: [_jsx("div", { className: "absolute top-3 right-3 bg-accent rounded-full p-1.5", children: _jsx(QrCode, { className: "h-4 w-4 text-accent-foreground" }) }), _jsx(Award, { className: "h-10 w-10 text-accent mx-auto" }), _jsx("p", { className: "text-xs uppercase tracking-widest text-primary-foreground/70", children: "Certificate of Completion" }), _jsx("p", { className: "text-lg font-bold text-primary-foreground", children: cert.studentName }), _jsx("p", { className: "text-sm text-primary-foreground/80", children: cert.courseTitle })] }), _jsxs("div", { className: "p-4 space-y-2", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(User, { className: "h-3.5 w-3.5" }), " Instructor: ", cert.instructorName] }), _jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Calendar, { className: "h-3.5 w-3.5" }), " Completed: ", cert.completionDate] }), _jsxs("div", { className: "flex items-center gap-2 text-sm font-mono text-xs text-muted-foreground", children: [_jsx(BookOpen, { className: "h-3.5 w-3.5" }), " ", cert.certificateCode] }), _jsxs(Button, { className: "w-full mt-2 gap-2", onClick: () => handleDownload(cert), children: [_jsx(Download, { className: "h-4 w-4" }), " Download Certificate"] })] })] }, cert.id))) }))] }));
};
export default StudentCertificates;
