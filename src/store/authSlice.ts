// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// interface User {
//     id: string;
//     name: string;
//     email: string;
// }

// interface AuthState {
//     user: User | null;
//     token: string | null;
//     isAuthenticated: boolean;
// }

// const initialState: AuthState = {
//     user: null,
//     token: null,
//     isAuthenticated: false,
// };

// const authSlice = createSlice({
//     name: 'auth',
//     initialState,
//     reducers: {
//         login: (
//             state,
//             action: PayloadAction<{
//                 user: User;
//                 token: string;
//             }>,
//         ) => {
//             state.user = action.payload.user;
//             state.token = action.payload.token;
//             state.isAuthenticated = true;
//         },

//         logout: (state) => {
//             state.user = null;
//             state.token = null;
//             state.isAuthenticated = false;
//         },
//     },
// });

// export const { login, logout } = authSlice.actions;

// export default authSlice.reducer;

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface User {
    name: string;
    email: string;
    password: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    user: null,
    token: localStorage.getItem('access_token'),
    isAuthenticated: !!localStorage.getItem('access_token'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        signup: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
        },

        login: (
            state,
            action: PayloadAction<{
                email: string;
                password: string;
            }>,
        ) => {
            if (
                state.user?.email === action.payload.email &&
                state.user?.password === action.payload.password
            ) {
                const token = 'static-demo-token-12345';

                state.token = token;
                state.isAuthenticated = true;

                localStorage.setItem('access_token', token);
            }
        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            localStorage.removeItem('access_token');
        },
    },
});

export const { signup, login, logout } = authSlice.actions;

export default authSlice.reducer;