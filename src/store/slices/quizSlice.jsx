import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    results: [
        { courseId: "c6", score: 8, totalQuestions: 10, percentage: 80, completedAt: "2026-01-20T14:00:00Z" },
    ],
    leaderboard: [
        { studentId: "s1", studentName: "Aisha Bano", quizScore: 80, attendance: 85, completion: 75, totalScore: 80 },
        { studentId: "s2", studentName: "Rohit Mehta", quizScore: 92, attendance: 90, completion: 88, totalScore: 90 },
        { studentId: "s3", studentName: "Divya Krishnan", quizScore: 75, attendance: 95, completion: 92, totalScore: 87 },
        { studentId: "s4", studentName: "Suresh Yadav", quizScore: 88, attendance: 78, completion: 70, totalScore: 79 },
        { studentId: "s5", studentName: "Priya Nair", quizScore: 95, attendance: 88, completion: 85, totalScore: 89 },
        { studentId: "s6", studentName: "Arjun Das", quizScore: 70, attendance: 92, completion: 80, totalScore: 81 },
    ],
    attendance: { c1: 78, c6: 92 },
    calendarEvents: [
        { id: "e1", title: "ML Bootcamp - Live Session", date: "2026-02-25", type: "class", courseId: "c1" },
        { id: "e2", title: "ML Quiz #3", date: "2026-02-26", type: "quiz", courseId: "c1" },
        { id: "e3", title: "React Capstone Due", date: "2026-02-28", type: "assignment", courseId: "c6" },
        { id: "e4", title: "ML Mid-term Exam", date: "2026-03-05", type: "exam", courseId: "c1" },
        { id: "e5", title: "React Live Workshop", date: "2026-02-24", type: "class", courseId: "c6" },
        { id: "e6", title: "Cloud Computing Quiz", date: "2026-02-27", type: "quiz", courseId: "c3" },
    ],
    quizEnabled: { c1: true, c6: true, c3: true, c2: false, c4: false, c5: false, c7: false },
    quizTemplates: [],
    studentPerformance: [
        { studentId: "s1", courseId: "c1", progress: 45, lastActive: "2026-02-25", quizScores: [75, 82] },
        { studentId: "s2", courseId: "c1", progress: 60, lastActive: "2026-02-26", quizScores: [88, 90] },
        { studentId: "s3", courseId: "c1", progress: 30, lastActive: "2026-02-24", quizScores: [65] },
    ],
};
const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        submitQuizResult(state, action) {
            state.results.push(action.payload);
            // Update leaderboard for s1
            const entry = state.leaderboard.find((e) => e.studentId === "s1");
            if (entry) {
                entry.quizScore = Math.round(state.results.reduce((sum, r) => sum + r.percentage, 0) / state.results.length);
                entry.totalScore = Math.round(entry.quizScore * 0.4 + entry.attendance * 0.3 + entry.completion * 0.3);
            }
        },
        toggleQuizEnabled(state, action) {
            state.quizEnabled[action.payload] = !state.quizEnabled[action.payload];
        },
        markAttendance(state, action) {
            state.attendance[action.payload.courseId] = action.payload.percentage;
        },
        addCalendarEvent(state, action) {
            state.calendarEvents.push({ ...action.payload, id: `e${Date.now()}` });
        },
        addQuizTemplate(state, action) {
            state.quizTemplates.push(action.payload);
        },
        simulateUpdate(state, action) {
            const perf = state.studentPerformance.find(p => p.studentId === action.payload.studentId && p.courseId === action.payload.courseId);
            if (perf) {
                perf.progress = Math.min(100, perf.progress + 5);
                perf.lastActive = new Date().toISOString().split('T')[0];
                perf.quizScores.push(Math.floor(Math.random() * 20) + 80);
            }
        },
    },
});
export const { submitQuizResult, toggleQuizEnabled, markAttendance, addCalendarEvent, addQuizTemplate, simulateUpdate } = quizSlice.actions;
export default quizSlice.reducer;
