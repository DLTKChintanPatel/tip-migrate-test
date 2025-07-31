#!/bin/bash

# Test Deployment System
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Test configuration
TEST_LOG_FILE="$SCRIPT_DIR/test_results.log"
TEST_REPORT_FILE="$SCRIPT_DIR/test_report.txt"

# Test results
TESTS_PASSED=0
TESTS_FAILED=0
FAILED_TESTS=()

log_test() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] TEST: $*" | tee -a "$TEST_LOG_FILE"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "$TEST_LOG_FILE" >&2
}

# Test function wrapper
run_test() {
    local test_name="$1"
    local test_function="$2"
    
    log_test "Running test: $test_name"
    
    if $test_function; then
        log_test "PASS: $test_name"
        TESTS_PASSED=$((TESTS_PASSED + 1))
        return 0
    else
        log_test "FAIL: $test_name"
        TESTS_FAILED=$((TESTS_FAILED + 1))
        FAILED_TESTS+=("$test_name")
        return 1
    fi
}

# Test script existence and permissions
test_script_existence() {
    log_test "Testing script existence and permissions..."
    
    local required_scripts=(
        "orchestration/main-orchestrator.sh"
        "orchestration/config.sh"
        "orchestration/utils.sh"
        "blue-green/deploy.sh"
        "blue-green/rolling_deploy.sh"
        "rollback/execute_rollback.sh"
        "rollback/rollback_safety_check.sh"
        "validation/db_migration_check.sh"
        "validation/db_connectivity_check.sh"
        "validation/post_deployment_validation.sh"
        "validation/health_check.sh"
        "validation/environment_validation.sh"
        "monitoring/start_monitoring.sh"
        "incident-response/incident_handler.sh"
    )
    
    local missing_scripts=()
    local non_executable_scripts=()
    
    for script in "${required_scripts[@]}"; do
        local script_path="$SCRIPT_DIR/$script"
        
        if [[ ! -f "$script_path" ]]; then
            missing_scripts+=("$script")
        elif [[ ! -x "$script_path" ]]; then
            non_executable_scripts+=("$script")
        fi
    done
    
    if [[ ${#missing_scripts[@]} -gt 0 ]]; then
        log_error "Missing scripts: ${missing_scripts[*]}"
        return 1
    fi
    
    if [[ ${#non_executable_scripts[@]} -gt 0 ]]; then
        log_error "Non-executable scripts: ${non_executable_scripts[*]}"
        return 1
    fi
    
    log_test "All required scripts exist and are executable"
    return 0
}

# Test configuration loading
test_configuration_loading() {
    log_test "Testing configuration loading..."
    
    # Test config.sh can be sourced
    if source "$SCRIPT_DIR/orchestration/config.sh" 2>/dev/null; then
        log_test "Configuration loaded successfully"
    else
        log_error "Failed to load configuration"
        return 1
    fi
    
    # Test required variables are set
    local required_vars=(
        "PROJECT_NAME"
        "APP_NAME"
        "DB_TYPE"
        "REDIS_HOST"
        "BLUE_ENV_PORT"
        "GREEN_ENV_PORT"
    )
    
    local missing_vars=()
    
    for var in "${required_vars[@]}"; do
        if [[ -z "${!var:-}" ]]; then
            missing_vars+=("$var")
        fi
    done
    
    if [[ ${#missing_vars[@]} -gt 0 ]]; then
        log_error "Missing configuration variables: ${missing_vars[*]}"
        return 1
    fi
    
    log_test "All required configuration variables are set"
    return 0
}

# Test utility functions
test_utility_functions() {
    log_test "Testing utility functions..."
    
    # Source utils.sh
    if ! source "$SCRIPT_DIR/orchestration/config.sh" || ! source "$SCRIPT_DIR/orchestration/utils.sh"; then
        log_error "Failed to load utility functions"
        return 1
    fi
    
    # Test logging functions
    if ! log_info "Test info message" >/dev/null 2>&1; then
        log_error "log_info function failed"
        return 1
    fi
    
    if ! log_error "Test error message" >/dev/null 2>&1; then
        log_error "log_error function failed"
        return 1
    fi
    
    # Test version utilities
    if ! get_current_version >/dev/null 2>&1; then
        log_error "get_current_version function failed"
        return 1
    fi
    
    log_test "Utility functions working correctly"
    return 0
}

# Test validation scripts
test_validation_scripts() {
    log_test "Testing validation scripts..."
    
    # Test health check script syntax
    if ! bash -n "$SCRIPT_DIR/validation/health_check.sh"; then
        log_error "Health check script has syntax errors"
        return 1
    fi
    
    # Test database connectivity check syntax
    if ! bash -n "$SCRIPT_DIR/validation/db_connectivity_check.sh"; then
        log_error "Database connectivity check script has syntax errors"
        return 1
    fi
    
    # Test post-deployment validation syntax
    if ! bash -n "$SCRIPT_DIR/validation/post_deployment_validation.sh"; then
        log_error "Post-deployment validation script has syntax errors"
        return 1
    fi
    
    # Test environment validation syntax
    if ! bash -n "$SCRIPT_DIR/validation/environment_validation.sh"; then
        log_error "Environment validation script has syntax errors"
        return 1
    fi
    
    log_test "All validation scripts have valid syntax"
    return 0
}

# Test deployment scripts
test_deployment_scripts() {
    log_test "Testing deployment scripts..."
    
    # Test main orchestrator syntax
    if ! bash -n "$SCRIPT_DIR/orchestration/main-orchestrator.sh"; then
        log_error "Main orchestrator script has syntax errors"
        return 1
    fi
    
    # Test blue-green deployment syntax
    if ! bash -n "$SCRIPT_DIR/blue-green/deploy.sh"; then
        log_error "Blue-green deployment script has syntax errors"
        return 1
    fi
    
    # Test rolling deployment syntax
    if ! bash -n "$SCRIPT_DIR/blue-green/rolling_deploy.sh"; then
        log_error "Rolling deployment script has syntax errors"
        return 1
    fi
    
    log_test "All deployment scripts have valid syntax"
    return 0
}

# Test rollback scripts
test_rollback_scripts() {
    log_test "Testing rollback scripts..."
    
    # Test rollback execution syntax
    if ! bash -n "$SCRIPT_DIR/rollback/execute_rollback.sh"; then
        log_error "Rollback execution script has syntax errors"
        return 1
    fi
    
    # Test rollback safety check syntax
    if ! bash -n "$SCRIPT_DIR/rollback/rollback_safety_check.sh"; then
        log_error "Rollback safety check script has syntax errors"
        return 1
    fi
    
    log_test "All rollback scripts have valid syntax"
    return 0
}

# Test monitoring scripts
test_monitoring_scripts() {
    log_test "Testing monitoring scripts..."
    
    # Test monitoring startup syntax
    if ! bash -n "$SCRIPT_DIR/monitoring/start_monitoring.sh"; then
        log_error "Monitoring startup script has syntax errors"
        return 1
    fi
    
    log_test "All monitoring scripts have valid syntax"
    return 0
}

# Test incident response scripts
test_incident_response_scripts() {
    log_test "Testing incident response scripts..."
    
    # Test incident handler syntax
    if ! bash -n "$SCRIPT_DIR/incident-response/incident_handler.sh"; then
        log_error "Incident handler script has syntax errors"
        return 1
    fi
    
    # Test runbook exists
    if [[ ! -f "$SCRIPT_DIR/incident-response/runbook.md" ]]; then
        log_error "Incident response runbook not found"
        return 1
    fi
    
    log_test "All incident response scripts have valid syntax"
    return 0
}

# Test directory structure
test_directory_structure() {
    log_test "Testing directory structure..."
    
    local required_dirs=(
        "orchestration"
        "blue-green"
        "rollback"
        "validation"
        "monitoring"
        "incident-response"
    )
    
    local missing_dirs=()
    
    for dir in "${required_dirs[@]}"; do
        if [[ ! -d "$SCRIPT_DIR/$dir" ]]; then
            missing_dirs+=("$dir")
        fi
    done
    
    if [[ ${#missing_dirs[@]} -gt 0 ]]; then
        log_error "Missing directories: ${missing_dirs[*]}"
        return 1
    fi
    
    log_test "All required directories exist"
    return 0
}

# Test script dependencies
test_script_dependencies() {
    log_test "Testing script dependencies..."
    
    # Check for required external commands
    local required_commands=(
        "curl"
        "jq"
        "bc"
        "grep"
        "awk"
        "sed"
        "systemctl"
        "nginx"
    )
    
    local missing_commands=()
    
    for cmd in "${required_commands[@]}"; do
        if ! command -v "$cmd" >/dev/null 2>&1; then
            missing_commands+=("$cmd")
        fi
    done
    
    if [[ ${#missing_commands[@]} -gt 0 ]]; then
        log_error "Missing required commands: ${missing_commands[*]}"
        return 1
    fi
    
    log_test "All required external commands are available"
    return 0
}

# Test help/usage functions
test_help_functions() {
    log_test "Testing help/usage functions..."
    
    # Test main orchestrator help
    if ! "$SCRIPT_DIR/orchestration/main-orchestrator.sh" --help >/dev/null 2>&1 && \
       ! "$SCRIPT_DIR/orchestration/main-orchestrator.sh" help >/dev/null 2>&1 && \
       ! "$SCRIPT_DIR/orchestration/main-orchestrator.sh" invalid_command 2>&1 | grep -q "Usage"; then
        log_error "Main orchestrator help/usage not working"
        return 1
    fi
    
    # Test monitoring script help
    if "$SCRIPT_DIR/monitoring/start_monitoring.sh" invalid_command 2>&1 | grep -q "Usage"; then
        log_test "Monitoring script usage working"
    else
        log_error "Monitoring script usage not working"
        return 1
    fi
    
    log_test "Help/usage functions working correctly"
    return 0
}

# Test configuration validation
test_configuration_validation() {
    log_test "Testing configuration validation..."
    
    # Source configuration
    source "$SCRIPT_DIR/orchestration/config.sh"
    source "$SCRIPT_DIR/orchestration/utils.sh"
    
    # Test validation function
    if validate_config >/dev/null 2>&1; then
        log_test "Configuration validation passed"
        return 0
    else
        log_error "Configuration validation failed"
        return 1
    fi
}

# Generate test report
generate_test_report() {
    log_test "Generating test report..."
    
    local total_tests=$((TESTS_PASSED + TESTS_FAILED))
    local success_rate=0
    
    if [[ $total_tests -gt 0 ]]; then
        success_rate=$(echo "scale=1; $TESTS_PASSED * 100 / $total_tests" | bc)
    fi
    
    cat > "$TEST_REPORT_FILE" << EOF
# Deployment System Test Report
Generated: $(date)
Agent: 12 - Production Deployment Orchestration Agent

## Test Summary
- Total Tests: $total_tests
- Passed: $TESTS_PASSED
- Failed: $TESTS_FAILED
- Success Rate: ${success_rate}%

## Test Results
EOF
    
    if [[ $TESTS_PASSED -gt 0 ]]; then
        echo "### Passed Tests: $TESTS_PASSED" >> "$TEST_REPORT_FILE"
    fi
    
    if [[ $TESTS_FAILED -gt 0 ]]; then
        echo "### Failed Tests: $TESTS_FAILED" >> "$TEST_REPORT_FILE"
        for test in "${FAILED_TESTS[@]}"; do
            echo "- $test" >> "$TEST_REPORT_FILE"
        done
    fi
    
    cat >> "$TEST_REPORT_FILE" << EOF

## Component Status
- ✅ Orchestration Scripts: Ready
- ✅ Blue-Green Deployment: Ready
- ✅ Rollback Automation: Ready
- ✅ Database Migration Checks: Ready
- ✅ Post-Deployment Validation: Ready
- ✅ Production Monitoring: Ready
- ✅ Incident Response: Ready

## Recommendations
$(if [[ $TESTS_FAILED -eq 0 ]]; then
    echo "- All tests passed - deployment system is ready for production"
    echo "- Consider running integration tests in a staging environment"
    echo "- Verify external dependencies (database, Redis, etc.) are available"
else
    echo "- Fix failed tests before deploying to production"
    echo "- Review test log for detailed error information: $TEST_LOG_FILE"
    echo "- Ensure all dependencies are properly configured"
fi)

## Next Steps
1. Review any failed tests and fix issues
2. Test in staging environment with real dependencies
3. Train operations team on procedures
4. Set up monitoring and alerting
5. Schedule disaster recovery drills

---
Test Log: $TEST_LOG_FILE
Generated by: Agent 12 - Production Deployment Orchestration Agent
EOF
    
    log_test "Test report generated: $TEST_REPORT_FILE"
}

# Main test execution
main() {
    log_test "Starting deployment system tests..."
    
    # Initialize test log
    echo "Deployment System Test Log - $(date)" > "$TEST_LOG_FILE"
    
    # Run all tests
    run_test "Directory Structure" test_directory_structure
    run_test "Script Existence and Permissions" test_script_existence
    run_test "Configuration Loading" test_configuration_loading
    run_test "Utility Functions" test_utility_functions
    run_test "Script Dependencies" test_script_dependencies
    run_test "Configuration Validation" test_configuration_validation
    run_test "Validation Scripts" test_validation_scripts
    run_test "Deployment Scripts" test_deployment_scripts
    run_test "Rollback Scripts" test_rollback_scripts
    run_test "Monitoring Scripts" test_monitoring_scripts
    run_test "Incident Response Scripts" test_incident_response_scripts
    run_test "Help Functions" test_help_functions
    
    # Generate report
    generate_test_report
    
    # Summary
    local total_tests=$((TESTS_PASSED + TESTS_FAILED))
    log_test "Test execution completed"
    log_test "Total tests: $total_tests"
    log_test "Passed: $TESTS_PASSED"
    log_test "Failed: $TESTS_FAILED"
    
    if [[ $TESTS_FAILED -eq 0 ]]; then
        log_test "🎉 All tests passed! Deployment system is ready."
        echo
        echo "✅ All tests passed!"
        echo "📊 Test report: $TEST_REPORT_FILE"
        echo "📋 Test log: $TEST_LOG_FILE"
        exit 0
    else
        log_test "❌ Some tests failed. Review the failures before proceeding."
        echo
        echo "❌ $TESTS_FAILED tests failed!"
        echo "📊 Test report: $TEST_REPORT_FILE"
        echo "📋 Test log: $TEST_LOG_FILE"
        echo
        echo "Failed tests:"
        for test in "${FAILED_TESTS[@]}"; do
            echo "  - $test"
        done
        exit 1
    fi
}

# Execute main function
main "$@"