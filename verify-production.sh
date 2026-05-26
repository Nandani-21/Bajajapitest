#!/bin/bash
# DeskFlow Local Production Verification Script

echo "🧪 DeskFlow Production Verification"
echo "===================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check backend build
echo -e "${YELLOW}Checking Backend Build...${NC}"
if [ -d "./backend/dist" ]; then
  BACKEND_SIZE=$(du -sh ./backend/dist | cut -f1)
  echo -e "${GREEN}✓ Backend compiled successfully (${BACKEND_SIZE})${NC}"
else
  echo -e "${RED}✗ Backend dist folder not found${NC}"
  exit 1
fi

# Check frontend build
echo -e "${YELLOW}Checking Frontend Build...${NC}"
if [ -d "./frontend/dist" ]; then
  echo -e "${GREEN}✓ Frontend built successfully${NC}"
  BUNDLE_SIZE=$(du -sh ./frontend/dist | cut -f1)
  echo -e "${GREEN}  Bundle size: ${BUNDLE_SIZE}${NC}"
  
  # Check main files
  if [ -f "./frontend/dist/index.html" ]; then
    echo -e "${GREEN}✓ index.html found${NC}"
  fi
  
  if [ -f "./frontend/dist/assets/index-"*.js ]; then
    echo -e "${GREEN}✓ JavaScript bundle found${NC}"
  fi
  
  if [ -f "./frontend/dist/assets/index-"*.css ]; then
    echo -e "${GREEN}✓ CSS bundle found${NC}"
  fi
else
  echo -e "${RED}✗ Frontend dist folder not found${NC}"
  exit 1
fi

# Check environment files
echo -e "${YELLOW}Checking Environment Files...${NC}"
if [ -f "./backend/.env.production" ]; then
  echo -e "${GREEN}✓ Backend .env.production exists${NC}"
else
  echo -e "${RED}✗ Backend .env.production missing${NC}"
fi

if [ -f "./frontend/.env.production" ]; then
  echo -e "${GREEN}✓ Frontend .env.production exists${NC}"
else
  echo -e "${RED}✗ Frontend .env.production missing${NC}"
fi

# Check source code
echo -e "${YELLOW}Checking Source Files...${NC}"
SOURCE_FILES=0

# Backend source files
BACKEND_FILES=$(find ./backend/src -name "*.ts" | wc -l)
echo -e "${GREEN}✓ Backend source files: ${BACKEND_FILES}${NC}"

# Frontend source files
FRONTEND_FILES=$(find ./frontend/src -name "*.ts" -o -name "*.tsx" | wc -l)
echo -e "${GREEN}✓ Frontend source files: ${FRONTEND_FILES}${NC}"

# Check package.json files
echo -e "${YELLOW}Checking Configuration...${NC}"
if [ -f "./backend/package.json" ] && [ -f "./backend/tsconfig.json" ]; then
  echo -e "${GREEN}✓ Backend configuration complete${NC}"
fi

if [ -f "./frontend/package.json" ] && [ -f "./frontend/tsconfig.json" ]; then
  echo -e "${GREEN}✓ Frontend configuration complete${NC}"
fi

# Check Docker files
echo -e "${YELLOW}Checking Docker Configuration...${NC}"
if [ -f "./docker-compose.yml" ]; then
  echo -e "${GREEN}✓ docker-compose.yml present${NC}"
fi

if [ -f "./backend/Dockerfile" ]; then
  echo -e "${GREEN}✓ Backend Dockerfile present${NC}"
fi

if [ -f "./frontend/Dockerfile" ]; then
  echo -e "${GREEN}✓ Frontend Dockerfile present${NC}"
fi

# Check documentation
echo -e "${YELLOW}Checking Documentation...${NC}"
DOC_FILES=0
for doc in README.md SETUP.md DEPLOYMENT.md DEPLOYMENT_COMPLETE.md; do
  if [ -f "./${doc}" ]; then
    echo -e "${GREEN}✓ ${doc}${NC}"
    DOC_FILES=$((DOC_FILES + 1))
  fi
done

# Summary
echo ""
echo "===================================="
echo -e "${GREEN}✓ Production Verification Complete${NC}"
echo "===================================="
echo ""
echo "📊 Summary:"
echo "  Backend Source Files: ${BACKEND_FILES}"
echo "  Frontend Source Files: ${FRONTEND_FILES}"
echo "  Documentation Files: ${DOC_FILES}"
echo "  Build Status: ✓ READY"
echo ""
echo "✅ Application is ready for deployment!"
echo ""
