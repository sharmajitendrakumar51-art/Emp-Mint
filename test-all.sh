#!/bin/bash

# Test Script for Employee Management System
# This script tests all API endpoints

echo "====================================="
echo "  Employee Management System Tests"
echo "====================================="
echo ""

BACKEND_URL="http://localhost:5001"

# Test 1: Backend Health
echo "Test 1: Backend Server Check"
echo "-------------------------------------"
curl -s $BACKEND_URL/api/admin/employees | head -c 100
echo ""
echo ""

# Test 2: Worker Registration
echo "Test 2: Worker Registration"
echo "-------------------------------------"
REGISTER_RESPONSE=$(curl -s -X POST $BACKEND_URL/api/employees/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Worker",
    "email": "testworker@example.com",
    "password": "test123456",
    "phone": "9876543210",
    "profession": "Mason",
    "experience": 5,
    "dailyRate": 800
  }')

echo "$REGISTER_RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$REGISTER_RESPONSE"
echo ""

# Test 3: Worker Login
echo "Test 3: Worker Login"
echo "-------------------------------------"
LOGIN_RESPONSE=$(curl -s -X POST $BACKEND_URL/api/employees/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testworker@example.com",
    "password": "test123456"
  }')

echo "$LOGIN_RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$LOGIN_RESPONSE"

# Extract token
WORKER_TOKEN=$(echo "$LOGIN_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin)['token'])" 2>/dev/null)
echo ""
echo "Worker Token: ${WORKER_TOKEN:0:50}..."
echo ""

# Test 4: Get All Employees (Admin)
echo "Test 4: Get All Employees"
echo "-------------------------------------"
EMPLOYEES_RESPONSE=$(curl -s $BACKEND_URL/api/admin/employees)
echo "$EMPLOYEES_RESPONSE" | python3 -m json.tool 2>/dev/null | head -30
echo ""

# Test 5: Mark Attendance
echo "Test 5: Mark Attendance"
echo "-------------------------------------"
# Get first worker ID
FIRST_WORKER_ID=$(echo "$EMPLOYEES_RESPONSE" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data[0]['id'])" 2>/dev/null)

if [ ! -z "$FIRST_WORKER_ID" ]; then
  ATTENDANCE_RESPONSE=$(curl -s -X POST $BACKEND_URL/api/admin/attendance \
    -H "Content-Type: application/json" \
    -d "{
      \"workerId\": \"$FIRST_WORKER_ID\",
      \"date\": \"$(date -u +%Y-%m-%dT%H:%M:%S.000Z)\",
      \"status\": \"Present\"
    }")
  
  echo "$ATTENDANCE_RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$ATTENDANCE_RESPONSE"
else
  echo "No workers found to mark attendance"
fi
echo ""

# Test 6: Get Attendance
echo "Test 6: Get Today's Attendance"
echo "-------------------------------------"
curl -s $BACKEND_URL/api/admin/attendance | python3 -m json.tool 2>/dev/null | head -30
echo ""

# Test 7: Dashboard Stats
echo "Test 7: Dashboard Stats"
echo "-------------------------------------"
curl -s $BACKEND_URL/api/admin/dashboard/stats | python3 -m json.tool 2>/dev/null
echo ""

echo "====================================="
echo "  All Tests Completed!"
echo "====================================="
