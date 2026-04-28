'use client';

import { useState, useEffect } from 'react';
import { useLocalization } from '@/contexts/LocalizationContext';

interface DynamicTableProps {
  data: any[];
  columns?: string[];
  onEdit?: (item: any) => void;
  onDelete?: (id: string) => void;
  isLoading?: boolean;
}

export default function DynamicTable({ data, columns, onEdit, onDelete, isLoading }: DynamicTableProps) {
  const { t } = useLocalization();
  const [displayColumns, setDisplayColumns] = useState<string[]>([]);

  useEffect(() => {
    if (columns) {
      setDisplayColumns(columns);
    } else if (data.length > 0) {
      setDisplayColumns(Object.keys(data[0]).filter(key => key !== 'id' && key !== 'user_id'));
    }
  }, [data, columns]);

  if (isLoading) {
    return <div className="text-center py-8">{t('loading')}</div>;
  }

  if (data.length === 0) {
    return <div className="text-center py-8 text-gray-500">No data available</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            {displayColumns.map((col) => (
              <th key={col} className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                {col}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={item.id || idx} className="border-t hover:bg-gray-50">
              {displayColumns.map((col) => (
                <td key={col} className="px-4 py-2 text-sm">
                  {typeof item[col] === 'object' 
                    ? JSON.stringify(item[col]) 
                    : String(item[col] || '')}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-4 py-2 text-sm space-x-2">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(item)}
                      className="text-blue-600 hover:underline"
                    >
                      {t('edit')}
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:underline"
                    >
                      {t('delete')}
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
