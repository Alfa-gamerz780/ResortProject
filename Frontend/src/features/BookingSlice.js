import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../config/api";

const initialState = {
    bookings: [],
    currentBooking: null,
    loading: false,
    error: null,
};

export const createBooking = createAsyncThunk(
    "booking/createBooking",
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${BASE_URL}/api/booking/add`,
                data
            );

            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Booking failed. Please try again."
            );
        }
    }
);

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {
        clearCurrentBooking: (state) => {
            state.currentBooking = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createBooking.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createBooking.fulfilled, (state, action) => {
                state.loading = false;
                state.currentBooking = action.payload;
                if (action.payload) {
                    state.bookings.unshift(action.payload);
                }
            })
            .addCase(createBooking.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearCurrentBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
