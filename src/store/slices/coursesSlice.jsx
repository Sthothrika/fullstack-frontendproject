import { createSlice } from "@reduxjs/toolkit";
import { mockCourses, mockTrainers } from "@/data/mockData";
const initialState = {
    courses: mockCourses,
    trainers: mockTrainers,
    enrolledCourseIds: ["c1", "c6"],
    payments: [
        { id: "p1", courseId: "c1", amount: 2499, method: "UPI", date: "2026-01-15T10:30:00Z", status: "success" },
        { id: "p2", courseId: "c6", amount: 1599, method: "Credit Card", date: "2025-12-20T14:00:00Z", status: "success" },
    ],
};
const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {
        enrollCourse(state, action) {
            const { courseId, payment } = action.payload;
            if (!state.enrolledCourseIds.includes(courseId)) {
                state.enrolledCourseIds.push(courseId);
                const course = state.courses.find((c) => c.id === courseId);
                if (course)
                    course.enrolled += 1;
                state.payments.push({ ...payment, id: `p${Date.now()}` });
            }
        },
        addCourse(state, action) {
            state.courses.push(action.payload);
        },
        updateCourse(state, action) {
            const index = state.courses.findIndex((c) => c.id === action.payload.id);
            if (index !== -1) {
                state.courses[index] = action.payload;
            }
        },
        deleteCourse(state, action) {
            state.courses = state.courses.filter((c) => c.id !== action.payload);
        },
        addMaterial(state, action) {
            const course = state.courses.find(c => c.id === action.payload.courseId);
            if (course) {
                if (!course.materials)
                    course.materials = [];
                course.materials.push({ ...action.payload.material, id: `mat${Date.now()}` });
            }
        },
    },
});
export const { enrollCourse, addCourse, updateCourse, deleteCourse, addMaterial } = coursesSlice.actions;
export default coursesSlice.reducer;
