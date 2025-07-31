#!/bin/bash

# WebSocket Health Check Script for TIP System
# This script checks if WebSocket servers are healthy and responding

# Configuration
SERVERS=("localhost:8080" "localhost:8081" "localhost:8082")
WEBSOCKET_PATH="/TipQAWeb/connect"
HEALTH_PATH="/TipQAWeb/health"
TIMEOUT=10

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check HTTP health endpoint
check_http_health() {
    local server=$1
    local url="http://${server}${HEALTH_PATH}"
    
    response=$(curl -s -o /dev/null -w "%{http_code}" --max-time $TIMEOUT "$url" 2>/dev/null)
    
    if [ "$response" = "200" ]; then
        return 0
    else
        return 1
    fi
}

# Function to check WebSocket connectivity
check_websocket_connection() {
    local server=$1
    local ws_url="ws://${server}${WEBSOCKET_PATH}"
    
    # Use wscat or custom script to test WebSocket connection
    # This is a simplified check - in production, use a proper WebSocket testing tool
    
    # Test if the port is reachable
    nc -z -w$TIMEOUT $(echo $server | tr ':' ' ') 2>/dev/null
    return $?
}

# Function to check server load and response time
check_server_performance() {
    local server=$1
    local url="http://${server}${HEALTH_PATH}"
    
    response_time=$(curl -s -o /dev/null -w "%{time_total}" --max-time $TIMEOUT "$url" 2>/dev/null)
    
    # Consider response time > 2 seconds as poor performance
    if (( $(echo "$response_time > 2.0" | bc -l) )); then
        return 1
    else
        return 0
    fi
}

# Main health check function
perform_health_check() {
    echo "=== TIP WebSocket Health Check Report ==="
    echo "Timestamp: $(date)"
    echo "=========================================="
    
    all_healthy=true
    
    for server in "${SERVERS[@]}"; do
        echo "Checking server: $server"
        
        # Check HTTP health endpoint
        if check_http_health "$server"; then
            echo -e "  HTTP Health: ${GREEN}✓ HEALTHY${NC}"
        else
            echo -e "  HTTP Health: ${RED}✗ UNHEALTHY${NC}"
            all_healthy=false
        fi
        
        # Check WebSocket connectivity
        if check_websocket_connection "$server"; then
            echo -e "  WebSocket Connectivity: ${GREEN}✓ REACHABLE${NC}"
        else
            echo -e "  WebSocket Connectivity: ${RED}✗ UNREACHABLE${NC}"
            all_healthy=false
        fi
        
        # Check server performance
        if check_server_performance "$server"; then
            echo -e "  Performance: ${GREEN}✓ GOOD${NC}"
        else
            echo -e "  Performance: ${YELLOW}⚠ SLOW${NC}"
        fi
        
        echo ""
    done
    
    if [ "$all_healthy" = true ]; then
        echo -e "Overall Status: ${GREEN}ALL SERVERS HEALTHY${NC}"
        exit 0
    else
        echo -e "Overall Status: ${RED}SOME SERVERS UNHEALTHY${NC}"
        exit 1
    fi
}

# Function to monitor continuously
monitor_continuously() {
    echo "Starting continuous WebSocket health monitoring..."
    echo "Press Ctrl+C to stop"
    
    while true; do
        clear
        perform_health_check
        sleep 30
    done
}

# Function to send alert (placeholder for integration with monitoring systems)
send_alert() {
    local message=$1
    local severity=$2
    
    # Log to syslog
    logger -p daemon.warning "TIP WebSocket Health Alert: $message"
    
    # Here you can add integration with:
    # - Email notifications
    # - Slack/Teams webhooks
    # - PagerDuty
    # - Custom monitoring systems
    
    echo "Alert sent: $message (Severity: $severity)"
}

# Parse command line arguments
case "${1:-}" in
    "monitor")
        monitor_continuously
        ;;
    "alert")
        if ! perform_health_check > /dev/null 2>&1; then
            send_alert "WebSocket servers health check failed" "WARNING"
        fi
        ;;
    *)
        perform_health_check
        ;;
esac