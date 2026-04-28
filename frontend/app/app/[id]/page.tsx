'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { config, dynamic } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useLocalization } from '@/contexts/LocalizationContext';
import DynamicForm from '@/components/DynamicForm';
import DynamicTable from '@/components/DynamicTable';
import CSVImport from '@/components/CSVImport';
import GrokAssistant from '@/components/GrokAssistant';
import toast from 'react-hot-toast';
import { AppConfig } from '@/lib/types';

export default function AppPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { t, setTranslations, setLanguage } = useLocalization();
  const [appConfig, setAppConfig] = useState<AppConfig | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('');
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && params.id) {
      loadConfig();
    }
  }, [user, params.id]);

  const loadConfig = async () => {
    try {
      const response = await config.get(params.id as string);
      const cfg: AppConfig = response.data.config;
      setAppConfig(cfg);

      // Setup localization
      if (cfg.localization) {
        if (cfg.localization.translations) {
          setTranslations(cfg.localization.translations);
        }
        setLanguage(cfg.localization.defaultLanguage);
      }

      // Load first page
      if (cfg.ui?.pages && cfg.ui.pages.length > 0) {
        setCurrentPage(cfg.ui.pages[0].path);
        if (cfg.ui.pages[0].type === 'table') {
          loadTableData(cfg.ui.pages[0].dataSource!);
        }
      }
    } catch (error) {
      toast.error('Failed to load app');
    } finally {
      setIsLoading(false);
    }
  };

  const loadTableData = async (tableName: string) => {
    try {
      const response = await dynamic.call(params.id as string, tableName, 'GET');
      setData(response.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const handleFormSubmit = async (formData: any) => {
    const page = appConfig?.ui?.pages.find(p => p.path === currentPage);
    if (!page?.dataSource) return;

    try {
      await dynamic.call(params.id as string, page.dataSource, 'POST', formData);
      toast.success('Data saved successfully');
      if (page.type === 'table') {
        loadTableData(page.dataSource);
      }
    } catch (error) {
      toast.error('Failed to save data');
    }
  };

  const handleDelete = async (id: string) => {
    const page = appConfig?.ui?.pages.find(p => p.path === currentPage);
    if (!page?.dataSource) return;

    try {
      await dynamic.call(params.id as string, `${page.dataSource}/${id}`, 'DELETE');
      toast.success('Deleted successfully');
      loadTableData(page.dataSource);
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">{t('loading')}</div>
      </div>
    );
  }

  if (!appConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">App not found</div>
      </div>
    );
  }

  const currentPageConfig = appConfig.ui?.pages.find(p => p.path === currentPage);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">{appConfig.name}</h1>
          <button
            onClick={() => router.push('/dashboard')}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            ← Dashboard
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 bg-white rounded-lg shadow p-4">
            <h3 className="font-semibold mb-4">Pages</h3>
            <ul className="space-y-2">
              {appConfig.ui?.pages.map((page) => (
                <li key={page.path}>
                  <button
                    onClick={() => {
                      setCurrentPage(page.path);
                      if (page.type === 'table' && page.dataSource) {
                        loadTableData(page.dataSource);
                      }
                    }}
                    className={`w-full text-left px-3 py-2 rounded ${
                      currentPage === page.path
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {page.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {currentPageConfig && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-6">{currentPageConfig.title}</h2>

                {currentPageConfig.type === 'form' && currentPageConfig.fields && (
                  <DynamicForm
                    fields={currentPageConfig.fields}
                    onSubmit={handleFormSubmit}
                  />
                )}

                {currentPageConfig.type === 'table' && (
                  <div className="space-y-6">
                    <DynamicTable
                      data={data}
                      onDelete={handleDelete}
                    />
                    
                    {currentPageConfig.dataSource && (
                      <CSVImport
                        tableName={currentPageConfig.dataSource}
                        configId={params.id as string}
                        onSuccess={() => loadTableData(currentPageConfig.dataSource!)}
                      />
                    )}
                  </div>
                )}

                {currentPageConfig.type === 'dashboard' && (
                  <div className="text-center py-12 text-gray-500">
                    Dashboard view - customize based on your needs
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <GrokAssistant />
    </div>
  );
}
