'use client';

import { useForm } from 'react-hook-form';
import { UIFieldConfig } from '@/lib/types';
import { useLocalization } from '@/contexts/LocalizationContext';

interface DynamicFormProps {
  fields: UIFieldConfig[];
  onSubmit: (data: any) => void;
  defaultValues?: any;
  isLoading?: boolean;
}

export default function DynamicForm({ fields, onSubmit, defaultValues, isLoading }: DynamicFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });
  const { t } = useLocalization();

  const renderField = (field: UIFieldConfig) => {
    const commonProps = {
      ...register(field.name, { required: field.required }),
      className: 'w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
      placeholder: field.label,
    };

    switch (field.type) {
      case 'textarea':
        return <textarea {...commonProps} rows={4} />;
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select {field.label}</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      
      case 'checkbox':
        return (
          <input
            type="checkbox"
            {...register(field.name)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
        );
      
      default:
        return <input type={field.type} {...commonProps} />;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {renderField(field)}
          {errors[field.name] && (
            <p className="text-red-500 text-sm mt-1">This field is required</p>
          )}
        </div>
      ))}
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isLoading ? t('loading') : t('submit')}
      </button>
    </form>
  );
}
