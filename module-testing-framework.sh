#!/bin/bash

# Module Testing Framework for Angular Migration
# Comprehensive testing after each module migration

MODULE_NAME=$1
if [ -z "$MODULE_NAME" ]; then
    echo "Usage: $0 <module_name>"
    echo "Example: $0 nonconformance"
    exit 1
fi

echo "🧪 Starting comprehensive testing for $MODULE_NAME module..."
TEST_RESULTS_DIR="./test-results/$MODULE_NAME"
mkdir -p "$TEST_RESULTS_DIR"

# Test 1: Build Validation
echo "📦 Running build validation tests..."
echo "=== Build Tests ===" > "$TEST_RESULTS_DIR/build-test.log"

# Development build
echo "Testing development build..." >> "$TEST_RESULTS_DIR/build-test.log"
if ng build --configuration development > "$TEST_RESULTS_DIR/dev-build.log" 2>&1; then
    echo "✅ Development build: PASSED" >> "$TEST_RESULTS_DIR/build-test.log"
    DEV_BUILD_STATUS="PASSED"
else
    echo "❌ Development build: FAILED" >> "$TEST_RESULTS_DIR/build-test.log"
    DEV_BUILD_STATUS="FAILED"
fi

# Production build
echo "Testing production build..." >> "$TEST_RESULTS_DIR/build-test.log"
if ng build --configuration production > "$TEST_RESULTS_DIR/prod-build.log" 2>&1; then
    echo "✅ Production build: PASSED" >> "$TEST_RESULTS_DIR/build-test.log"
    PROD_BUILD_STATUS="PASSED"
else
    echo "❌ Production build: FAILED" >> "$TEST_RESULTS_DIR/build-test.log"
    PROD_BUILD_STATUS="FAILED"
fi

# TypeScript compilation check
echo "Testing TypeScript compilation..." >> "$TEST_RESULTS_DIR/build-test.log"
if npx tsc --noEmit --skipLibCheck > "$TEST_RESULTS_DIR/ts-check.log" 2>&1; then
    echo "✅ TypeScript check: PASSED" >> "$TEST_RESULTS_DIR/build-test.log"
    TS_CHECK_STATUS="PASSED"
else
    echo "❌ TypeScript check: FAILED" >> "$TEST_RESULTS_DIR/build-test.log"
    TS_CHECK_STATUS="FAILED"
fi

# Test 2: Component-Level Testing
echo "🧩 Running component-level tests..."
echo "=== Component Tests ===" > "$TEST_RESULTS_DIR/component-test.log"

# Find and run tests for the specific module
MODULE_TESTS=$(find ./code/client/src -path "*/$MODULE_NAME/*" -name "*.spec.ts" 2>/dev/null)
if [ -n "$MODULE_TESTS" ]; then
    echo "Found tests for $MODULE_NAME module:" >> "$TEST_RESULTS_DIR/component-test.log"
    echo "$MODULE_TESTS" >> "$TEST_RESULTS_DIR/component-test.log"
    
    # Run Angular tests for this module
    if ng test --watch=false --browsers=ChromeHeadless --include="**/$MODULE_NAME/**/*.spec.ts" > "$TEST_RESULTS_DIR/unit-tests.log" 2>&1; then
        echo "✅ Unit tests: PASSED" >> "$TEST_RESULTS_DIR/component-test.log"
        UNIT_TEST_STATUS="PASSED"
    else
        echo "❌ Unit tests: FAILED" >> "$TEST_RESULTS_DIR/component-test.log"
        UNIT_TEST_STATUS="FAILED"
    fi
else
    echo "⚠️  No unit tests found for $MODULE_NAME module" >> "$TEST_RESULTS_DIR/component-test.log"
    UNIT_TEST_STATUS="NO_TESTS"
fi

# Test 3: Linting and Code Quality
echo "🔍 Running code quality checks..."
echo "=== Code Quality Tests ===" > "$TEST_RESULTS_DIR/quality-test.log"

# ESLint check for module files
MODULE_TS_FILES=$(find ./code/client/src -path "*/$MODULE_NAME/*" -name "*.ts" 2>/dev/null)
if [ -n "$MODULE_TS_FILES" ]; then
    if npx eslint $MODULE_TS_FILES --ext .ts > "$TEST_RESULTS_DIR/eslint.log" 2>&1; then
        echo "✅ ESLint: PASSED" >> "$TEST_RESULTS_DIR/quality-test.log"
        ESLINT_STATUS="PASSED"
    else
        echo "❌ ESLint: ISSUES FOUND" >> "$TEST_RESULTS_DIR/quality-test.log"
        ESLINT_STATUS="ISSUES"
    fi
else
    echo "⚠️  No TypeScript files found for $MODULE_NAME module" >> "$TEST_RESULTS_DIR/quality-test.log"
    ESLINT_STATUS="NO_FILES"
fi

# Test 4: Migration Verification
echo "🔄 Verifying migration completeness..."
echo "=== Migration Verification ===" > "$TEST_RESULTS_DIR/migration-test.log"

# Check for remaining structural directives
REMAINING_DIRECTIVES=$(find ./code/client/src -path "*/$MODULE_NAME/*" -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; 2>/dev/null | wc -l)
echo "Remaining structural directives in $MODULE_NAME: $REMAINING_DIRECTIVES" >> "$TEST_RESULTS_DIR/migration-test.log"

if [ "$REMAINING_DIRECTIVES" -eq 0 ]; then
    echo "✅ Migration complete: NO REMAINING DIRECTIVES" >> "$TEST_RESULTS_DIR/migration-test.log"
    MIGRATION_STATUS="COMPLETE"
else
    echo "❌ Migration incomplete: $REMAINING_DIRECTIVES files still have structural directives" >> "$TEST_RESULTS_DIR/migration-test.log"
    find ./code/client/src -path "*/$MODULE_NAME/*" -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; >> "$TEST_RESULTS_DIR/migration-test.log"
    MIGRATION_STATUS="INCOMPLETE"
fi

# Test 5: Application Startup Test
echo "🚀 Testing application startup..."
echo "=== Startup Test ===" > "$TEST_RESULTS_DIR/startup-test.log"

# Start the application and test if it loads
echo "Starting application for startup test..." >> "$TEST_RESULTS_DIR/startup-test.log"
npm run start > "$TEST_RESULTS_DIR/startup.log" 2>&1 &
SERVER_PID=$!
sleep 15

# Test if application responds
if curl -f http://localhost:4200 > /dev/null 2>&1; then
    echo "✅ Application startup: PASSED" >> "$TEST_RESULTS_DIR/startup-test.log"
    STARTUP_STATUS="PASSED"
else
    echo "❌ Application startup: FAILED" >> "$TEST_RESULTS_DIR/startup-test.log"
    STARTUP_STATUS="FAILED"
fi

# Clean up
kill $SERVER_PID > /dev/null 2>&1

# Test 6: Module-Specific Functional Tests
echo "⚙️  Running module-specific functional tests..."
echo "=== Functional Tests ===" > "$TEST_RESULTS_DIR/functional-test.log"

case $MODULE_NAME in
    "nonconformance")
        echo "Testing NC module specific functionality..." >> "$TEST_RESULTS_DIR/functional-test.log"
        # NC-specific tests would go here
        FUNCTIONAL_STATUS="MANUAL_REQUIRED"
        ;;
    "correctiveAction")
        echo "Testing CA module specific functionality..." >> "$TEST_RESULTS_DIR/functional-test.log"
        # CA-specific tests would go here
        FUNCTIONAL_STATUS="MANUAL_REQUIRED"
        ;;
    "documentManagement")
        echo "Testing DM module specific functionality..." >> "$TEST_RESULTS_DIR/functional-test.log"
        # DM-specific tests would go here
        FUNCTIONAL_STATUS="MANUAL_REQUIRED"
        ;;
    *)
        echo "Generic functional testing for $MODULE_NAME..." >> "$TEST_RESULTS_DIR/functional-test.log"
        FUNCTIONAL_STATUS="MANUAL_REQUIRED"
        ;;
esac

# Generate comprehensive test report
echo "📊 Generating test report..."
cat > "$TEST_RESULTS_DIR/TEST_REPORT.md" << EOF
# $MODULE_NAME Module Test Report

Generated: $(date)

## Test Summary
| Test Category | Status |
|---------------|--------|
| Development Build | $DEV_BUILD_STATUS |
| Production Build | $PROD_BUILD_STATUS |
| TypeScript Check | $TS_CHECK_STATUS |
| Unit Tests | $UNIT_TEST_STATUS |
| Code Quality (ESLint) | $ESLINT_STATUS |
| Migration Completeness | $MIGRATION_STATUS |
| Application Startup | $STARTUP_STATUS |
| Functional Tests | $FUNCTIONAL_STATUS |

## Detailed Results

### Build Tests
- Development Build: $DEV_BUILD_STATUS
- Production Build: $PROD_BUILD_STATUS  
- TypeScript Compilation: $TS_CHECK_STATUS

### Migration Verification
- Remaining structural directives: $REMAINING_DIRECTIVES
- Migration Status: $MIGRATION_STATUS

### Code Quality
- ESLint Status: $ESLINT_STATUS
- Unit Test Status: $UNIT_TEST_STATUS

### Application Testing
- Startup Test: $STARTUP_STATUS

## Files Generated
- build-test.log - Build test results
- component-test.log - Component test results  
- quality-test.log - Code quality results
- migration-test.log - Migration verification
- startup-test.log - Application startup test
- functional-test.log - Module-specific tests

## Next Steps
EOF

# Add next steps based on test results
if [ "$DEV_BUILD_STATUS" != "PASSED" ] || [ "$PROD_BUILD_STATUS" != "PASSED" ]; then
    echo "- ❌ **CRITICAL**: Fix build issues before proceeding" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
elif [ "$MIGRATION_STATUS" != "COMPLETE" ]; then
    echo "- ⚠️  **REQUIRED**: Complete migration of remaining $REMAINING_DIRECTIVES files" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
elif [ "$STARTUP_STATUS" != "PASSED" ]; then
    echo "- ⚠️  **REQUIRED**: Fix application startup issues" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
else
    echo "- ✅ **SUCCESS**: Module ready for integration" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
fi

echo "- 📋 Review detailed logs in test-results/$MODULE_NAME/" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
echo "- 🧪 Conduct manual functional testing" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"
echo "- 📝 Update module migration documentation" >> "$TEST_RESULTS_DIR/TEST_REPORT.md"

echo ""
echo "🎉 Testing complete for $MODULE_NAME module!"
echo "📊 Test report generated: $TEST_RESULTS_DIR/TEST_REPORT.md"
echo ""
echo "Quick Summary:"
echo "- Build Status: Dev=$DEV_BUILD_STATUS, Prod=$PROD_BUILD_STATUS"
echo "- Migration: $MIGRATION_STATUS ($REMAINING_DIRECTIVES remaining directives)"
echo "- Startup: $STARTUP_STATUS"
echo ""

# Return appropriate exit code
if [ "$DEV_BUILD_STATUS" = "PASSED" ] && [ "$PROD_BUILD_STATUS" = "PASSED" ] && [ "$MIGRATION_STATUS" = "COMPLETE" ] && [ "$STARTUP_STATUS" = "PASSED" ]; then
    echo "✅ All critical tests passed!"
    exit 0
else
    echo "⚠️  Some tests failed or require attention"
    exit 1
fi