import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { addThread, addReply } from "@/store/slices/forumSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Send, Pin, Clock, ChevronDown, ChevronUp, Plus } from "lucide-react";
const TrainerForum = () => {
    const threads = useAppSelector((s) => s.forum.threads);
    const courses = useAppSelector((s) => s.courses.courses);
    const { userName } = useAppSelector((s) => s.auth);
    const dispatch = useAppDispatch();
    const [showNew, setShowNew] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [courseId, setCourseId] = useState("c1");
    const [expandedThread, setExpandedThread] = useState(null);
    const [replyText, setReplyText] = useState("");
    const [search, setSearch] = useState("");
    const filtered = threads
        .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.content.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));
    const handleCreateThread = () => {
        if (!title.trim() || !content.trim())
            return;
        dispatch(addThread({ title, author: userName || "Trainer", role: "trainer", courseId, content }));
        setTitle("");
        setContent("");
        setShowNew(false);
    };
    const handleReply = (threadId) => {
        if (!replyText.trim())
            return;
        dispatch(addReply({ threadId, author: userName || "Trainer", role: "trainer", content: replyText }));
        setReplyText("");
    };
    return (_jsxs("div", { className: "space-y-6 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Discussion Forum" }), _jsx("p", { className: "text-muted-foreground text-sm", children: "Engage with students and fellow trainers" })] }), _jsxs(Button, { onClick: () => setShowNew(!showNew), className: "gap-2", children: [_jsx(Plus, { className: "h-4 w-4" }), " New Thread"] })] }), showNew && (_jsxs("div", { className: "rounded-xl border bg-card p-5 space-y-3", children: [_jsx(Input, { placeholder: "Thread title", value: title, onChange: (e) => setTitle(e.target.value) }), _jsx("select", { value: courseId, onChange: (e) => setCourseId(e.target.value), className: "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground", children: courses.map((c) => (_jsx("option", { value: c.id, children: c.title }, c.id))) }), _jsx(Textarea, { placeholder: "Write your message...", value: content, onChange: (e) => setContent(e.target.value), rows: 3 }), _jsxs("div", { className: "flex gap-2 justify-end", children: [_jsx(Button, { variant: "outline", size: "sm", onClick: () => setShowNew(false), children: "Cancel" }), _jsx(Button, { size: "sm", onClick: handleCreateThread, children: "Post Thread" })] })] })), _jsx(Input, { placeholder: "Search threads...", value: search, onChange: (e) => setSearch(e.target.value) }), _jsx("div", { className: "space-y-3", children: filtered.map((thread) => (_jsxs("div", { className: "rounded-xl border bg-card shadow-sm", children: [_jsxs("button", { onClick: () => setExpandedThread(expandedThread === thread.id ? null : thread.id), className: "w-full flex items-start gap-3 p-4 text-left", children: [_jsx(MessageSquare, { className: "h-5 w-5 text-accent mt-0.5 shrink-0" }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [thread.pinned && _jsx(Pin, { className: "h-3.5 w-3.5 text-accent" }), _jsx("h3", { className: "font-semibold text-card-foreground", children: thread.title })] }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [thread.author, " \u00B7 ", _jsx("span", { className: "capitalize text-accent", children: thread.role }), " \u00B7 ", new Date(thread.timestamp).toLocaleDateString(), "\u00B7 ", thread.replies.length, " replies"] })] }), expandedThread === thread.id ? _jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground" }) : _jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })] }), expandedThread === thread.id && (_jsxs("div", { className: "border-t px-4 pb-4 pt-3 space-y-3", children: [_jsx("p", { className: "text-sm text-card-foreground", children: thread.content }), thread.replies.map((reply) => (_jsxs("div", { className: "ml-6 rounded-lg bg-muted/50 p-3", children: [_jsx("p", { className: "text-sm text-card-foreground", children: reply.content }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [reply.author, " \u00B7 ", _jsx("span", { className: "capitalize text-accent", children: reply.role }), " \u00B7 ", new Date(reply.timestamp).toLocaleDateString()] })] }, reply.id))), _jsxs("div", { className: "ml-6 flex gap-2", children: [_jsx(Input, { placeholder: "Write a reply...", value: replyText, onChange: (e) => setReplyText(e.target.value), onKeyDown: (e) => e.key === "Enter" && handleReply(thread.id), className: "flex-1" }), _jsx(Button, { size: "icon", onClick: () => handleReply(thread.id), children: _jsx(Send, { className: "h-4 w-4" }) })] })] }))] }, thread.id))) })] }));
};
export default TrainerForum;
