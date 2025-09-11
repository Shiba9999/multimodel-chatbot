import { configureStore } from '@reduxjs/toolkit';
import fileSlice from './slices/fileSlice';
import chatSlice from './slices/chatSlice';

export const store = configureStore({
  reducer: {
    files: fileSlice,
    chat: chatSlice,
  },
});

export default store;
