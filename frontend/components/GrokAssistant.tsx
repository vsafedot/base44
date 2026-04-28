'use client';

import { useState, useEffect } from 'react';
import { grok, user } from '@/lib/api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function GrokAssistant() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    try {
      const response = await user.getGrokKey();
      setHasApiKey(response.data.hasKey);
    } catch (error) {
      console.error('Error checking API key:', error);
      setHasApiKey(false);
    } finally {
      setCheckingKey(false);
    }
  };

  const handleAsk = async () => {
    if (!prompt.trim()) return;

    if (!hasApiKey) {
      toast.error('Groq API key not configured');
      return;
    }

    setIsLoading(true);
    setResponse('');
    
    try {
      const res = await grok.ask(prompt);
      setResponse(res.data.response);
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'Failed to get response';
      toast.error(errorMsg);
      setResponse(`Error: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetupApiKey = () => {
    setIsOpen(false);
    router.push('/setup/grok');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-full shadow-2xl hover:from-blue-700 hover:to-indigo-700 z-50 transform hover:scale-110 transition"
        title="Groq AI Assistant"
      >
        <span className="text-2xl">⚡</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 z-50 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🤖</span>
              <h3 className="font-bold text-white">Groq Assistant</h3>
            </div>
            <div className="flex items-center gap-2">
              {hasApiKey && (
                <button
                  onClick={handleSetupApiKey}
                  className="text-white hover:text-gray-200 text-sm font-medium bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition"
                  title="Update API Key"
                >
                  ⚙️ Settings
                </button>
              )}
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-white hover:text-gray-200 text-xl font-bold"
              >
                ✕
              </button>
            </div>
          </div>
          
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto bg-gray-50">
            {checkingKey ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
                <p className="text-sm text-gray-600 mt-2">Checking API key...</p>
              </div>
            ) : !hasApiKey ? (
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="font-semibold text-yellow-900 mb-1">API Key Required</p>
                    <p className="text-sm text-yellow-800">
                      You need to configure your Groq API key to use the AI assistant. It's free and fast!
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleSetupApiKey}
                  className="w-full bg-yellow-600 text-white py-2 px-4 rounded-lg hover:bg-yellow-700 font-medium transition"
                >
                  Setup API Key →
                </button>
              </div>
            ) : (
              <>
                {response && (
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-xl">🤖</span>
                      <span className="font-semibold text-gray-700">Grok:</span>
                    </div>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{response}</p>
                  </div>
                )}
                
                <div className="space-y-3">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask Groq anything about your app..."
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={3}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleAsk();
                      }
                    }}
                  />
                  <button
                    onClick={handleAsk}
                    disabled={isLoading || !prompt.trim()}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                        </svg>
                        Thinking...
                      </span>
                    ) : (
                      '⚡ Ask Groq'
                    )}
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    Press Enter to send, Shift+Enter for new line
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
