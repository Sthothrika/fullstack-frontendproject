import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { enrollCourse } from "@/store/slices/coursesSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard, Smartphone, Landmark, CheckCircle2, ShieldCheck, Lock, PartyPopper } from "lucide-react";
const banks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra", "Punjab National Bank"];
const CheckoutPage = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const courses = useAppSelector((s) => s.courses.courses);
    const trainers = useAppSelector((s) => s.courses.trainers);
    const enrolledIds = useAppSelector((s) => s.courses.enrolledCourseIds);
    const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
    const course = courses.find((c) => c.id === courseId);
    const trainer = course ? trainers.find((t) => t.id === course.trainerId) : null;
    const [method, setMethod] = useState("upi");
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});
    // Form fields
    const [upiId, setUpiId] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [cardExpiry, setCardExpiry] = useState("");
    const [cardCvv, setCardCvv] = useState("");
    const [cardName, setCardName] = useState("");
    const [selectedBank, setSelectedBank] = useState("");
    if (!course || !trainer) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: _jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Course not found" }), _jsx(Link, { to: "/courses", className: "mt-4 inline-block text-accent hover:underline", children: "\u2190 Back to Courses" })] }) }));
    }
    if (!isAuthenticated) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: _jsxs("div", { className: "text-center space-y-4", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Please log in first" }), _jsx(Link, { to: "/login", children: _jsx(Button, { className: "bg-accent text-accent-foreground", children: "Go to Login" }) })] }) }));
    }
    if (courseId && enrolledIds.includes(courseId)) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: _jsxs("div", { className: "text-center space-y-4", children: [_jsx(CheckCircle2, { className: "h-16 w-16 text-success mx-auto" }), _jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Already Enrolled!" }), _jsx("p", { className: "text-muted-foreground", children: "You're already enrolled in this course." }), _jsx(Link, { to: "/student", children: _jsx(Button, { className: "bg-accent text-accent-foreground", children: "Go to Dashboard" }) })] }) }));
    }
    const validate = () => {
        const errs = {};
        if (method === "upi") {
            if (!upiId.trim())
                errs.upiId = "UPI ID is required";
            else if (!/^[\w.-]+@[\w]+$/.test(upiId.trim()))
                errs.upiId = "Invalid UPI ID (e.g. name@upi)";
        }
        if (method === "credit" || method === "debit") {
            if (!cardNumber.trim())
                errs.cardNumber = "Card number is required";
            else if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, "")))
                errs.cardNumber = "Must be 16 digits";
            if (!cardExpiry.trim())
                errs.cardExpiry = "Expiry is required";
            else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim()))
                errs.cardExpiry = "Format: MM/YY";
            if (!cardCvv.trim())
                errs.cardCvv = "CVV is required";
            else if (!/^\d{3}$/.test(cardCvv.trim()))
                errs.cardCvv = "Must be 3 digits";
            if (!cardName.trim())
                errs.cardName = "Name is required";
            else if (cardName.trim().length > 100)
                errs.cardName = "Name too long";
        }
        if (method === "netbanking") {
            if (!selectedBank)
                errs.bank = "Please select a bank";
        }
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };
    const handlePayment = () => {
        if (!validate())
            return;
        setProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setProcessing(false);
            setSuccess(true);
            const methodLabel = method === "upi" ? "UPI" :
                method === "credit" ? "Credit Card" :
                    method === "debit" ? "Debit Card" : "Net Banking";
            dispatch(enrollCourse({
                courseId: course.id,
                payment: {
                    courseId: course.id,
                    amount: course.price,
                    method: methodLabel,
                    date: new Date().toISOString(),
                    status: "success",
                },
            }));
            dispatch(addNotification({
                message: `Payment of ₹${course.price} successful! You're now enrolled in "${course.title}".`,
                type: "success",
                read: false,
            }));
        }, 2000);
    };
    if (success) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-4", children: _jsxs("div", { className: "w-full max-w-md text-center space-y-6 animate-fade-in-up", children: [_jsx("div", { className: "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10 animate-pulse-accent", children: _jsx(PartyPopper, { className: "h-10 w-10 text-success" }) }), _jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Payment Successful! \uD83C\uDF89" }), _jsxs("p", { className: "text-muted-foreground", children: ["You've been enrolled in ", _jsx("strong", { children: course.title })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4 text-sm text-left space-y-2", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Amount" }), _jsxs("span", { className: "font-bold text-card-foreground", children: ["\u20B9", course.price] })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Course" }), _jsx("span", { className: "text-card-foreground", children: course.title })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Transaction ID" }), _jsxs("span", { className: "font-mono text-card-foreground", children: ["TXN", Date.now()] })] })] }), _jsx(Button, { onClick: () => navigate("/student"), className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: "Go to Dashboard" })] }) }));
    }
    const methodTabs = [
        { key: "upi", label: "UPI", icon: _jsx(Smartphone, { className: "h-4 w-4" }) },
        { key: "credit", label: "Credit Card", icon: _jsx(CreditCard, { className: "h-4 w-4" }) },
        { key: "debit", label: "Debit Card", icon: _jsx(CreditCard, { className: "h-4 w-4" }) },
        { key: "netbanking", label: "Net Banking", icon: _jsx(Landmark, { className: "h-4 w-4" }) },
    ];
    return (_jsx("div", { className: "min-h-screen bg-background p-4", children: _jsxs("div", { className: "container max-w-3xl py-8", children: [_jsxs(Link, { to: `/course/${course.id}`, className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors", children: [_jsx(ArrowLeft, { className: "h-4 w-4" }), " Back to Course"] }), _jsxs("div", { className: "grid gap-6 lg:grid-cols-5", children: [_jsxs("div", { className: "lg:col-span-3 space-y-6", children: [_jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Checkout" }), _jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: methodTabs.map((tab) => (_jsxs("button", { onClick: () => { setMethod(tab.key); setErrors({}); }, className: `flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm font-medium transition-all ${method === tab.key
                                            ? "border-accent bg-accent/10 text-accent"
                                            : "border-border text-muted-foreground hover:border-foreground/20"}`, children: [tab.icon, tab.label] }, tab.key))) }), method === "upi" && (_jsxs("div", { className: "rounded-xl border bg-card p-6 space-y-4", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground", children: "Pay via UPI" }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "upiId", children: "UPI ID" }), _jsx(Input, { id: "upiId", placeholder: "yourname@upi", value: upiId, onChange: (e) => setUpiId(e.target.value), className: "mt-1", maxLength: 50 }), errors.upiId && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.upiId })] })] })), (method === "credit" || method === "debit") && (_jsxs("div", { className: "rounded-xl border bg-card p-6 space-y-4", children: [_jsxs("h3", { className: "font-display font-bold text-card-foreground", children: [method === "credit" ? "Credit" : "Debit", " Card Details"] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "cardName", children: "Name on Card" }), _jsx(Input, { id: "cardName", placeholder: "John Doe", value: cardName, onChange: (e) => setCardName(e.target.value), className: "mt-1", maxLength: 100 }), errors.cardName && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.cardName })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "cardNumber", children: "Card Number" }), _jsx(Input, { id: "cardNumber", placeholder: "1234 5678 9012 3456", value: cardNumber, onChange: (e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16)), className: "mt-1 font-mono", maxLength: 16 }), errors.cardNumber && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.cardNumber })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "cardExpiry", children: "Expiry (MM/YY)" }), _jsx(Input, { id: "cardExpiry", placeholder: "12/28", value: cardExpiry, onChange: (e) => setCardExpiry(e.target.value), className: "mt-1", maxLength: 5 }), errors.cardExpiry && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.cardExpiry })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "cardCvv", children: "CVV" }), _jsx(Input, { id: "cardCvv", type: "password", placeholder: "\u2022\u2022\u2022", value: cardCvv, onChange: (e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3)), className: "mt-1", maxLength: 3 }), errors.cardCvv && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.cardCvv })] })] })] })), method === "netbanking" && (_jsxs("div", { className: "rounded-xl border bg-card p-6 space-y-4", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground", children: "Select Your Bank" }), _jsx("div", { className: "grid grid-cols-2 gap-2", children: banks.map((bank) => (_jsxs("button", { onClick: () => { setSelectedBank(bank); setErrors({}); }, className: `rounded-lg border p-3 text-sm text-left transition-all ${selectedBank === bank
                                                    ? "border-accent bg-accent/10 text-accent font-medium"
                                                    : "border-border text-card-foreground hover:border-foreground/20"}`, children: [_jsx(Landmark, { className: "h-4 w-4 mb-1 inline-block mr-1.5" }), bank] }, bank))) }), errors.bank && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.bank })] })), _jsx(Button, { onClick: handlePayment, disabled: processing, className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 text-base", children: processing ? (_jsxs("span", { className: "flex items-center gap-2", children: [_jsx("span", { className: "h-4 w-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" }), "Processing Payment..."] })) : (_jsxs(_Fragment, { children: [_jsx(Lock, { className: "h-4 w-4 mr-2" }), " Pay \u20B9", course.price] })) }), _jsxs("div", { className: "flex items-center justify-center gap-2 text-xs text-muted-foreground", children: [_jsx(ShieldCheck, { className: "h-3.5 w-3.5" }), _jsx("span", { children: "Secure payment \u00B7 256-bit SSL encryption (simulated)" })] })] }), _jsx("div", { className: "lg:col-span-2", children: _jsxs("div", { className: "rounded-xl border bg-card p-6 shadow-sm sticky top-20", children: [_jsx("h3", { className: "font-display font-bold text-card-foreground mb-4", children: "Order Summary" }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { children: [_jsx("span", { className: "inline-block rounded-md bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent", children: course.category }), _jsx("h4", { className: "mt-1 font-display font-bold text-card-foreground", children: course.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: trainer.name })] }), _jsx("hr", { className: "border-border" }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { className: "text-muted-foreground", children: "Price" }), _jsxs("span", { className: "text-card-foreground", children: ["\u20B9", course.price] })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { className: "text-muted-foreground", children: "Discount" }), _jsx("span", { className: "text-success", children: "-\u20B90" })] }), _jsx("hr", { className: "border-border" }), _jsxs("div", { className: "flex justify-between font-display font-bold text-lg", children: [_jsx("span", { className: "text-card-foreground", children: "Total" }), _jsxs("span", { className: "text-foreground", children: ["\u20B9", course.price] })] })] }), _jsxs("div", { className: "mt-4 rounded-lg bg-muted p-3 space-y-1", children: [_jsx("p", { className: "text-xs font-medium text-foreground", children: "Includes:" }), _jsx("p", { className: "text-xs text-muted-foreground", children: "\u2713 Lifetime access" }), _jsx("p", { className: "text-xs text-muted-foreground", children: "\u2713 Certificate of completion" }), _jsxs("p", { className: "text-xs text-muted-foreground", children: ["\u2713 ", course.modules, " modules \u00B7 ", course.duration] })] })] }) })] })] }) }));
};
export default CheckoutPage;
