import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import { BASE_URL, getAuthHeaders } from "../config/api";

const initialState = {
    reviews: [],
    loading: false,
    error: null,
};

export const getReview = createAsyncThunk(
    "review/getReview",

    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${BASE_URL}/api/review/all`,
            );

            return response.data.reviews || [];
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Can't get Reviews"
            )
        }
    }
);

export const dropReview = createAsyncThunk(
    "review/dropReview",

    async (id, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `${BASE_URL}/api/review/remove/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                    headers: getAuthHeaders()
                }
            );

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message);
            }

            return {
                id,
                data
            };

        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
)

const reviewSlice = createSlice({
    name: "review",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(getReview.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getReview.fulfilled, (state, action) => {
                state.loading = false;
                state.reviews = action.payload;
            })

            .addCase(getReview.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(dropReview.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(dropReview.fulfilled, (state, action) => {
                state.loading = false;

                state.reviews = state.reviews.filter(
                    (review) => review._id !== action.payload.id
                );
            })

            .addCase(dropReview.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default reviewSlice.reducer;