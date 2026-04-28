'use client';

import { useState } from 'react';
import { csv } from '@/lib/api';
import toast from 'react-hot-toast';
import { useLocalization } from '@/contexts/LocalizationContext';

interface CSVImportProps {
  tableName: string;
  configId: string;
  onSuccess?: () => void;
}

export default function CSVImport({ tableName, configId, onSuccess }: CSVImportProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLocalization();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (!selectedFile.name.endsWith('.csv')) {
        toast.error('Please select a CSV file');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleImport = async () => {
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    setIsLoading(true);
    try {
      const response = await csv.import(file, tableName, configId);
      toast.success(`✓ Imported ${response.data.inserted} of ${response.data.total} records`);
      if (response.data.failed > 0) {
        toast.error(`⚠ ${response.data.failed} records failed to import`);
      }
      setFile(null);
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      if (onSuccess) onSuccess();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Import failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gradient-to-br from-blue-50 to-indigo-50 hover:border-blue-400 transition">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">📊</div>
        <h3 className="text-lg font-bold text-gray-900">Import CSV Data</h3>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer cursor-pointer"
          />
        </div>
        
        {file && (
          <div className="bg-white rounded-lg p-3 border border-blue-200">
            <p className="text-sm text-gray-700 flex items-center gap-2">
              <span>📄</span>
              <span className="font-medium">{file.name}</span>
              <span className="text-gray-500">({(file.size / 1024).toFixed(2)} KB)</span>
            </p>
          </div>
        )}
        
        <button
          onClick={handleImport}
          disabled={!file || isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              Importing...
            </span>
          ) : (
            '↑ Import CSV'
          )}
        </button>
        
        <p className="text-xs text-gray-600 text-center">
          CSV file should have headers matching your table fields
        </p>
      </div>
    </div>
  );
}
