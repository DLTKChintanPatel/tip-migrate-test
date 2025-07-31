#!/bin/bash

# Rollback Execution Script
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

# Rollback state
ROLLBACK_REASON=""
CURRENT_VERSION=""
TARGET_VERSION=""
LOCK_ID=""

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

log_warn() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] WARN: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

# Determine rollback target
determine_rollback_target() {
    log_info "Determining rollback target..."
    
    CURRENT_VERSION=$(get_current_version)
    log_info "Current version: $CURRENT_VERSION"
    
    # Find the most recent stable version to rollback to
    local version_history_file="$DEPLOYMENT_DIR/version_history.log"
    
    if [[ -f "$version_history_file" ]]; then
        # Get the previous version from history
        TARGET_VERSION=$(grep -v "^$CURRENT_VERSION" "$version_history_file" | tail -n 1 | awk '{print $1}' || echo "")
    fi
    
    if [[ -z "$TARGET_VERSION" ]]; then
        # Fallback: find backup directories
        local backup_dirs=()
        mapfile -t backup_dirs < <(find "$DEPLOYMENT_DIR" -maxdepth 2 -name "backup-*" -type d | sort -r)
        
        if [[ ${#backup_dirs[@]} -gt 0 ]]; then
            local latest_backup="${backup_dirs[0]}"
            TARGET_VERSION=$(basename "$(dirname "$latest_backup")")
            log_info "Using backup directory for rollback target: $latest_backup"
        else
            log_error "No rollback target found"
            return 1
        fi
    fi
    
    log_info "Rollback target version: $TARGET_VERSION"
    return 0
}

# Create rollback point
create_rollback_point() {
    log_info "Creating rollback point for current state..."
    
    local rollback_point_dir="$BACKUP_DIR/rollback_points"
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local rollback_point="$rollback_point_dir/rollback_${CURRENT_VERSION}_${timestamp}"
    
    mkdir -p "$rollback_point"
    
    # Backup current deployment state
    if [[ -d "$DEPLOYMENT_DIR/blue/current" ]]; then
        cp -r "$DEPLOYMENT_DIR/blue/current" "$rollback_point/blue"
    fi
    
    if [[ -d "$DEPLOYMENT_DIR/green/current" ]]; then
        cp -r "$DEPLOYMENT_DIR/green/current" "$rollback_point/green"
    fi
    
    # Backup configuration files
    if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
        cp "$LOAD_BALANCER_CONFIG" "$rollback_point/nginx.conf"
    fi
    
    # Create rollback metadata
    cat > "$rollback_point/metadata.json" << EOF
{
    "timestamp": "$(date -Iseconds)",
    "current_version": "$CURRENT_VERSION",
    "reason": "$ROLLBACK_REASON",
    "rollback_point": "$rollback_point"
}
EOF
    
    log_info "Rollback point created: $rollback_point"
}

# Execute application rollback
execute_application_rollback() {
    log_info "Executing application rollback to version $TARGET_VERSION..."
    
    # Determine current active environment
    local active_env="blue"
    local standby_env="green"
    
    # Check which environment is currently active
    local blue_health=$(check_service_health localhost "$BLUE_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null && echo "healthy" || echo "unhealthy")
    local green_health=$(check_service_health localhost "$GREEN_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null && echo "healthy" || echo "unhealthy")
    
    if [[ "$green_health" == "healthy" ]]; then
        active_env="green"
        standby_env="blue"
    fi
    
    log_info "Active environment: $active_env, Standby environment: $standby_env"
    
    # Restore standby environment with target version
    restore_environment "$standby_env" "$TARGET_VERSION"
    
    # Start standby environment
    start_environment "$standby_env"
    
    # Validate standby environment
    if ! validate_environment "$standby_env"; then
        log_error "Standby environment validation failed"
        return 1
    fi
    
    # Switch traffic to standby environment
    switch_traffic_to_environment "$standby_env"
    
    # Stop old active environment
    stop_environment "$active_env"
    
    log_info "Application rollback completed successfully"
}

# Restore environment from backup
restore_environment() {
    local env="$1"
    local version="$2"
    
    log_info "Restoring $env environment to version $version..."
    
    local env_dir="$DEPLOYMENT_DIR/$env"
    local backup_dirs=()
    
    # Find backup for target version
    mapfile -t backup_dirs < <(find "$env_dir" -maxdepth 1 -name "backup-*" -type d | sort -r)
    
    local target_backup=""
    for backup_dir in "${backup_dirs[@]}"; do
        if [[ -f "$backup_dir/VERSION" ]]; then
            local backup_version=$(cat "$backup_dir/VERSION")
            if [[ "$backup_version" == "$version" ]]; then
                target_backup="$backup_dir"
                break
            fi
        fi
    done
    
    if [[ -z "$target_backup" ]]; then
        log_error "No backup found for version $version in environment $env"
        return 1
    fi
    
    log_info "Using backup: $target_backup"
    
    # Stop service if running
    local service_name="${SERVICE_NAME}-${env}"
    if is_service_running "$service_name"; then
        log_info "Stopping service: $service_name"
        systemctl stop "$service_name"
        wait_for_service_stop "$service_name" 60
    fi
    
    # Remove current deployment
    if [[ -d "$env_dir/current" ]]; then
        rm -rf "$env_dir/current"
    fi
    
    # Restore from backup
    cp -r "$target_backup" "$env_dir/current"
    
    # Set proper permissions
    chown -R "$SERVICE_USER:$SERVICE_GROUP" "$env_dir/current"
    chmod -R 755 "$env_dir/current"
    
    log_info "Environment $env restored to version $version"
}

# Start environment
start_environment() {
    local env="$1"
    local service_name="${SERVICE_NAME}-${env}"
    
    log_info "Starting environment: $env"
    
    # Start service
    systemctl start "$service_name"
    
    # Wait for service to be ready
    local port
    if [[ "$env" == "blue" ]]; then
        port="$BLUE_ENV_PORT"
    else
        port="$GREEN_ENV_PORT"
    fi
    
    if ! check_service_health localhost "$port" "$APP_READINESS_ENDPOINT" "$HEALTH_CHECK_RETRIES" "$HEALTH_CHECK_INTERVAL"; then
        log_error "Environment $env failed to start"
        return 1
    fi
    
    log_info "Environment $env started successfully"
}

# Stop environment
stop_environment() {
    local env="$1"
    local service_name="${SERVICE_NAME}-${env}"
    
    log_info "Stopping environment: $env"
    
    if is_service_running "$service_name"; then
        systemctl stop "$service_name"
        wait_for_service_stop "$service_name" 60
    fi
    
    log_info "Environment $env stopped"
}

# Validate environment
validate_environment() {
    local env="$1"
    
    log_info "Validating environment: $env"
    
    local port
    if [[ "$env" == "blue" ]]; then
        port="$BLUE_ENV_PORT"
    else
        port="$GREEN_ENV_PORT"
    fi
    
    # Health check
    if ! check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 3 5; then
        log_error "Health check failed for environment $env"
        return 1
    fi
    
    # Version check
    local actual_version
    actual_version=$(http_get "http://localhost:$port/version" 5 2>/dev/null | jq -r '.version // empty' || echo "")
    
    if [[ "$actual_version" != "$TARGET_VERSION" ]]; then
        log_error "Version mismatch in environment $env: expected $TARGET_VERSION, got $actual_version"
        return 1
    fi
    
    # Database connectivity check
    if ! "$DEPLOYMENT_ROOT/validation/db_connectivity_check.sh"; then
        log_error "Database connectivity check failed for environment $env"
        return 1
    fi
    
    log_info "Environment $env validation successful"
    return 0
}

# Switch traffic to environment
switch_traffic_to_environment() {
    local env="$1"
    
    log_info "Switching traffic to environment: $env"
    
    local target_port
    if [[ "$env" == "blue" ]]; then
        target_port="$BLUE_ENV_PORT"
    else
        target_port="$GREEN_ENV_PORT"
    fi
    
    # Backup current load balancer configuration
    backup_file "$LOAD_BALANCER_CONFIG"
    
    # Update load balancer configuration
    local temp_config="/tmp/nginx-rollback-$(date +%s)"
    sed "s/:$BLUE_ENV_PORT/:$target_port/g; s/:$GREEN_ENV_PORT/:$target_port/g" "$LOAD_BALANCER_CONFIG" > "$temp_config"
    
    # Validate and apply configuration
    if nginx -t -c "$temp_config" 2>/dev/null; then
        mv "$temp_config" "$LOAD_BALANCER_CONFIG"
        systemctl reload nginx
        log_info "Traffic switched to environment $env"
    else
        log_error "Failed to update load balancer configuration"
        rm -f "$temp_config"
        return 1
    fi
    
    # Verify traffic switch
    sleep 5
    if check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 3 5; then
        log_info "Traffic switch verification successful"
        return 0
    else
        log_error "Traffic switch verification failed"
        return 1
    fi
}

# Execute database rollback
execute_database_rollback() {
    log_info "Executing database rollback..."
    
    # Check if database rollback is needed
    local db_version
    db_version=$(get_database_version)
    
    if [[ "$db_version" == "$TARGET_VERSION" ]]; then
        log_info "Database is already at target version $TARGET_VERSION"
        return 0
    fi
    
    # Look for rollback scripts
    local rollback_dir="$PROJECT_ROOT/database/Rollback"
    local rollback_scripts=()
    
    case "$DB_TYPE" in
        "oracle")
            mapfile -t rollback_scripts < <(find "$rollback_dir/oracle" -name "*${CURRENT_VERSION}*.sql" 2>/dev/null | sort -r)
            ;;
        "sqlserver")
            mapfile -t rollback_scripts < <(find "$rollback_dir/sqlserver" -name "*${CURRENT_VERSION}*.sql" 2>/dev/null | sort -r)
            ;;
    esac
    
    if [[ ${#rollback_scripts[@]} -eq 0 ]]; then
        log_warn "No database rollback scripts found for version $CURRENT_VERSION"
        log_warn "Manual database intervention may be required"
        return 0
    fi
    
    # Backup database before rollback
    backup_database_for_rollback
    
    # Execute rollback scripts
    for script in "${rollback_scripts[@]}"; do
        log_info "Executing database rollback script: $(basename "$script")"
        
        case "$DB_TYPE" in
            "oracle")
                if ! sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" @"$script"; then
                    log_error "Database rollback script failed: $(basename "$script")"
                    return 1
                fi
                ;;
            "sqlserver")
                if ! sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" -i "$script"; then
                    log_error "Database rollback script failed: $(basename "$script")"
                    return 1
                fi
                ;;
        esac
    done
    
    log_info "Database rollback completed successfully"
}

# Get database version
get_database_version() {
    local version_table="DEPLOYMENT_VERSION"
    
    case "$DB_TYPE" in
        "oracle")
            echo "SELECT version FROM $version_table ORDER BY deployment_date DESC FETCH FIRST 1 ROWS ONLY;" | \
            sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
            tail -n 1 | tr -d ' '
            ;;
        "sqlserver")
            sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
            -Q "SELECT TOP 1 version FROM $version_table ORDER BY deployment_date DESC" \
            -h -1 2>/dev/null | tr -d ' ' | tail -n 1
            ;;
    esac
}

# Backup database for rollback
backup_database_for_rollback() {
    local backup_name="pre_rollback_${CURRENT_VERSION}_$(date +%Y%m%d_%H%M%S)"
    
    log_info "Creating database backup before rollback: $backup_name"
    
    case "$DB_TYPE" in
        "oracle")
            backup_oracle_database_for_rollback "$backup_name"
            ;;
        "sqlserver")
            backup_sqlserver_database_for_rollback "$backup_name"
            ;;
    esac
}

# Backup Oracle database for rollback
backup_oracle_database_for_rollback() {
    local backup_name="$1"
    local backup_dir="$BACKUP_DIR/database"
    
    mkdir -p "$backup_dir"
    
    local parfile="/tmp/exp_${backup_name}.par"
    cat > "$parfile" << EOF
USERID=$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME
DIRECTORY=DATA_PUMP_DIR
DUMPFILE=${backup_name}.dmp
LOGFILE=${backup_name}.log
SCHEMAS=$DB_USER
COMPRESSION=ALL
EOF
    
    if expdp parfile="$parfile"; then
        log_info "Oracle database backup completed"
        rm -f "$parfile"
    else
        log_error "Oracle database backup failed"
        rm -f "$parfile"
        return 1
    fi
}

# Backup SQL Server database for rollback
backup_sqlserver_database_for_rollback() {
    local backup_name="$1"
    local backup_dir="$BACKUP_DIR/database"
    local backup_file="$backup_dir/${backup_name}.bak"
    
    mkdir -p "$backup_dir"
    
    local backup_sql="BACKUP DATABASE [$DB_NAME] TO DISK = '$backup_file' 
                      WITH FORMAT, INIT, NAME = '$backup_name', 
                      SKIP, NOREWIND, NOUNLOAD, COMPRESSION, STATS = 10"
    
    if sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" -Q "$backup_sql"; then
        log_info "SQL Server database backup completed"
    else
        log_error "SQL Server database backup failed"
        return 1
    fi
}

# Update version tracking
update_version_tracking() {
    log_info "Updating version tracking..."
    
    # Update current version
    set_current_version "$TARGET_VERSION"
    
    # Log rollback event
    local version_history_file="$DEPLOYMENT_DIR/version_history.log"
    echo "$(date -Iseconds) $TARGET_VERSION ROLLBACK from $CURRENT_VERSION: $ROLLBACK_REASON" >> "$version_history_file"
    
    # Update Redis distributed state if available
    if check_redis_connection 1 1 2>/dev/null; then
        local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
        if [[ -n "$REDIS_PASSWORD" ]]; then
            redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
        fi
        
        $redis_cmd SET "tipqa:current_version" "$TARGET_VERSION" EX 3600 >/dev/null 2>&1 || true
        $redis_cmd PUBLISH "tipqa:deployment_events" "{\"event\":\"rollback\",\"from\":\"$CURRENT_VERSION\",\"to\":\"$TARGET_VERSION\",\"reason\":\"$ROLLBACK_REASON\",\"timestamp\":\"$(date -Iseconds)\"}" >/dev/null 2>&1 || true
    fi
    
    log_info "Version tracking updated"
}

# Send rollback notifications
send_rollback_notifications() {
    local status="$1"  # success or failure
    
    local message
    if [[ "$status" == "success" ]]; then
        message="Rollback completed successfully: $CURRENT_VERSION -> $TARGET_VERSION. Reason: $ROLLBACK_REASON"
    else
        message="Rollback FAILED: attempted $CURRENT_VERSION -> $TARGET_VERSION. Reason: $ROLLBACK_REASON"
    fi
    
    send_notification "$message" "$status"
    
    # Additional alerting for failed rollbacks
    if [[ "$status" == "failure" ]]; then
        log_error "CRITICAL: Rollback failed - manual intervention required"
        # Could trigger additional alerting mechanisms here
    fi
}

# Main rollback function
main() {
    local reason="${1:-Manual rollback requested}"
    ROLLBACK_REASON="$reason"
    
    log_info "Starting emergency rollback procedure"
    log_info "Reason: $ROLLBACK_REASON"
    
    # Acquire deployment lock
    LOCK_ID=$(acquire_deployment_lock "rollback_lock" "$ROLLBACK_TIMEOUT")
    if [[ -z "$LOCK_ID" ]]; then
        log_error "Failed to acquire rollback lock"
        exit 1
    fi
    
    trap 'release_deployment_lock "rollback_lock" "$LOCK_ID"' EXIT
    
    # Send rollback start notification
    send_notification "Emergency rollback initiated: $ROLLBACK_REASON" "warning"
    
    # Determine rollback target
    if ! determine_rollback_target; then
        send_rollback_notifications "failure"
        exit 1
    fi
    
    # Create rollback point for current state
    create_rollback_point
    
    # Execute rollback steps
    local rollback_success=true
    
    # Execute application rollback
    if ! execute_application_rollback; then
        log_error "Application rollback failed"
        rollback_success=false
    fi
    
    # Execute database rollback if application rollback succeeded
    if [[ "$rollback_success" == "true" ]]; then
        if ! execute_database_rollback; then
            log_error "Database rollback failed"
            rollback_success=false
        fi
    fi
    
    # Update version tracking if rollback succeeded
    if [[ "$rollback_success" == "true" ]]; then
        update_version_tracking
        
        # Final validation
        "$DEPLOYMENT_ROOT/validation/post_deployment_validation.sh" "$TARGET_VERSION"
        
        log_info "Rollback completed successfully"
        send_rollback_notifications "success"
    else
        log_error "Rollback failed - system may be in inconsistent state"
        send_rollback_notifications "failure"
        exit 1
    fi
}

# Execute main function
main "$@"