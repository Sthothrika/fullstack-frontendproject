import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { updateSuggestionStatus } from "@/store/slices/forumSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb, CheckCircle, Clock, XCircle, Rocket } from "lucide-react";
const statusConfig = {
    pending: { icon: Clock, color: "text-warning", bg: "bg-warning/10", label: "Pending" },
    reviewed: { icon: CheckCircle, color: "text-info", bg: "bg-info/10", label: "Reviewed" },
    implemented: { icon: Rocket, color: "text-success", bg: "bg-success/10", label: "Implemented" },
    rejected: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Rejected" },
};
const AdminSuggestions = () => {
    const suggestions = useAppSelector((s) => s.forum.suggestions);
    const dispatch = useAppDispatch();
    const [responding, setResponding] = useState(null);
    const [response, setResponse] = useState("");
    const [newStatus, setNewStatus] = useState("reviewed");
    const handleRespond = (id) => {
        dispatch(updateSuggestionStatus({ id, status: newStatus, response }));
        dispatch(addNotification({ message: `Your suggestion has been ${newStatus}!`, type: "info", read: false }));
        setResponding(null);
        setResponse("");
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(Lightbulb, { className: "h-6 w-6 text-accent" }), " Suggestion Management"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Review and respond to student feedback" })] }), _jsx("div", { className: "grid gap-4", children: suggestions.map((sg) => {
                    const cfg = statusConfig[sg.status];
                    const Icon = cfg.icon;
                    return (_jsxs("div", { className: "rounded-xl border bg-card p-5 shadow-sm space-y-3", children: [_jsxs("div", { className: "flex items-start justify-between gap-3", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-card-foreground", children: sg.subject }), _jsxs("p", { className: "text-xs text-muted-foreground", children: [sg.studentName, " \u00B7 ", new Date(sg.timestamp).toLocaleDateString()] })] }), _jsxs("span", { className: `inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.bg} ${cfg.color}`, children: [_jsx(Icon, { className: "h-3 w-3" }), " ", cfg.label] })] }), _jsx("p", { className: "text-sm text-card-foreground", children: sg.message }), sg.adminResponse && (_jsxs("div", { className: "rounded-lg bg-muted/50 p-3", children: [_jsx("p", { className: "text-xs font-semibold text-muted-foreground mb-1", children: "Admin Response" }), _jsx("p", { className: "text-sm text-card-foreground", children: sg.adminResponse })] })), responding === sg.id ? (_jsxs("div", { className: "space-y-2", children: [_jsxs("select", { value: newStatus, onChange: (e) => setNewStatus(e.target.value), className: "rounded-lg border bg-background px-3 py-2 text-sm text-foreground", children: [_jsx("option", { value: "reviewed", children: "Reviewed" }), _jsx("option", { value: "implemented", children: "Implemented" }), _jsx("option", { value: "rejected", children: "Rejected" })] }), _jsx(Textarea, { placeholder: "Write your response...", value: response, onChange: (e) => setResponse(e.target.value), rows: 2 }), _jsxs("div", { className: "flex gap-2 justify-end", children: [_jsx(Button, { variant: "outline", size: "sm", onClick: () => setResponding(null), children: "Cancel" }), _jsx(Button, { size: "sm", onClick: () => handleRespond(sg.id), children: "Submit" })] })] })) : (_jsx(Button, { variant: "outline", size: "sm", onClick: () => setResponding(sg.id), children: "Respond" }))] }, sg.id));
                }) })] }));
};
export default AdminSuggestions;
