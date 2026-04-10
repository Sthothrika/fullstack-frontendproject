import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useAppSelector } from "@/hooks/useRedux";
import { Bell } from "lucide-react";
import { useAppDispatch } from "@/hooks/useRedux";
import NotificationBell from "./layout/NotificationBell";
const DashboardLayout = () => {
    const { userName, role } = useAppSelector((s) => s.auth);
    const unreadCount = useAppSelector((s) => s.notifications.items.filter((n) => !n.read).length);
    const dispatch = useAppDispatch();
    return (_jsxs("div", { className: "flex min-h-screen w-full", children: [_jsx(DashboardSidebar, {}), _jsxs("div", { className: "flex-1 flex flex-col min-w-0", children: [_jsxs("header", { className: "glass-nav sticky top-0 z-30 flex h-14 items-center justify-between px-6", children: [_jsx("div", { className: "md:pl-0 pl-12", children: _jsxs("h1", { className: "font-display text-lg font-bold text-foreground capitalize", children: [role, " Dashboard"] }) }), _jsx("div", { className: "flex items-center gap-4", children: _jsx(NotificationBell, {}) })] }), _jsx("main", { className: "flex-1 p-6", children: _jsx(Outlet, {}) })] })] }));
};
export default DashboardLayout;
