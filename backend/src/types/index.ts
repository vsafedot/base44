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
  relations?: RelationSchema[];
}

export interface FieldSchema {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'text' | 'email' | 'json';
  required?: boolean;
  unique?: boolean;
  default?: any;
}

export interface RelationSchema {
  type: 'hasMany' | 'belongsTo' | 'hasOne';
  table: string;
  foreignKey?: string;
}

export interface AuthConfig {
  methods: ('email' | 'google' | 'github')[];
  fields?: string[];
  userTable?: string;
}

export interface UIConfig {
  pages: PageConfig[];
  components?: ComponentConfig[];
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
  validation?: any;
}

export interface ComponentConfig {
  name: string;
  type: string;
  props?: Record<string, any>;
}

export interface APIConfig {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  table?: string;
  action?: 'create' | 'read' | 'update' | 'delete' | 'list' | 'custom';
  auth?: boolean;
  validation?: any;
  handler?: string;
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

export interface User {
  id: string;
  email: string;
  password?: string;
  provider?: string;
  createdAt: Date;
}
