import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  uploadedFiles: [],
  isUploading: false,
  uploadError: null,
};

const fileSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    setUploadStart: (state) => {
      state.isUploading = true;
      state.uploadError = null;
    },
    setUploadSuccess: (state, action) => {
      state.isUploading = false;
      state.uploadedFiles = [...state.uploadedFiles, ...action.payload.results];
      state.uploadError = null;
    },
    setUploadError: (state, action) => {
      state.isUploading = false;
      state.uploadError = action.payload;
    },
    clearFiles: (state) => {
      state.uploadedFiles = [];
      state.uploadError = null;
    },
  },
});

export const { setUploadStart, setUploadSuccess, setUploadError, clearFiles } = fileSlice.actions;
export default fileSlice.reducer;
