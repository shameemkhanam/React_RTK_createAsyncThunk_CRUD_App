import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { create, deleteU, read, updateU } from "../app/API/postApi";

// Define the type for your state
export interface User {
    name: string;
    email: string;
    age: number;
    gender: string;
    id?: string;    
}

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
    searchData: any;
}

// Async thunk
export const createUser = createAsyncThunk<User, User>(
    "users/createUser",
    async (data, { rejectWithValue }) => {
        try {
            return await create(data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// update
export const updateUser = createAsyncThunk<User, User>(
    "users/updateUser",
    async (data, { rejectWithValue }) => {
        try {
            console.log('udpated data', data);
            
            return await updateU(data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// read
export const showUsers = createAsyncThunk(
    "users/showUsers",
    async (_,{ rejectWithValue }) => {
        try {
            return await read();
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// delete
export const deleteUser = createAsyncThunk(
    "users/deleteUser",
    async (id,{ rejectWithValue }) => {
        try {
            return await deleteU(id);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Initial state with type
const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
    searchData: []
};

// Slice
export const userDetail = createSlice({
    name: "userDetails",
    initialState,
    reducers: {
        searchUser: (state, action) => {
            state.searchData = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(createUser.fulfilled, (state, action: any) => {
                state.loading = false;
                state.users.push(action.payload);
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(showUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(showUsers.fulfilled, (state, action: any) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(showUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteUser.fulfilled, (state, action: any) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(updateUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateUser.fulfilled, (state, action: any) => {
                state.loading = false;
                state.users = state.users.map((ele:any) => {
                   return  ele.id === action.payload.id ? action.payload: ele
                })
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
    },
});

export default userDetail.reducer;

export const {searchUser} = userDetail.actions;