'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { user } from '@/lib/api';
import toast from 'react-hot-toast';

export default function GrokSetupPage() {
  const [grokApiKey, setGrokApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!grokApiKey.trim()) {
      toast.error('Please enter your Groq API key');
      return;
    }

    setIsLoading(true);
    try {
      await user.setupGrok(grokApiKey);
      toast.success('Groq API key saved successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to save API key');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = async () => {
    setIsLoading(true);
    try {
      await user.setupGrok(undefined, true);
      toast.success('Setup completed');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to skip setup');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-bounce">🤖</div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Setup Groq AI Assistant
          </h1>
          <p className="text-gray-600 text-lg">
            Add your Groq API key to enable lightning-fast AI assistance throughout the platform
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-lg mb-3 text-blue-900">📚 How to get your Groq API key:</h3>
          <ol className="text-sm text-gray-700 space-y-2">
            <li className="flex items-start gap-2">
              <span className="font-bold text-blue-600 min-w-[24px]">1.</span>
              <span>Visit <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">console.groq.com</a> and create a free account</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-blue-600 min-w-[24px]">2.</span>
              <span>Navigate to API Keys section</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-blue-600 min-w-[24px]">3.</span>
              <span>Click "Create API Key" and give it a name</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-blue-600 min-w-[24px]">4.</span>
              <span>Copy the API key and paste it below</span>
            </li>
          </ol>
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-xs text-green-800 flex items-center gap-1">
              <span>✨</span>
              <span className="font-semibold">Groq is FREE and incredibly fast!</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Groq API Key
            </label>
            <input
              type="password"
              value={grokApiKey}
              onChange={(e) => setGrokApiKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <span>🔒</span>
              Your API key is stored securely and never shared
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition"
            >
              {isLoading ? 'Saving...' : '✓ Save API Key'}
            </button>
            
            <button
              type="button"
              onClick={handleSkip}
              disabled={isLoading}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 disabled:opacity-50 font-semibold transition"
            >
              Skip for Now →
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800 flex items-start gap-2">
            <span className="text-lg">💡</span>
            <span>You can always add or update your API key later in settings. Skipping will disable AI assistant features.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
