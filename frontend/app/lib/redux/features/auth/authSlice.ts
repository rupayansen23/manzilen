import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import apiClient from "@/app/lib/api/axios";
import axios from "axios";

import {
    AuthState,
    User,
    RegisterPayload,
    LoginPayload,
    VerifyOtpPayload,
} from "./authType";

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

interface ErrorResponse {
    message?: string;
    error?: string;
}

function getErrorMessage(error: unknown, fallback: string): string {
    if (axios.isAxiosError<ErrorResponse>(error)) {
        return error.response?.data?.message || error.response?.data?.error || fallback;
    }
    if (error instanceof Error) {
        return error.message;
    }
    return fallback;
}

// 1. Register User
export const registerUser = createAsyncThunk<
    User,
    RegisterPayload,
    { rejectValue: string }
>("user/register", async (userData, { rejectWithValue }) => {
    try {
        const response = await apiClient.post("/user/register", userData);
        return response.data.user;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Registration failed"));
    }
});

// 2. Login User
export const loginUser = createAsyncThunk<
    User,
    LoginPayload,
    { rejectValue: string }
>("user/login", async (credentials, { rejectWithValue }) => {
    try {
        const response = await apiClient.post("/user/login", credentials);
        return response.data.user;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Login failed"));
    }
});

// 3. Verify OTP
export const verifyOtp = createAsyncThunk<
    User,
    VerifyOtpPayload,
    { rejectValue: string }
>("auth/verifyOtp", async (otpData, { rejectWithValue }) => {
    try {
        const response = await apiClient.post("/user/verify-otp", otpData);
        return response.data.user;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "OTP verification failed"));
    }
});

// 4. Google Login
export const googleLogin = createAsyncThunk<
    User,
    string,
    { rejectValue: string }
>("auth/googleLogin", async (credential, { rejectWithValue }) => {
    try {
        const response = await apiClient.post("/user/googleLogin", {
            credential,
        });
        return response.data.user;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Google login failed"));
    }
});

// 5. Check Auth
export const checkAuth = createAsyncThunk<
    User,
    void,
    { rejectValue: string }
>("auth/check", async (_, { rejectWithValue }) => {
    try {
        const response = await apiClient.get("/user/check-auth");
        return response.data.user;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "User is not authenticated"));
    }
});

// 6. Logout User
export const logoutUser = createAsyncThunk<
    null,
    void,
    { rejectValue: string }
>("auth/logout", async (_, { rejectWithValue }) => {
    try {
        await apiClient.post("/user/logout");
        return null;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Logout failed"));
    }
});


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
            state.isAuthenticated = !!action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // Register
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Registration failed";
                state.isAuthenticated = false;
                state.user = null;
            })

            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Login failed";
                state.isAuthenticated = false;
                state.user = null;
            })

            // Verify OTP
            .addCase(verifyOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyOtp.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(verifyOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "OTP verification failed";
                state.isAuthenticated = false;
                state.user = null;
            })

            // Google Login
            .addCase(googleLogin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(googleLogin.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(googleLogin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Google login failed";
                state.isAuthenticated = false;
                state.user = null;
            })

            // Check Auth
            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
            })

            // Logout
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Logout failed";
            });
    },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;