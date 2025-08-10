#!/bin/bash

echo "🧹 Clearing Next.js cache and restarting..."

# Kill any existing Next.js processes
pkill -f "next" 2>/dev/null || true

# Clear Next.js build cache
rm -rf .next

# Clear TypeScript build info
rm -f tsconfig.tsbuildinfo

# Clear any node cache
rm -rf node_modules/.cache 2>/dev/null || true

# Clear npm cache
npm cache clean --force

echo "✅ Cache cleared successfully!"

echo "🏗️ Building fresh..."
npm run build

echo "🚀 Starting development server..."
npm run dev

echo "🌐 Server should be running at http://localhost:3000"
echo "📄 Test the ALL SOLD page at http://localhost:3000/all-sold"
