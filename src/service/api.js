import axiosInstance from './axiosConfig';

export const apiService = {
  // Validate OpenAI API Key
  validateApiKey: async (apiKey) => {
    try {
      const response = await axiosInstance.post('/validate_api_key', {
        api_key: apiKey
      });
      
      return {
        success: true,
        data: response.data,
        message: response.data?.message || 'API key validated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: error.response?.data?.message || 'Failed to validate API key'
      };
    }
  },

  // Upload File
  uploadFile: async (file) => {
    try {
      const apiKey = localStorage.getItem('openai_api_key');
      
      if (!apiKey) {
        return {
          success: false,
          error: 'No API key found',
          message: 'Please validate your API key first'
        };
      }

      const formData = new FormData();
      formData.append('api_key', apiKey);
      formData.append('files', file);

      const response = await axiosInstance.post('/upload_files', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      
      return {
        success: response.data.success || true,
        data: response.data,
        message: response.data.results?.[0]?.message || 'File uploaded successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: error.response?.data?.message || 'Failed to upload file'
      };
    }
  },

  // Chat with uploaded files
  sendChatMessage: async (message) => {
    try {
      const apiKey = localStorage.getItem('openai_api_key');
      
      if (!apiKey) {
        return {
          success: false,
          error: 'No API key found',
          message: 'Please validate your API key first'
        };
      }

      const response = await axiosInstance.post('/chat', {
        api_key: apiKey,
        message: message
      });
      
      return {
        success: true,
        data: response.data,
        message: response.data.response || response.data.message || 'Response received'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: error.response?.data?.message || 'Failed to send message'
      };
    }
  }
};
