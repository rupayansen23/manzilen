export interface User {
    id: string;
    name?: string;
    email: string;
    phone?: string;
    avatar?: string;
    [key: string]: unknown;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

export interface RegisterPayload {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    identifier?: string;
    email?: string;
    password?: string;
}

export interface VerifyOtpPayload {
    email: string;
    otp: string;
}