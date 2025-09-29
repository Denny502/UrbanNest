# RentHomes Deployment Guide

This guide covers different ways to deploy the RentHomes application to production.

## 🚀 Quick Start

### Local Development
```bash
npm install
npm start
```
The app will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
```
This creates an optimized production build in the `build` folder.

## 🌐 Deployment Options

### 1. Netlify (Recommended)

**Drag & Drop Deployment:**
1. Run `npm run build`
2. Go to [Netlify](https://www.netlify.com/)
3. Drag the `build` folder to the deploy area
4. Your site is live!

**Git Integration:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy automatically on every push

### 2. Vercel

**GitHub Integration:**
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import your GitHub repository
4. Vercel auto-detects React and configures build settings
5. Deploy with zero configuration

**CLI Deployment:**
```bash
npm install -g vercel
vercel
```

### 3. GitHub Pages

**Setup:**
```bash
npm install --save-dev gh-pages
```

**Add to package.json:**
```json
{
  "homepage": "https://yourusername.github.io/renthomes",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

**Deploy:**
```bash
npm run deploy
```

### 4. Firebase Hosting

**Setup:**
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
```

**Configuration:**
- Public directory: `build`
- Single-page app: `Yes`
- Rewrite all URLs to index.html: `Yes`

**Deploy:**
```bash
npm run build
firebase deploy
```

### 5. AWS S3 + CloudFront

**S3 Setup:**
1. Create S3 bucket with static website hosting
2. Upload `build` folder contents
3. Set bucket policy for public access

**CloudFront (Optional):**
1. Create CloudFront distribution
2. Point to S3 bucket
3. Configure for SPA routing

### 6. Traditional Web Hosting

**Steps:**
1. Run `npm run build`
2. Upload contents of `build` folder to your web server
3. Configure server for SPA routing (redirect all routes to index.html)

## ⚙️ Environment Configuration

### Environment Variables

Create `.env` file in root directory:
```env
REACT_APP_API_URL=https://your-api-url.com
REACT_APP_APP_NAME=RentHomes
REACT_APP_VERSION=1.0.0
```

### Production Optimizations

**1. Build Optimization:**
```bash
npm run build
```
This automatically:
- Minifies JavaScript and CSS
- Optimizes images
- Generates service worker for caching
- Creates production-ready bundle

**2. Performance Monitoring:**
- Use React DevTools Profiler
- Monitor bundle size with webpack-bundle-analyzer
- Implement lazy loading for routes

## 🔧 Server Configuration

### Apache (.htaccess)
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Express.js
```javascript
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});
```

## 🔒 Security Considerations

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';">
```

### HTTPS
- Always use HTTPS in production
- Most deployment platforms provide SSL certificates automatically

## 📊 Monitoring & Analytics

### Performance Monitoring
```javascript
// In src/index.js
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### Error Tracking
Consider integrating:
- Sentry for error tracking
- Google Analytics for user analytics
- LogRocket for session replay

## 🧪 Testing Before Deployment

### Pre-deployment Checklist
- [ ] All features work correctly
- [ ] Responsive design tested on multiple devices
- [ ] All forms validate properly
- [ ] Images load correctly
- [ ] Navigation works on all pages
- [ ] Error boundaries catch errors gracefully
- [ ] Performance is acceptable (Lighthouse score > 90)

### Testing Commands
```bash
# Run tests
npm test

# Build and serve locally
npm run build
npm run serve

# Performance testing
npm install -g lighthouse
lighthouse http://localhost:3000
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Netlify
on:
  push:
    branches: [ main ]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    - name: Install dependencies
      run: npm ci
    - name: Build
      run: npm run build
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './build'
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🐛 Troubleshooting

### Common Issues

**1. Blank Page After Deployment:**
- Check browser console for errors
- Verify all assets are loading correctly
- Check if routing is configured for SPA

**2. 404 on Refresh:**
- Configure server to serve index.html for all routes
- Check deployment platform's SPA settings

**3. Images Not Loading:**
- Verify image paths are relative
- Check if images are in public folder
- Ensure build process includes all assets

**4. JavaScript Errors:**
- Check for environment-specific code
- Verify all dependencies are installed
- Check browser compatibility

### Debug Commands
```bash
# Check build output
npm run build
ls -la build/

# Serve build locally
npx serve -s build

# Check for bundle issues
npx webpack-bundle-analyzer build/static/js/*.js
```

## 📞 Support

If you encounter deployment issues:
1. Check the browser console for errors
2. Review the deployment platform's logs
3. Ensure all environment variables are set
4. Verify server configuration for SPA routing

---

**Happy Deploying!** 🚀