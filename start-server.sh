#!/bin/zsh

echo "🚀 Starting ARPO Studio NFT Auction Platform..."
echo "📁 Project Directory: /Users/mac/Downloads/11111111"
echo ""

cd "/Users/mac/Downloads/11111111"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🔥 Starting development server on http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
