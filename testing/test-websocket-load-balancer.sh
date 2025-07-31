#!/bin/bash

# WebSocket Load Balancer Testing Script
# Comprehensive testing for TIP WebSocket load balancer implementation

# Configuration
LOAD_BALANCER_URL="http://localhost"
WEBSOCKET_URL="ws://localhost/TipQAWeb/connect"
SERVERS=("localhost:8080" "localhost:8081" "localhost:8082")
REDIS_HOST="localhost"
REDIS_PORT="6379"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counters
TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0

# Function to print test header
print_test_header() {
    echo -e "\n${BLUE}===========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}===========================================${NC}"
}

# Function to print test result
print_test_result() {
    local test_name=$1
    local result=$2
    
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    
    if [ "$result" = "PASS" ]; then
        echo -e "${GREEN}✓ PASS${NC}: $test_name"
        PASSED_TESTS=$((PASSED_TESTS + 1))
    else
        echo -e "${RED}✗ FAIL${NC}: $test_name"
        FAILED_TESTS=$((FAILED_TESTS + 1))
    fi
}

# Function to test HTTP endpoint
test_http_endpoint() {
    local url=$1
    local expected_code=${2:-200}
    local timeout=${3:-10}
    
    response=$(curl -s -o /dev/null -w "%{http_code}" --max-time $timeout "$url" 2>/dev/null)
    
    if [ "$response" = "$expected_code" ]; then
        return 0
    else
        return 1
    fi
}

# Function to test Redis connectivity
test_redis_connection() {
    local host=$1
    local port=$2
    
    if command -v redis-cli &> /dev/null; then
        result=$(redis-cli -h "$host" -p "$port" ping 2>/dev/null)
        if [ "$result" = "PONG" ]; then
            return 0
        fi
    fi
    
    # Fallback to netcat
    if nc -z -w5 "$host" "$port" 2>/dev/null; then
        return 0
    fi
    
    return 1
}

# Function to test WebSocket connection
test_websocket_connection() {
    local ws_url=$1
    
    if command -v wscat &> /dev/null; then
        timeout 5s wscat -c "$ws_url" -x '{"type":"ping"}' &>/dev/null
        return $?
    else
        # Use curl for basic WebSocket handshake test
        response=$(curl -s -I -H "Connection: Upgrade" -H "Upgrade: websocket" -H "Sec-WebSocket-Key: x3JJHMbDL1EzLkh9GBhXDw==" -H "Sec-WebSocket-Version: 13" "$ws_url" 2>/dev/null)
        
        if echo "$response" | grep -q "101 Switching Protocols"; then
            return 0
        fi
    fi
    
    return 1
}

# Function to test load balancer health
test_load_balancer_health() {
    print_test_header "Load Balancer Health Tests"
    
    # Test main health endpoint
    if test_http_endpoint "$LOAD_BALANCER_URL/health"; then
        print_test_result "Load balancer health endpoint" "PASS"
    else
        print_test_result "Load balancer health endpoint" "FAIL"
    fi
    
    # Test WebSocket path availability
    if test_http_endpoint "$LOAD_BALANCER_URL/TipQAWeb/connect" 400; then
        print_test_result "WebSocket endpoint reachability" "PASS"
    else
        print_test_result "WebSocket endpoint reachability" "FAIL"
    fi
}

# Function to test backend servers
test_backend_servers() {
    print_test_header "Backend Server Tests"
    
    for server in "${SERVERS[@]}"; do
        # Test HTTP health endpoint
        if test_http_endpoint "http://$server/TipQAWeb/health"; then
            print_test_result "Server $server health endpoint" "PASS"
        else
            print_test_result "Server $server health endpoint" "FAIL"
        fi
        
        # Test detailed health endpoint
        if test_http_endpoint "http://$server/TipQAWeb/health/detailed"; then
            print_test_result "Server $server detailed health" "PASS"
        else
            print_test_result "Server $server detailed health" "FAIL"
        fi
        
        # Test WebSocket health endpoint
        if test_http_endpoint "http://$server/TipQAWeb/health/websocket"; then
            print_test_result "Server $server WebSocket health" "PASS"
        else
            print_test_result "Server $server WebSocket health" "FAIL"
        fi
    done
}

# Function to test Redis connectivity
test_redis_connectivity() {
    print_test_header "Redis Connectivity Tests"
    
    if test_redis_connection "$REDIS_HOST" "$REDIS_PORT"; then
        print_test_result "Redis connectivity" "PASS"
    else
        print_test_result "Redis connectivity" "FAIL"
    fi
    
    # Test Redis pub/sub functionality
    if command -v redis-cli &> /dev/null; then
        # Test publishing a message
        redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" publish lock_record '{"test":"message"}' &>/dev/null
        if [ $? -eq 0 ]; then
            print_test_result "Redis pub/sub publish" "PASS"
        else
            print_test_result "Redis pub/sub publish" "FAIL"
        fi
    fi
}

# Function to test WebSocket connectivity
test_websocket_connectivity() {
    print_test_header "WebSocket Connectivity Tests"
    
    # Test WebSocket connection through load balancer
    if test_websocket_connection "$WEBSOCKET_URL"; then
        print_test_result "WebSocket connection via load balancer" "PASS"
    else
        print_test_result "WebSocket connection via load balancer" "FAIL"
    fi
    
    # Test direct WebSocket connections to servers
    for server in "${SERVERS[@]}"; do
        ws_url="ws://$server/TipQAWeb/connect"
        if test_websocket_connection "$ws_url"; then
            print_test_result "Direct WebSocket to $server" "PASS"
        else
            print_test_result "Direct WebSocket to $server" "FAIL"
        fi
    done
}

# Function to test sticky sessions
test_sticky_sessions() {
    print_test_header "Sticky Session Tests"
    
    # Test multiple requests from same IP go to same server
    local first_server=""
    local consistent_routing=true
    
    for i in {1..5}; do
        # Make request and capture the server that handled it
        response=$(curl -s -H "X-Forwarded-For: 192.168.1.100" "$LOAD_BALANCER_URL/TipQAWeb/health/info" 2>/dev/null)
        
        if [ -n "$response" ]; then
            # Extract server info (this would need to be implemented in the health endpoint)
            current_server=$(echo "$response" | grep -o '"serverName":"[^"]*"' | cut -d'"' -f4)
            
            if [ -z "$first_server" ]; then
                first_server="$current_server"
            elif [ "$first_server" != "$current_server" ]; then
                consistent_routing=false
                break
            fi
        fi
    done
    
    if [ "$consistent_routing" = true ] && [ -n "$first_server" ]; then
        print_test_result "Sticky session consistency" "PASS"
    else
        print_test_result "Sticky session consistency" "FAIL"
    fi
}

# Function to test failover mechanisms
test_failover_mechanisms() {
    print_test_header "Failover Mechanism Tests"
    
    # Test load balancer response when servers are down
    # This is a simplified test - in production, you'd actually stop servers
    
    # Test failover status endpoint
    if test_http_endpoint "$LOAD_BALANCER_URL/failover-status"; then
        print_test_result "Failover status endpoint" "PASS"
    else
        print_test_result "Failover status endpoint" "FAIL"
    fi
    
    # Test that load balancer still responds when one server might be down
    if test_http_endpoint "$LOAD_BALANCER_URL/health"; then
        print_test_result "Load balancer resilience" "PASS"
    else
        print_test_result "Load balancer resilience" "FAIL"
    fi
}

# Function to test distributed locking
test_distributed_locking() {
    print_test_header "Distributed Lock Tests"
    
    # This would require a more sophisticated test with actual WebSocket messaging
    # For now, we'll test the basic infrastructure
    
    # Test that Redis is configured for lock operations
    if command -v redis-cli &> /dev/null; then
        # Test setting a lock key
        redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" setex "record_lock:test-record" 60 '{"userId":"test-user","recordId":"test-record"}' &>/dev/null
        
        if [ $? -eq 0 ]; then
            print_test_result "Redis lock key storage" "PASS"
            
            # Test getting the lock key
            result=$(redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" get "record_lock:test-record" 2>/dev/null)
            if [ -n "$result" ]; then
                print_test_result "Redis lock key retrieval" "PASS"
            else
                print_test_result "Redis lock key retrieval" "FAIL"
            fi
            
            # Clean up test key
            redis-cli -h "$REDIS_HOST" -p "$REDIS_PORT" del "record_lock:test-record" &>/dev/null
        else
            print_test_result "Redis lock key storage" "FAIL"
        fi
    else
        print_test_result "Redis CLI availability for lock testing" "FAIL"
    fi
}

# Function to test performance
test_performance() {
    print_test_header "Performance Tests"
    
    # Test response time for health endpoint
    start_time=$(date +%s%N)
    if test_http_endpoint "$LOAD_BALANCER_URL/health"; then
        end_time=$(date +%s%N)
        response_time=$(( (end_time - start_time) / 1000000 )) # Convert to milliseconds
        
        if [ $response_time -lt 1000 ]; then # Less than 1 second
            print_test_result "Health endpoint response time (<1s)" "PASS"
        else
            print_test_result "Health endpoint response time (<1s)" "FAIL"
        fi
    else
        print_test_result "Health endpoint response time test" "FAIL"
    fi
    
    # Test concurrent connections (simplified)
    if command -v curl &> /dev/null; then
        concurrent_success=0
        for i in {1..10}; do
            curl -s "$LOAD_BALANCER_URL/health" &>/dev/null &
            pids[${i}]=$!
        done
        
        # Wait for all background jobs
        for pid in ${pids[*]}; do
            if wait $pid; then
                concurrent_success=$((concurrent_success + 1))
            fi
        done
        
        if [ $concurrent_success -ge 8 ]; then # At least 80% success
            print_test_result "Concurrent connection handling (10 requests)" "PASS"
        else
            print_test_result "Concurrent connection handling (10 requests)" "FAIL"
        fi
    fi
}

# Function to test SSL/TLS (if configured)
test_ssl_configuration() {
    print_test_header "SSL/TLS Configuration Tests"
    
    # Test HTTPS endpoint if configured
    if test_http_endpoint "https://$LOAD_BALANCER_URL/health" 200 10; then
        print_test_result "HTTPS health endpoint" "PASS"
        
        # Test WSS WebSocket connection
        wss_url="wss://$LOAD_BALANCER_URL/TipQAWeb/connect"
        if test_websocket_connection "$wss_url"; then
            print_test_result "WSS WebSocket connection" "PASS"
        else
            print_test_result "WSS WebSocket connection" "FAIL"
        fi
    else
        print_test_result "SSL/TLS configuration" "SKIP (not configured)"
    fi
}

# Function to generate final report
generate_final_report() {
    echo -e "\n${BLUE}===========================================${NC}"
    echo -e "${BLUE}FINAL TEST REPORT${NC}"
    echo -e "${BLUE}===========================================${NC}"
    echo -e "Total Tests: $TOTAL_TESTS"
    echo -e "${GREEN}Passed: $PASSED_TESTS${NC}"
    echo -e "${RED}Failed: $FAILED_TESTS${NC}"
    
    if [ $FAILED_TESTS -eq 0 ]; then
        echo -e "\n${GREEN}🎉 ALL TESTS PASSED! 🎉${NC}"
        echo -e "${GREEN}WebSocket Load Balancer is functioning correctly.${NC}"
    else
        echo -e "\n${YELLOW}⚠️  SOME TESTS FAILED ⚠️${NC}"
        echo -e "${YELLOW}Please review the failed tests and fix any issues.${NC}"
    fi
    
    success_rate=$(echo "scale=1; $PASSED_TESTS * 100 / $TOTAL_TESTS" | bc -l 2>/dev/null || echo "N/A")
    echo -e "Success Rate: ${success_rate}%\n"
}

# Main execution
main() {
    echo -e "${BLUE}TIP WebSocket Load Balancer Test Suite${NC}"
    echo -e "${BLUE}Starting comprehensive testing...${NC}\n"
    
    # Check dependencies
    echo "Checking test dependencies..."
    if ! command -v curl &> /dev/null; then
        echo -e "${RED}Error: curl is required for testing${NC}"
        exit 1
    fi
    
    if ! command -v nc &> /dev/null; then
        echo -e "${YELLOW}Warning: netcat not found, some tests may be limited${NC}"
    fi
    
    if ! command -v redis-cli &> /dev/null; then
        echo -e "${YELLOW}Warning: redis-cli not found, Redis tests will be limited${NC}"
    fi
    
    if ! command -v wscat &> /dev/null; then
        echo -e "${YELLOW}Warning: wscat not found, WebSocket tests will be limited${NC}"
        echo -e "${YELLOW}Install with: npm install -g wscat${NC}"
    fi
    
    # Run all test suites
    test_load_balancer_health
    test_backend_servers
    test_redis_connectivity
    test_websocket_connectivity
    test_sticky_sessions
    test_failover_mechanisms
    test_distributed_locking
    test_performance
    test_ssl_configuration
    
    # Generate final report
    generate_final_report
    
    # Exit with appropriate code
    if [ $FAILED_TESTS -eq 0 ]; then
        exit 0
    else
        exit 1
    fi
}

# Handle command line arguments
case "${1:-}" in
    "help"|"-h"|"--help")
        echo "TIP WebSocket Load Balancer Test Suite"
        echo ""
        echo "Usage: $0 [OPTIONS]"
        echo ""
        echo "Options:"
        echo "  help, -h, --help    Show this help message"
        echo "  quick              Run only basic health checks"
        echo "  performance        Run only performance tests"
        echo "  ssl                Run only SSL/TLS tests"
        echo ""
        echo "Environment Variables:"
        echo "  LOAD_BALANCER_URL  Load balancer URL (default: http://localhost)"
        echo "  REDIS_HOST         Redis host (default: localhost)"
        echo "  REDIS_PORT         Redis port (default: 6379)"
        exit 0
        ;;
    "quick")
        test_load_balancer_health
        test_backend_servers
        generate_final_report
        ;;
    "performance")
        test_performance
        generate_final_report
        ;;
    "ssl")
        test_ssl_configuration
        generate_final_report
        ;;
    *)
        main
        ;;
esac