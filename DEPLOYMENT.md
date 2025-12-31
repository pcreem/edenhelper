# Hugging Face Spaces Deployment Guide

This guide provides instructions for deploying the Eden Foundation Interactive Map to Hugging Face Spaces.

## Files Created

- `Dockerfile` - Multi-stage production build optimized for HF Spaces
- `.dockerignore` - Optimizes build context by excluding unnecessary files
- `app/api/health/route.ts` - Health check endpoint for container monitoring
- Updated `next.config.mjs` - Added standalone output for Docker compatibility

## Deployment Steps

### 1. Push to Hugging Face Hub

```bash
# Initialize git repository if not already done
git init
git add .
git commit -m "Add Docker support for Hugging Face Spaces"

# Add your HF Spaces repository as remote (replace with your actual repo)
git remote add origin https://huggingface.co/spaces/YOUR_USERNAME/eden-stories-map

# Push to main branch
git branch -M main
git push -u origin main
```

### 2. Configure Hugging Face Spaces

1. Go to your Hugging Face Spaces page
2. Navigate to the **Settings** tab
3. Under **Hardware**, select **CPU basic** or higher (depending on needs)
4. Under **Container**, set:
   - **Container registry**: Docker Hub
   - **Dockerfile location**: `/Dockerfile` (default)
   - **Port**: `7860` (should be auto-detected)
   - **Root directory**: `/` (default)

### 3. Environment Variables (Optional)

If your app requires environment variables:

1. Go to **Settings** → **Variables and secrets**
2. Add the following variables if needed:
   - `NODE_ENV=production`
   - `NEXT_TELEMETRY_DISABLED=1`

### 4. Custom Domain (Optional)

To use a custom domain:
1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Update DNS settings to point to Hugging Face Spaces

## Docker Configuration Details

### Multi-Stage Build

The Dockerfile uses a two-stage build process:
1. **Builder stage**: Installs dependencies and builds the Next.js application
2. **Runner stage**: Creates a minimal production image with only necessary files

### Security Features

- **Non-root user**: Runs as `nextjs` user (UID 1001) instead of root
- **Minimal base image**: Uses Alpine Linux for reduced attack surface
- **Proper signal handling**: Uses `dumb-init` for graceful shutdown

### Performance Optimizations

- **Dependency caching**: `npm ci --frozen-lockfile` for reproducible builds
- **Build context optimization**: `.dockerignore` excludes unnecessary files
- **Standalone output**: Next.js outputs as standalone server for better performance

### Health Monitoring

- **Health check endpoint**: `/api/health` returns 200 status when healthy
- **Container monitoring**: Docker health check every 30 seconds
- **Graceful startup**: Proper initialization and signal handling

## Troubleshooting

### Build Fails

1. Check the **Logs** tab in Hugging Face Spaces
2. Common issues:
   - Missing dependencies: Ensure all packages are in `package.json`
   - Build errors: Check TypeScript compilation
   - Memory issues: Upgrade to higher hardware tier

### Runtime Issues

1. **Port not accessible**: Ensure the app listens on port 7860
2. **Environment variables**: Check if required env vars are set
3. **Static assets**: Verify public folder contents are copied correctly

### Performance Issues

1. **Slow startup**: Consider using a larger hardware tier
2. **Memory usage**: Monitor memory usage in the **Usage** tab
3. **Network requests**: Check for external API dependencies

## Development vs Production

The Dockerfile is optimized for production deployment. For local development:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Additional Notes

- The application uses Next.js 14 with App Router
- Leaflet maps are included with proper CSS imports
- TypeScript compilation is handled during build
- Static assets are served from the public directory
- Health check endpoint enables container monitoring

For more information about Hugging Face Spaces deployment, visit: https://huggingface.co/docs/spaces