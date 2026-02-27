# Vite Configuration

This file is part of the frontend setup. Save as `frontend/vite.config.js`

The Vite configuration is already created in the project structure.

## What is Vite?

Vite is a modern build tool and development server for JavaScript projects. It's much faster than webpack.

## Key Features Used:

1. **Fast Development Server**: Hot module replacement (HMR) for instant updates
2. **Build Optimization**: Optimized production builds
3. **API Proxy**: Forwards `/api` requests to backend

## Configuration Details:

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Frontend runs on 3000
    proxy: {
      '/api': {
        target: 'http://localhost:5000',  // Forward to backend
        changeOrigin: true,
      },
    },
  },
})
```

## How It Works:

1. When you run `npm run dev`, Vite starts a dev server on port 3000
2. Any request to `/api/*` gets forwarded to `http://localhost:5000/api/*`
3. This allows frontend development without CORS issues
4. In production, the frontend and backend may be on different URLs

## Environment Variables:

The `.env` file in frontend:
```
VITE_API_URL=http://localhost:5000/api
```

This is used in `services/api.js`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

**Note**: `import.meta.env` is Vite-specific syntax for accessing environment variables.

## For Production:

When deploying to production:
1. Build frontend: `npm run build`
2. This creates a `dist` folder with optimized files
3. Upload `dist` folder to hosting (Vercel, Netlify, etc.)
4. Update `VITE_API_URL` in production environment variables
