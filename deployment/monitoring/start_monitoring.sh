#!/bin/bash

# Production Monitoring Setup Script
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

log_warn() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] WARN: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

# Start monitoring services
start_monitoring_services() {
    log_info "Starting monitoring services..."
    
    # Start deployment monitoring
    start_deployment_monitoring
    
    # Start health monitoring
    start_health_monitoring
    
    # Start performance monitoring
    start_performance_monitoring
    
    # Start distributed lock monitoring
    start_lock_monitoring
    
    # Start alerting system
    start_alerting_system
    
    log_info "All monitoring services started"
}

# Start deployment monitoring
start_deployment_monitoring() {
    log_info "Starting deployment monitoring..."
    
    # Create monitoring script for deployment events
    local monitoring_script="$SCRIPT_DIR/deployment_monitor.sh"
    
    cat > "$monitoring_script" << 'EOF'
#!/bin/bash

# Deployment Event Monitor
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

LOG_FILE="${LOG_DIR}/deployment_monitor.log"

log_monitor() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] MONITOR: $*" | tee -a "$LOG_FILE"
}

# Monitor deployment events via Redis pub/sub
monitor_deployment_events() {
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    log_monitor "Starting deployment event monitoring..."
    
    # Subscribe to deployment events
    $redis_cmd SUBSCRIBE "tipqa:deployment_events" | while read -r line; do
        if [[ "$line" =~ ^\{.*\}$ ]]; then
            # Parse JSON event
            local event_type=$(echo "$line" | jq -r '.event // "unknown"')
            local version=$(echo "$line" | jq -r '.version // .to // "unknown"')
            local timestamp=$(echo "$line" | jq -r '.timestamp // "unknown"')
            
            log_monitor "Deployment event: $event_type version $version at $timestamp"
            
            # Send notification for deployment events
            send_notification "Deployment event: $event_type version $version" "info"
            
            # Update deployment metrics
            update_deployment_metrics "$event_type" "$version"
        fi
    done
}

# Update deployment metrics
update_deployment_metrics() {
    local event_type="$1"
    local version="$2"
    
    local metrics_file="${LOG_DIR}/deployment_metrics.txt"
    echo "$(date -Iseconds) $event_type $version" >> "$metrics_file"
    
    # Keep only last 1000 entries
    tail -n 1000 "$metrics_file" > "${metrics_file}.tmp" && mv "${metrics_file}.tmp" "$metrics_file"
}

# Main monitoring loop
main() {
    mkdir -p "$(dirname "$LOG_FILE")"
    log_monitor "Deployment monitoring started"
    
    while true; do
        monitor_deployment_events
        sleep 5
    done
}

main "$@"
EOF
    
    chmod +x "$monitoring_script"
    
    # Start deployment monitor in background
    if ! pgrep -f "deployment_monitor.sh" >/dev/null; then
        nohup "$monitoring_script" >/dev/null 2>&1 &
        log_info "Deployment monitor started (PID: $!)"
    else
        log_info "Deployment monitor already running"
    fi
}

# Start health monitoring
start_health_monitoring() {
    log_info "Starting health monitoring..."
    
    # Create health monitoring script
    local health_monitor="$SCRIPT_DIR/health_monitor.sh"
    
    cat > "$health_monitor" << 'EOF'
#!/bin/bash

# Health Monitor
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

LOG_FILE="${LOG_DIR}/health_monitor.log"

log_health() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] HEALTH: $*" | tee -a "$LOG_FILE"
}

# Health check function
perform_health_check() {
    local check_failed=false
    
    # Check main application
    if ! check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 1 3; then
        log_health "ALERT: Main application health check failed"
        send_notification "Main application health check failed" "error"
        check_failed=true
    fi
    
    # Check database
    if ! check_db_connection 1 3; then
        log_health "ALERT: Database health check failed"
        send_notification "Database health check failed" "error"
        check_failed=true
    fi
    
    # Check Redis
    if ! check_redis_connection 1 3; then
        log_health "ALERT: Redis health check failed"
        send_notification "Redis health check failed" "error"
        check_failed=true
    fi
    
    # Check system resources
    check_system_resources_health
    
    if [[ "$check_failed" == "false" ]]; then
        log_health "All health checks passed"
    fi
}

# Check system resources
check_system_resources_health() {
    # CPU usage
    local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    if (( $(echo "$cpu_usage > $CPU_THRESHOLD" | bc -l) )); then
        log_health "ALERT: High CPU usage: ${cpu_usage}%"
        send_notification "High CPU usage: ${cpu_usage}%" "warning"
    fi
    
    # Memory usage
    local memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
    if (( $(echo "$memory_usage > $MEMORY_THRESHOLD" | bc -l) )); then
        log_health "ALERT: High memory usage: ${memory_usage}%"
        send_notification "High memory usage: ${memory_usage}%" "warning"
    fi
    
    # Disk usage
    local disk_usage=$(df / | tail -1 | awk '{print $5}' | cut -d'%' -f1)
    if [[ "$disk_usage" -gt 90 ]]; then
        log_health "ALERT: High disk usage: ${disk_usage}%"
        send_notification "High disk usage: ${disk_usage}%" "warning"
    fi
}

# Main monitoring loop
main() {
    mkdir -p "$(dirname "$LOG_FILE")"
    log_health "Health monitoring started"
    
    while true; do
        perform_health_check
        sleep "$MONITORING_INTERVAL"
    done
}

main "$@"
EOF
    
    chmod +x "$health_monitor"
    
    # Start health monitor in background
    if ! pgrep -f "health_monitor.sh" >/dev/null; then
        nohup "$health_monitor" >/dev/null 2>&1 &
        log_info "Health monitor started (PID: $!)"
    else
        log_info "Health monitor already running"
    fi
}

# Start performance monitoring
start_performance_monitoring() {
    log_info "Starting performance monitoring..."
    
    # Create performance monitoring script
    local perf_monitor="$SCRIPT_DIR/performance_monitor.sh"
    
    cat > "$perf_monitor" << 'EOF'
#!/bin/bash

# Performance Monitor
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

LOG_FILE="${LOG_DIR}/performance_monitor.log"
METRICS_FILE="${LOG_DIR}/performance_metrics.log"

log_perf() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] PERF: $*" | tee -a "$LOG_FILE"
}

# Collect performance metrics
collect_metrics() {
    local timestamp=$(date -Iseconds)
    
    # Response time metrics
    local response_time=$(curl -s -o /dev/null -w "%{time_total}" "http://localhost$APP_HEALTH_ENDPOINT" 2>/dev/null || echo "999")
    local response_time_ms=$(echo "$response_time * 1000" | bc)
    
    # System metrics
    local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    local memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
    local load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    
    # Database performance
    local db_response_time="0"
    case "$DB_TYPE" in
        "oracle"|"sqlserver")
            local start_time=$(date +%s.%N)
            if check_db_connection 1 1 >/dev/null 2>&1; then
                local end_time=$(date +%s.%N)
                db_response_time=$(echo "($end_time - $start_time) * 1000" | bc)
            else
                db_response_time="999999"
            fi
            ;;
    esac
    
    # Redis performance
    local redis_response_time="0"
    if check_redis_connection 1 1 >/dev/null 2>&1; then
        local start_time=$(date +%s.%N)
        local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
        if [[ -n "$REDIS_PASSWORD" ]]; then
            redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
        fi
        $redis_cmd ping >/dev/null 2>&1
        local end_time=$(date +%s.%N)
        redis_response_time=$(echo "($end_time - $start_time) * 1000" | bc)
    else
        redis_response_time="999999"
    fi
    
    # Log metrics
    echo "$timestamp,$response_time_ms,$cpu_usage,$memory_usage,$load_avg,$db_response_time,$redis_response_time" >> "$METRICS_FILE"
    
    # Check thresholds
    if (( $(echo "$response_time_ms > $RESPONSE_TIME_THRESHOLD" | bc -l) )); then
        log_perf "ALERT: High response time: ${response_time_ms}ms"
        send_notification "High response time: ${response_time_ms}ms" "warning"
    fi
    
    # Keep only last 10000 entries
    tail -n 10000 "$METRICS_FILE" > "${METRICS_FILE}.tmp" && mv "${METRICS_FILE}.tmp" "$METRICS_FILE"
    
    log_perf "Metrics collected - Response: ${response_time_ms}ms, CPU: ${cpu_usage}%, Memory: ${memory_usage}%"
}

# Main monitoring loop
main() {
    mkdir -p "$(dirname "$LOG_FILE")"
    mkdir -p "$(dirname "$METRICS_FILE")"
    
    # Create metrics header if file doesn't exist
    if [[ ! -f "$METRICS_FILE" ]]; then
        echo "timestamp,response_time_ms,cpu_usage,memory_usage,load_avg,db_response_time_ms,redis_response_time_ms" > "$METRICS_FILE"
    fi
    
    log_perf "Performance monitoring started"
    
    while true; do
        collect_metrics
        sleep "$MONITORING_INTERVAL"
    done
}

main "$@"
EOF
    
    chmod +x "$perf_monitor"
    
    # Start performance monitor in background
    if ! pgrep -f "performance_monitor.sh" >/dev/null; then
        nohup "$perf_monitor" >/dev/null 2>&1 &
        log_info "Performance monitor started (PID: $!)"
    else
        log_info "Performance monitor already running"
    fi
}

# Start distributed lock monitoring
start_lock_monitoring() {
    log_info "Starting distributed lock monitoring..."
    
    # Create lock monitoring script
    local lock_monitor="$SCRIPT_DIR/lock_monitor.sh"
    
    cat > "$lock_monitor" << 'EOF'
#!/bin/bash

# Distributed Lock Monitor
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

LOG_FILE="${LOG_DIR}/lock_monitor.log"

log_lock() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] LOCK: $*" | tee -a "$LOG_FILE"
}

# Monitor distributed locks
monitor_locks() {
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    # Get all lock keys
    local lock_keys=()
    mapfile -t lock_keys < <($redis_cmd KEYS "*lock*" 2>/dev/null || echo "")
    
    if [[ ${#lock_keys[@]} -gt 0 ]]; then
        log_lock "Found ${#lock_keys[@]} active locks"
        
        # Check for expired or stuck locks
        local stuck_locks=0
        local current_time=$(date +%s)
        
        for key in "${lock_keys[@]}"; do
            if [[ -n "$key" ]]; then
                local ttl=$($redis_cmd TTL "$key" 2>/dev/null || echo "-1")
                
                # Check for locks without TTL (potential stuck locks)
                if [[ "$ttl" == "-1" ]]; then
                    log_lock "WARNING: Lock without TTL detected: $key"
                    stuck_locks=$((stuck_locks + 1))
                fi
                
                # Check for very long-lived locks
                if [[ "$ttl" -gt "$LOCK_TIMEOUT" ]]; then
                    log_lock "WARNING: Long-lived lock detected: $key (TTL: ${ttl}s)"
                fi
            fi
        done
        
        if [[ "$stuck_locks" -gt 0 ]]; then
            log_lock "ALERT: Found $stuck_locks potentially stuck locks"
            send_notification "Found $stuck_locks potentially stuck locks" "warning"
        fi
    else
        log_lock "No active locks found"
    fi
    
    # Monitor lock events via Redis pub/sub
    monitor_lock_events &
}

# Monitor lock events
monitor_lock_events() {
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    # Subscribe to lock channel
    $redis_cmd SUBSCRIBE "$REDIS_CHANNEL" | while read -r line; do
        if [[ "$line" =~ lock|unlock ]]; then
            log_lock "Lock event: $line"
            
            # Parse and analyze lock events
            analyze_lock_event "$line"
        fi
    done
}

# Analyze lock events
analyze_lock_event() {
    local event="$1"
    
    # This would contain logic to analyze lock patterns
    # For now, just log the event
    log_lock "Analyzing lock event: $event"
}

# Cleanup expired locks
cleanup_expired_locks() {
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    log_lock "Starting lock cleanup process..."
    
    # This would contain logic to safely cleanup expired locks
    # Implementation depends on your specific lock structure
    
    log_lock "Lock cleanup completed"
}

# Main monitoring loop
main() {
    mkdir -p "$(dirname "$LOG_FILE")"
    log_lock "Lock monitoring started"
    
    while true; do
        monitor_locks
        sleep "$LOCK_CLEANUP_INTERVAL"
        cleanup_expired_locks
    done
}

main "$@"
EOF
    
    chmod +x "$lock_monitor"
    
    # Start lock monitor in background
    if ! pgrep -f "lock_monitor.sh" >/dev/null; then
        nohup "$lock_monitor" >/dev/null 2>&1 &
        log_info "Lock monitor started (PID: $!)"
    else
        log_info "Lock monitor already running"
    fi
}

# Start alerting system
start_alerting_system() {
    log_info "Starting alerting system..."
    
    # Create alerting configuration
    local alert_config="$SCRIPT_DIR/alert_config.json"
    
    cat > "$alert_config" << EOF
{
    "alerts": {
        "deployment_failure": {
            "severity": "critical",
            "cooldown": 300,
            "message": "Deployment failure detected"
        },
        "health_check_failure": {
            "severity": "critical",
            "cooldown": 60,
            "message": "Health check failure"
        },
        "high_response_time": {
            "severity": "warning",
            "cooldown": 180,
            "message": "High response time detected"
        },
        "high_resource_usage": {
            "severity": "warning",
            "cooldown": 300,
            "message": "High resource usage detected"
        },
        "stuck_locks": {
            "severity": "warning",
            "cooldown": 600,
            "message": "Stuck distributed locks detected"
        }
    },
    "notification_channels": {
        "webhook": "${ALERTS_WEBHOOK:-}",
        "log_file": "${LOG_DIR}/alerts.log"
    }
}
EOF
    
    # Create alerting script
    local alert_manager="$SCRIPT_DIR/alert_manager.sh"
    
    cat > "$alert_manager" << 'EOF'
#!/bin/bash

# Alert Manager
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

ALERT_CONFIG="$(dirname "${BASH_SOURCE[0]}")/alert_config.json"
ALERT_STATE_FILE="${LOG_DIR}/alert_state.json"

log_alert() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ALERT: $*" | tee -a "${LOG_DIR}/alerts.log"
}

# Process alert
process_alert() {
    local alert_type="$1"
    local message="$2"
    local severity="${3:-warning}"
    
    # Check if alert is in cooldown
    if is_alert_in_cooldown "$alert_type"; then
        return 0
    fi
    
    # Send alert
    send_alert "$alert_type" "$message" "$severity"
    
    # Update alert state
    update_alert_state "$alert_type"
}

# Check if alert is in cooldown
is_alert_in_cooldown() {
    local alert_type="$1"
    
    if [[ ! -f "$ALERT_STATE_FILE" ]]; then
        echo "{}" > "$ALERT_STATE_FILE"
        return 1
    fi
    
    local last_sent=$(jq -r ".\"$alert_type\".last_sent // 0" "$ALERT_STATE_FILE")
    local current_time=$(date +%s)
    local cooldown=$(jq -r ".alerts.\"$alert_type\".cooldown // 300" "$ALERT_CONFIG")
    
    if [[ $((current_time - last_sent)) -lt $cooldown ]]; then
        return 0
    else
        return 1
    fi
}

# Send alert
send_alert() {
    local alert_type="$1"
    local message="$2"
    local severity="$3"
    
    log_alert "[$severity] $alert_type: $message"
    
    # Send to webhook if configured
    local webhook=$(jq -r '.notification_channels.webhook // ""' "$ALERT_CONFIG")
    if [[ -n "$webhook" ]]; then
        local payload="{\"alert_type\":\"$alert_type\",\"message\":\"$message\",\"severity\":\"$severity\",\"timestamp\":\"$(date -Iseconds)\"}"
        send_notification "$message" "$severity" "$webhook"
    fi
}

# Update alert state
update_alert_state() {
    local alert_type="$1"
    local current_time=$(date +%s)
    
    # Ensure state file exists
    if [[ ! -f "$ALERT_STATE_FILE" ]]; then
        echo "{}" > "$ALERT_STATE_FILE"
    fi
    
    # Update state
    local temp_file=$(mktemp)
    jq ".\"$alert_type\" = {\"last_sent\": $current_time}" "$ALERT_STATE_FILE" > "$temp_file"
    mv "$temp_file" "$ALERT_STATE_FILE"
}

# Monitor alert sources
monitor_alert_sources() {
    # Monitor log files for alert conditions
    local log_files=(
        "${LOG_DIR}/deployment_monitor.log"
        "${LOG_DIR}/health_monitor.log"
        "${LOG_DIR}/performance_monitor.log"
        "${LOG_DIR}/lock_monitor.log"
    )
    
    for log_file in "${log_files[@]}"; do
        if [[ -f "$log_file" ]]; then
            # Look for ALERT entries in the last minute
            local recent_alerts
            recent_alerts=$(tail -n 100 "$log_file" | grep "ALERT:" | tail -n 10)
            
            if [[ -n "$recent_alerts" ]]; then
                echo "$recent_alerts" | while read -r alert_line; do
                    # Parse alert line
                    local alert_message=$(echo "$alert_line" | sed 's/.*ALERT: //')
                    
                    # Determine alert type based on message content
                    local alert_type="general"
                    if [[ "$alert_message" =~ "deployment" ]]; then
                        alert_type="deployment_failure"
                    elif [[ "$alert_message" =~ "health check" ]]; then
                        alert_type="health_check_failure"
                    elif [[ "$alert_message" =~ "response time" ]]; then
                        alert_type="high_response_time"
                    elif [[ "$alert_message" =~ "CPU\|memory\|disk" ]]; then
                        alert_type="high_resource_usage"
                    elif [[ "$alert_message" =~ "lock" ]]; then
                        alert_type="stuck_locks"
                    fi
                    
                    process_alert "$alert_type" "$alert_message" "warning"
                done
            fi
        fi
    done
}

# Main alerting loop
main() {
    mkdir -p "$(dirname "$ALERT_STATE_FILE")"
    log_alert "Alert manager started"
    
    while true; do
        monitor_alert_sources
        sleep 30
    done
}

main "$@"
EOF
    
    chmod +x "$alert_manager"
    
    # Start alert manager in background
    if ! pgrep -f "alert_manager.sh" >/dev/null; then
        nohup "$alert_manager" >/dev/null 2>&1 &
        log_info "Alert manager started (PID: $!)"
    else
        log_info "Alert manager already running"
    fi
}

# Setup monitoring dashboard (basic)
setup_monitoring_dashboard() {
    log_info "Setting up monitoring dashboard..."
    
    # Create simple metrics API endpoint script
    local metrics_api="$SCRIPT_DIR/metrics_api.sh"
    
    cat > "$metrics_api" << 'EOF'
#!/bin/bash

# Simple Metrics API
DEPLOYMENT_ROOT="$(dirname "$(dirname "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)")")"
source "$DEPLOYMENT_ROOT/orchestration/config.sh"

# Serve metrics via HTTP
serve_metrics() {
    local port="${METRICS_PORT:-9090}"
    
    # Simple HTTP server for metrics
    while true; do
        {
            echo -e "HTTP/1.1 200 OK\r"
            echo -e "Content-Type: text/plain\r"
            echo -e "\r"
            
            # Application metrics
            echo "# HELP tipqa_health Application health status"
            echo "# TYPE tipqa_health gauge"
            if curl -s "http://localhost$APP_HEALTH_ENDPOINT" >/dev/null 2>&1; then
                echo "tipqa_health 1"
            else
                echo "tipqa_health 0"
            fi
            
            # System metrics
            echo "# HELP tipqa_cpu_usage CPU usage percentage"
            echo "# TYPE tipqa_cpu_usage gauge"
            local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
            echo "tipqa_cpu_usage $cpu_usage"
            
            echo "# HELP tipqa_memory_usage Memory usage percentage"
            echo "# TYPE tipqa_memory_usage gauge"
            local memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
            echo "tipqa_memory_usage $memory_usage"
            
            # Database metrics
            echo "# HELP tipqa_db_health Database health status"
            echo "# TYPE tipqa_db_health gauge"
            if check_db_connection 1 1 >/dev/null 2>&1; then
                echo "tipqa_db_health 1"
            else
                echo "tipqa_db_health 0"
            fi
            
            # Redis metrics
            echo "# HELP tipqa_redis_health Redis health status"
            echo "# TYPE tipqa_redis_health gauge"
            if check_redis_connection 1 1 >/dev/null 2>&1; then
                echo "tipqa_redis_health 1"
            else
                echo "tipqa_redis_health 0"
            fi
            
        } | nc -l -p "$port" -q 1
        
        sleep 1
    done
}

serve_metrics
EOF
    
    chmod +x "$metrics_api"
    
    # Start metrics API in background
    if ! netstat -tuln | grep -q ":$METRICS_PORT "; then
        nohup "$metrics_api" >/dev/null 2>&1 &
        log_info "Metrics API started on port $METRICS_PORT (PID: $!)"
    else
        log_info "Metrics API already running on port $METRICS_PORT"
    fi
}

# Stop monitoring services
stop_monitoring_services() {
    log_info "Stopping monitoring services..."
    
    # Stop all monitoring processes
    local monitor_scripts=(
        "deployment_monitor.sh"
        "health_monitor.sh"
        "performance_monitor.sh"
        "lock_monitor.sh"
        "alert_manager.sh"
        "metrics_api.sh"
    )
    
    for script in "${monitor_scripts[@]}"; do
        local pids
        pids=$(pgrep -f "$script" || echo "")
        
        if [[ -n "$pids" ]]; then
            echo "$pids" | while read -r pid; do
                if [[ -n "$pid" ]]; then
                    log_info "Stopping $script (PID: $pid)"
                    kill "$pid" 2>/dev/null || true
                fi
            done
        fi
    done
    
    # Wait for processes to stop
    sleep 5
    
    # Force kill if still running
    for script in "${monitor_scripts[@]}"; do
        local pids
        pids=$(pgrep -f "$script" || echo "")
        
        if [[ -n "$pids" ]]; then
            echo "$pids" | while read -r pid; do
                if [[ -n "$pid" ]]; then
                    log_warn "Force killing $script (PID: $pid)"
                    kill -9 "$pid" 2>/dev/null || true
                fi
            done
        fi
    done
    
    log_info "All monitoring services stopped"
}

# Get monitoring status
get_monitoring_status() {
    log_info "Checking monitoring status..."
    
    local monitor_scripts=(
        "deployment_monitor.sh"
        "health_monitor.sh" 
        "performance_monitor.sh"
        "lock_monitor.sh"
        "alert_manager.sh"
    )
    
    for script in "${monitor_scripts[@]}"; do
        if pgrep -f "$script" >/dev/null; then
            local pid=$(pgrep -f "$script")
            log_info "$script is running (PID: $pid)"
        else
            log_warn "$script is not running"
        fi
    done
    
    # Check metrics API
    if netstat -tuln | grep -q ":$METRICS_PORT "; then
        log_info "Metrics API is listening on port $METRICS_PORT"
    else
        log_warn "Metrics API is not running on port $METRICS_PORT"
    fi
}

# Main monitoring function
main() {
    local action="${1:-start}"
    
    case "$action" in
        "start")
            start_monitoring_services
            setup_monitoring_dashboard
            log_info "Monitoring system started successfully"
            ;;
        "stop")
            stop_monitoring_services
            ;;
        "status")
            get_monitoring_status
            ;;
        "restart")
            stop_monitoring_services
            sleep 2
            start_monitoring_services
            setup_monitoring_dashboard
            log_info "Monitoring system restarted successfully"
            ;;
        *)
            echo "Usage: $0 {start|stop|status|restart}"
            echo "  start   - Start all monitoring services"
            echo "  stop    - Stop all monitoring services"
            echo "  status  - Show monitoring service status"
            echo "  restart - Restart all monitoring services"
            exit 1
            ;;
    esac
}

# Execute main function
main "$@"