#!/bin/bash
# DeskFlow API Testing Script - Run after deployment

# Set your deployed URLs here
BACKEND_URL="${1:-https://deskflow-backend.onrender.com}"
FRONTEND_URL="${2:-https://deskflow.vercel.app}"

echo "🧪 DeskFlow API Testing"
echo "======================="
echo ""
echo "Backend URL: $BACKEND_URL"
echo "Frontend URL: $FRONTEND_URL"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Test counter
TESTS_PASSED=0
TESTS_FAILED=0

# Function to test endpoint
test_endpoint() {
  local method=$1
  local endpoint=$2
  local data=$3
  local expected_code=$4
  local description=$5
  
  echo -e "${YELLOW}Testing: ${description}${NC}"
  echo "  ${method} ${endpoint}"
  
  if [ -z "$data" ]; then
    response=$(curl -s -w "\n%{http_code}" -X ${method} "${BACKEND_URL}${endpoint}")
  else
    response=$(curl -s -w "\n%{http_code}" -X ${method} -H "Content-Type: application/json" -d "${data}" "${BACKEND_URL}${endpoint}")
  fi
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | head -n-1)
  
  if [ "$http_code" = "$expected_code" ]; then
    echo -e "  ${GREEN}✓ Status ${http_code}${NC}"
    TESTS_PASSED=$((TESTS_PASSED + 1))
  else
    echo -e "  ${RED}✗ Expected ${expected_code}, got ${http_code}${NC}"
    TESTS_FAILED=$((TESTS_FAILED + 1))
  fi
  echo ""
}

# Test 1: Health check
test_endpoint "GET" "/health" "" "200" "Health Check"

# Test 2: Get all tickets (empty)
test_endpoint "GET" "/tickets" "" "200" "Get All Tickets"

# Test 3: Create valid ticket
TICKET_DATA='{
  "subject": "Test Ticket - Production",
  "description": "This is a test ticket created during production verification",
  "customerEmail": "production@test.com",
  "priority": "high"
}'
test_endpoint "POST" "/tickets" "$TICKET_DATA" "201" "Create Valid Ticket"

# Test 4: Get tickets again (should have 1)
test_endpoint "GET" "/tickets" "" "200" "Get Tickets After Creation"

# Test 5: Get stats
test_endpoint "GET" "/tickets/stats" "" "200" "Get Statistics"

# Test 6: Create ticket with invalid priority
INVALID_TICKET='{
  "subject": "Invalid Test",
  "description": "Test with invalid priority",
  "customerEmail": "invalid@test.com",
  "priority": "invalid"
}'
test_endpoint "POST" "/tickets" "$INVALID_TICKET" "400" "Invalid Priority (Should Fail)"

# Test 7: Create ticket with invalid email
INVALID_EMAIL='{
  "subject": "Invalid Email",
  "description": "Test with invalid email",
  "customerEmail": "not-an-email",
  "priority": "low"
}'
test_endpoint "POST" "/tickets" "$INVALID_EMAIL" "400" "Invalid Email (Should Fail)"

# Test 8: Create ticket with missing subject
MISSING_SUBJECT='{
  "description": "Missing subject",
  "customerEmail": "test@test.com",
  "priority": "medium"
}'
test_endpoint "POST" "/tickets" "$MISSING_SUBJECT" "400" "Missing Subject (Should Fail)"

# Test 9: Get tickets with filters
test_endpoint "GET" "/tickets?status=open" "" "200" "Filter by Status"
test_endpoint "GET" "/tickets?priority=high" "" "200" "Filter by Priority"

# Summary
echo "===================================="
echo "📊 Test Results"
echo "===================================="
echo -e "${GREEN}Passed: ${TESTS_PASSED}${NC}"
echo -e "${RED}Failed: ${TESTS_FAILED}${NC}"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
  echo -e "${GREEN}✓ All tests passed!${NC}"
  exit 0
else
  echo -e "${RED}✗ Some tests failed${NC}"
  exit 1
fi
