import axios from 'axios';
import { User } from '../db';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const askGroq = async (prompt: string, userId: string, context?: any) => {
  try {
    // Get user's Groq API key
    const user = await User.findById(userId).select('grokApiKey').lean();
    const apiKey = user?.grokApiKey || process.env.GROQ_API_KEY;
    
    if (!apiKey) {
      throw new Error('Groq API key not configured. Please add your API key in settings.');
    }

    const messages = [
      {
        role: 'system',
        content: 'You are a helpful assistant for a config-driven app generator. Help users with their questions about the system, data, and configurations. Be concise and practical.',
      },
      {
        role: 'user',
        content: context 
          ? `Context: ${JSON.stringify(context)}\n\nQuestion: ${prompt}`
          : prompt,
      },
    ];

    const response = await axios.post(
      GROQ_API_URL,
      {
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.7,
        max_tokens: 1024,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error: any) {
    console.error('Groq API error:', error.response?.data || error.message);
    
    if (error.response?.status === 401) {
      throw new Error('Invalid Groq API key. Please check your API key in settings.');
    }
    
    throw new Error('Failed to get response from Groq');
  }
};
