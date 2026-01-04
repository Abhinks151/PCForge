import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

type Filters = {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

export const fetchProducts = createAsyncThunk(
  "product/fetch",
  async (filters: Filters, thunkAPI) => {
    try {
      const res = await api.get("/products", { params: filters });
      return res.data;
    } catch (error) { 
      console.log(error);
      return thunkAPI.rejectWithValue("Failed to load products");
    }
  }
);
