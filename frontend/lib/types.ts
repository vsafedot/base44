export interface AppConfig {
  name: string;
  version?: string;
  database?: DatabaseConfig;
  auth?: AuthConfig;
  ui?: UIConfig;
  apis?: APIConfig[];
  localization?: LocalizationConfig;
  notifications?: NotificationConfig;
}

export interface DatabaseConfig {
  tables: TableSchema[];
}

export interface TableSchema {
  name: string;
  fields: FieldSchema[];
}

export interface FieldSchema {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'text' | 'email' | 'json';
  required?: boolean;
  unique?: boolean;
  default?: any;
}

export interface AuthConfig {
  methods: ('email' | 'google')[];
  fields?: string[];
}

export interface UIConfig {
  pages: PageConfig[];
}

export interface PageConfig {
  path: string;
  type: 'form' | 'table' | 'dashboard' | 'custom';
  title: string;
  dataSource?: string;
  fields?: UIFieldConfig[];
  actions?: ActionConfig[];
}

export interface UIFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'date' | 'file';
  required?: boolean;
  options?: { label: string; value: any }[];
}

export interface APIConfig {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  table?: string;
  action?: 'create' | 'read' | 'update' | 'delete' | 'list';
  auth?: boolean;
}

export interface ActionConfig {
  type: 'submit' | 'delete' | 'custom';
  label: string;
  endpoint?: string;
  method?: string;
}

export interface LocalizationConfig {
  defaultLanguage: string;
  languages: string[];
  translations?: Record<string, Record<string, string>>;
}

export interface NotificationConfig {
  email?: boolean;
  events?: string[];
}
