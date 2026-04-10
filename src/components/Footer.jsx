import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Rocket } from "lucide-react";
const Footer = () => {
    return (_jsx("footer", { className: "border-t bg-background py-10", children: _jsxs("div", { className: "container flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left", children: [_jsxs("div", { className: "flex items-center gap-2 font-display text-lg font-bold text-foreground", children: [_jsx(Rocket, { className: "h-4 w-4 text-accent" }), "Workshop Hub"] }), _jsx("p", { className: "text-sm text-muted-foreground", children: "\u00A9 2026 Workshop Hub. All rights reserved." })] }) }));
};
export default Footer;
