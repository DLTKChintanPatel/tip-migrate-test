#!/bin/bash

# Script to run tests for subscription management components
# Usage: ./run-tests.sh

echo "Running tests for subscription management components..."

# Navigate to the project root
cd ../../../../..

# Run the tests using ng test with specific test file
npx ng test --include="**/subscription-management/subsink.spec.ts" --watch=false

echo "Tests completed."