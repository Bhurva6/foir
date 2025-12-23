# Deployment Guide

## Overview

This guide covers deploying the FOIR Calculator to various platforms.

## Build for Production

```bash
npm run build
```

This creates optimized files in the `dist/` folder:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Source maps (optional)

## Platform-Specific Deployment

### 1. Vercel (Recommended)

**Easiest & Fastest Deployment**

```bash
npm install -g vercel
vercel
```

Follow the prompts:
- Connect GitHub account (optional)
- Select project directory
- Select framework: "Vite"
- Deploy

Your app will be live at: `your-project.vercel.app`

**Features:**
- ✅ Auto-deploys on push
- ✅ Free tier available
- ✅ Custom domain support
- ✅ Built-in analytics

### 2. Netlify

**Easy Git Integration**

**Method A: CLI**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Method B: Web Dashboard**
1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Connect GitHub/GitLab
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy

Your app will be at: `your-site.netlify.app`

**Features:**
- ✅ Git integration
- ✅ Environmental variables
- ✅ Serverless functions
- ✅ SSL certificate

### 3. GitHub Pages

**Free Hosting with GitHub**

**Setup:**

1. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/foir/',  // if repo is named 'foir'
  // ... rest of config
})
```

2. Build and deploy:
```bash
npm run build
git add dist/
git commit -m "Deploy"
git push
```

3. Configure in GitHub:
   - Go to repo Settings
   - Select Pages
   - Source: Deploy from a branch
   - Branch: main, folder: /dist

Your app will be at: `username.github.io/foir`

**Features:**
- ✅ Free hosting
- ✅ GitHub integration
- ✅ Custom domain

### 4. AWS S3 + CloudFront

**Professional & Scalable**

**Setup:**

1. Create S3 bucket:
```bash
aws s3 mb s3://foir-app-bucket
```

2. Upload dist files:
```bash
aws s3 sync dist/ s3://foir-app-bucket/ --delete
```

3. Configure S3:
   - Enable static website hosting
   - Set index.html as index document
   - Set error document to index.html

4. Create CloudFront distribution:
   - Origin: S3 bucket
   - Default cache behavior
   - Root object: index.html

5. Set CloudFront domain as DNS target

**Features:**
- ✅ Global CDN
- ✅ High performance
- ✅ DDoS protection
- ✅ HTTPS included

### 5. Azure Static Web Apps

**Microsoft Cloud Platform**

```bash
# Install Azure CLI
npm install -g @azure/cli

# Login
az login

# Create resource group
az group create --name foir-rg --location eastus

# Create static web app
az staticwebapp create \
  --name foir-app \
  --resource-group foir-rg \
  --source https://github.com/yourusername/foir \
  --branch main \
  --app-location "dist"
```

### 6. Docker Container

**For Self-Hosting**

**Dockerfile:**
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

**nginx.conf:**
```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
}
```

**Build & Run:**
```bash
docker build -t foir-app .
docker run -p 80:80 foir-app
```

## Environment Configuration

### Environment Variables

Create `.env.local`:
```
VITE_API_URL=https://api.example.com
VITE_APP_NAME=FOIR Calculator
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

### Build Configuration

Edit `vite.config.js`:
```javascript
export default defineConfig({
  base: process.env.BASE_URL || '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true
      }
    }
  }
})
```

## Performance Optimization

### Asset Optimization

1. **Code Splitting**
   - Already done by Vite
   - Lazy load components if needed

2. **Image Optimization**
   - No images in current build
   - Use SVG for icons (already using Lucide)

3. **CSS Optimization**
   - Tailwind already tree-shakes
   - Only ~30KB gzipped

### Build Size

Check bundle size:
```bash
npm run build
ls -lh dist/
```

Expected size:
- JavaScript: ~50KB gzipped
- CSS: ~30KB gzipped
- Total: ~80KB gzipped

## Monitoring & Maintenance

### Health Checks

After deployment:
1. Test file upload
2. Test calculations
3. Test responsive design
4. Check console for errors
5. Verify performance

### Analytics Setup

**Vercel Analytics:**
```bash
npm install web-vitals
```

**Google Analytics:**
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Error Tracking

**Sentry Integration:**
```bash
npm install @sentry/react @sentry/tracing
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

## SSL/HTTPS

Most platforms (Vercel, Netlify, GitHub Pages) provide free SSL.

For custom domains:
- Use Let's Encrypt
- AWS Certificate Manager
- Cloudflare SSL

## Domain Setup

### Add Custom Domain

**Vercel:**
1. Project Settings → Domains
2. Add Domain
3. Update DNS records

**Netlify:**
1. Site Settings → Domain management
2. Add custom domain
3. Update DNS

**GitHub Pages:**
1. Settings → Pages
2. Custom domain
3. Add CNAME file

### DNS Configuration

For domain `foir.example.com`:

**CNAME Record:**
```
foir CNAME platform-provided-url.example.com
```

**A Record (if needed):**
```
foir A your-ip-address
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: 18
    
    - name: Install
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Rollback Procedure

### Vercel Rollback
1. Go to Deployments
2. Find previous version
3. Click Three dots → Promote to Production

### Netlify Rollback
1. Go to Deploys
2. Select previous deploy
3. Click "Publish deploy"

### Manual Rollback
```bash
# Rebuild and redeploy previous version
git checkout previous-commit-hash
npm run build
# Redeploy using your platform's method
```

## Security Checklist

- ✅ No sensitive data in code
- ✅ Use environment variables for secrets
- ✅ Enable HTTPS
- ✅ Set Security headers
- ✅ Regular dependency updates
- ✅ CSP (Content Security Policy) headers
- ✅ X-Frame-Options header
- ✅ X-Content-Type-Options header

### Security Headers

Add to deployment config:

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: default-src 'self'
```

## Troubleshooting Deployment

### Issue: 404 on page refresh

**Solution:** Configure routing to serve `index.html`

**Vercel:** Automatic
**Netlify:** Add `_redirects` file:
```
/*    /index.html   200
```

**GitHub Pages:** Add `404.html` → copy `index.html`

### Issue: Assets not loading

**Check:**
- Base URL configured correctly
- Asset paths are relative
- Build succeeded without errors

### Issue: Slow performance

**Optimize:**
- Check bundle size
- Enable compression
- Use CDN
- Optimize images
- Minify CSS/JS

### Issue: CORS errors

**Solution:** Configure backend headers
```
Access-Control-Allow-Origin: https://your-domain.com
```

For client-side only app, no CORS needed.

## Update & Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Update major versions
npm install package@latest
```

### Version Management

Tag releases:
```bash
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

## Monitoring Checklist

- ✅ Site uptime
- ✅ Performance metrics
- ✅ Error tracking
- ✅ User analytics
- ✅ Traffic patterns
- ✅ Load times
- ✅ Resource usage
- ✅ Security alerts

## Cost Estimation

| Platform | Tier | Monthly Cost | Features |
|----------|------|-------------|----------|
| Vercel | Free | $0 | 100GB bandwidth |
| Netlify | Free | $0 | 100GB bandwidth |
| GitHub Pages | Free | $0 | Unlimited |
| AWS S3 | Standard | ~$1-5 | Pay-per-use |
| CloudFront | Standard | ~$0.085/GB | Global CDN |

## Recommended Deployment Stack

**For Beginners:** Vercel or Netlify (free, easy)
**For Production:** AWS S3 + CloudFront (scalable)
**For Enterprise:** Docker + Kubernetes (full control)

## Support Resources

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Vite Docs: https://vitejs.dev/guide/static-deploy.html
- React Docs: https://react.dev

---

**Happy Deploying! 🚀**
