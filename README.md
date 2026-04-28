# Config-Driven App Generator

A powerful system that converts JSON configurations into fully functional web applications with frontend, backend, and database.

## 🎯 Features Implemented

### Core Features
- ✅ Dynamic Application Runtime - Reads JSON and generates UI, APIs, and database
- ✅ React + Next.js Frontend - Dynamic rendering from config
- ✅ Node.js + TypeScript Backend - Dynamic API generation
- ✅ PostgreSQL Database - Dynamic schema creation
- ✅ Extensible Architecture - Easy to add new components

### 3 Mandatory Features
1. **Multi-language / Localization** ✅
   - Support for multiple languages (EN, ES, FR)
   - Dynamic language switching
   - Config-driven translations
   
2. **CSV Import System** ✅
   - Upload CSV files
   - Map columns to database fields
   - Bulk data import
   
3. **Authentication** ✅
   - Email/password authentication
   - Google OAuth support
   - JWT-based sessions
   - User-scoped data access

### Additional Features
- ✅ Grok AI Assistant integration
- ✅ Email notifications
- ✅ Responsive design
- ✅ Error handling and validation
- ✅ Loading states

## 🏗️ Architecture

```
config-app-generator/
├── backend/              # Node.js + TypeScript API
│   ├── src/
│   │   ├── db/          # Database layer
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   ├── middleware/  # Auth, validation
│   │   └── types/       # TypeScript types
│   └── Dockerfile
├── frontend/            # Next.js React app
│   ├── app/            # Pages
│   ├── components/     # Reusable components
│   ├── contexts/       # React contexts
│   ├── lib/            # Utilities
│   └── Dockerfile
└── docker-compose.yml
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- npm or yarn

### Local Development

1. **Clone and install**
```bash
git clone <repo-url>
cd config-app-generator
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

3. **Setup Frontend**
```bash
cd frontend
npm install
npm run dev
```

4. **Setup Database**
```bash
# Create PostgreSQL database
createdb configapp

# Tables are auto-created on first run
```

### Using Docker

```bash
docker-compose up --build
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: localhost:5432

## 📝 Usage

### 1. Register/Login
- Create an account at `/auth/register`
- Login at `/auth/login`
- Or use Google OAuth

### 2. Create an App
- Go to Dashboard
- Click "Create New App"
- Paste your JSON configuration
- Click "Create App"

### 3. Example Configuration

```json
{
  "name": "Task Manager",
  "database": {
    "tables": [
      {
        "name": "tasks",
        "fields": [
          { "name": "title", "type": "string", "required": true },
          { "name": "description", "type": "text" },
          { "name": "completed", "type": "boolean", "default": false },
          { "name": "due_date", "type": "date" }
        ]
      }
    ]
  },
  "ui": {
    "pages": [
      {
        "path": "/tasks",
        "type": "table",
        "title": "All Tasks",
        "dataSource": "tasks"
      },
      {
        "path": "/tasks/new",
        "type": "form",
        "title": "New Task",
        "dataSource": "tasks",
        "fields": [
          { "name": "title", "label": "Title", "type": "text", "required": true },
          { "name": "description", "label": "Description", "type": "textarea" },
          { "name": "completed", "label": "Completed", "type": "checkbox" },
          { "name": "due_date", "label": "Due Date", "type": "date" }
        ]
      }
    ]
  },
  "apis": [
    { "path": "/tasks", "method": "GET", "table": "tasks", "action": "list", "auth": true },
    { "path": "/tasks", "method": "POST", "table": "tasks", "action": "create", "auth": true },
    { "path": "/tasks/:id", "method": "PUT", "table": "tasks", "action": "update", "auth": true },
    { "path": "/tasks/:id", "method": "DELETE", "table": "tasks", "action": "delete", "auth": true }
  ],
  "localization": {
    "defaultLanguage": "en",
    "languages": ["en", "es", "fr"],
    "translations": {
      "en": { "welcome": "Welcome", "tasks": "Tasks" },
      "es": { "welcome": "Bienvenido", "tasks": "Tareas" },
      "fr": { "welcome": "Bienvenue", "tasks": "Tâches" }
    }
  }
}
```

## 🔧 Configuration Schema

### Database Config
```typescript
{
  tables: [
    {
      name: string,
      fields: [
        {
          name: string,
          type: 'string' | 'number' | 'boolean' | 'date' | 'text' | 'email' | 'json',
          required?: boolean,
          unique?: boolean,
          default?: any
        }
      ]
    }
  ]
}
```

### UI Config
```typescript
{
  pages: [
    {
      path: string,
      type: 'form' | 'table' | 'dashboard',
      title: string,
      dataSource?: string,
      fields?: UIFieldConfig[]
    }
  ]
}
```

### API Config
```typescript
{
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  table: string,
  action: 'create' | 'read' | 'update' | 'delete' | 'list',
  auth?: boolean
}
```

## 🎨 Features Deep Dive

### Multi-language Support
- Automatic language detection
- Config-driven translations
- Language switcher component
- Fallback to default language

### CSV Import
- Drag-and-drop file upload
- Column mapping
- Bulk insert with error handling
- Progress feedback

### Authentication
- Bcrypt password hashing
- JWT tokens (7-day expiry)
- OAuth integration ready
- Protected routes

### Grok AI Assistant
- Floating chat widget
- Context-aware responses
- Integrated with app data

## 🛡️ Error Handling

The system gracefully handles:
- Missing config fields
- Invalid data types
- Database errors
- Network failures
- Incomplete schemas

## 🔒 Security

- Password hashing with bcrypt
- JWT authentication
- SQL injection prevention
- CORS configuration
- User-scoped data access

## 📊 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `POST /api/auth/oauth/google` - Google OAuth

### Config
- `POST /api/config` - Create app config
- `GET /api/config` - List configs
- `GET /api/config/:id` - Get config
- `PUT /api/config/:id` - Update config
- `DELETE /api/config/:id` - Delete config

### Dynamic APIs
- `ALL /api/dynamic/:configId/*` - Dynamic endpoints based on config

### CSV
- `POST /api/csv/import` - Import CSV
- `GET /api/csv/export/:tableName` - Export CSV

### Grok
- `POST /api/grok/ask` - Ask Grok AI

## 🧪 Testing

The system handles:
- Incomplete configurations
- Missing fields
- Invalid data types
- Edge cases
- Concurrent requests

## 🚢 Deployment

### Environment Variables

Backend (.env):
```
PORT=5000
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-secret-key
GROK_API_KEY=your-grok-key
GOOGLE_CLIENT_ID=your-google-id
GOOGLE_CLIENT_SECRET=your-google-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

Frontend (.env.local):
```
NEXT_PUBLIC_API_URL=https://your-api.com/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-id
```

### Deploy to Production

1. **Backend** - Deploy to Heroku, Railway, or any Node.js host
2. **Frontend** - Deploy to Vercel, Netlify, or any Next.js host
3. **Database** - Use managed PostgreSQL (Supabase, Neon, etc.)

## 🎯 Design Decisions

1. **TypeScript** - Type safety and better DX
2. **Next.js** - SSR, routing, and optimization
3. **PostgreSQL** - Reliable, supports JSONB for configs
4. **Dynamic Schema** - User-scoped tables prevent conflicts
5. **Modular Architecture** - Easy to extend and maintain

## 🔄 Extensibility

### Adding New UI Components
1. Create component in `frontend/components/`
2. Add type to `UIFieldConfig`
3. Update `DynamicForm` renderer

### Adding New Field Types
1. Add type to `FieldSchema`
2. Update `mapFieldType` in `dynamicSchema.ts`
3. Add UI handler in components

### Adding New Features
- System is designed for easy extension
- No core rewrites needed
- Plugin-like architecture

## 📈 Future Enhancements

- [ ] Real-time collaboration
- [ ] Version control for configs
- [ ] Visual config builder
- [ ] More OAuth providers
- [ ] Advanced validation rules
- [ ] Custom component library
- [ ] API rate limiting
- [ ] Caching layer

## 🤝 Contributing

This is a demo project for internship evaluation.

## 📄 License

MIT

## 👨‍💻 Author

Built for Full Stack Developer Internship Demo Task
