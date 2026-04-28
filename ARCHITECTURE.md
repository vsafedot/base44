# Architecture Documentation

## System Overview

This is a config-driven application generator that transforms JSON configurations into fully functional web applications. The system follows a modular, extensible architecture designed to handle incomplete and inconsistent configurations gracefully.

## Core Principles

1. **Config-First Design** - Everything is driven by JSON configuration
2. **Graceful Degradation** - System continues working with partial configs
3. **User Isolation** - Each user's data is completely isolated
4. **Extensibility** - Easy to add new features without core changes
5. **Type Safety** - TypeScript throughout for reliability

## Architecture Layers

### 1. Frontend Layer (Next.js + React)

**Purpose**: Dynamic UI rendering based on configuration

**Key Components**:
- `DynamicForm` - Renders forms from field configs
- `DynamicTable` - Renders tables from data
- `CSVImport` - Handles file uploads
- `GrokAssistant` - AI chat interface
- `LanguageSwitcher` - Multi-language support

**Flow**:
```
Config JSON → Parse → Render Components → User Interaction → API Call
```

**Design Decisions**:
- Component-based architecture for reusability
- Context API for global state (auth, localization)
- Client-side rendering for dynamic content
- Tailwind CSS for rapid styling

### 2. Backend Layer (Node.js + TypeScript)

**Purpose**: Dynamic API generation and business logic

**Key Services**:
- `authService` - User authentication
- `dynamicApiService` - CRUD operations
- `csvService` - Import/export data
- `grokService` - AI integration
- `notificationService` - Email notifications

**Flow**:
```
API Request → Auth Middleware → Route Handler → Service Layer → Database → Response
```

**Design Decisions**:
- Service layer pattern for business logic
- Middleware for cross-cutting concerns
- Dynamic route generation from config
- Error handling at every layer

### 3. Database Layer (PostgreSQL)

**Purpose**: Dynamic schema and data storage

**Schema Strategy**:
- Core tables: `users`, `app_configs`
- Dynamic tables: `{userId}_{tableName}`
- User-scoped isolation
- JSONB for flexible config storage

**Design Decisions**:
- User-prefixed tables prevent conflicts
- JSONB for schema flexibility
- Automatic table creation
- Graceful handling of schema errors

## Data Flow

### App Creation Flow
```
1. User submits JSON config
2. Backend validates and stores config
3. Backend creates database tables
4. Frontend receives confirmation
5. User can access new app
```

### App Runtime Flow
```
1. User opens app
2. Frontend fetches config
3. Frontend renders UI from config
4. User interacts with UI
5. Frontend calls dynamic APIs
6. Backend executes configured actions
7. Database stores/retrieves data
8. Frontend updates UI
```

## Key Design Patterns

### 1. Strategy Pattern
Used in dynamic API execution - different strategies for CRUD operations

### 2. Factory Pattern
Used in component rendering - creates components based on config

### 3. Middleware Pattern
Used in request processing - auth, validation, error handling

### 4. Repository Pattern
Used in data access - abstraction over database operations

## Handling Edge Cases

### Incomplete Configs
- Default values for missing fields
- Optional chaining throughout
- Fallback UI components
- Error boundaries

### Invalid Data Types
- Type coercion where possible
- Validation with clear error messages
- Graceful failures
- User feedback

### Schema Mismatches
- Try-catch around table creation
- Continue with partial schema
- Log errors for debugging
- Don't block app creation

### Concurrent Access
- User-scoped data isolation
- Transaction support
- Optimistic locking
- Conflict resolution

## Security Architecture

### Authentication
- Bcrypt for password hashing (10 rounds)
- JWT tokens with 7-day expiry
- Secure token storage
- OAuth integration ready

### Authorization
- User-scoped data access
- Middleware checks on all protected routes
- Table-level isolation
- API-level permissions

### Data Protection
- Parameterized queries (SQL injection prevention)
- Input validation
- CORS configuration
- Environment variable secrets

## Scalability Considerations

### Current Architecture
- Monolithic but modular
- Single database
- Stateless backend
- Client-side rendering

### Future Scaling
- Microservices separation possible
- Database sharding by user
- Caching layer (Redis)
- CDN for static assets
- Load balancing ready

## Extensibility Points

### Adding New UI Components
1. Create component file
2. Add to type definitions
3. Update renderer switch
4. No core changes needed

### Adding New Field Types
1. Add to type enum
2. Update type mapper
3. Add UI handler
4. Database handles automatically

### Adding New Features
1. Create service
2. Add routes
3. Update types
4. Frontend integration

## Technology Choices

### Why Next.js?
- SSR for SEO
- File-based routing
- API routes option
- Great DX
- Production-ready

### Why TypeScript?
- Type safety
- Better IDE support
- Catch errors early
- Self-documenting code

### Why PostgreSQL?
- JSONB support
- Reliability
- ACID compliance
- Rich ecosystem

### Why JWT?
- Stateless
- Scalable
- Standard
- Easy to implement

## Performance Optimizations

### Frontend
- Code splitting
- Lazy loading
- Memoization
- Optimistic updates

### Backend
- Connection pooling
- Query optimization
- Caching headers
- Compression

### Database
- Indexes on foreign keys
- JSONB indexes
- Query planning
- Connection limits

## Error Handling Strategy

### Levels
1. **Input Validation** - Catch early
2. **Business Logic** - Handle gracefully
3. **Database** - Retry/fallback
4. **Network** - User feedback

### User Experience
- Clear error messages
- Loading states
- Retry mechanisms
- Fallback UI

## Testing Strategy

### Unit Tests
- Service layer functions
- Utility functions
- Component logic

### Integration Tests
- API endpoints
- Database operations
- Auth flow

### E2E Tests
- User workflows
- Config scenarios
- Edge cases

## Deployment Architecture

### Development
```
Local Machine
├── Frontend (localhost:3000)
├── Backend (localhost:5000)
└── PostgreSQL (localhost:5432)
```

### Production
```
Cloud Infrastructure
├── Frontend (Vercel/Netlify)
├── Backend (Railway/Heroku)
└── Database (Supabase/Neon)
```

## Monitoring & Logging

### Backend Logging
- Request/response logs
- Error logs
- Performance metrics
- Database query logs

### Frontend Monitoring
- Error tracking
- Performance monitoring
- User analytics
- Console logs

## Trade-offs Made

### 1. Dynamic vs Static
**Choice**: Dynamic
**Trade-off**: Performance for flexibility
**Reason**: Core requirement

### 2. Monolith vs Microservices
**Choice**: Modular monolith
**Trade-off**: Simplicity for scale
**Reason**: Easier to develop and deploy

### 3. Client vs Server Rendering
**Choice**: Client-side for dynamic content
**Trade-off**: SEO for interactivity
**Reason**: Dynamic nature of apps

### 4. SQL vs NoSQL
**Choice**: PostgreSQL
**Trade-off**: Schema flexibility for reliability
**Reason**: JSONB gives best of both

## Future Architecture Evolution

### Phase 1 (Current)
- Monolithic application
- Single database
- Basic features

### Phase 2 (Next)
- Caching layer
- Background jobs
- Advanced validation
- More integrations

### Phase 3 (Future)
- Microservices
- Event-driven architecture
- Real-time features
- Multi-region deployment

## Conclusion

This architecture prioritizes:
1. **Flexibility** - Handle any config
2. **Reliability** - Graceful failures
3. **Extensibility** - Easy to enhance
4. **Security** - User data protection
5. **Performance** - Optimized where it matters

The system is designed to grow from a demo to a production-ready platform with minimal architectural changes.
