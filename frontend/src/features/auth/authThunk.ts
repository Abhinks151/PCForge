import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data: { name: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post("/login", data);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);

export const restoreSession = createAsyncThunk(
  "auth/restore",
  async (_, thunkAPI) => {
    try {
      const res = await api.post("/refresh");
      return res.data.accessToken;
    } catch {
      return thunkAPI.rejectWithValue(null);
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await api.post("/logout");
});
