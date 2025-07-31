#!/bin/bash

# Integration Testing Framework Execution Script
# Provides commands to run different types of integration tests

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test configuration
TEST_RESULTS_DIR="target/test-results"
REPORTS_DIR="reports"

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Java version
    if ! command -v java &> /dev/null; then
        print_error "Java is not installed or not in PATH"
        exit 1
    fi
    
    JAVA_VERSION=$(java -version 2>&1 | grep -oP 'version "([0-9]+)' | grep -oP '[0-9]+' | head -1)
    if [ "$JAVA_VERSION" -lt 17 ]; then
        print_error "Java 17 or higher is required. Current version: $JAVA_VERSION"
        exit 1
    fi
    print_success "Java version: $JAVA_VERSION"
    
    # Check Maven
    if ! command -v mvn &> /dev/null; then
        print_error "Maven is not installed or not in PATH"
        exit 1
    fi
    print_success "Maven is available"
    
    # Check Redis (optional - will use embedded if not available)
    if command -v redis-server &> /dev/null; then
        print_success "Redis is available"
    else
        print_warning "Redis not found - will use embedded Redis for testing"
    fi
}

# Function to setup test environment
setup_test_environment() {
    print_status "Setting up test environment..."
    
    # Create directories
    mkdir -p "$TEST_RESULTS_DIR"
    mkdir -p "$REPORTS_DIR"
    
    # Start embedded services if needed
    if [ "$USE_EMBEDDED_SERVICES" = "true" ]; then
        print_status "Using embedded services for testing"
    fi
    
    print_success "Test environment setup complete"
}

# Function to run all integration tests
run_all_tests() {
    print_status "Running all integration tests..."
    
    mvn clean test-compile failsafe:integration-test failsafe:verify \
        -Dtest.integration=true \
        -Dmaven.test.failure.ignore=false
    
    if [ $? -eq 0 ]; then
        print_success "All integration tests passed"
    else
        print_error "Some integration tests failed"
        return 1
    fi
}

# Function to run concurrent user simulation tests
run_concurrent_tests() {
    print_status "Running concurrent user simulation tests..."
    
    mvn test-compile failsafe:integration-test failsafe:verify \
        -Dtest="**/concurrent/*Test" \
        -Dtest.concurrent=true \
        -Dtest.concurrent.users=${CONCURRENT_USERS:-25} \
        -Dtest.duration.minutes=${TEST_DURATION:-5}
    
    if [ $? -eq 0 ]; then
        print_success "Concurrent user tests passed"
    else
        print_error "Concurrent user tests failed"
        return 1
    fi
}

# Function to run load tests
run_load_tests() {
    print_status "Running load testing suite..."
    
    mvn test-compile failsafe:integration-test failsafe:verify \
        -Pload-tests \
        -Dtest.load=true \
        -Dtest.concurrent.users=${LOAD_TEST_USERS:-50} \
        -Dtest.duration.minutes=${LOAD_TEST_DURATION:-10} \
        -Dtest.target.rps=${TARGET_RPS:-100}
    
    if [ $? -eq 0 ]; then
        print_success "Load tests passed"
    else
        print_error "Load tests failed"
        return 1
    fi
}

# Function to run data integrity tests
run_integrity_tests() {
    print_status "Running data integrity validation tests..."
    
    mvn test-compile failsafe:integration-test failsafe:verify \
        -Dtest="**/integrity/*Test" \
        -Dtest.integrity=true \
        -Dtest.validation.strict=true
    
    if [ $? -eq 0 ]; then
        print_success "Data integrity tests passed"
    else
        print_error "Data integrity tests failed"
        return 1
    fi
}

# Function to run regression tests
run_regression_tests() {
    print_status "Running regression test suite..."
    
    mvn test-compile failsafe:integration-test failsafe:verify \
        -Pregression-tests \
        -Dtest.regression=true \
        -Dtest.original.scenario=true
    
    if [ $? -eq 0 ]; then
        print_success "Regression tests passed"
    else
        print_error "Regression tests failed"
        return 1
    fi
}

# Function to generate test reports
generate_reports() {
    print_status "Generating test reports..."
    
    # JaCoCo coverage report
    mvn jacoco:report
    
    # Copy reports to reports directory
    if [ -d "target/site/jacoco" ]; then
        cp -r target/site/jacoco "$REPORTS_DIR/coverage"
        print_success "Coverage report generated: $REPORTS_DIR/coverage/index.html"
    fi
    
    # Surefire and Failsafe reports
    if [ -d "target/surefire-reports" ]; then
        cp -r target/surefire-reports "$REPORTS_DIR/"
        print_success "Unit test reports copied to $REPORTS_DIR/surefire-reports"
    fi
    
    if [ -d "target/failsafe-reports" ]; then
        cp -r target/failsafe-reports "$REPORTS_DIR/"
        print_success "Integration test reports copied to $REPORTS_DIR/failsafe-reports"
    fi
}

# Function to cleanup test environment
cleanup_test_environment() {
    print_status "Cleaning up test environment..."
    
    # Stop any embedded services
    # Kill any remaining test processes
    pkill -f "integration-test" 2>/dev/null || true
    
    print_success "Test environment cleanup complete"
}

# Function to show usage
show_usage() {
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  all                 Run all integration tests"
    echo "  concurrent          Run concurrent user simulation tests"
    echo "  load               Run load testing suite"
    echo "  integrity          Run data integrity validation tests"
    echo "  regression         Run regression test suite"
    echo "  reports            Generate test reports only"
    echo "  clean              Clean test environment and artifacts"
    echo "  help               Show this help message"
    echo ""
    echo "Options:"
    echo "  --concurrent-users N     Number of concurrent users (default: 25)"
    echo "  --load-users N          Number of users for load testing (default: 50)"
    echo "  --duration N            Test duration in minutes (default: 5)"
    echo "  --target-rps N          Target requests per second (default: 100)"
    echo "  --embedded-services     Use embedded services instead of external"
    echo "  --strict-validation     Enable strict validation mode"
    echo ""
    echo "Examples:"
    echo "  $0 all                                    # Run all tests"
    echo "  $0 concurrent --concurrent-users 10      # Run concurrent tests with 10 users"
    echo "  $0 load --load-users 100 --duration 15   # Run load test with 100 users for 15 minutes"
    echo "  $0 regression                             # Run regression tests"
}

# Parse command line arguments
COMMAND=""
CONCURRENT_USERS=""
LOAD_TEST_USERS=""
TEST_DURATION=""
LOAD_TEST_DURATION=""
TARGET_RPS=""
USE_EMBEDDED_SERVICES=""
STRICT_VALIDATION=""

while [[ $# -gt 0 ]]; do
    case $1 in
        all|concurrent|load|integrity|regression|reports|clean|help)
            COMMAND="$1"
            shift
            ;;
        --concurrent-users)
            CONCURRENT_USERS="$2"
            shift 2
            ;;
        --load-users)
            LOAD_TEST_USERS="$2"
            shift 2
            ;;
        --duration)
            TEST_DURATION="$2"
            LOAD_TEST_DURATION="$2"
            shift 2
            ;;
        --target-rps)
            TARGET_RPS="$2"
            shift 2
            ;;
        --embedded-services)
            USE_EMBEDDED_SERVICES="true"
            shift
            ;;
        --strict-validation)
            STRICT_VALIDATION="true"
            shift
            ;;
        *)
            print_error "Unknown option: $1"
            show_usage
            exit 1
            ;;
    esac
done

# Main execution
main() {
    if [ -z "$COMMAND" ]; then
        show_usage
        exit 1
    fi
    
    case $COMMAND in
        help)
            show_usage
            exit 0
            ;;
        clean)
            cleanup_test_environment
            mvn clean
            rm -rf "$REPORTS_DIR"
            print_success "Cleanup complete"
            exit 0
            ;;
        reports)
            generate_reports
            exit 0
            ;;
    esac
    
    # Setup for all other commands
    check_prerequisites
    setup_test_environment
    
    # Trap to ensure cleanup
    trap cleanup_test_environment EXIT
    
    case $COMMAND in
        all)
            run_all_tests
            generate_reports
            ;;
        concurrent)
            run_concurrent_tests
            generate_reports
            ;;
        load)
            run_load_tests
            generate_reports
            ;;
        integrity)
            run_integrity_tests
            generate_reports
            ;;
        regression)
            run_regression_tests
            generate_reports
            ;;
        *)
            print_error "Unknown command: $COMMAND"
            show_usage
            exit 1
            ;;
    esac
    
    if [ $? -eq 0 ]; then
        print_success "Test execution completed successfully"
        echo ""
        echo "Test Reports Available:"
        echo "  Coverage Report: $REPORTS_DIR/coverage/index.html"
        echo "  Test Results: $REPORTS_DIR/surefire-reports/"
        echo "  Integration Results: $REPORTS_DIR/failsafe-reports/"
    else
        print_error "Test execution failed"
        exit 1
    fi
}

# Run main function
main "$@"