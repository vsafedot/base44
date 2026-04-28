'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLocalization } from '@/contexts/LocalizationContext';
import { config } from '@/lib/api';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import GrokAssistant from '@/components/GrokAssistant';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, logout, isLoading: authLoading } = useAuth();
  const { t } = useLocalization();
  const router = useRouter();
  const [configs, setConfigs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadConfigs();
    }
  }, [user]);

  const loadConfigs = async () => {
    try {
      const response = await config.list();
      setConfigs(response.data);
    } catch (error) {
      toast.error('Failed to load configs');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this config?')) return;
    
    try {
      await config.delete(id);
      toast.success('Config deleted');
      loadConfigs();
    } catch (error) {
      toast.error('Failed to delete config');
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="text-3xl">⚡</div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Config App Generator
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {user.email[0].toUpperCase()}
                </div>
                <span className="text-sm text-gray-700 font-medium">{user.email}</span>
              </div>
              <button
                onClick={logout}
                className="text-sm text-red-600 hover:text-red-700 font-medium hover:underline"
              >
                {t('logout')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Your Applications</h2>
            <p className="text-gray-600">Create and manage your config-driven apps</p>
          </div>
          <button
            onClick={() => router.push('/dashboard/create')}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            {t('create')} New App
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">{t('loading')}</p>
          </div>
        ) : configs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">📱</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No applications yet</h3>
            <p className="text-gray-600 mb-6">Create your first app to get started</p>
            <button
              onClick={() => router.push('/dashboard/create')}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg inline-flex items-center gap-2"
            >
              <span className="text-xl">+</span>
              Create Your First App
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {configs.map((cfg) => (
              <div key={cfg.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 border-2 border-transparent hover:border-blue-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{cfg.name}</h3>
                    <p className="text-sm text-gray-500">
                      Created {new Date(cfg.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-3xl">📱</div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => router.push(`/app/${cfg.id}`)}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition"
                  >
                    Open →
                  </button>
                  <button
                    onClick={() => router.push(`/dashboard/edit/${cfg.id}`)}
                    className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                  >
                    {t('edit')}
                  </button>
                  <button
                    onClick={() => handleDelete(cfg.id)}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <GrokAssistant />
    </div>
  );
}
