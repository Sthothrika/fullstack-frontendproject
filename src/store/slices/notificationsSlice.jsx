import { createSlice } from "@reduxjs/toolkit";
import { mockNotifications } from "@/data/mockData";
const initialState = {
    items: mockNotifications,
};
const notificationsSlice = createSlice({
    name: "notifications",
    initialState,
    reducers: {
        addNotification(state, action) {
            state.items.unshift({
                ...action.payload,
                id: `n${Date.now()}`,
                timestamp: new Date().toISOString(),
            });
        },
        markAsRead(state, action) {
            const item = state.items.find((n) => n.id === action.payload);
            if (item)
                item.read = true;
        },
        markAllRead(state) {
            state.items.forEach((n) => (n.read = true));
        },
        clearNotifications(state) {
            state.items = [];
        },
    },
});
export const { addNotification, markAsRead, markAllRead, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
