import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { addMaterial } from "@/store/slices/coursesSlice";
import { addCalendarEvent, addQuizTemplate, simulateUpdate } from "@/store/slices/quizSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Users, Calendar, BookOpen, PenTool, ArrowLeft, Plus, Video, FileText, Link, Zap, Clock, Trash2 } from "lucide-react";
const CourseManagementCenter = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const course = useAppSelector(s => s.courses.courses.find(c => c.id === id));
    const performance = useAppSelector(s => s.quiz.studentPerformance.filter(p => p.courseId === id));
    const users = useAppSelector(s => s.users.users);
    const [activeTab, setActiveTab] = useState("students");
    if (!course)
        return _jsx("div", { className: "p-8 text-center", children: "Course not found" });
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsx(Button, { variant: "ghost", size: "icon", onClick: () => navigate(-1), children: _jsx(ArrowLeft, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: course.title }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Course Management Center" })] })] }), _jsx("div", { className: "flex border-b overflow-x-auto no-scrollbar", children: [
                    { id: "students", label: "Students", icon: Users },
                    { id: "schedule", label: "Schedule", icon: Calendar },
                    { id: "content", label: "Materials", icon: BookOpen },
                    { id: "quizzes", label: "Quizzes", icon: PenTool },
                ].map(tab => (_jsxs("button", { onClick: () => setActiveTab(tab.id), className: `flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-all shrink-0 ${activeTab === tab.id ? "border-accent text-accent" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: [_jsx(tab.icon, { className: "h-4 w-4" }), " ", tab.label] }, tab.id))) }), _jsxs("div", { className: "pt-4", children: [activeTab === "students" && _jsx(StudentProgressTab, { courseId: course.id, performance: performance, users: users }), activeTab === "schedule" && _jsx(ScheduleTab, { courseId: course.id }), activeTab === "content" && _jsx(ContentTab, { courseId: course.id, course: course }), activeTab === "quizzes" && _jsx(QuizzesTab, { courseId: course.id })] })] }));
};
const StudentProgressTab = ({ courseId, performance, users }) => {
    const dispatch = useAppDispatch();
    return (_jsx("div", { className: "space-y-4", children: _jsx("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden text-card-foreground", children: _jsxs("table", { className: "w-full text-left", children: [_jsx("thead", { className: "bg-muted/50 border-b", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-4 text-sm font-semibold", children: "Student" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold", children: "Progress" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold", children: "Last Active" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold", children: "Avg. Quiz" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-right", children: "Actions" })] }) }), _jsx("tbody", { className: "divide-y", children: performance.map((p) => {
                            const student = users.find(u => u.id === p.studentId);
                            const avgScore = p.quizScores.length > 0
                                ? Math.round(p.quizScores.reduce((a, b) => a + b, 0) / p.quizScores.length)
                                : 0;
                            return (_jsxs("tr", { className: "hover:bg-muted/30 transition-colors", children: [_jsx("td", { className: "px-6 py-4", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: student?.avatar, alt: "", className: "h-8 w-8 rounded-full bg-muted border" }), _jsx("span", { className: "text-sm font-medium", children: student?.name || "Unknown Student" })] }) }), _jsx("td", { className: "px-6 py-4", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full max-w-[100px]", children: _jsx("div", { className: "h-full bg-accent rounded-full", style: { width: `${p.progress}%` } }) }), _jsxs("span", { className: "text-xs font-semibold", children: [p.progress, "%"] })] }) }), _jsx("td", { className: "px-6 py-4 text-sm text-muted-foreground", children: p.lastActive }), _jsxs("td", { className: "px-6 py-4 text-sm font-bold text-success", children: [avgScore, "%"] }), _jsx("td", { className: "px-6 py-4 text-right", children: _jsxs(Button, { size: "sm", variant: "outline", className: "gap-2 h-8", onClick: () => {
                                                dispatch(simulateUpdate({ studentId: p.studentId, courseId }));
                                                dispatch(addNotification({ message: `Simulated update for ${student?.name}`, type: "info", read: false }));
                                            }, children: [_jsx(Zap, { className: "h-3 w-3 fill-accent text-accent" }), " Live Update"] }) })] }, p.studentId));
                        }) })] }) }) }));
};
const ScheduleTab = ({ courseId }) => {
    const dispatch = useAppDispatch();
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [link, setLink] = useState("");
    const handleSchedule = (e) => {
        e.preventDefault();
        dispatch(addCalendarEvent({
            title: `${title} (${time})`,
            date,
            type: "class",
            courseId
        }));
        dispatch(addNotification({ message: "Class scheduled successfully", type: "success", read: false }));
        setTitle("");
        setDate("");
        setTime("");
        setLink("");
    };
    return (_jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs("div", { className: "rounded-xl border bg-card p-6 shadow-sm text-card-foreground", children: [_jsxs("h3", { className: "font-display font-bold mb-4 flex items-center gap-2", children: [_jsx(Calendar, { className: "h-5 w-5 text-accent" }), " Schedule New Class"] }), _jsxs("form", { onSubmit: handleSchedule, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Topic Title" }), _jsx(Input, { required: true, value: title, onChange: e => setTitle(e.target.value), placeholder: "e.g. Intro to Neural Networks" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Date" }), _jsx(Input, { required: true, type: "date", value: date, onChange: e => setDate(e.target.value) })] }), _jsxs("div", { children: [_jsx(Label, { children: "Time" }), _jsx(Input, { required: true, type: "time", value: time, onChange: e => setTime(e.target.value) })] })] }), _jsxs("div", { children: [_jsx(Label, { children: "Meeting Link" }), _jsx(Input, { required: true, value: link, onChange: e => setLink(e.target.value), placeholder: "https://zoom.us/j/..." })] }), _jsx(Button, { type: "submit", className: "w-full", children: "Schedule Class" })] })] }), _jsx("div", { className: "rounded-xl border bg-card p-6 shadow-sm flex items-center justify-center text-muted-foreground text-center", children: _jsxs("div", { children: [_jsx(Calendar, { className: "h-12 w-12 mx-auto mb-4 opacity-20" }), _jsx("p", { children: "Upcoming scheduled events for this course will appear here." })] }) })] }));
};
const ContentTab = ({ courseId, course }) => {
    const dispatch = useAppDispatch();
    const [mtit, setMtit] = useState("");
    const [mtype, setMtype] = useState("video");
    const [murl, setMurl] = useState("");
    const [mmod, setMmod] = useState("Module 1");
    const handleAdd = (e) => {
        e.preventDefault();
        dispatch(addMaterial({
            courseId,
            material: { title: mtit, type: mtype, url: murl, module: mmod }
        }));
        dispatch(addNotification({ message: "Material added", type: "success", read: false }));
        setMtit("");
        setMurl("");
    };
    return (_jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [_jsxs("div", { className: "lg:col-span-1 rounded-xl border bg-card p-6 shadow-sm text-card-foreground h-fit", children: [_jsx("h3", { className: "font-display font-bold mb-4", children: "Add Material" }), _jsxs("form", { onSubmit: handleAdd, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Title" }), _jsx(Input, { required: true, value: mtit, onChange: e => setMtit(e.target.value), placeholder: "Handout PDF..." })] }), _jsxs("div", { children: [_jsx(Label, { children: "Module" }), _jsx("select", { className: "w-full rounded-lg border bg-background px-3 py-2 text-sm", value: mmod, onChange: e => setMmod(e.target.value), children: [...Array(course.modules)].map((_, i) => _jsxs("option", { value: `Module ${i + 1}`, children: ["Module ", i + 1] }, i)) })] }), _jsxs("div", { children: [_jsx(Label, { children: "Type" }), _jsx("div", { className: "flex gap-2 mt-1", children: ["video", "pdf", "link"].map(t => (_jsxs("button", { type: "button", onClick: () => setMtype(t), className: `flex-1 flex flex-col items-center p-2 rounded-lg border text-[10px] font-bold transition-all ${mtype === t ? "bg-accent/10 border-accent text-accent" : "bg-muted/50 border-transparent text-muted-foreground"}`, children: [t === 'video' && _jsx(Video, { className: "h-4 w-4" }), t === 'pdf' && _jsx(FileText, { className: "h-4 w-4" }), t === 'link' && _jsx(Link, { className: "h-4 w-4" }), t.toUpperCase()] }, t))) })] }), _jsxs("div", { children: [_jsx(Label, { children: "URL / Link" }), _jsx(Input, { required: true, value: murl, onChange: e => setMurl(e.target.value), placeholder: "https://..." })] }), _jsx(Button, { type: "submit", className: "w-full", children: "Upload & Add" })] })] }), _jsx("div", { className: "lg:col-span-2 space-y-4", children: course.materials?.length ? (course.materials.map(m => (_jsxs("div", { className: "rounded-xl border bg-card p-4 flex items-center justify-between shadow-sm text-card-foreground", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsxs("div", { className: "h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-accent", children: [m.type === 'video' && _jsx(Video, { className: "h-5 w-5" }), m.type === 'pdf' && _jsx(FileText, { className: "h-5 w-5" }), m.type === 'link' && _jsx(Link, { className: "h-5 w-5" })] }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: m.title }), _jsxs("p", { className: "text-xs text-muted-foreground", children: [m.module, " \u2022 ", m.type.toUpperCase()] })] })] }), _jsx(Button, { variant: "ghost", size: "icon", className: "text-muted-foreground hover:text-destructive", children: _jsx(Trash2, { className: "h-4 w-4" }) })] }, m.id)))) : (_jsx("div", { className: "p-12 text-center rounded-xl border border-dashed text-muted-foreground", children: "No materials added yet for this course." })) })] }));
};
const QuizzesTab = ({ courseId }) => {
    const dispatch = useAppDispatch();
    const [step, setStep] = useState(1);
    const [qtitle, setQtitle] = useState("");
    const [timer, setTimer] = useState(15);
    const [questions, setQuestions] = useState([]);
    const addQ = () => {
        setQuestions([...questions, { question: "", options: ["", "", "", ""], correct: 0 }]);
    };
    const handleFinish = () => {
        dispatch(addQuizTemplate({
            id: `q${Date.now()}`,
            courseId,
            title: qtitle,
            questions,
            timer
        }));
        dispatch(addNotification({ message: "Quiz built successfully!", type: "success", read: false }));
        setStep(1);
        setQuestions([]);
        setQtitle("");
    };
    return (_jsx("div", { className: "rounded-xl border bg-card p-6 shadow-sm text-card-foreground max-w-2xl mx-auto", children: step === 1 ? (_jsxs("div", { className: "space-y-4", children: [_jsx("h3", { className: "font-display font-bold text-center text-xl", children: "Quiz Builder" }), _jsxs("div", { children: [_jsx(Label, { children: "Quiz Title" }), _jsx(Input, { value: qtitle, onChange: e => setQtitle(e.target.value), placeholder: "Final Assessment..." })] }), _jsxs("div", { children: [_jsx(Label, { children: "Timer (Minutes)" }), _jsx(Input, { type: "number", value: timer, onChange: e => setTimer(Number(e.target.value)) })] }), _jsx(Button, { className: "w-full", onClick: () => { if (qtitle)
                        setStep(2); }, children: "Next: Add Questions" })] })) : (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("h3", { className: "font-display font-bold", children: ["Adding Questions (", questions.length, ")"] }), _jsxs(Button, { size: "sm", variant: "outline", onClick: addQ, className: "gap-2", children: [_jsx(Plus, { className: "h-4 w-4" }), " Add Question"] })] }), _jsx("div", { className: "space-y-8 max-h-[50vh] overflow-y-auto px-1", children: questions.map((q, qidx) => (_jsxs("div", { className: "space-y-3 p-4 bg-muted/30 rounded-xl relative", children: [_jsxs(Label, { className: "text-accent", children: ["Question ", qidx + 1] }), _jsx(Input, { value: q.question, onChange: e => {
                                    const n = [...questions];
                                    n[qidx].question = e.target.value;
                                    setQuestions(n);
                                }, placeholder: "Enter your question here..." }), _jsx("div", { className: "grid grid-cols-2 gap-3", children: q.options.map((opt, oidx) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("input", { type: "radio", name: `q-${qidx}`, checked: q.correct === oidx, onChange: () => {
                                                const n = [...questions];
                                                n[qidx].correct = oidx;
                                                setQuestions(n);
                                            } }), _jsx(Input, { value: opt, onChange: e => {
                                                const n = [...questions];
                                                n[qidx].options[oidx] = e.target.value;
                                                setQuestions(n);
                                            }, placeholder: `Option ${oidx + 1}`, className: "h-8 text-xs" })] }, oidx))) })] }, qidx))) }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Button, { variant: "outline", className: "flex-1", onClick: () => setStep(1), children: "Back" }), _jsx(Button, { className: "flex-1", onClick: handleFinish, disabled: questions.length === 0, children: "Finish Builder" })] })] })) }));
};
export default CourseManagementCenter;
