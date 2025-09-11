import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  messages: [],
  isLoading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        type: 'user',
        content: action.payload,
        timestamp: new Date().toISOString(),
      });
    },
    addBotMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        type: 'bot',
        content: action.payload,
        timestamp: new Date().toISOString(),
      });
    },
    setChatLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setChatError: (state, action) => {
      state.error = action.payload;
    },
    clearChat: (state) => {
      state.messages = [];
      state.error = null;
    },
  },
});

export const { addUserMessage, addBotMessage, setChatLoading, setChatError, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
