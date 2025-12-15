# Deployment Guide for Circuit Challenge

This guide covers deploying Circuit Challenge to various hosting platforms.

## Quick Deploy Options

### Option 1: Vercel (Recommended)

**Vercel offers the best developer experience with automatic builds and preview deployments.**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration

3. **Add Environment Variables**
   - In your Vercel project settings
   - Add `VITE_SUPABASE_URL`
   - Add `VITE_SUPABASE_ANON_KEY`

4. **Deploy!**
   - Vercel automatically deploys on every push
   - Get instant preview URLs for PRs

**Custom Domain (Optional)**
- Go to Project Settings → Domains
- Add your custom domain
- Follow DNS configuration steps

### Option 2: Netlify

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repo

3. **Configure Redirects**
   Create `netlify.toml`:
   ```toml
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

4. **Add Environment Variables**
   - Site Settings → Build & Deploy → Environment
   - Add your Supabase credentials

### Option 3: GitHub Pages

**Note: GitHub Pages requires some additional configuration for SPAs**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/circuit-challenge/', // Your repo name
     plugins: [react()],
     // ... rest of config
   })
   ```

3. **Add Deploy Script**
   In `package.json`:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages

**Limitations:**
- Environment variables need to be hardcoded or use a proxy
- Less suitable for production use

### Option 4: Self-Hosted (VPS/Docker)

**For complete control, host on your own server:**

#### Using Nginx

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Copy dist to server**
   ```bash
   scp -r dist/* user@your-server:/var/www/circuit-challenge/
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/circuit-challenge;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

#### Using Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create nginx.conf**
   ```nginx
   server {
       listen 80;
       root /usr/share/nginx/html;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

3. **Build and Run**
   ```bash
   docker build -t circuit-challenge .
   docker run -p 80:80 circuit-challenge
   ```

## Environment Variables for Production

Create a `.env.production` file:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-production-anon-key
VITE_ENVIRONMENT=production
```

**Never commit production keys to version control!**

## Post-Deployment Checklist

- [ ] Test all routes work correctly
- [ ] Verify environment variables are loaded
- [ ] Check mobile responsiveness
- [ ] Test real-time multiplayer functionality
- [ ] Verify Supabase connection
- [ ] Test on multiple devices
- [ ] Configure custom domain (optional)
- [ ] Set up SSL certificate (Let's Encrypt for free)
- [ ] Enable GZIP compression
- [ ] Configure CDN (optional)
- [ ] Set up monitoring and analytics
- [ ] Create backup strategy

## Performance Optimization

### 1. Enable Compression

In Vercel/Netlify, this is automatic. For Nginx:

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 2. Add Caching Headers

```nginx
location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. Optimize Images

- Use WebP format
- Compress before upload
- Use Supabase Storage with CDN

### 4. Code Splitting

Already configured with Vite. To improve:

```typescript
// Lazy load pages
const TeacherDashboard = lazy(() => import('./pages/TeacherDashboard'));
```

## Monitoring & Analytics

### Add Analytics

1. **Vercel Analytics** (if using Vercel)
   ```bash
   npm install @vercel/analytics
   ```
   
   In `main.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react';
   // Add <Analytics /> to your app
   ```

2. **Google Analytics**
   - Add tracking code to `index.html`
   - Or use react-ga4 package

### Error Tracking

Consider adding Sentry:

```bash
npm install @sentry/react
```

## Scaling Considerations

### For High Traffic

1. **Supabase**
   - Upgrade to Pro plan if needed
   - Enable connection pooling
   - Use read replicas

2. **CDN**
   - Use Cloudflare for static assets
   - Enable caching

3. **Load Balancing**
   - Multiple instances behind load balancer
   - Health check endpoints

## Troubleshooting Common Issues

### Issue: Routes return 404

**Solution:** Configure server to always return index.html for SPA routing

### Issue: Environment variables not loading

**Solution:**
- Ensure variables start with `VITE_`
- Rebuild after adding variables
- Check deployment platform's environment settings

### Issue: Realtime not working

**Solution:**
- Verify Supabase realtime is enabled
- Check websocket connections aren't blocked
- Verify authentication is working

### Issue: Slow load times

**Solution:**
- Enable code splitting
- Optimize images
- Use CDN
- Enable compression

## Security Hardening

1. **Content Security Policy**
   Add to `index.html`:
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';">
   ```

2. **Supabase RLS**
   - Enable Row Level Security on all tables
   - Create appropriate policies
   - Never expose service_role key

3. **Rate Limiting**
   - Implement at Supabase level
   - Or use API gateway

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Support

For deployment issues:
- Check the main README.md
- Review Vercel/Netlify documentation
- Open an issue on GitHub

Happy deploying! 🚀
