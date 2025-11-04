# SECAINW Frontend - Quick Start Guide

![Angular](https://img.shields.io/badge/Angular-20-red?style=flat&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5+-blue?style=flat&logo=typescript)
![Material](https://img.shields.io/badge/Material-20-purple?style=flat&logo=material-design)
![Node](https://img.shields.io/badge/Node.js-18+-green?style=flat&logo=node.js)

Modern Angular 20 web application for AI-powered cybersecurity analysis and anomaly detection.

---

## Overview

SECAINW Frontend is a responsive web application built with Angular 20 and Angular Material UI. It provides an intuitive interface for security analysts to detect, analyze, and manage cybersecurity anomalies using multiple AI models.

**Key Technologies:**
- Angular 20
- Angular Material 20
- TypeScript 5.5+
- RxJS 7.8+
- Node.js 18+
- SCSS for styling

---

## Features

✅ **Authentication** - Login/signup with JWT token management  
✅ **Dashboard** - Security metrics and AI model performance tracking  
✅ **Anomaly Detection** - Real-time event analysis with AI models  
✅ **Event Details** - Comprehensive anomaly information with tabbed interface  
✅ **AI Model Switching** - Global model selection (Claude Opus 4.1, GPT-5, DeepSeek-R1)  
✅ **Report Generation** - PDF reports with summary statistics  
✅ **Analyst Feedback** - Performance tracking and model improvement  
✅ **Responsive Design** - Material UI with mobile support  

---

## Prerequisites

### Required Software

1. **Node.js 18 or higher** (Required for Angular 20)
   ```bash
   node -v
   # Must show: v18.x.x or higher
   ```
   Download from: https://nodejs.org/

2. **npm 9 or higher**
   ```bash
   npm -v
   # Must show: 9.x.x or higher
   ```

3. **Angular CLI 20** (Optional but recommended)
   ```bash
   npm install -g @angular/cli@20
   ng version
   ```

---

## Quick Start

### 1. Installation

```bash
# Extract and navigate to project
unzip secainw-frontend.zip
cd secainw-frontend

# Install dependencies
npm install
```

**Note:** If you encounter peer dependency warnings, use:
```bash
npm install --legacy-peer-deps
```

### 2. Configuration

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

For production, edit `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-domain.com/api'
};
```

### 3. Run the Application

**Development Server:**
```bash
npm start
# Or
ng serve
```

Application runs on: `http://localhost:4200`

**Production Build:**
```bash
npm run build
# Or
ng build --configuration production
```

Build output: `dist/secainw-frontend/browser/`

---

## Project Structure

```
secainw-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/              # Login page
│   │   │   ├── signup/             # User registration
│   │   │   ├── dashboard/          # Main dashboard
│   │   │   ├── navbar/             # Navigation bar
│   │   │   ├── anomaly-list/       # Anomaly table view
│   │   │   ├── anomaly-detail/     # Event details page
│   │   │   ├── anomaly-detection/  # Detection form
│   │   │   ├── unauthorized/       # 401 error page
│   │   │   └── not-found/          # 404 error page
│   │   ├── services/
│   │   │   ├── auth.service.ts     # Authentication
│   │   │   ├── anomaly.service.ts  # Anomaly API
│   │   │   └── ai-model.service.ts # AI model management
│   │   ├── guards/
│   │   │   └── auth.guard.ts       # Route protection
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts # JWT injection
│   │   ├── models/
│   │   │   ├── user.model.ts       # User interfaces
│   │   │   └── anomaly.model.ts    # Anomaly interfaces
│   │   ├── app.ts                  # Root component
│   │   ├── app.config.ts           # App configuration
│   │   └── app.routes.ts           # Routing
│   ├── environments/
│   │   ├── environment.ts          # Development config
│   │   └── environment.prod.ts     # Production config
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json                    # Angular configuration
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
└── README.md
```

---

## Available Routes

| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/login` | LoginComponent | User login | No |
| `/signup` | SignupComponent | User registration | No |
| `/dashboard` | DashboardComponent | Main dashboard | Yes |
| `/anomalies` | AnomalyListComponent | Anomaly list | Yes |
| `/anomalies/:id` | AnomalyDetailComponent | Event details | Yes |
| `/detect` | AnomalyDetectionComponent | Detect anomalies | Yes |
| `/unauthorized` | UnauthorizedComponent | 401 error | No |
| `**` | NotFoundComponent | 404 error | No |

---

## Key Components

### Dashboard
- Security metrics overview
- Total events, anomalous vs normal
- Average severity scores
- AI model performance tracking
- Quick access to detection and reports

### Anomaly List
- Table view of all detected anomalies
- Severity-based color coding
- Filtering and sorting
- Click to view details

### Anomaly Detail (Event Details)
- Comprehensive event information
- Tabbed interface:
  - **AI Explanation** - Analysis and reasoning
  - **Evidence** - Supporting evidence
  - **CVE Information** - Vulnerability data
  - **Raw Data** - Original event data
- Analyst feedback submission

### Anomaly Detection
- Form-based event submission
- AI model selection
- Event type selection
- Analysis results

### Navbar
- User profile display
- AI model selector dropdown
- Navigation links
- Logout functionality

---

## Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Run linting
npm run lint

# Serve production build locally
npm install -g http-server
http-server dist/secainw-frontend/browser -p 8080
```

---

## Angular 20 Specific Features

### Standalone Components
All components use Angular 20's standalone architecture:
```typescript
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, ...],
  templateUrl: './dashboard.component.html'
})
```

### Signals (Optional)
Angular 20 supports signals for reactive state management:
```typescript
import { signal } from '@angular/core';

export class DashboardComponent {
  anomalyCount = signal(0);
}
```

### Control Flow Syntax
Angular 20 uses new control flow syntax:
```html
@if (isLoading) {
  <mat-spinner></mat-spinner>
}

@for (anomaly of anomalies; track anomaly.id) {
  <div>{{ anomaly.eventId }}</div>
}
```

---

## Common Issues & Solutions

### Node.js Version Error
```bash
# Angular 20 requires Node.js 18+
node -v

# Install Node.js 18 or higher
# Download from: https://nodejs.org/
```

### Peer Dependency Warnings
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps

# Or use force flag (not recommended)
npm install --force
```

### Port Already in Use
```bash
# Change port
ng serve --port 4201

# Or kill process on port 4200
lsof -ti:4200 | xargs kill -9  # Linux/Mac
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install --legacy-peer-deps
```

### Material UI Not Working
```bash
# Ensure Angular Material is installed
npm install @angular/material @angular/cdk @angular/animations --legacy-peer-deps
```

---

## API Integration

### Backend Connection

The frontend connects to the Spring Boot backend via REST APIs. Ensure the backend is running on `http://localhost:8080` or update the API URL in environment files.

### Authentication Flow

1. User logs in via `/login`
2. Backend returns JWT token
3. Token stored in sessionStorage
4. AuthInterceptor adds token to all requests
5. AuthGuard protects routes

### Example API Calls

**Login:**
```typescript
this.authService.login({ username, password }).subscribe({
  next: (response) => {
    // JWT token stored automatically
    this.router.navigate(['/dashboard']);
  },
  error: (error) => console.error('Login failed', error)
});
```

**Detect Anomaly:**
```typescript
const request = {
  eventId: 'EVT-001',
  eventType: 'network',
  sourceIp: '192.168.1.100',
  destinationIp: '10.0.0.50',
  destinationPort: 445
};

this.anomalyService.detectAnomaly(request).subscribe({
  next: (result) => console.log('Anomaly detected', result),
  error: (error) => console.error('Detection failed', error)
});
```

---

## Material UI Components Used

- **MatCard** - Card containers
- **MatButton** - Buttons and actions
- **MatFormField** - Form inputs
- **MatInput** - Text inputs
- **MatSelect** - Dropdowns
- **MatTable** - Data tables
- **MatPaginator** - Pagination
- **MatSort** - Table sorting
- **MatTabs** - Tabbed interface
- **MatChip** - Status badges
- **MatIcon** - Icons
- **MatSnackBar** - Notifications
- **MatDialog** - Modal dialogs
- **MatSpinner** - Loading indicators
- **MatToolbar** - Navigation bar

---

## Styling

### Global Styles
Edit `src/styles.scss` for global styling:
```scss
// Custom theme colors
$primary-color: #1976d2;
$accent-color: #ff4081;
$warn-color: #f44336;

// Import Material theme
@import '@angular/material/prebuilt-themes/indigo-pink.css';
```

### Component Styles
Each component has its own SCSS file:
```scss
// dashboard.component.scss
.dashboard-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
```

---

## Production Deployment

### Build for Production

```bash
# Build with production configuration
ng build --configuration production

# Output location
dist/secainw-frontend/browser/
```

### Deployment Options

**1. Static Web Hosting (AWS S3, Netlify, Vercel)**
```bash
# Upload dist/secainw-frontend/browser/ contents
aws s3 sync dist/secainw-frontend/browser/ s3://your-bucket-name
```

**2. Nginx Server**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/secainw-frontend;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**3. Docker Container**
```dockerfile
FROM nginx:alpine
COPY dist/secainw-frontend/browser/ /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## Environment Variables

### Development
```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  enableDebug: true
};
```

### Production
```typescript
// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.secainw.com/api',
  enableDebug: false
};
```

---

## Testing the Application

### Complete User Flow

1. **Start Backend** - Ensure backend is running on port 8080
2. **Start Frontend** - Run `npm start`
3. **Open Browser** - Navigate to `http://localhost:4200`
4. **Register** - Create a new user account
5. **Login** - Sign in with credentials
6. **Dashboard** - View security metrics
7. **Detect Anomaly** - Submit an event for analysis
8. **View Results** - Check anomaly list and details
9. **Generate Report** - Create PDF report
10. **Logout** - Sign out

---

## Browser Support

Angular 20 supports modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note:** Internet Explorer is not supported.

---

## Performance Optimization

### Lazy Loading
Routes are lazy-loaded for better performance:
```typescript
{
  path: 'dashboard',
  loadComponent: () => import('./components/dashboard/dashboard.component')
    .then(m => m.DashboardComponent)
}
```

### Production Build Optimization
- Ahead-of-Time (AOT) compilation
- Tree shaking
- Minification
- Code splitting

---

## Security Best Practices

1. **Never commit environment files** with production credentials
2. **Use HTTPS** in production
3. **Implement CORS** properly on backend
4. **Sanitize user inputs** to prevent XSS
5. **Keep dependencies updated**
   ```bash
   npm audit
   npm audit fix
   ```

---

## Additional Resources

- **Angular 20 Documentation:** https://angular.dev/
- **Angular Material:** https://material.angular.io/
- **TypeScript:** https://www.typescriptlang.org/
- **RxJS:** https://rxjs.dev/
