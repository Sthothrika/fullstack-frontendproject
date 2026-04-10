import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { addCourse } from "@/store/slices/coursesSlice";
import { toggleQuizEnabled } from "@/store/slices/quizSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Plus, Users, Star, Clock, Settings, ToggleLeft, ToggleRight, X } from "lucide-react";
const categories = ["AI & ML", "Cloud Computing", "DevOps", "Data Science", "React Development", "Cyber Security", "Other"];
const TrainerCourses = () => {
    const navigate = useNavigate();
    const courses = useAppSelector((s) => s.courses.courses);
    const trainers = useAppSelector((s) => s.courses.trainers);
    const quizEnabled = useAppSelector((s) => s.quiz.quizEnabled);
    const { userId } = useAppSelector((s) => s.auth);
    const dispatch = useAppDispatch();
    // Use t1 as mock trainer
    const trainerCourses = courses.filter((c) => c.trainerId === "t1");
    const [showCreate, setShowCreate] = useState(false);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState(categories[0]);
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [modules, setModules] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const handleCreate = () => {
        if (!title.trim() || !price || !duration.trim() || !modules || !description.trim()) {
            setError("Please fill all fields.");
            return;
        }
        const newCourse = {
            id: `c${Date.now()}`,
            title: title.trim(),
            category,
            trainerId: "t1",
            price: Number(price),
            rating: 0,
            enrolled: 0,
            duration: duration.trim(),
            modules: Number(modules),
            description: description.trim(),
            status: "active",
            learnings: [],
            requirements: [],
        };
        dispatch(addCourse(newCourse));
        dispatch(addNotification({ message: `New course "${title}" created!`, type: "success", read: false }));
        setTitle("");
        setPrice("");
        setDuration("");
        setModules("");
        setDescription("");
        setShowCreate(false);
        setError("");
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(BookOpen, { className: "h-6 w-6 text-accent" }), " Course Management"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Create, manage, and configure your courses" })] }), _jsxs(Button, { onClick: () => setShowCreate(!showCreate), className: "gap-2", children: [showCreate ? _jsx(X, { className: "h-4 w-4" }) : _jsx(Plus, { className: "h-4 w-4" }), showCreate ? "Cancel" : "Create Course"] })] }), showCreate && (_jsxs("div", { className: "rounded-xl border bg-card p-6 space-y-4 shadow-sm", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground", children: "New Course" }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("div", { className: "sm:col-span-2", children: [_jsx(Label, { className: "text-card-foreground", children: "Title" }), _jsx(Input, { placeholder: "Course title", value: title, onChange: (e) => setTitle(e.target.value), className: "mt-1", maxLength: 200 })] }), _jsxs("div", { children: [_jsx(Label, { className: "text-card-foreground", children: "Category" }), _jsx("select", { value: category, onChange: (e) => setCategory(e.target.value), className: "mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground", children: categories.map((c) => _jsx("option", { value: c, children: c }, c)) })] }), _jsxs("div", { children: [_jsx(Label, { className: "text-card-foreground", children: "Price (\u20B9)" }), _jsx(Input, { type: "number", placeholder: "1999", value: price, onChange: (e) => setPrice(e.target.value), className: "mt-1", min: 0 })] }), _jsxs("div", { children: [_jsx(Label, { className: "text-card-foreground", children: "Duration" }), _jsx(Input, { placeholder: "e.g. 30 hours", value: duration, onChange: (e) => setDuration(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { className: "text-card-foreground", children: "Number of Modules" }), _jsx(Input, { type: "number", placeholder: "10", value: modules, onChange: (e) => setModules(e.target.value), className: "mt-1", min: 1 })] }), _jsxs("div", { className: "sm:col-span-2", children: [_jsx(Label, { className: "text-card-foreground", children: "Description" }), _jsx(Textarea, { placeholder: "Course description...", value: description, onChange: (e) => setDescription(e.target.value), className: "mt-1", rows: 3, maxLength: 1000 })] })] }), error && _jsx("p", { className: "text-sm text-destructive", children: error }), _jsx("div", { className: "flex justify-end", children: _jsx(Button, { onClick: handleCreate, children: "Create Course" }) })] })), _jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: trainerCourses.map((course) => {
                    const isQuizOn = quizEnabled[course.id] ?? false;
                    return (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm space-y-3", children: [_jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { children: [_jsx("span", { className: "inline-block rounded-md bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent", children: course.category }), _jsx("h3", { className: "mt-1 font-display font-bold text-card-foreground", children: course.title })] }), _jsx("span", { className: `rounded-full px-2 py-0.5 text-xs font-medium ${course.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`, children: course.status })] }), _jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: course.description }), _jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Users, { className: "h-3.5 w-3.5" }), " ", course.enrolled] }), _jsxs("span", { className: "flex items-center gap-1 text-star", children: [_jsx(Star, { className: "h-3.5 w-3.5 fill-current" }), " ", course.rating || "New"] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Clock, { className: "h-3.5 w-3.5" }), " ", course.duration] }), _jsxs("span", { children: ["\u20B9", course.price] })] }), _jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-border", children: [_jsx("p", { className: "text-xs text-muted-foreground italic", children: "Last update: 2 days ago" }), _jsxs(Button, { size: "sm", variant: "outline", className: "gap-2 h-9 px-4 border-accent/50 text-accent hover:bg-accent/10", onClick: () => navigate(`/trainer/course-manage/${course.id}`), children: [_jsx(Settings, { className: "h-4 w-4" }), " View Management Center"] })] })] }, course.id));
                }) }), trainerCourses.length === 0 && (_jsxs("div", { className: "py-12 text-center rounded-xl border bg-card", children: [_jsx(BookOpen, { className: "h-12 w-12 text-muted-foreground mx-auto mb-3" }), _jsx("p", { className: "text-muted-foreground", children: "No courses yet. Create your first course!" })] }))] }));
};
export default TrainerCourses;
