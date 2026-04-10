import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, role } = useAppSelector((s) => s.auth);
    if (!isAuthenticated)
        return _jsx(Navigate, { to: "/login", replace: true });
    if (role && !allowedRoles.includes(role))
        return _jsx(Navigate, { to: "/", replace: true });
    return _jsx(_Fragment, { children: children });
};
export default ProtectedRoute;
