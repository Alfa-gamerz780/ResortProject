import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';
import { BASE_URL, getAuthHeaders } from '../config/api';

const initialState = {
    user: null,
    token: localStorage.getItem("adminToken") || null,
    staff: [],
    isAuthenticated: false,
    loading: true,
    actionLoading: false,
    error: null
};

export const loginThunk = createAsyncThunk(
    "user/login",
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${BASE_URL}/api/admin/auth`,
                data,
                {
                    withCredentials: true,
                    timeout: 5000
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login Failed"
            );
        }
    }
);

export const logoutThunk = createAsyncThunk(
    "user/logout",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${BASE_URL}/api/admin/logout`,
                {},
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Logout Failed"
            );
        }
    }
);

export const getAdmin = createAsyncThunk(
    "user/staff",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${BASE_URL}/api/admin/staff`,
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return response.data.staff || [];
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't get Staff details"
            );
        }
    }
);

export const addStaff = createAsyncThunk(
    "user/addStaff",
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${BASE_URL}/api/admin/add`,
                data,
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return response.data.staff;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't add staff"
            );
        }
    }
);

export const updateStaff = createAsyncThunk(
    "user/updateStaff",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await axios.put(
                `${BASE_URL}/api/admin/staff/${id}`,
                data,
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return response.data.staff;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't update staff"
            );
        }
    }
);

export const deleteStaff = createAsyncThunk(
    "user/deleteStaff",
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(
                `${BASE_URL}/api/admin/staff/${id}`,
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return id;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Can't delete staff"
            );
        }
    }
);

export const checkAuth = createAsyncThunk(
    "auth/checkAuth",
    async (_, thunkAPI) => {
        try {
            const response = await axios.get(
                `${BASE_URL}/api/admin/verify`,
                {
                    withCredentials: true,
                    headers: getAuthHeaders(),
                    timeout: 5000
                }
            );

            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Not Authenticated"
            );
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.actionLoading = false;
                state.user = action.payload.user;
                state.token = action.payload.token || null;
                if (action.payload.token) {
                    localStorage.setItem("adminToken", action.payload.token);
                }
                state.isAuthenticated = true;
            })
            .addCase(loginThunk.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })

            .addCase(logoutThunk.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                localStorage.removeItem("adminToken");
                state.isAuthenticated = false;
            })

            .addCase(getAdmin.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(getAdmin.fulfilled, (state, action) => {
                state.actionLoading = false;
                state.staff = action.payload;
            })
            .addCase(getAdmin.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })

            .addCase(addStaff.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(addStaff.fulfilled, (state, action) => {
                state.actionLoading = false;
                if (action.payload) {
                    state.staff.unshift(action.payload);
                }
            })
            .addCase(addStaff.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })

            .addCase(updateStaff.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(updateStaff.fulfilled, (state, action) => {
                state.actionLoading = false;
                if (action.payload) {
                    state.staff = state.staff.map((member) =>
                        member._id === action.payload._id ? action.payload : member
                    );
                }
            })
            .addCase(updateStaff.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })

            .addCase(deleteStaff.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(deleteStaff.fulfilled, (state, action) => {
                state.actionLoading = false;
                state.staff = state.staff.filter(
                    (member) => member._id !== action.payload
                );
            })
            .addCase(deleteStaff.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })

            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
                localStorage.removeItem("adminToken");
            });
    }
});

export default authSlice.reducer;
