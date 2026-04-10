import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { deleteThread, togglePin, addReply } from "@/store/slices/forumSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Trash2, Pin, PinOff, Send, ChevronDown, ChevronUp, Shield } from "lucide-react";
const AdminForum = () => {
    const threads = useAppSelector((s) => s.forum.threads);
    const dispatch = useAppDispatch();
    const [expandedThread, setExpandedThread] = useState(null);
    const [replyText, setReplyText] = useState("");
    const [search, setSearch] = useState("");
    const filtered = threads
        .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));
    const handleReply = (threadId) => {
        if (!replyText.trim())
            return;
        dispatch(addReply({ threadId, author: "Platform Admin", role: "admin", content: replyText }));
        setReplyText("");
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [_jsx(Shield, { className: "h-6 w-6 text-accent" }), " Forum Moderation"] }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Manage threads, pin important ones, remove inappropriate content" })] }), _jsx(Input, { placeholder: "Search threads...", value: search, onChange: (e) => setSearch(e.target.value) }), _jsx("div", { className: "space-y-3", children: filtered.map((thread) => (_jsxs("div", { className: "rounded-xl border bg-card shadow-sm", children: [_jsxs("div", { className: "flex items-start gap-3 p-4", children: [_jsx(MessageSquare, { className: "h-5 w-5 text-accent mt-0.5 shrink-0" }), _jsxs("button", { onClick: () => setExpandedThread(expandedThread === thread.id ? null : thread.id), className: "flex-1 text-left min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [thread.pinned && _jsx(Pin, { className: "h-3.5 w-3.5 text-accent" }), _jsx("h3", { className: "font-semibold text-card-foreground", children: thread.title })] }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [thread.author, " \u00B7 ", _jsx("span", { className: "capitalize", children: thread.role }), " \u00B7 ", thread.replies.length, " replies"] })] }), _jsxs("div", { className: "flex gap-1 shrink-0", children: [_jsx(Button, { variant: "ghost", size: "icon", onClick: () => dispatch(togglePin(thread.id)), title: thread.pinned ? "Unpin" : "Pin", children: thread.pinned ? _jsx(PinOff, { className: "h-4 w-4" }) : _jsx(Pin, { className: "h-4 w-4" }) }), _jsx(Button, { variant: "ghost", size: "icon", onClick: () => dispatch(deleteThread(thread.id)), className: "text-destructive hover:text-destructive", children: _jsx(Trash2, { className: "h-4 w-4" }) })] }), expandedThread === thread.id ? _jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground" }) : _jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })] }), expandedThread === thread.id && (_jsxs("div", { className: "border-t px-4 pb-4 pt-3 space-y-3", children: [_jsx("p", { className: "text-sm text-card-foreground", children: thread.content }), thread.replies.map((reply) => (_jsxs("div", { className: "ml-6 rounded-lg bg-muted/50 p-3", children: [_jsx("p", { className: "text-sm text-card-foreground", children: reply.content }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [reply.author, " \u00B7 ", _jsx("span", { className: "capitalize text-accent", children: reply.role })] })] }, reply.id))), _jsxs("div", { className: "ml-6 flex gap-2", children: [_jsx(Input, { placeholder: "Admin reply...", value: replyText, onChange: (e) => setReplyText(e.target.value), onKeyDown: (e) => e.key === "Enter" && handleReply(thread.id), className: "flex-1" }), _jsx(Button, { size: "icon", onClick: () => handleReply(thread.id), children: _jsx(Send, { className: "h-4 w-4" }) })] })] }))] }, thread.id))) })] }));
};
export default AdminForum;
