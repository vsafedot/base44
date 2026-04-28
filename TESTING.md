# Testing Guide

## Manual Testing Checklist

### 1. Authentication Tests

#### Email/Password Registration
- [ ] Register with valid email and password
- [ ] Try registering with existing email (should fail)
- [ ] Try registering with invalid email format
- [ ] Try registering with short password (<6 chars)
- [ ] Verify welcome email sent (if SMTP configured)

#### Email/Password Login
- [ ] Login with correct credentials
- [ ] Try login with wrong password (should fail)
- [ ] Try login with non-existent email (should fail)
- [ ] Verify JWT token stored in localStorage
- [ ] Verify redirect to dashboard after login

#### Google OAuth
- [ ] Click "Login with Google"
- [ ] Enter email (simplified flow)
- [ ] Verify account created/logged in
- [ ] Verify redirect to dashboard

#### Logout
- [ ] Click logout
- [ ] Verify token removed from localStorage
- [ ] Verify redirect to home page
- [ ] Try accessing protected routes (should redirect to login)

### 2. App Configuration Tests

#### Create App with Valid Config
```json
{
  "name": "Test App",
  "database": {
    "tables": [
      {
        "name": "items",
        "fields": [
          { "name": "title", "type": "string", "required": true },
          { "name": "count", "type": "number" }
        ]
      }
    ]
  },
  "ui": {
    "pages": [
      {
        "path": "/items",
        "type": "table",
        "title": "Items",
        "dataSource": "items"
      }
    ]
  },
  "apis": [
    { "path": "/items", "method": "GET", "table": "items", "action": "list", "auth": true }
  ]
}
```
- [ ] Paste config and create
- [ ] Verify success message
- [ ] Verify app appears in dashboard
- [ ] Verify database table created

#### Create App with Incomplete Config
```json
{
  "name": "Minimal App",
  "database": {
    "tables": [
      {
        "name": "notes",
        "fields": [
          { "name": "content", "type": "text" }
        ]
      }
    ]
  }
}
```
- [ ] Create app with minimal config
- [ ] Verify app still created
- [ ] Verify no errors thrown
- [ ] System handles missing UI/API configs

#### Create App with Invalid JSON
- [ ] Paste invalid JSON
- [ ] Verify error message shown
- [ ] Verify app not created

#### Edit Existing Config
- [ ] Open existing app config
- [ ] Modify configuration
- [ ] Save changes
- [ ] Verify changes applied

#### Delete App
- [ ] Click delete on an app
- [ ] Confirm deletion
- [ ] Verify app removed from list
- [ ] Verify database tables cleaned up

### 3. Dynamic UI Tests

#### Form Rendering
- [ ] Open form page
- [ ] Verify all fields render correctly
- [ ] Test text input
- [ ] Test textarea
- [ ] Test select dropdown
- [ ] Test checkbox
- [ ] Test date picker
- [ ] Test required field validation
- [ ] Submit form with valid data
- [ ] Submit form with missing required fields

#### Table Rendering
- [ ] Open table page
- [ ] Verify columns display correctly
- [ ] Verify data loads
- [ ] Test edit button
- [ ] Test delete button
- [ ] Verify empty state when no data

#### Dashboard
- [ ] Open dashboard page
- [ ] Verify layout renders
- [ ] Test custom dashboard components

### 4. Dynamic API Tests

#### List Records (GET)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/dynamic/CONFIG_ID/items
```
- [ ] Returns array of records
- [ ] User-scoped data only
- [ ] Handles empty results

#### Create Record (POST)
```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","count":5}' \
  http://localhost:5000/api/dynamic/CONFIG_ID/items
```
- [ ] Creates new record
- [ ] Returns created record with ID
- [ ] Validates required fields
- [ ] Handles invalid data types

#### Update Record (PUT)
```bash
curl -X PUT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated"}' \
  http://localhost:5000/api/dynamic/CONFIG_ID/items/RECORD_ID
```
- [ ] Updates existing record
- [ ] Returns updated record
- [ ] Handles non-existent ID
- [ ] User can only update own records

#### Delete Record (DELETE)
```bash
curl -X DELETE \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/dynamic/CONFIG_ID/items/RECORD_ID
```
- [ ] Deletes record
- [ ] Returns deleted record
- [ ] Handles non-existent ID
- [ ] User can only delete own records

### 5. CSV Import Tests

#### Valid CSV Import
Create `test.csv`:
```csv
title,count
Item 1,10
Item 2,20
Item 3,30
```
- [ ] Upload CSV file
- [ ] Select target table
- [ ] Verify import success message
- [ ] Verify records appear in table
- [ ] Check import statistics (total, inserted, failed)

#### CSV with Missing Columns
```csv
title
Item without count
```
- [ ] Upload CSV
- [ ] Verify partial import works
- [ ] Missing fields use defaults

#### CSV with Invalid Data
```csv
title,count
Valid Item,10
Invalid Item,not_a_number
```
- [ ] Upload CSV
- [ ] Verify valid rows imported
- [ ] Verify invalid rows skipped
- [ ] Check error count

#### Large CSV
- [ ] Upload CSV with 1000+ rows
- [ ] Verify performance acceptable
- [ ] Verify all rows processed

### 6. Localization Tests

#### Language Switching
- [ ] Switch to Spanish
- [ ] Verify UI text changes
- [ ] Switch to French
- [ ] Verify UI text changes
- [ ] Switch back to English

#### Custom Translations
Config with translations:
```json
{
  "localization": {
    "defaultLanguage": "en",
    "languages": ["en", "es"],
    "translations": {
      "en": { "welcome": "Welcome" },
      "es": { "welcome": "Bienvenido" }
    }
  }
}
```
- [ ] Create app with translations
- [ ] Verify custom translations load
- [ ] Switch languages
- [ ] Verify custom text changes

#### Missing Translations
- [ ] Switch to language without translations
- [ ] Verify fallback to default language
- [ ] No errors thrown

### 7. Grok AI Assistant Tests

#### Basic Query
- [ ] Click Grok assistant button
- [ ] Enter question: "What is this app?"
- [ ] Verify response received
- [ ] Response is relevant

#### Context-Aware Query
- [ ] Ask: "How many records do I have?"
- [ ] Verify Grok can access context
- [ ] Response includes data info

#### Error Handling
- [ ] Test without GROK_API_KEY configured
- [ ] Verify graceful error message
- [ ] App continues working

### 8. Edge Cases & Error Handling

#### Network Errors
- [ ] Stop backend
- [ ] Try to load data
- [ ] Verify error message shown
- [ ] Verify loading state clears

#### Invalid Tokens
- [ ] Manually corrupt token in localStorage
- [ ] Try to access protected route
- [ ] Verify redirect to login
- [ ] Verify error message

#### Concurrent Requests
- [ ] Submit form multiple times quickly
- [ ] Verify no duplicate records
- [ ] Verify proper loading states

#### Large Data Sets
- [ ] Create 100+ records
- [ ] Verify table renders
- [ ] Verify performance acceptable
- [ ] Test pagination if implemented

#### Special Characters
- [ ] Create record with special chars: `<script>alert('xss')</script>`
- [ ] Verify properly escaped
- [ ] No XSS vulnerability

#### SQL Injection Attempts
- [ ] Try input: `'; DROP TABLE users; --`
- [ ] Verify parameterized queries prevent injection
- [ ] No database damage

### 9. Mobile Responsiveness

- [ ] Open on mobile device/emulator
- [ ] Verify layout adapts
- [ ] Test form inputs on mobile
- [ ] Test table scrolling
- [ ] Test navigation

### 10. Browser Compatibility

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### 11. Performance Tests

#### Page Load Times
- [ ] Home page < 2s
- [ ] Dashboard < 3s
- [ ] App page < 3s

#### API Response Times
- [ ] List endpoint < 500ms
- [ ] Create endpoint < 300ms
- [ ] Update endpoint < 300ms
- [ ] Delete endpoint < 300ms

#### Database Queries
- [ ] Check query execution times in logs
- [ ] Verify indexes used
- [ ] No N+1 queries

## Automated Testing

### Backend Unit Tests (Example)

```typescript
// backend/src/__tests__/auth.test.ts
import { registerUser, loginUser } from '../services/authService';

describe('Auth Service', () => {
  test('should register new user', async () => {
    const user = await registerUser('test@example.com', 'password123');
    expect(user).toHaveProperty('id');
    expect(user.email).toBe('test@example.com');
  });

  test('should reject duplicate email', async () => {
    await expect(
      registerUser('test@example.com', 'password123')
    ).rejects.toThrow('Email already exists');
  });

  test('should login with correct credentials', async () => {
    const result = await loginUser('test@example.com', 'password123');
    expect(result).toHaveProperty('token');
    expect(result).toHaveProperty('user');
  });
});
```

### Frontend Component Tests (Example)

```typescript
// frontend/__tests__/DynamicForm.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import DynamicForm from '@/components/DynamicForm';

describe('DynamicForm', () => {
  const fields = [
    { name: 'title', label: 'Title', type: 'text', required: true }
  ];

  test('renders form fields', () => {
    render(<DynamicForm fields={fields} onSubmit={jest.fn()} />);
    expect(screen.getByLabelText('Title')).toBeInTheDocument();
  });

  test('validates required fields', async () => {
    const onSubmit = jest.fn();
    render(<DynamicForm fields={fields} onSubmit={onSubmit} />);
    
    fireEvent.click(screen.getByText('Submit'));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
```

## Load Testing

### Using Apache Bench
```bash
# Test list endpoint
ab -n 1000 -c 10 -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/dynamic/CONFIG_ID/items

# Test create endpoint
ab -n 100 -c 5 -p data.json -T application/json \
  -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/dynamic/CONFIG_ID/items
```

### Using Artillery
```yaml
# load-test.yml
config:
  target: 'http://localhost:5000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: "List items"
    flow:
      - get:
          url: "/api/dynamic/CONFIG_ID/items"
          headers:
            Authorization: "Bearer TOKEN"
```

```bash
artillery run load-test.yml
```

## Security Testing

### OWASP Top 10 Checks
- [ ] SQL Injection (parameterized queries)
- [ ] XSS (input sanitization)
- [ ] CSRF (token-based auth)
- [ ] Broken Authentication (JWT, bcrypt)
- [ ] Sensitive Data Exposure (env variables)
- [ ] XML External Entities (N/A)
- [ ] Broken Access Control (user-scoped data)
- [ ] Security Misconfiguration (CORS, headers)
- [ ] Using Components with Known Vulnerabilities (npm audit)
- [ ] Insufficient Logging & Monitoring (implemented)

### Run Security Audit
```bash
# Backend
cd backend
npm audit
npm audit fix

# Frontend
cd frontend
npm audit
npm audit fix
```

## Test Data

### Sample Configurations
See `examples/` directory for:
- task-manager.json
- blog-platform.json
- crm-system.json

### Sample CSV Files
```csv
# tasks.csv
title,description,status,priority
Task 1,Description 1,pending,high
Task 2,Description 2,in_progress,medium
Task 3,Description 3,completed,low
```

## Regression Testing

After any changes, verify:
1. All existing apps still work
2. Authentication still functions
3. CSV import still works
4. Localization still works
5. No console errors
6. No TypeScript errors
7. Build succeeds

## Bug Reporting Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- OS: [e.g. Windows 10]
- Browser: [e.g. Chrome 120]
- Node Version: [e.g. 18.0.0]

**Additional Context**
Any other relevant information
```

## Test Coverage Goals

- Backend: >80% coverage
- Frontend: >70% coverage
- Critical paths: 100% coverage

## Continuous Testing

Set up GitHub Actions to run tests on every push:
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm install && npm test
      - run: cd frontend && npm install && npm test
```
