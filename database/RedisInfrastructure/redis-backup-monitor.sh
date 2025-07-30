#!/bin/bash
# Redis Backup and Monitoring Script for TIP QA Lock Record System
# Provides automated backup, monitoring, and alerting functionality

set -e

# Configuration
REDIS_CLI="redis-cli"
REDIS_HOST="localhost"
REDIS_PORT="6379"
BACKUP_DIR="/var/backups/redis"
LOG_FILE="/var/log/redis-monitor.log"
MAX_MEMORY_MB=1024
MAX_CONNECTIONS=100
ALERT_EMAIL="admin@tiptech.com"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Logging function
log_message() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

# Check if Redis is running
check_redis_status() {
    if $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" ping > /dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Get Redis metrics
get_redis_metrics() {
    if ! check_redis_status; then
        echo "Redis is not running"
        return 1
    fi
    
    local info_output
    info_output=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info)
    
    # Extract key metrics
    echo "$info_output" | grep -E "used_memory:|connected_clients:|total_commands_processed:|keyspace_hits:|keyspace_misses:|expired_keys:"
}

# Backup Redis data
backup_redis() {
    log_message "Starting Redis backup"
    
    if ! check_redis_status; then
        log_message "ERROR: Redis is not running, cannot perform backup"
        return 1
    fi
    
    local backup_timestamp=$(date '+%Y%m%d_%H%M%S')
    local backup_file="$BACKUP_DIR/redis_backup_$backup_timestamp.rdb"
    
    # Trigger background save
    log_message "Triggering Redis BGSAVE"
    $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" bgsave > /dev/null
    
    # Wait for background save to complete
    local bgsave_status
    while true; do
        bgsave_status=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" lastsave)
        sleep 2
        local current_save=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" lastsave)
        if [ "$current_save" != "$bgsave_status" ]; then
            break
        fi
        log_message "Waiting for BGSAVE to complete..."
    done
    
    # Copy the RDB file
    local redis_data_dir
    redis_data_dir=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" config get dir | tail -1)
    local rdb_file="$redis_data_dir/dump.rdb"
    
    if [ -f "$rdb_file" ]; then
        cp "$rdb_file" "$backup_file"
        gzip "$backup_file"
        log_message "Backup completed: ${backup_file}.gz"
        
        # Also backup AOF if enabled
        local aof_file="$redis_data_dir/appendonly.aof"
        if [ -f "$aof_file" ]; then
            cp "$aof_file" "$BACKUP_DIR/redis_aof_$backup_timestamp.aof"
            gzip "$BACKUP_DIR/redis_aof_$backup_timestamp.aof"
            log_message "AOF backup completed: redis_aof_$backup_timestamp.aof.gz"
        fi
        
        return 0
    else
        log_message "ERROR: Could not find RDB file at $rdb_file"
        return 1
    fi
}

# Clean old backups (keep last 7 days)
cleanup_old_backups() {
    log_message "Cleaning up old backups"
    find "$BACKUP_DIR" -name "redis_backup_*.rdb.gz" -mtime +7 -delete
    find "$BACKUP_DIR" -name "redis_aof_*.aof.gz" -mtime +7 -delete
    log_message "Old backup cleanup completed"
}

# Monitor Redis health
monitor_redis_health() {
    log_message "Starting Redis health monitoring"
    
    if ! check_redis_status; then
        log_message "ALERT: Redis is not responding"
        send_alert "Redis Down" "Redis server is not responding on $REDIS_HOST:$REDIS_PORT"
        return 1
    fi
    
    # Get current metrics
    local used_memory_bytes
    local connected_clients
    local lock_count
    local hit_rate
    
    used_memory_bytes=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info memory | grep "used_memory:" | cut -d: -f2 | tr -d '\r')
    connected_clients=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info clients | grep "connected_clients:" | cut -d: -f2 | tr -d '\r')
    
    # Count active locks
    lock_count=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" --scan --pattern "record_lock:*" | wc -l)
    
    # Calculate hit rate
    local keyspace_hits
    local keyspace_misses
    keyspace_hits=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info stats | grep "keyspace_hits:" | cut -d: -f2 | tr -d '\r')
    keyspace_misses=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info stats | grep "keyspace_misses:" | cut -d: -f2 | tr -d '\r')
    
    if [ "$keyspace_hits" -gt 0 ] || [ "$keyspace_misses" -gt 0 ]; then
        hit_rate=$(( keyspace_hits * 100 / (keyspace_hits + keyspace_misses) ))
    else
        hit_rate=0
    fi
    
    # Convert memory to MB
    local used_memory_mb=$((used_memory_bytes / 1024 / 1024))
    
    log_message "Health Status - Memory: ${used_memory_mb}MB, Clients: $connected_clients, Locks: $lock_count, Hit Rate: ${hit_rate}%"
    
    # Check thresholds and send alerts
    local alerts_sent=0
    
    if [ "$used_memory_mb" -gt "$MAX_MEMORY_MB" ]; then
        log_message "ALERT: High memory usage: ${used_memory_mb}MB (threshold: ${MAX_MEMORY_MB}MB)"
        send_alert "Redis High Memory" "Memory usage is ${used_memory_mb}MB, exceeding threshold of ${MAX_MEMORY_MB}MB"
        alerts_sent=$((alerts_sent + 1))
    fi
    
    if [ "$connected_clients" -gt "$MAX_CONNECTIONS" ]; then
        log_message "ALERT: High connection count: $connected_clients (threshold: $MAX_CONNECTIONS)"
        send_alert "Redis High Connections" "Connected clients: $connected_clients, exceeding threshold of $MAX_CONNECTIONS"
        alerts_sent=$((alerts_sent + 1))
    fi
    
    if [ "$hit_rate" -lt 90 ] && [ "$keyspace_hits" -gt 1000 ]; then
        log_message "WARNING: Low cache hit rate: ${hit_rate}%"
        send_alert "Redis Low Hit Rate" "Cache hit rate is ${hit_rate}%, which may indicate inefficient caching"
        alerts_sent=$((alerts_sent + 1))
    fi
    
    # Check for long-running locks (older than 2 hours)
    local old_locks=0
    local current_time=$(date +%s)
    
    $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" --scan --pattern "record_lock:*" | while read -r key; do
        if [ -n "$key" ]; then
            local ttl
            ttl=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" ttl "$key")
            if [ "$ttl" -gt 0 ]; then
                local age=$((7200 - ttl))  # 2 hours - remaining TTL
                if [ "$age" -gt 5400 ]; then  # Lock older than 1.5 hours
                    old_locks=$((old_locks + 1))
                fi
            fi
        fi
    done
    
    if [ "$old_locks" -gt 0 ]; then
        log_message "WARNING: Found $old_locks long-running locks (>1.5 hours)"
        send_alert "Redis Long-Running Locks" "Found $old_locks locks that have been active for more than 1.5 hours"
        alerts_sent=$((alerts_sent + 1))
    fi
    
    if [ "$alerts_sent" -eq 0 ]; then
        log_message "Health check completed - All systems normal"
    else
        log_message "Health check completed - $alerts_sent alerts sent"
    fi
    
    return 0
}

# Send alert (email or webhook)
send_alert() {
    local subject="$1"
    local message="$2"
    
    log_message "ALERT: $subject - $message"
    
    # Try to send email if mail command is available
    if command -v mail > /dev/null 2>&1; then
        echo "$message" | mail -s "TIP QA Redis Alert: $subject" "$ALERT_EMAIL" 2>/dev/null || true
    fi
    
    # Log to system log
    logger -p daemon.warning "TIP QA Redis Alert: $subject - $message"
    
    # You can add webhook notifications here
    # curl -X POST "$WEBHOOK_URL" -d "{\"subject\":\"$subject\",\"message\":\"$message\"}"
}

# Generate health report
generate_health_report() {
    log_message "Generating health report"
    
    local report_file="/tmp/redis_health_report_$(date +%Y%m%d_%H%M%S).txt"
    
    {
        echo "=== Redis Health Report ==="
        echo "Generated: $(date)"
        echo "Host: $REDIS_HOST:$REDIS_PORT"
        echo ""
        
        if check_redis_status; then
            echo "✅ Redis Status: Running"
            echo ""
            
            echo "=== Server Information ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info server | grep -E "redis_version|uptime_in_seconds|tcp_port"
            echo ""
            
            echo "=== Memory Usage ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info memory | grep -E "used_memory_human|used_memory_peak_human|maxmemory_human"
            echo ""
            
            echo "=== Client Connections ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info clients | grep -E "connected_clients|client_recent_max_input_buffer|client_recent_max_output_buffer"
            echo ""
            
            echo "=== Statistics ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" info stats | grep -E "total_commands_processed|instantaneous_ops_per_sec|keyspace_hits|keyspace_misses|expired_keys"
            echo ""
            
            echo "=== Active Record Locks ==="
            local lock_count
            lock_count=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" --scan --pattern "record_lock:*" | wc -l)
            echo "Total active locks: $lock_count"
            
            if [ "$lock_count" -gt 0 ]; then
                echo "Sample locks:"
                $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" --scan --pattern "record_lock:*" | head -5 | while read -r key; do
                    if [ -n "$key" ]; then
                        local ttl
                        ttl=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" ttl "$key")
                        echo "  $key (TTL: ${ttl}s)"
                    fi
                done
            fi
            echo ""
            
            echo "=== Pub/Sub Channels ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" pubsub channels | while read -r channel; do
                if [ -n "$channel" ]; then
                    local subscribers
                    subscribers=$($REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" pubsub numsub "$channel" | tail -1)
                    echo "  $channel: $subscribers subscribers"
                fi
            done
            echo ""
            
            echo "=== Slow Queries ==="
            $REDIS_CLI -h "$REDIS_HOST" -p "$REDIS_PORT" slowlog get 5
            
        else
            echo "❌ Redis Status: Not Running"
        fi
        
    } > "$report_file"
    
    log_message "Health report generated: $report_file"
    cat "$report_file"
    
    return 0
}

# Main function
main() {
    case "${1:-help}" in
        "backup")
            backup_redis
            cleanup_old_backups
            ;;
        "monitor")
            monitor_redis_health
            ;;
        "report")
            generate_health_report
            ;;
        "metrics")
            get_redis_metrics
            ;;
        "status")
            if check_redis_status; then
                echo "✅ Redis is running"
                get_redis_metrics
            else
                echo "❌ Redis is not running"
                exit 1
            fi
            ;;
        "full")
            log_message "Starting full monitoring cycle"
            monitor_redis_health
            backup_redis
            cleanup_old_backups
            generate_health_report > /tmp/redis_report.txt
            log_message "Full monitoring cycle completed"
            ;;
        "help"|*)
            echo "Redis Backup and Monitoring Script for TIP QA Lock Records"
            echo "Usage: $0 [command]"
            echo ""
            echo "Commands:"
            echo "  backup   - Perform Redis backup (RDB + AOF)"
            echo "  monitor  - Check Redis health and send alerts"
            echo "  report   - Generate detailed health report"
            echo "  metrics  - Show current Redis metrics"
            echo "  status   - Check if Redis is running"
            echo "  full     - Run complete monitoring cycle"
            echo "  help     - Show this help message"
            echo ""
            echo "Configuration:"
            echo "  Redis Host: $REDIS_HOST:$REDIS_PORT"
            echo "  Backup Dir: $BACKUP_DIR"
            echo "  Log File: $LOG_FILE"
            echo "  Alert Email: $ALERT_EMAIL"
            echo ""
            echo "Examples:"
            echo "  $0 backup          # Create backup"
            echo "  $0 monitor         # Health check"
            echo "  $0 full            # Complete cycle"
            echo ""
            echo "For production use, add to crontab:"
            echo "  # Every hour - health monitoring"
            echo "  0 * * * * $0 monitor"
            echo "  # Daily at 2 AM - backup"
            echo "  0 2 * * * $0 backup"
            echo "  # Weekly report"
            echo "  0 8 * * 1 $0 report | mail -s 'Redis Weekly Report' admin@tiptech.com"
            ;;
    esac
}

# Run main function with all arguments
main "$@"