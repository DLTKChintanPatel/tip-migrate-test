#!/bin/bash

# Script to run tests for subscription management components
# Usage: ./run-tests.sh

echo "Running type checking for subscription management components..."

# Navigate to the project root
cd ../../../../..

# Run type checking for the files
echo "TypeScript validation:"
npx tsc --skipLibCheck --noEmit src/sm_client/app/utils/subscription-management/subsink.ts
npx tsc --skipLibCheck --noEmit src/sm_client/app/utils/subscription-management/resource-aware.interface.ts
npx tsc --skipLibCheck --noEmit src/sm_client/app/utils/subscription-management/baseResourceComponent.ts
npx tsc --skipLibCheck --noEmit src/sm_client/app/utils/subscription-management/subsink.spec.ts

echo ""
echo "Type checking completed. This file will be updated to run"
echo "proper unit tests once the testing infrastructure is set up."