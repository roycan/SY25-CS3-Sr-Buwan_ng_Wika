#!/bin/bash

# Simple development server for Buwan ng Wika website
# This script helps students test the website locally

echo "🇵🇭 Starting Buwan ng Wika Development Server..."
echo "================================================"

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 found"
    echo "🌐 Starting server on http://localhost:8000"
    echo "📱 Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Python found"
    echo "🌐 Starting server on http://localhost:8000"
    echo "📱 Press Ctrl+C to stop the server"
    echo ""
    python -m http.server 8000
else
    echo "❌ Python not found!"
    echo "Please install Python to run the development server"
    echo "Or simply open index.html in your web browser"
fi
