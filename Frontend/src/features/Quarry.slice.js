import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios";
import { BASE_URL } from "../config/api";

const initialState = {
    quarries: [],
    loading: false,
    error: null,
};

export const addQuarry = createAsyncThunk(
    "quarry/addQuarry",

    async (data, { rejectWithValue }) => {
        try {

            const response = await axios.post(
                `${BASE_URL}/api/quarry/add`,
                data
            );

            return response.data.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Something Went Wrong"
            );
        }
    }
);

const quarrySlice = createSlice({
    name: "quarry",
    initialState,
    reducers:{},

    extraReducers: (builder) =>{
        builder
            .addCase(addQuarry.pending, (state)=>{
                state.loading = true;
            })

            .addCase(addQuarry.fulfilled, (state , action)=>{
                state.loading = false;

                state.quarries.push(action.payload);
            })

            .addCase(addQuarry.rejected, (state, action) =>{
                state.loading = false;

                state.error = action.payload;
            })
    }
})

export default quarrySlice.reducer;
