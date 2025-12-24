#!/bin/bash

# Test script to start backend and test signup

echo "🚀 Starting Backend Server..."
cd /Users/saanjali/Documents/grocery.api

# Start backend in background
./mvnw spring-boot:run > backend.log 2>&1 &
BACKEND_PID=$!

echo "⏳ Waiting for backend to start (15 seconds)..."
sleep 15

echo "🧪 Testing signup endpoint..."
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test User","email":"testuser@example.com","password":"test123","phone":"9876543210","address":"Test Address"}' \
  -w "\nHTTP Status: %{http_code}\n"

echo ""
echo "✅ Backend is running with PID: $BACKEND_PID"
echo "📋 To stop backend: kill $BACKEND_PID"
echo "📄 Backend logs: tail -f backend.log"
