import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks/useRedux";
import { submitQuizResult } from "@/store/slices/quizSlice";
import { addNotification } from "@/store/slices/notificationsSlice";
import { getQuizForCourse } from "@/data/quizData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
const QUIZ_DURATION = 900; // 15 minutes in seconds
const shuffleArray = (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};
const QuizPage = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const courses = useAppSelector((s) => s.courses.courses);
    const quizResults = useAppSelector((s) => s.quiz.results);
    const quizEnabled = useAppSelector((s) => s.quiz.quizEnabled);
    const course = courses.find((c) => c.id === courseId);
    const alreadyTaken = quizResults.some((r) => r.courseId === courseId);
    const isEnabled = courseId ? quizEnabled[courseId] : false;
    const questions = useMemo(() => {
        if (!courseId)
            return [];
        const raw = getQuizForCourse(courseId);
        return shuffleArray(raw).map((q) => {
            const indices = q.options.map((_, i) => i);
            const shuffledIndices = shuffleArray(indices);
            return {
                ...q,
                options: shuffledIndices.map((i) => q.options[i]),
                correctIndex: shuffledIndices.indexOf(q.correctIndex),
            };
        });
    }, [courseId]);
    const [started, setStarted] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState(new Array(questions.length).fill(null));
    const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    // Timer
    useEffect(() => {
        if (!started || submitted)
            return;
        if (timeLeft <= 0) {
            handleSubmit();
            return;
        }
        const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
        return () => clearInterval(timer);
    }, [started, submitted, timeLeft]);
    // Warn on refresh
    useEffect(() => {
        if (!started || submitted)
            return;
        const handler = (e) => { e.preventDefault(); };
        window.addEventListener("beforeunload", handler);
        return () => window.removeEventListener("beforeunload", handler);
    }, [started, submitted]);
    const handleSubmit = useCallback(() => {
        if (submitted)
            return;
        let correct = 0;
        questions.forEach((q, i) => {
            if (answers[i] === q.correctIndex)
                correct++;
        });
        setScore(correct);
        setSubmitted(true);
        const percentage = Math.round((correct / questions.length) * 100);
        dispatch(submitQuizResult({
            courseId: courseId,
            score: correct,
            totalQuestions: questions.length,
            percentage,
            completedAt: new Date().toISOString(),
        }));
        dispatch(addNotification({
            message: `Quiz completed! You scored ${correct}/${questions.length} (${percentage}%) in "${course?.title}".`,
            type: percentage >= 50 ? "success" : "warning",
            read: false,
        }));
    }, [answers, questions, submitted, courseId, course, dispatch]);
    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };
    const timerColor = timeLeft < 120 ? "text-destructive" : timeLeft < 300 ? "text-warning" : "text-foreground";
    if (!course) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: _jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Course not found" }), _jsx(Link, { to: "/student", className: "mt-4 inline-block text-accent hover:underline", children: "\u2190 Back to Dashboard" })] }) }));
    }
    if (!isEnabled) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-4", children: _jsxs("div", { className: "text-center space-y-4 max-w-md", children: [_jsx(AlertTriangle, { className: "h-16 w-16 text-warning mx-auto" }), _jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Quiz Not Available" }), _jsx("p", { className: "text-muted-foreground", children: "The quiz for this course hasn't been enabled by the trainer yet." }), _jsx(Link, { to: "/student", children: _jsx(Button, { className: "bg-accent text-accent-foreground", children: "Back to Dashboard" }) })] }) }));
    }
    if (alreadyTaken && !submitted) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-4", children: _jsxs("div", { className: "text-center space-y-4 max-w-md", children: [_jsx(CheckCircle2, { className: "h-16 w-16 text-success mx-auto" }), _jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Quiz Already Completed" }), _jsx("p", { className: "text-muted-foreground", children: "You've already taken this quiz. Only one attempt is allowed." }), _jsx(Link, { to: "/student", children: _jsx(Button, { className: "bg-accent text-accent-foreground", children: "Back to Dashboard" }) })] }) }));
    }
    // Results screen
    if (submitted) {
        const percentage = Math.round((score / questions.length) * 100);
        const passed = percentage >= 50;
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-4", children: _jsxs("div", { className: "w-full max-w-lg animate-fade-in-up text-center space-y-6", children: [_jsx("div", { className: `mx-auto flex h-20 w-20 items-center justify-center rounded-full ${passed ? "bg-success/10" : "bg-destructive/10"}`, children: passed ? _jsx(CheckCircle2, { className: "h-10 w-10 text-success" }) : _jsx(XCircle, { className: "h-10 w-10 text-destructive" }) }), _jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: passed ? "Congratulations! 🎉" : "Keep Practicing! 💪" }), _jsx("p", { className: "text-muted-foreground", children: course.title }), _jsxs("div", { className: "grid grid-cols-3 gap-4", children: [_jsxs("div", { className: "rounded-xl border bg-card p-4", children: [_jsxs("p", { className: "font-display text-2xl font-bold text-card-foreground", children: [score, "/", questions.length] }), _jsx("p", { className: "text-xs text-muted-foreground", children: "Correct" })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4", children: [_jsxs("p", { className: `font-display text-2xl font-bold ${passed ? "text-success" : "text-destructive"}`, children: [percentage, "%"] }), _jsx("p", { className: "text-xs text-muted-foreground", children: "Score" })] }), _jsxs("div", { className: "rounded-xl border bg-card p-4", children: [_jsx("p", { className: "font-display text-2xl font-bold text-card-foreground", children: formatTime(QUIZ_DURATION - timeLeft) }), _jsx("p", { className: "text-xs text-muted-foreground", children: "Time Taken" })] })] }), _jsx("div", { className: "text-left space-y-3 max-h-60 overflow-y-auto", children: questions.map((q, i) => {
                            const isCorrect = answers[i] === q.correctIndex;
                            return (_jsxs("div", { className: `rounded-lg border p-3 text-sm ${isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"}`, children: [_jsxs("p", { className: "font-medium text-card-foreground", children: [i + 1, ". ", q.question] }), _jsxs("p", { className: "text-muted-foreground mt-1", children: ["Your answer: ", answers[i] !== null ? q.options[answers[i]] : "Not answered", " ", isCorrect ? "✓" : `✗ (Correct: ${q.options[q.correctIndex]})`] })] }, q.id));
                        }) }), _jsx(Button, { onClick: () => navigate("/student"), className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold", children: "Back to Dashboard" })] }) }));
    }
    // Pre-start screen
    if (!started) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-4", children: _jsxs("div", { className: "w-full max-w-md text-center space-y-6 animate-fade-in-up", children: [_jsxs("h2", { className: "font-display text-2xl font-bold text-foreground", children: ["Quiz: ", course.title] }), _jsxs("div", { className: "rounded-xl border bg-card p-6 space-y-3 text-sm text-left", children: [_jsxs("p", { className: "text-card-foreground", children: [_jsx("strong", { children: "Questions:" }), " ", questions.length, " MCQs"] }), _jsxs("p", { className: "text-card-foreground", children: [_jsx("strong", { children: "Time Limit:" }), " 15 minutes"] }), _jsxs("p", { className: "text-card-foreground", children: [_jsx("strong", { children: "Attempts:" }), " 1 (single attempt only)"] }), _jsxs("p", { className: "text-card-foreground", children: [_jsx("strong", { children: "Passing Score:" }), " 50%"] }), _jsx("p", { className: "text-destructive font-medium mt-2", children: "\u26A0 Auto-submits when timer reaches 00:00" })] }), _jsx(Button, { onClick: () => setStarted(true), className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12", children: "Start Quiz" }), _jsx(Link, { to: "/student", className: "block text-sm text-muted-foreground hover:text-foreground transition-colors", children: "\u2190 Back to Dashboard" })] }) }));
    }
    // Quiz in progress
    const q = questions[currentQ];
    return (_jsx("div", { className: "min-h-screen bg-background p-4", children: _jsxs("div", { className: "container max-w-2xl py-6", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "font-display text-lg font-bold text-foreground truncate", children: course.title }), _jsxs("div", { className: `flex items-center gap-2 rounded-lg border bg-card px-4 py-2 font-mono text-lg font-bold ${timerColor}`, children: [_jsx(Clock, { className: "h-4 w-4" }), formatTime(timeLeft)] })] }), _jsxs("div", { className: "mb-6", children: [_jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [_jsxs("span", { children: ["Question ", currentQ + 1, " of ", questions.length] }), _jsxs("span", { children: [answers.filter((a) => a !== null).length, " answered"] })] }), _jsx("div", { className: "h-2 rounded-full bg-muted", children: _jsx("div", { className: "h-2 rounded-full bg-accent transition-all", style: { width: `${((currentQ + 1) / questions.length) * 100}%` } }) })] }), _jsxs("div", { className: "rounded-xl border bg-card p-6 shadow-sm animate-fade-in-up", children: [_jsxs("p", { className: "font-display text-lg font-bold text-card-foreground mb-4", children: [currentQ + 1, ". ", q.question] }), _jsx("div", { className: "space-y-3", children: q.options.map((option, i) => (_jsxs("button", { onClick: () => {
                                    const newAnswers = [...answers];
                                    newAnswers[currentQ] = i;
                                    setAnswers(newAnswers);
                                }, className: `w-full text-left rounded-lg border p-4 text-sm font-medium transition-all ${answers[currentQ] === i
                                    ? "border-accent bg-accent/10 text-accent"
                                    : "border-border text-card-foreground hover:border-foreground/20 hover:bg-muted/30"}`, children: [_jsx("span", { className: "mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold", children: String.fromCharCode(65 + i) }), option] }, i))) })] }), _jsxs("div", { className: "mt-6 flex items-center justify-between", children: [_jsx(Button, { variant: "outline", disabled: currentQ === 0, onClick: () => setCurrentQ((c) => c - 1), children: "Previous" }), _jsx("div", { className: "flex gap-1", children: questions.map((_, i) => (_jsx("button", { onClick: () => setCurrentQ(i), className: `h-3 w-3 rounded-full transition-colors ${i === currentQ ? "bg-accent" : answers[i] !== null ? "bg-success" : "bg-muted"}` }, i))) }), currentQ < questions.length - 1 ? (_jsx(Button, { onClick: () => setCurrentQ((c) => c + 1), className: "bg-accent text-accent-foreground hover:bg-accent/90", children: "Next" })) : (_jsx(Button, { onClick: handleSubmit, className: "bg-success text-success-foreground hover:bg-success/90", children: "Submit Quiz" }))] }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2 justify-center", children: questions.map((_, i) => (_jsx("button", { onClick: () => setCurrentQ(i), className: `h-8 w-8 rounded-md border text-xs font-bold transition-colors ${i === currentQ ? "border-accent bg-accent text-accent-foreground"
                            : answers[i] !== null ? "border-success bg-success/10 text-success"
                                : "border-border text-muted-foreground hover:border-foreground/20"}`, children: i + 1 }, i))) })] }) }));
};
export default QuizPage;
