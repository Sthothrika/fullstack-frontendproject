import { createSlice } from "@reduxjs/toolkit";
import { mockStudents, mockTrainers } from "@/data/mockData";
const initialState = {
    users: [
        ...mockTrainers.map(t => ({ ...t, role: "trainer" })),
        ...mockStudents.map(s => ({ ...s, role: "student" })),
    ],
};
const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        addUser(state, action) {
            state.users.push(action.payload);
        },
        updateUser(state, action) {
            const index = state.users.findIndex((u) => u.id === action.payload.id);
            if (index !== -1) {
                state.users[index] = action.payload;
            }
        },
        deleteUser(state, action) {
            state.users = state.users.filter((u) => u.id !== action.payload);
        },
    },
});
export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
