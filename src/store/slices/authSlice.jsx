import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    role: null,
    userId: null,
    userName: null,
    email: null,
    avatar: null,
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login(state, action) {
            state.isAuthenticated = true;
            state.role = action.payload.role;
            state.userId = action.payload.userId;
            state.userName = action.payload.userName;
            state.email = action.payload.email;
            state.avatar = action.payload.avatar;
        },
        logout(state) {
            state.isAuthenticated = false;
            state.role = null;
            state.userId = null;
            state.userName = null;
            state.email = null;
            state.avatar = null;
        },
    },
});
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
