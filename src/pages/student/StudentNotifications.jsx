import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppSelector } from "@/hooks/useRedux";
import { markAsRead, markAllRead } from "@/store/slices/notificationsSlice";
import { useAppDispatch } from "@/hooks/useRedux";
import { Bell, Check, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
const StudentNotifications = () => {
    const notifications = useAppSelector((s) => s.notifications.items);
    const dispatch = useAppDispatch();
    return (_jsxs("div", { className: "space-y-4 animate-fade-in-up", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Notifications" }), _jsxs(Button, { variant: "outline", size: "sm", onClick: () => dispatch(markAllRead()), children: [_jsx(CheckCheck, { className: "h-4 w-4 mr-1" }), " Mark all read"] })] }), _jsx("div", { className: "space-y-2", children: notifications.map((n) => (_jsxs("div", { className: `rounded-xl border bg-card p-4 flex items-start gap-3 transition-colors ${!n.read ? "border-accent/30 bg-accent/5" : ""}`, onClick: () => dispatch(markAsRead(n.id)), children: [_jsx(Bell, { className: `h-5 w-5 mt-0.5 shrink-0 ${!n.read ? "text-accent" : "text-muted-foreground"}` }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "text-sm text-card-foreground", children: n.message }), _jsx("p", { className: "text-xs text-muted-foreground mt-1", children: new Date(n.timestamp).toLocaleString() })] }), !n.read && _jsx("span", { className: "h-2 w-2 rounded-full bg-accent shrink-0 mt-2" })] }, n.id))) })] }));
};
export default StudentNotifications;
