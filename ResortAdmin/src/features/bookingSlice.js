import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL, getAuthHeaders } from "../config/api";

const initialState = {
    bookings: [],
    loading: false,
    error: null,
};

export const getBookings = createAsyncThunk(
    "booking/getBookings",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${BASE_URL}/api/booking/all`,
                { withCredentials: true, headers: getAuthHeaders() }
            );

            return response.data.bookings || [];
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't fetch bookings"
            );
        }
    }
);

export const updateBookingStatus = createAsyncThunk(
    "booking/updateStatus",
    async ({ id, status }, { rejectWithValue }) => {
        try {
            const response = await axios.patch(
                `${BASE_URL}/api/booking/status/${id}`,
                { status },
                { withCredentials: true, headers: getAuthHeaders() }
            );

            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't update booking status"
            );
        }
    }
);

export const deleteBooking = createAsyncThunk(
    "booking/deleteBooking",
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(
                `${BASE_URL}/api/booking/delete/${id}`,
                { withCredentials: true, headers: getAuthHeaders() }
            );

            return id;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't delete booking"
            );
        }
    }
);

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getBookings.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getBookings.fulfilled, (state, action) => {
                state.loading = false;
                state.bookings = action.payload;
            })
            .addCase(getBookings.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(updateBookingStatus.fulfilled, (state, action) => {
                if (action.payload) {
                    state.bookings = state.bookings.map((b) =>
                        b._id === action.payload._id ? action.payload : b
                    );
                }
            })

            .addCase(deleteBooking.fulfilled, (state, action) => {
                state.bookings = state.bookings.filter(
                    (b) => b._id !== action.payload
                );
            });
    },
});

export default bookingSlice.reducer;
