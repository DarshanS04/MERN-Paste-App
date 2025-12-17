import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:5000/api/pastes";

/* -------------------- THUNKS -------------------- */

// Fetch all pastes
export const fetchPastes = createAsyncThunk(
  "paste/fetchPastes",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API_URL);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch pastes");
    }
  }
);

// Add paste
export const addToPastes = createAsyncThunk(
  "paste/addToPastes",
  async (pasteData, { rejectWithValue }) => {
    try {
      const res = await axios.post(API_URL, pasteData);
      toast.success("Paste added");
      return res.data;
    } catch (err) {
      toast.error("Paste already exists");
      return rejectWithValue(err.response?.data?.message);
    }
  }
);
// /////////////////////////

export const fetchPasteById = createAsyncThunk(
  "paste/fetchPasteById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue("Paste not found");
    }
  }
);

// /////////////////



// Update paste
export const updatePastes = createAsyncThunk(
  "paste/updatePastes",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, data);
      toast.success("Paste updated");
      return res.data;
    } catch (err) {
      toast.error("Failed to update paste");
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

// Delete paste
export const removeFromPastes = createAsyncThunk(
  "paste/removeFromPastes",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast.success("Paste deleted");
      return id;
    } catch (err) {
      toast.error("Failed to delete paste");
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* -------------------- SLICE -------------------- */
const initialState = {
  pastes: [],
  currentPaste: null,
  loading: false,
  error: null
};


const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    resetPaste: (state) => {
      state.pastes = [];
    }
  },
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchPastes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPastes.fulfilled, (state, action) => {
        state.loading = false;
        state.pastes = action.payload;
      })
      .addCase(fetchPastes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD
      .addCase(addToPastes.fulfilled, (state, action) => {
        state.pastes.push(action.payload);
      })

      // UPDATE
      .addCase(updatePastes.fulfilled, (state, action) => {
        const index = state.pastes.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index >= 0) {
          state.pastes[index] = action.payload;
        }
      })

      // ////////////////////////
      
      .addCase(fetchPasteById.pending, (state) => {
      state.loading = true;
      })
      .addCase(fetchPasteById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPaste = action.payload;
      })
      .addCase(fetchPasteById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // ///////////////////////

      // DELETE
      .addCase(removeFromPastes.fulfilled, (state, action) => {
        state.pastes = state.pastes.filter(
          (item) => item._id !== action.payload
        );
      });
  }
});

export const { resetPaste } = pasteSlice.actions;

export default pasteSlice.reducer;
