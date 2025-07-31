#!/bin/bash

# Redis Monitoring Script for TIP QA System
# Monitors Redis health, performance, and record lock activity

set -e

# Configuration
REDIS_HOST="${REDIS_HOST:-localhost}"
REDIS_PORT="${REDIS_PORT:-6379}"
LOG_FILE="${LOG_FILE:-/tmp/tip-redis-monitor.log}"
CHECK_INTERVAL="${CHECK_INTERVAL:-30}"
ALERT_THRESHOLD_MEMORY="${ALERT_THRESHOLD_MEMORY:-80}"
ALERT_THRESHOLD_CONNECTIONS="${ALERT_THRESHOLD_CONNECTIONS:-100}"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${BLUE}[INFO]${NC} $(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

print_metric() {
    echo -e "${CYAN}[METRIC]${NC} $(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

# Function to check Redis connectivity
check_redis_connectivity() {
    if docker exec tip-redis redis-cli ping >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Function to get Redis info
get_redis_info() {
    docker exec tip-redis redis-cli info
}

# Function to monitor memory usage
monitor_memory() {
    local info=$(get_redis_info)
    local used_memory=$(echo "$info" | grep "used_memory:" | cut -d: -f2 | tr -d '\r')
    local used_memory_human=$(echo "$info" | grep "used_memory_human:" | cut -d: -f2 | tr -d '\r')
    local maxmemory=$(echo "$info" | grep "maxmemory:" | cut -d: -f2 | tr -d '\r')
    
    print_metric "Memory Usage: $used_memory_human (raw: $used_memory bytes)"
    
    if [ "$maxmemory" != "0" ]; then
        local memory_percentage=$((used_memory * 100 / maxmemory))
        print_metric "Memory Usage Percentage: ${memory_percentage}%"
        
        if [ "$memory_percentage" -gt "$ALERT_THRESHOLD_MEMORY" ]; then
            print_warning "Memory usage is above threshold: ${memory_percentage}% > ${ALERT_THRESHOLD_MEMORY}%"
        fi
    fi
}

# Function to monitor connections
monitor_connections() {
    local info=$(get_redis_info)
    local connected_clients=$(echo "$info" | grep "connected_clients:" | cut -d: -f2 | tr -d '\r')
    local blocked_clients=$(echo "$info" | grep "blocked_clients:" | cut -d: -f2 | tr -d '\r')
    
    print_metric "Connected Clients: $connected_clients"
    print_metric "Blocked Clients: $blocked_clients"
    
    if [ "$connected_clients" -gt "$ALERT_THRESHOLD_CONNECTIONS" ]; then
        print_warning "Connection count is above threshold: $connected_clients > $ALERT_THRESHOLD_CONNECTIONS"
    fi
}

# Function to monitor performance metrics
monitor_performance() {
    local info=$(get_redis_info)
    local total_commands_processed=$(echo "$info" | grep "total_commands_processed:" | cut -d: -f2 | tr -d '\r')
    local instantaneous_ops_per_sec=$(echo "$info" | grep "instantaneous_ops_per_sec:" | cut -d: -f2 | tr -d '\r')
    local keyspace_hits=$(echo "$info" | grep "keyspace_hits:" | cut -d: -f2 | tr -d '\r')
    local keyspace_misses=$(echo "$info" | grep "keyspace_misses:" | cut -d: -f2 | tr -d '\r')
    
    print_metric "Total Commands Processed: $total_commands_processed"
    print_metric "Operations per Second: $instantaneous_ops_per_sec"
    print_metric "Keyspace Hits: $keyspace_hits"
    print_metric "Keyspace Misses: $keyspace_misses"
    
    # Calculate hit ratio
    if [ "$keyspace_hits" -gt 0 ] || [ "$keyspace_misses" -gt 0 ]; then
        local total_requests=$((keyspace_hits + keyspace_misses))
        local hit_ratio=$((keyspace_hits * 100 / total_requests))
        print_metric "Cache Hit Ratio: ${hit_ratio}%"
        
        if [ "$hit_ratio" -lt 90 ]; then
            print_warning "Cache hit ratio is low: ${hit_ratio}% < 90%"
        fi
    fi
}

# Function to monitor record lock activity
monitor_lock_activity() {
    # Count active locks
    local active_locks=$(docker exec tip-redis redis-cli --scan --pattern "tip:lock:*" | wc -l)
    print_metric "Active Record Locks: $active_locks"
    
    # Monitor pub/sub channels
    local pubsub_channels=$(docker exec tip-redis redis-cli pubsub channels | wc -l)
    print_metric "Active Pub/Sub Channels: $pubsub_channels"
    
    # Check for lock_record channel activity
    if docker exec tip-redis redis-cli pubsub channels | grep -q "lock_record"; then
        print_metric "Lock Record Channel: ACTIVE"
    else
        print_metric "Lock Record Channel: INACTIVE"
    fi
}

# Function to check replication status
monitor_replication() {
    local info=$(get_redis_info)
    local role=$(echo "$info" | grep "role:" | cut -d: -f2 | tr -d '\r')
    
    print_metric "Redis Role: $role"
    
    if [ "$role" = "master" ]; then
        local connected_slaves=$(echo "$info" | grep "connected_slaves:" | cut -d: -f2 | tr -d '\r')
        print_metric "Connected Slaves: $connected_slaves"
    elif [ "$role" = "slave" ]; then
        local master_link_status=$(echo "$info" | grep "master_link_status:" | cut -d: -f2 | tr -d '\r')
        print_metric "Master Link Status: $master_link_status"
        
        if [ "$master_link_status" != "up" ]; then
            print_error "Master link is down: $master_link_status"
        fi
    fi
}

# Function to perform health check via API
check_api_health() {
    local api_url="http://localhost:8080/TipQAWeb/api/redis/health/simple"
    local response=$(curl -s -o /dev/null -w "%{http_code}" "$api_url" 2>/dev/null || echo "000")
    
    if [ "$response" = "200" ]; then
        print_success "Health API responded successfully (HTTP $response)"
    else
        print_error "Health API check failed (HTTP $response)"
    fi
}

# Function to generate summary report
generate_summary() {
    echo
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    print_info "Redis Monitoring Summary"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    if check_redis_connectivity; then
        print_success "Redis connectivity: OK"
        monitor_memory
        monitor_connections
        monitor_performance
        monitor_lock_activity
        monitor_replication
        check_api_health
    else
        print_error "Redis connectivity: FAILED"
        return 1
    fi
    
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
}

# Function to run continuous monitoring
run_continuous_monitoring() {
    print_info "Starting continuous Redis monitoring (interval: ${CHECK_INTERVAL}s)"
    print_info "Log file: $LOG_FILE"
    print_info "Press Ctrl+C to stop"
    
    while true; do
        generate_summary
        echo
        print_info "Waiting ${CHECK_INTERVAL} seconds for next check..."
        sleep "$CHECK_INTERVAL"
    done
}

# Function to run single check
run_single_check() {
    print_info "Running single Redis health check"
    generate_summary
}

# Function to show usage
show_usage() {
    echo "TIP QA System - Redis Monitoring Script"
    echo "Usage: $0 [OPTIONS]"
    echo
    echo "Options:"
    echo "  -c, --continuous    Run continuous monitoring (default)"
    echo "  -s, --single        Run single health check"
    echo "  -h, --help          Show this help message"
    echo
    echo "Environment Variables:"
    echo "  REDIS_HOST                    Redis host (default: localhost)"
    echo "  REDIS_PORT                    Redis port (default: 6379)"
    echo "  LOG_FILE                      Log file path (default: /tmp/tip-redis-monitor.log)"
    echo "  CHECK_INTERVAL                Check interval in seconds (default: 30)"
    echo "  ALERT_THRESHOLD_MEMORY        Memory usage alert threshold % (default: 80)"
    echo "  ALERT_THRESHOLD_CONNECTIONS   Connection count alert threshold (default: 100)"
}

# Main execution
main() {
    local mode="continuous"
    
    # Parse command line arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            -c|--continuous)
                mode="continuous"
                shift
                ;;
            -s|--single)
                mode="single"
                shift
                ;;
            -h|--help)
                show_usage
                exit 0
                ;;
            *)
                echo "Unknown option: $1"
                show_usage
                exit 1
                ;;
        esac
    done
    
    # Create log file directory if it doesn't exist
    mkdir -p "$(dirname "$LOG_FILE")"
    
    # Run based on mode
    case $mode in
        continuous)
            run_continuous_monitoring
            ;;
        single)
            run_single_check
            ;;
    esac
}

# Handle Ctrl+C gracefully
trap 'print_info "Monitoring stopped by user"; exit 0' INT

# Run main function
main "$@"