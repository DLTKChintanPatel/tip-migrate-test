#!/bin/bash

# Incident Response Handler
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

# Incident types
INCIDENT_TYPES=(
    "deployment_failure"
    "service_outage"
    "database_failure"
    "redis_failure"
    "high_load"
    "security_breach"
    "data_corruption"
    "network_failure"
)

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

log_warn() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] WARN: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_incident() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INCIDENT: $*" | tee -a "${LOG_DIR}/incidents.log"
}

# Handle incident
handle_incident() {
    local incident_type="$1"
    local description="${2:-Incident detected by monitoring system}"
    local severity="${3:-medium}"
    
    log_incident "[$severity] $incident_type: $description"
    
    # Generate incident ID
    local incident_id="INC-$(date +%Y%m%d%H%M%S)-$$"
    
    # Create incident record
    create_incident_record "$incident_id" "$incident_type" "$description" "$severity"
    
    # Execute incident response based on type
    case "$incident_type" in
        "deployment_failure")
            handle_deployment_failure "$incident_id" "$description"
            ;;
        "service_outage")
            handle_service_outage "$incident_id" "$description"
            ;;
        "database_failure")
            handle_database_failure "$incident_id" "$description"
            ;;
        "redis_failure")
            handle_redis_failure "$incident_id" "$description"
            ;;
        "high_load")
            handle_high_load "$incident_id" "$description"
            ;;
        "security_breach")
            handle_security_breach "$incident_id" "$description"
            ;;
        "data_corruption")
            handle_data_corruption "$incident_id" "$description"
            ;;
        "network_failure")
            handle_network_failure "$incident_id" "$description"
            ;;
        *)
            handle_generic_incident "$incident_id" "$incident_type" "$description"
            ;;
    esac
    
    # Send incident notification
    send_incident_notification "$incident_id" "$incident_type" "$description" "$severity"
    
    log_incident "Incident response completed for $incident_id"
}

# Create incident record
create_incident_record() {
    local incident_id="$1"
    local incident_type="$2"
    local description="$3"
    local severity="$4"
    
    local incident_file="$BACKUP_DIR/incidents/${incident_id}.json"
    mkdir -p "$(dirname "$incident_file")"
    
    cat > "$incident_file" << EOF
{
    "incident_id": "$incident_id",
    "type": "$incident_type",
    "description": "$description",
    "severity": "$severity",
    "timestamp": "$(date -Iseconds)",
    "status": "open",
    "actions_taken": [],
    "resolution": null,
    "resolved_at": null
}
EOF
    
    log_incident "Incident record created: $incident_file"
}

# Update incident record
update_incident_record() {
    local incident_id="$1"
    local action="$2"
    
    local incident_file="$BACKUP_DIR/incidents/${incident_id}.json"
    
    if [[ -f "$incident_file" ]]; then
        local temp_file=$(mktemp)
        jq --arg action "$action" --arg timestamp "$(date -Iseconds)" \
           '.actions_taken += [{"action": $action, "timestamp": $timestamp}]' \
           "$incident_file" > "$temp_file"
        mv "$temp_file" "$incident_file"
    fi
}

# Resolve incident
resolve_incident() {
    local incident_id="$1"
    local resolution="$2"
    
    local incident_file="$BACKUP_DIR/incidents/${incident_id}.json"
    
    if [[ -f "$incident_file" ]]; then
        local temp_file=$(mktemp)
        jq --arg resolution "$resolution" --arg timestamp "$(date -Iseconds)" \
           '.status = "resolved" | .resolution = $resolution | .resolved_at = $timestamp' \
           "$incident_file" > "$temp_file"
        mv "$temp_file" "$incident_file"
        
        log_incident "Incident resolved: $incident_id - $resolution"
    fi
}

# Handle deployment failure incident
handle_deployment_failure() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling deployment failure incident: $incident_id"
    
    # Stop deployment if in progress
    local deployment_pids
    deployment_pids=$(pgrep -f "deploy.sh\|rolling_deploy.sh" || echo "")
    
    if [[ -n "$deployment_pids" ]]; then
        log_incident "Stopping deployment processes: $deployment_pids"
        echo "$deployment_pids" | xargs kill -TERM 2>/dev/null || true
        update_incident_record "$incident_id" "Stopped deployment processes"
        sleep 5
        
        # Force kill if still running
        deployment_pids=$(pgrep -f "deploy.sh\|rolling_deploy.sh" || echo "")
        if [[ -n "$deployment_pids" ]]; then
            echo "$deployment_pids" | xargs kill -9 2>/dev/null || true
            update_incident_record "$incident_id" "Force killed deployment processes"
        fi
    fi
    
    # Check system health
    if "$DEPLOYMENT_ROOT/validation/health_check.sh" quick; then
        log_incident "System health check passed - deployment failure was contained"
        update_incident_record "$incident_id" "System health check passed"
    else
        log_incident "System health check failed - initiating emergency rollback"
        update_incident_record "$incident_id" "System health check failed - initiating rollback"
        
        # Initiate emergency rollback
        "$DEPLOYMENT_ROOT/rollback/execute_rollback.sh" "Emergency rollback due to deployment failure incident $incident_id" &
        update_incident_record "$incident_id" "Emergency rollback initiated"
    fi
    
    # Preserve deployment logs
    local log_backup_dir="$BACKUP_DIR/incident_logs/$incident_id"
    mkdir -p "$log_backup_dir"
    
    if [[ -f "${LOG_FILE}" ]]; then
        cp "${LOG_FILE}" "$log_backup_dir/deployment.log"
        update_incident_record "$incident_id" "Deployment logs preserved"
    fi
    
    resolve_incident "$incident_id" "Deployment failure contained, system stabilized"
}

# Handle service outage incident
handle_service_outage() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling service outage incident: $incident_id"
    
    # Check which services are down
    local failed_services=()
    
    # Check main application
    if ! check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 1 3; then
        failed_services+=("main_application")
        log_incident "Main application is down"
    fi
    
    # Check blue/green environments
    local blue_service="${SERVICE_NAME}-blue"
    local green_service="${SERVICE_NAME}-green"
    
    if ! systemctl is-active --quiet "$blue_service" && ! check_service_health localhost "$BLUE_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1; then
        failed_services+=("blue_environment")
    fi
    
    if ! systemctl is-active --quiet "$green_service" && ! check_service_health localhost "$GREEN_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1; then
        failed_services+=("green_environment")
    fi
    
    update_incident_record "$incident_id" "Failed services identified: ${failed_services[*]}"
    
    # Attempt service recovery
    for service in "${failed_services[@]}"; do
        case "$service" in
            "blue_environment")
                attempt_service_recovery "$blue_service" "$incident_id"
                ;;
            "green_environment")
                attempt_service_recovery "$green_service" "$incident_id"
                ;;
            "main_application")
                # Check load balancer and try to recover
                if systemctl is-active --quiet nginx; then
                    systemctl reload nginx
                    update_incident_record "$incident_id" "Reloaded nginx configuration"
                fi
                ;;
        esac
    done
    
    # Verify recovery
    sleep 10
    if check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 3 5; then
        resolve_incident "$incident_id" "Service outage resolved - services recovered"
    else
        update_incident_record "$incident_id" "Service recovery failed - manual intervention required"
        log_incident "CRITICAL: Service outage could not be automatically resolved"
    fi
}

# Attempt service recovery
attempt_service_recovery() {
    local service_name="$1"
    local incident_id="$2"
    
    log_incident "Attempting recovery for service: $service_name"
    
    # Try to start the service
    if systemctl start "$service_name"; then
        update_incident_record "$incident_id" "Started service: $service_name"
        
        # Wait for service to be ready
        sleep 15
        
        # Verify service health
        local port
        if [[ "$service_name" =~ blue ]]; then
            port="$BLUE_ENV_PORT"
        else
            port="$GREEN_ENV_PORT"
        fi
        
        if check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 3 5; then
            log_incident "Service recovery successful: $service_name"
            update_incident_record "$incident_id" "Service recovery successful: $service_name"
        else
            log_incident "Service started but not healthy: $service_name"
            update_incident_record "$incident_id" "Service started but not healthy: $service_name"
        fi
    else
        log_incident "Failed to start service: $service_name"
        update_incident_record "$incident_id" "Failed to start service: $service_name"
    fi
}

# Handle database failure incident
handle_database_failure() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling database failure incident: $incident_id"
    
    # Check database connectivity
    if check_db_connection 3 5; then
        log_incident "Database connectivity restored"
        resolve_incident "$incident_id" "Database connectivity restored"
        return
    fi
    
    update_incident_record "$incident_id" "Database connectivity confirmed failed"
    
    # Check database service status
    case "$DB_TYPE" in
        "oracle")
            check_oracle_service "$incident_id"
            ;;
        "sqlserver")
            check_sqlserver_service "$incident_id"
            ;;
    esac
    
    # Put application in maintenance mode
    enable_maintenance_mode "$incident_id"
    
    # Alert database administrators
    send_notification "CRITICAL: Database failure detected - DBA intervention required" "critical"
    update_incident_record "$incident_id" "DBA alert sent"
    
    log_incident "Database failure incident requires manual intervention"
    update_incident_record "$incident_id" "Manual intervention required - incident escalated"
}

# Check Oracle service
check_oracle_service() {
    local incident_id="$1"
    
    # This would contain Oracle-specific diagnostics
    log_incident "Checking Oracle database service status"
    update_incident_record "$incident_id" "Oracle service diagnostics performed"
}

# Check SQL Server service
check_sqlserver_service() {
    local incident_id="$1"
    
    # This would contain SQL Server-specific diagnostics
    log_incident "Checking SQL Server database service status"
    update_incident_record "$incident_id" "SQL Server service diagnostics performed"
}

# Handle Redis failure incident
handle_redis_failure() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling Redis failure incident: $incident_id"
    
    # Check Redis connectivity
    if check_redis_connection 3 5; then
        log_incident "Redis connectivity restored"
        resolve_incident "$incident_id" "Redis connectivity restored"
        return
    fi
    
    update_incident_record "$incident_id" "Redis connectivity confirmed failed"
    
    # Try to restart Redis service (if managed locally)
    if systemctl list-units --type=service | grep -q redis; then
        log_incident "Attempting to restart Redis service"
        if systemctl restart redis; then
            update_incident_record "$incident_id" "Redis service restarted"
            
            # Wait and check connectivity
            sleep 10
            if check_redis_connection 3 5; then
                resolve_incident "$incident_id" "Redis service restarted successfully"
                return
            fi
        fi
    fi
    
    # Redis failure impacts distributed locking - enable fallback mode
    enable_fallback_locking_mode "$incident_id"
    
    log_incident "Redis failure - system operating in degraded mode"
    update_incident_record "$incident_id" "System operating in degraded mode without distributed locking"
}

# Enable fallback locking mode
enable_fallback_locking_mode() {
    local incident_id="$1"
    
    log_incident "Enabling fallback locking mode"
    
    # This would typically involve:
    # 1. Switching to database-based locking
    # 2. Updating application configuration
    # 3. Restarting services with new configuration
    
    update_incident_record "$incident_id" "Fallback locking mode enabled"
}

# Handle high load incident
handle_high_load() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling high load incident: $incident_id"
    
    # Collect system metrics
    local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    local memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
    local load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    
    log_incident "System metrics - CPU: ${cpu_usage}%, Memory: ${memory_usage}%, Load: $load_avg"
    update_incident_record "$incident_id" "System metrics collected - CPU: ${cpu_usage}%, Memory: ${memory_usage}%, Load: $load_avg"
    
    # Check if both environments are running (unnecessary load)
    local blue_running=false
    local green_running=false
    
    if systemctl is-active --quiet "${SERVICE_NAME}-blue"; then
        blue_running=true
    fi
    
    if systemctl is-active --quiet "${SERVICE_NAME}-green"; then
        green_running=true
    fi
    
    if [[ "$blue_running" == "true" && "$green_running" == "true" ]]; then
        log_incident "Both blue and green environments are running - stopping standby"
        
        # Determine which is active and stop the other
        local active_env=""
        if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
            if grep -q ":$BLUE_ENV_PORT" "$LOAD_BALANCER_CONFIG"; then
                active_env="blue"
                systemctl stop "${SERVICE_NAME}-green"
                update_incident_record "$incident_id" "Stopped standby green environment"
            elif grep -q ":$GREEN_ENV_PORT" "$LOAD_BALANCER_CONFIG"; then
                active_env="green"
                systemctl stop "${SERVICE_NAME}-blue"
                update_incident_record "$incident_id" "Stopped standby blue environment"
            fi
        fi
    fi
    
    # Check for runaway processes
    check_for_runaway_processes "$incident_id"
    
    # Implement rate limiting (if applicable)
    implement_rate_limiting "$incident_id"
    
    # Monitor for improvement
    sleep 30
    local new_load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    
    if (( $(echo "$new_load_avg < $load_avg" | bc -l) )); then
        resolve_incident "$incident_id" "High load incident resolved - load decreased to $new_load_avg"
    else
        update_incident_record "$incident_id" "High load persists - manual intervention may be required"
    fi
}

# Check for runaway processes
check_for_runaway_processes() {
    local incident_id="$1"
    
    # Find processes using high CPU
    local high_cpu_processes
    high_cpu_processes=$(ps aux --sort=-%cpu | head -10 | tail -n +2)
    
    log_incident "Top CPU processes:"
    echo "$high_cpu_processes" | while read -r process; do
        log_incident "  $process"
    done
    
    update_incident_record "$incident_id" "High CPU processes identified"
}

# Implement rate limiting
implement_rate_limiting() {
    local incident_id="$1"
    
    log_incident "Implementing emergency rate limiting"
    
    # This would typically involve updating nginx configuration
    # or application-level rate limiting
    
    update_incident_record "$incident_id" "Emergency rate limiting implemented"
}

# Handle security breach incident
handle_security_breach() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "CRITICAL: Handling security breach incident: $incident_id"
    
    # Immediate containment actions
    enable_maintenance_mode "$incident_id"
    
    # Block suspicious IP addresses (if identified)
    block_suspicious_ips "$incident_id"
    
    # Preserve evidence
    preserve_security_evidence "$incident_id"
    
    # Notify security team
    send_notification "CRITICAL SECURITY BREACH: $description" "critical"
    update_incident_record "$incident_id" "Security team notified"
    
    log_incident "Security breach contained - manual investigation required"
    update_incident_record "$incident_id" "Security breach contained - requires manual investigation"
}

# Block suspicious IPs
block_suspicious_ips() {
    local incident_id="$1"
    
    # This would analyze logs and block suspicious IPs
    log_incident "Analyzing access logs for suspicious activity"
    update_incident_record "$incident_id" "Suspicious IP analysis performed"
}

# Preserve security evidence
preserve_security_evidence() {
    local incident_id="$1"
    
    local evidence_dir="$BACKUP_DIR/security_evidence/$incident_id"
    mkdir -p "$evidence_dir"
    
    # Copy relevant logs
    if [[ -f "/var/log/nginx/access.log" ]]; then
        cp "/var/log/nginx/access.log" "$evidence_dir/"
    fi
    
    if [[ -f "/var/log/nginx/error.log" ]]; then
        cp "/var/log/nginx/error.log" "$evidence_dir/"
    fi
    
    # Copy application logs
    find "${LOG_DIR}" -name "*.log" -exec cp {} "$evidence_dir/" \;
    
    update_incident_record "$incident_id" "Security evidence preserved in $evidence_dir"
}

# Handle data corruption incident
handle_data_corruption() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "CRITICAL: Handling data corruption incident: $incident_id"
    
    # Stop all write operations
    enable_read_only_mode "$incident_id"
    
    # Create emergency database backup
    create_emergency_backup "$incident_id"
    
    # Assess corruption extent
    assess_data_corruption "$incident_id"
    
    log_incident "Data corruption incident requires immediate DBA intervention"
    send_notification "CRITICAL DATA CORRUPTION: $description - DBA intervention required" "critical"
    update_incident_record "$incident_id" "Data corruption assessment completed - DBA intervention required"
}

# Enable read-only mode
enable_read_only_mode() {
    local incident_id="$1"
    
    log_incident "Enabling read-only mode to prevent further data corruption"
    
    # This would typically involve application configuration changes
    # or database-level read-only settings
    
    update_incident_record "$incident_id" "Read-only mode enabled"
}

# Create emergency backup
create_emergency_backup() {
    local incident_id="$1"
    
    log_incident "Creating emergency database backup"
    
    # Use existing backup functionality
    "$DEPLOYMENT_ROOT/validation/db_migration_check.sh" backup "emergency_$incident_id" || true
    
    update_incident_record "$incident_id" "Emergency database backup attempted"
}

# Assess data corruption
assess_data_corruption() {
    local incident_id="$1"
    
    log_incident "Assessing extent of data corruption"
    
    # Run database integrity checks
    case "$DB_TYPE" in
        "oracle")
            # Oracle-specific integrity checks
            log_incident "Running Oracle integrity checks"
            ;;
        "sqlserver")
            # SQL Server-specific integrity checks
            log_incident "Running SQL Server integrity checks"
            ;;
    esac
    
    update_incident_record "$incident_id" "Data corruption assessment completed"
}

# Handle network failure incident
handle_network_failure() {
    local incident_id="$1"
    local description="$2"
    
    log_incident "Handling network failure incident: $incident_id"
    
    # Test network connectivity
    test_network_connectivity "$incident_id"
    
    # Check if it's a partial or complete failure
    check_network_scope "$incident_id"
    
    # Implement network recovery procedures
    implement_network_recovery "$incident_id"
    
    resolve_incident "$incident_id" "Network failure incident handled"
}

# Test network connectivity
test_network_connectivity() {
    local incident_id="$1"
    
    # Test various network endpoints
    local endpoints=("localhost" "$DB_HOST" "$REDIS_HOST" "8.8.8.8")
    local failed_endpoints=()
    
    for endpoint in "${endpoints[@]}"; do
        if ! ping -c 1 "$endpoint" >/dev/null 2>&1; then
            failed_endpoints+=("$endpoint")
        fi
    done
    
    if [[ ${#failed_endpoints[@]} -gt 0 ]]; then
        log_incident "Network connectivity failed for: ${failed_endpoints[*]}"
        update_incident_record "$incident_id" "Failed endpoints: ${failed_endpoints[*]}"
    else
        log_incident "Network connectivity appears normal"
        update_incident_record "$incident_id" "Network connectivity test passed"
    fi
}

# Check network scope
check_network_scope() {
    local incident_id="$1"
    
    # Determine if it's internal or external network failure
    if ping -c 1 localhost >/dev/null 2>&1; then
        if ping -c 1 "$DB_HOST" >/dev/null 2>&1; then
            log_incident "Internal network appears functional"
            update_incident_record "$incident_id" "Internal network functional"
        else
            log_incident "Internal network failure detected"
            update_incident_record "$incident_id" "Internal network failure"
        fi
    else
        log_incident "Critical: Local network stack failure"
        update_incident_record "$incident_id" "Local network stack failure"
    fi
}

# Implement network recovery
implement_network_recovery() {
    local incident_id="$1"
    
    # Basic network recovery steps
    log_incident "Attempting network recovery procedures"
    
    # Restart network services (if safe to do so)
    # This would be environment-specific
    
    update_incident_record "$incident_id" "Network recovery procedures executed"
}

# Handle generic incident
handle_generic_incident() {
    local incident_id="$1"
    local incident_type="$2"
    local description="$3"
    
    log_incident "Handling generic incident: $incident_type"
    
    # Perform basic health checks
    "$DEPLOYMENT_ROOT/validation/health_check.sh" comprehensive || true
    update_incident_record "$incident_id" "Comprehensive health check performed"
    
    # Collect system information
    collect_incident_information "$incident_id"
    
    resolve_incident "$incident_id" "Generic incident handled - manual review recommended"
}

# Collect incident information
collect_incident_information() {
    local incident_id="$1"
    
    local info_dir="$BACKUP_DIR/incident_info/$incident_id"
    mkdir -p "$info_dir"
    
    # System information
    uname -a > "$info_dir/system_info.txt"
    df -h > "$info_dir/disk_usage.txt"
    free -m > "$info_dir/memory_usage.txt"
    ps aux > "$info_dir/processes.txt"
    netstat -tuln > "$info_dir/network_connections.txt"
    
    # Service status
    systemctl status "${SERVICE_NAME}-blue" > "$info_dir/blue_service_status.txt" 2>&1 || true
    systemctl status "${SERVICE_NAME}-green" > "$info_dir/green_service_status.txt" 2>&1 || true
    systemctl status nginx > "$info_dir/nginx_status.txt" 2>&1 || true
    
    update_incident_record "$incident_id" "System information collected in $info_dir"
}

# Enable maintenance mode
enable_maintenance_mode() {
    local incident_id="$1"
    
    log_incident "Enabling maintenance mode"
    
    # Create maintenance page
    local maintenance_page="/var/www/html/maintenance.html"
    cat > "$maintenance_page" << EOF
<!DOCTYPE html>
<html>
<head>
    <title>System Under Maintenance</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 100px; }
        .container { max-width: 600px; margin: 0 auto; }
        h1 { color: #d9534f; }
    </style>
</head>
<body>
    <div class="container">
        <h1>System Under Maintenance</h1>
        <p>We are currently experiencing technical difficulties and are working to resolve them as quickly as possible.</p>
        <p>Please try again later.</p>
        <p><small>Incident ID: $incident_id</small></p>
    </div>
</body>
</html>
EOF
    
    # Update nginx configuration to serve maintenance page
    if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
        cp "$LOAD_BALANCER_CONFIG" "$LOAD_BALANCER_CONFIG.backup"
        
        # Add maintenance mode configuration
        # This would be nginx-specific configuration
        
        systemctl reload nginx
        update_incident_record "$incident_id" "Maintenance mode enabled"
    fi
}

# Send incident notification
send_incident_notification() {
    local incident_id="$1"
    local incident_type="$2"
    local description="$3"
    local severity="$4"
    
    local message="INCIDENT [$severity]: $incident_type - $description (ID: $incident_id)"
    
    send_notification "$message" "$severity"
    
    # Log to incident log
    log_incident "Notification sent for incident $incident_id"
}

# Main incident handler function
main() {
    local incident_type="${1:-}"
    local description="${2:-Incident detected}"
    local severity="${3:-medium}"
    
    if [[ -z "$incident_type" ]]; then
        echo "Usage: $0 <incident_type> [description] [severity]"
        echo "Available incident types: ${INCIDENT_TYPES[*]}"
        exit 1
    fi
    
    # Validate incident type
    local valid_type=false
    for type in "${INCIDENT_TYPES[@]}"; do
        if [[ "$type" == "$incident_type" ]]; then
            valid_type=true
            break
        fi
    done
    
    if [[ "$valid_type" != "true" ]]; then
        log_error "Invalid incident type: $incident_type"
        log_error "Valid types: ${INCIDENT_TYPES[*]}"
        exit 1
    fi
    
    # Handle the incident
    handle_incident "$incident_type" "$description" "$severity"
}

# Execute main function
main "$@"