import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { addUser, updateUser, deleteUser } from "@/store/slices/usersSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Plus, Edit2, Trash2, X, UserCheck, ShieldCheck, GraduationCap } from "lucide-react";
const AdminUsers = () => {
    const users = useAppSelector((s) => s.users.users);
    const dispatch = useAppDispatch();
    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "student",
        company: "",
        designation: "",
    });
    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === "all" || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });
    const handleEdit = (user) => {
        setFormData(user);
        setEditingId(user.id);
        setShowForm(true);
    };
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this user?")) {
            dispatch(deleteUser(id));
            dispatch(addNotification({ message: "User deleted successfully", type: "info", read: false }));
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            dispatch(updateUser({ ...formData, id: editingId }));
            dispatch(addNotification({ message: "User updated successfully", type: "success", read: false }));
        }
        else {
            const newUser = {
                ...formData,
                id: `u${Date.now()}`,
                avatar: `https://api.dicebear.com/7.x/personas/svg?seed=${formData.name?.toLowerCase().replace(" ", "")}`,
            };
            dispatch(addUser(newUser));
            dispatch(addNotification({ message: "New user added successfully", type: "success", read: false }));
        }
        resetForm();
    };
    const resetForm = () => {
        setFormData({ name: "", email: "", role: "student", company: "", designation: "" });
        setEditingId(null);
        setShowForm(false);
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(UserCheck, { className: "h-6 w-6 text-accent" }), " User Management"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Manage access and roles for all users" })] }), _jsxs(Button, { onClick: () => setShowForm(true), className: "gap-2", children: [_jsx(Plus, { className: "h-4 w-4" }), " Add User"] })] }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm flex items-center gap-4", children: [_jsx("div", { className: "h-10 w-10 rounded-full bg-info/10 flex items-center justify-center", children: _jsx(UserCheck, { className: "h-5 w-5 text-info" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-muted-foreground", children: "Total Users" }), _jsx("p", { className: "text-xl font-bold", children: users.length })] })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm flex items-center gap-4", children: [_jsx("div", { className: "h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center", children: _jsx(ShieldCheck, { className: "h-5 w-5 text-accent" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-muted-foreground", children: "Trainers" }), _jsx("p", { className: "text-xl font-bold", children: users.filter(u => u.role === 'trainer').length })] })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4 shadow-sm flex items-center gap-4", children: [_jsx("div", { className: "h-10 w-10 rounded-full bg-success/10 flex items-center justify-center", children: _jsx(GraduationCap, { className: "h-5 w-5 text-success" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-muted-foreground", children: "Students" }), _jsx("p", { className: "text-xl font-bold", children: users.filter(u => u.role === 'student').length })] })] })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [_jsxs("div", { className: "relative flex-1", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), _jsx(Input, { placeholder: "Search by name or email...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), className: "pl-9" })] }), _jsx("div", { className: "flex bg-muted p-1 rounded-lg", children: ["all", "student", "trainer"].map((role) => (_jsxs("button", { onClick: () => setRoleFilter(role), className: `px-4 py-1.5 text-sm font-medium rounded-md transition-all ${roleFilter === role ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`, children: [role.charAt(0).toUpperCase() + role.slice(1), "s"] }, role))) })] }), _jsx("div", { className: "rounded-xl border bg-card shadow-sm overflow-hidden", children: _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full text-left", children: [_jsx("thead", { className: "bg-muted/50 border-b", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "User" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "Role" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground", children: "Organization" }), _jsx("th", { className: "px-6 py-4 text-sm font-semibold text-foreground text-right", children: "Actions" })] }) }), _jsx("tbody", { className: "divide-y", children: filteredUsers.map((user) => (_jsxs("tr", { className: "hover:bg-muted/30 transition-colors", children: [_jsx("td", { className: "px-6 py-4", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: user.avatar, alt: "", className: "h-10 w-10 rounded-full bg-muted border shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-foreground", children: user.name }), _jsx("p", { className: "text-xs text-muted-foreground", children: user.email })] })] }) }), _jsx("td", { className: "px-6 py-4", children: _jsx("span", { className: `inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${user.role === 'trainer' ? 'bg-accent/10 text-accent' : 'bg-success/10 text-success'}`, children: user.role }) }), _jsx("td", { className: "px-6 py-4", children: _jsx("span", { className: "text-sm text-muted-foreground", children: user.company || user.designation || "N/A" }) }), _jsx("td", { className: "px-6 py-4 text-right", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx(Button, { variant: "ghost", size: "icon", onClick: () => handleEdit(user), children: _jsx(Edit2, { className: "h-4 w-4 text-info" }) }), _jsx(Button, { variant: "ghost", size: "icon", onClick: () => handleDelete(user.id), children: _jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })] }) })] }, user.id))) })] }) }) }), showForm && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 text-card-foreground", children: _jsxs("div", { className: "bg-card w-full max-w-lg rounded-2xl border shadow-lg overflow-hidden animate-scale-in", children: [_jsxs("div", { className: "p-6 border-b flex items-center justify-between", children: [_jsx("h3", { className: "font-display font-bold text-xl", children: editingId ? "Edit User" : "Add User" }), _jsx(Button, { variant: "ghost", size: "icon", onClick: resetForm, children: _jsx(X, { className: "h-5 w-5" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Full Name" }), _jsx(Input, { required: true, value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), placeholder: "John Doe" })] }), _jsxs("div", { children: [_jsx(Label, { children: "Email Address" }), _jsx(Input, { type: "email", required: true, value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }), placeholder: "john@example.com" })] }), _jsxs("div", { children: [_jsx(Label, { children: "Role" }), _jsxs("select", { className: "w-full rounded-lg border bg-background px-3 py-2 text-sm mt-1", value: formData.role, onChange: (e) => setFormData({ ...formData, role: e.target.value }), children: [_jsx("option", { value: "student", children: "Student" }), _jsx("option", { value: "trainer", children: "Trainer" })] })] }), formData.role === "trainer" && (_jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Company" }), _jsx(Input, { value: formData.company, onChange: (e) => setFormData({ ...formData, company: e.target.value }), placeholder: "TechCorp" })] }), _jsxs("div", { children: [_jsx(Label, { children: "Designation" }), _jsx(Input, { value: formData.designation, onChange: (e) => setFormData({ ...formData, designation: e.target.value }), placeholder: "Senior Architect" })] })] })), _jsxs("div", { className: "flex gap-3 pt-4 border-t", children: [_jsx(Button, { type: "button", variant: "outline", className: "flex-1", onClick: resetForm, children: "Cancel" }), _jsx(Button, { type: "submit", className: "flex-1", children: editingId ? "Update User" : "Add User" })] })] })] }) }))] }));
};
export default AdminUsers;
