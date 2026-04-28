'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { config } from '@/lib/api';
import toast from 'react-hot-toast';
import { AppConfig } from '@/lib/types';

export default function CreateConfigPage() {
  const router = useRouter();
  const [configJson, setConfigJson] = useState(JSON.stringify({
    name: "My App",
    database: {
      tables: [
        {
          name: "tasks",
          fields: [
            { name: "title", type: "string", required: true },
            { name: "description", type: "text" },
            { name: "completed", type: "boolean", default: false }
          ]
        }
      ]
    },
    ui: {
      pages: [
        {
          path: "/tasks",
          type: "table",
          title: "Tasks",
          dataSource: "tasks"
        },
        {
          path: "/tasks/new",
          type: "form",
          title: "New Task",
          dataSource: "tasks",
          fields: [
            { name: "title", label: "Title", type: "text", required: true },
            { name: "description", label: "Description", type: "textarea" },
            { name: "completed", label: "Completed", type: "checkbox" }
          ]
        }
      ]
    },
    apis: [
      { path: "/tasks", method: "GET", table: "tasks", action: "list", auth: true },
      { path: "/tasks", method: "POST", table: "tasks", action: "create", auth: true },
      { path: "/tasks/:id", method: "PUT", table: "tasks", action: "update", auth: true },
      { path: "/tasks/:id", method: "DELETE", table: "tasks", action: "delete", auth: true }
    ],
    localization: {
      defaultLanguage: "en",
      languages: ["en", "es", "fr"]
    }
  }, null, 2));
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const parsedConfig: AppConfig = JSON.parse(configJson);
      setIsLoading(true);
      
      await config.create(parsedConfig);
      toast.success('App created successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      if (error instanceof SyntaxError) {
        toast.error('Invalid JSON format');
      } else {
        toast.error(error.response?.data?.error || 'Failed to create app');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Create New App</h1>
            <button
              onClick={() => router.push('/dashboard')}
              className="text-gray-600 hover:text-gray-800"
            >
              ← Back
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  App Configuration (JSON)
                </label>
                <textarea
                  value={configJson}
                  onChange={(e) => setConfigJson(e.target.value)}
                  className="w-full h-96 px-3 py-2 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your app configuration in JSON format"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h3 className="font-semibold mb-2">💡 Tips:</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Define database tables with fields</li>
                  <li>• Create UI pages (forms, tables, dashboards)</li>
                  <li>• Configure API endpoints</li>
                  <li>• Add localization support</li>
                  <li>• The system handles incomplete configs gracefully</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? 'Creating...' : 'Create App'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
