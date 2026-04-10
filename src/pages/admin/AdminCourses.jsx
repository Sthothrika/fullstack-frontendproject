import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { addCourse, updateCourse, deleteCourse } from "@/store/slices/coursesSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Plus, Search, Edit2, Trash2, X, Check, MoreVertical, Filter, Download } from "lucide-react";
const categories = ["AI & ML", "Cloud Computing", "DevOps", "Data Science", "React Development", "Cyber Security", "Other"];
const AdminCourses = () => {
    const courses = useAppSelector((s) => s.courses.courses);
    const dispatch = useAppDispatch();
    const [searchQuery, setSearchQuery] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    // Form state
    const [formData, setFormData] = useState({
        title: "",
        category: categories[0],
        price: 0,
        duration: "",
        modules: 0,
        description: "",
        status: "active",
    });
    const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase()));
    const handleEdit = (course) => {
        setFormData(course);
        setEditingId(course.id);
        setShowForm(true);
    };
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this course?")) {
            dispatch(deleteCourse(id));
            dispatch(addNotification({ message: "Course deleted successfully", type: "info", read: false }));
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            dispatch(updateCourse({ ...formData, id: editingId }));
            dispatch(addNotification({ message: "Course updated successfully", type: "success", read: false }));
        }
        else {
            const newCourse = {
                ...formData,
                id: `c${Date.now()}`,
                trainerId: "t1", // Default to a mock trainer
                rating: 0,
                enrolled: 0,
                learnings: [],
                requirements: [],
            };
            dispatch(addCourse(newCourse));
            dispatch(addNotification({ message: "New course added successfully", type: "success", read: false }));
        }
        resetForm();
    };
    const resetForm = () => {
        setFormData({
            title: "",
            category: categories[0],
            price: 0,
            duration: "",
            modules: 0,
            description: "",
            status: "active",
        });
        setEditingId(null);
        setShowForm(false);
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(BookOpen, { className: "h-6 w-6 text-accent" }), " Course Management"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Monitor and manage all courses on the platform" })] }), _jsxs("div", { className: "flex gap-2", children: [_jsxs(Button, { variant: "outline", size: "sm", className: "gap-2", children: [_jsx(Download, { className: "h-4 w-4" }), " Export"] }), _jsxs(Button, { onClick: () => setShowForm(true), className: "gap-2", children: [_jsx(Plus, { className: "h-4 w-4" }), " Add Course"] })] })] }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total Courses" }), _jsx("p", { className: "text-2xl font-bold text-card-foreground", children: courses.length })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Active Courses" }), _jsx("p", { className: "text-2xl font-bold text-success", children: courses.filter(c => c.status === 'active').length })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total Revenue (Est.)" }), _jsxs("p", { className: "text-2xl font-bold text-accent", children: ["\u20B9", courses.reduce((acc, c) => acc + (c.price * c.enrolled), 0).toLocaleString()] })] })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [_jsxs("div", { className: "relative flex-1", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), _jsx(Input, { placeholder: "Search courses...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), className: "pl-9" })] }), _jsxs(Button, { variant: "outline", className: "gap-2", children: [_jsx(Filter, { className: "h-4 w-4" }), " Filter"] })] }), _jsx("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full text-left", children: [_jsx("thead", { className: "bg-muted/50 border-b", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "Course" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground text-center", children: "Enrolled" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "Price" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "Status" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground text-right", children: "Actions" })] }) }), _jsx("tbody", { className: "divide-y", children: filteredCourses.map((course) => (_jsxs("tr", { className: "hover:bg-muted/30 transition-colors", children: [_jsx("td", { className: "px-6 py-4", children: _jsxs("div", { children: [_jsx("p", { className: "font-medium text-foreground", children: course.title }), _jsxs("p", { className: "text-xs text-muted-foreground", children: [course.category, " \u2022 ", course.duration] })] }) }), _jsx("td", { className: "px-6 py-4 text-center", children: _jsx("span", { className: "text-sm font-medium", children: course.enrolled }) }), _jsx("td", { className: "px-6 py-4", children: _jsxs("span", { className: "text-sm", children: ["\u20B9", course.price] }) }), _jsx("td", { className: "px-6 py-4", children: _jsx("span", { className: `inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${course.status === 'active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`, children: course.status }) }), _jsx("td", { className: "px-6 py-4 text-right", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx(Button, { variant: "ghost", size: "icon", onClick: () => handleEdit(course), children: _jsx(Edit2, { className: "h-4 w-4 text-info" }) }), _jsx(Button, { variant: "ghost", size: "icon", onClick: () => handleDelete(course.id), children: _jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })] }) })] }, course.id))) })] }) }) }), showForm && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4", children: _jsxs("div", { className: "bg-card w-full max-w-lg rounded-2xl border shadow-lg overflow-hidden animate-scale-in", children: [_jsxs("div", { className: "p-6 border-b flex items-center justify-between", children: [_jsx("h3", { className: "font-display font-bold text-xl", children: editingId ? "Edit Course" : "Add Course" }), _jsx(Button, { variant: "ghost", size: "icon", onClick: resetForm, children: _jsx(X, { className: "h-5 w-5" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4 max-h-[70vh] overflow-y-auto", children: [_jsxs("div", { children: [_jsx(Label, { children: "Title" }), _jsx(Input, { required: true, value: formData.title, onChange: (e) => setFormData({ ...formData, title: e.target.value }), placeholder: "Course Title" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Category" }), _jsx("select", { className: "w-full rounded-lg border bg-background px-3 py-2 text-sm", value: formData.category, onChange: (e) => setFormData({ ...formData, category: e.target.value }), children: categories.map(c => _jsx("option", { value: c, children: c }, c)) })] }), _jsxs("div", { children: [_jsx(Label, { children: "Price (\u20B9)" }), _jsx(Input, { type: "number", required: true, value: formData.price, onChange: (e) => setFormData({ ...formData, price: Number(e.target.value) }) })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Duration" }), _jsx(Input, { required: true, value: formData.duration, onChange: (e) => setFormData({ ...formData, duration: e.target.value }), placeholder: "e.g. 40 hours" })] }), _jsxs("div", { children: [_jsx(Label, { children: "Modules" }), _jsx(Input, { type: "number", required: true, value: formData.modules, onChange: (e) => setFormData({ ...formData, modules: Number(e.target.value) }) })] })] }), _jsxs("div", { children: [_jsx(Label, { children: "Description" }), _jsx(Textarea, { required: true, value: formData.description, onChange: (e) => setFormData({ ...formData, description: e.target.value }), className: "h-24" })] }), _jsxs("div", { children: [_jsx(Label, { children: "Status" }), _jsxs("div", { className: "flex gap-4 mt-2", children: [_jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [_jsx("input", { type: "radio", checked: formData.status === 'active', onChange: () => setFormData({ ...formData, status: 'active' }) }), _jsx("span", { className: "text-sm", children: "Active" })] }), _jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [_jsx("input", { type: "radio", checked: formData.status === 'inactive', onChange: () => setFormData({ ...formData, status: 'inactive' }) }), _jsx("span", { className: "text-sm", children: "Inactive" })] })] })] }), _jsxs("div", { className: "flex gap-3 pt-4 border-t", children: [_jsx(Button, { type: "button", variant: "outline", className: "flex-1", onClick: resetForm, children: "Cancel" }), _jsx(Button, { type: "submit", className: "flex-1", children: editingId ? "Update Course" : "Add Course" })] })] })] }) }))] }));
};
export default AdminCourses;
