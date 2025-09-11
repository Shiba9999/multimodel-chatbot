import React, { useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import Send from "@mui/icons-material/Send";
import Add from "@mui/icons-material/Add";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import { addUserMessage, addBotMessage, setChatLoading, setChatError } from '../store/slices/chatSlice';
import { apiService } from '../service/api';

export default function ChatInterface() {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.chat.messages);
  const isLoading = useSelector((state) => state.chat.isLoading);
  const chatError = useSelector((state) => state.chat.error);
  const uploadedFiles = useSelector((state) => state.files.uploadedFiles);
  
  const [val, setVal] = useState("");

  const send = async () => {
    const message = val.trim();
    if (!message) return;

    // Check prerequisites
    const apiKey = localStorage.getItem('openai_api_key');
    if (!apiKey) {
      dispatch(setChatError('Please validate your API key first'));
      return;
    }

    if (uploadedFiles.length === 0) {
      dispatch(setChatError('Please upload a file first to start chatting'));
      return;
    }

    // Add user message
    dispatch(addUserMessage(message));
    setVal("");
    dispatch(setChatLoading(true));
    dispatch(setChatError(null));

    try {
      const result = await apiService.sendChatMessage(message);
      console.log("Chat result:", result);
      
      if (result.success) {
        // Handle different response formats
        const botResponse = result.data.response || 
                           result.data.message || 
                           result.message ||
                           'Response received successfully';
        
        dispatch(addBotMessage(botResponse));
      } else {
        dispatch(setChatError(result.message || 'Failed to get response'));
        dispatch(addBotMessage(`❌ Error: ${result.message || 'Failed to get response'}`));
      }
    } catch (error) {
      console.error('Chat error:', error);
      dispatch(setChatError('Network error. Please try again.'));
      dispatch(addBotMessage('❌ Sorry, there was a network error. Please try again.'));
    } finally {
      dispatch(setChatLoading(false));
    }
  };

  const key = (e) => { 
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(); 
    }
  };

  // Get placeholder text based on state
  const getPlaceholder = () => {
    const apiKey = localStorage.getItem('openai_api_key');
    if (!apiKey) return "Please validate your API key first...";
    if (uploadedFiles.length === 0) return "Upload a file first to start chatting...";
    return "Ask me anything about your uploaded files...";
  };

  const canSendMessage = () => {
    const apiKey = localStorage.getItem('openai_api_key');
    return apiKey && uploadedFiles.length > 0 && val.trim() && !isLoading;
  };

  return (
    <section className="chat">
      {/* Files info section */}
      {uploadedFiles.length > 0 && (
        <div className="chat-files-info" style={{
          background: "#f8f9fa",
          padding: "12px 16px",
          borderRadius: "8px",
          marginBottom: "16px",
          border: "1px solid #e9ecef"
        }}>
          <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "8px" }}>
            💬 Ask questions about your files:
          </div>
          <div className="files-tags" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {uploadedFiles.map((file, index) => (
              <span 
                key={index}
                style={{
                  background: "#e3f2fd",
                  color: "#1976d2",
                  padding: "2px 8px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: 500
                }}
              >
                {file.filename}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Error display */}
      {chatError && (
        <Alert 
          severity="error" 
          style={{ marginBottom: "16px" }}
          onClose={() => dispatch(setChatError(null))}
        >
          {chatError}
        </Alert>
      )}

      {/* Chat input */}
      <div className="chat-input-row">
        <textarea
          className="chat-input"
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={key}
          placeholder={getPlaceholder()}
          aria-label="chat input"
          disabled={isLoading}
          rows="1"
          style={{ 
            resize: 'none',
            minHeight: '44px',
            maxHeight: '120px',
            overflow: 'auto'
          }}
        />
        <button 
          className="input-button" 
          onClick={send} 
          disabled={!canSendMessage()}
          style={{
            opacity: canSendMessage() ? 1 : 0.5,
            cursor: canSendMessage() ? 'pointer' : 'not-allowed'
          }}
        >
          {isLoading ? (
            <CircularProgress size={16} />
          ) : val.trim() ? (
            <Send fontSize="small" />
          ) : (
            <Add fontSize="small" />
          )}
        </button>
      </div>

      {/* Chat messages */}
      <div className="chat-messages">
        {messages.map((m, idx) => (
          <div key={m.id || idx} className={`message ${m.type}`}>
            <div className="message-content" style={{ whiteSpace: 'pre-wrap' }}>
              {m.content}
            </div>
            {m.timestamp && (
              <div className="message-time" style={{
                fontSize: "11px",
                opacity: 0.7,
                marginTop: "4px"
              }}>
                {new Date(m.timestamp).toLocaleTimeString()}
              </div>
            )}
          </div>
        ))}
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="message bot" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#f5f5f5',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '12px'
          }}>
            <CircularProgress size={16} />
            <span>AI is thinking...</span>
          </div>
        )}

        {/* Empty state */}
        {messages.length === 0 && uploadedFiles.length > 0 && (
          <div className="empty-chat" style={{
            textAlign: 'center',
            padding: '20px',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>💬</div>
            <div style={{ fontSize: '14px' }}>Start a conversation about your uploaded files</div>
          </div>
        )}
      </div>
    </section>
  );
}
