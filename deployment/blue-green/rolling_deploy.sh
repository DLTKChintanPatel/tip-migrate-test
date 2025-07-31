#!/bin/bash

# Rolling Deployment Script
# Agent 12: Production Deployment Orchestration Agent
# Alternative deployment strategy for gradual rollout

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

# Rolling deployment configuration
DEPLOYMENT_VERSION=""
LOCK_ID=""
INSTANCES=("blue" "green")  # Can be extended for more instances
BATCH_SIZE="${ROLLING_BATCH_SIZE:-1}"
BATCH_DELAY="${ROLLING_BATCH_DELAY:-30}"

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

# Get instance port
get_instance_port() {
    local instance="$1"
    case "$instance" in
        "blue") echo "$BLUE_ENV_PORT" ;;
        "green") echo "$GREEN_ENV_PORT" ;;
        *) echo "8080" ;;
    esac
}

# Deploy to single instance
deploy_instance() {
    local instance="$1"
    local version="$2"
    local port
    port=$(get_instance_port "$instance")
    
    log_info "Deploying version $version to instance: $instance (port: $port)"
    
    # Remove instance from load balancer
    remove_from_load_balancer "$instance" "$port"
    
    # Stop instance service
    local service_name="${SERVICE_NAME}-${instance}"
    if is_service_running "$service_name"; then
        log_info "Stopping service: $service_name"
        systemctl stop "$service_name"
        wait_for_service_stop "$service_name" 60
    fi
    
    # Deploy application files
    deploy_application_files "$version" "$instance"
    
    # Update instance configuration
    update_instance_config "$instance" "$port"
    
    # Start instance service
    log_info "Starting service: $service_name"
    systemctl start "$service_name"
    
    # Wait for instance to be ready
    log_info "Waiting for instance $instance to be ready..."
    if ! check_service_health localhost "$port" "$APP_READINESS_ENDPOINT" "$HEALTH_CHECK_RETRIES" "$HEALTH_CHECK_INTERVAL"; then
        log_error "Instance $instance failed to start properly"
        return 1
    fi
    
    # Add instance back to load balancer
    add_to_load_balancer "$instance" "$port"
    
    # Verify instance is serving traffic
    sleep 5
    if ! check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 3 2; then
        log_error "Instance $instance health check failed after adding to load balancer"
        return 1
    fi
    
    log_info "Instance $instance deployment completed successfully"
    return 0
}

# Deploy application files for instance
deploy_application_files() {
    local version="$1"
    local instance="$2"
    
    local build_path="$BUILD_DIR/tipqa-$version.tar.gz"
    local instance_deployment_dir="$DEPLOYMENT_DIR/$instance"
    
    # Verify build exists
    if [[ ! -f "$build_path" ]]; then
        log_error "Build file not found: $build_path"
        return 1
    fi
    
    # Create deployment directory
    mkdir -p "$instance_deployment_dir"
    
    # Backup current deployment if it exists
    if [[ -d "$instance_deployment_dir/current" ]]; then
        local backup_path="$instance_deployment_dir/backup-$(date +%Y%m%d_%H%M%S)"
        log_info "Backing up current deployment to $backup_path"
        mv "$instance_deployment_dir/current" "$backup_path"
    fi
    
    # Extract new version
    log_info "Extracting $build_path to $instance_deployment_dir"
    mkdir -p "$instance_deployment_dir/current"
    tar -xzf "$build_path" -C "$instance_deployment_dir/current" --strip-components=1
    
    # Set proper permissions
    chown -R "$SERVICE_USER:$SERVICE_GROUP" "$instance_deployment_dir/current"
    chmod -R 755 "$instance_deployment_dir/current"
    
    # Create version file
    echo "$version" > "$instance_deployment_dir/current/VERSION"
    
    log_info "Application files deployed successfully for instance $instance"
}

# Update instance configuration
update_instance_config() {
    local instance="$1"
    local port="$2"
    
    local config_file="$DEPLOYMENT_DIR/$instance/current/config/application.properties"
    local instance_config_file="$DEPLOYMENT_DIR/$instance/current/config/application-$instance.properties"
    
    # Create instance-specific configuration
    cat > "$instance_config_file" << EOF
# Instance: $instance
# Port: $port
# Generated: $(date)

server.port=$port
app.instance=$instance
app.environment=$DEPLOYMENT_ENV

# Database Configuration
db.type=$DB_TYPE
db.host=$DB_HOST
db.port=$DB_PORT
db.name=$DB_NAME
db.user=$DB_USER

# Redis Configuration
redis.host=$REDIS_HOST
redis.port=$REDIS_PORT
redis.db=$REDIS_DB
redis.channel=$REDIS_CHANNEL

# WebSocket Configuration
websocket.port=$((WS_PORT + ${instance: -1}))  # Increment port per instance
websocket.path=$WS_PATH
websocket.heartbeat.interval=$WS_HEARTBEAT_INTERVAL

# Lock Configuration
lock.timeout=$LOCK_TIMEOUT
lock.refresh.interval=$LOCK_REFRESH_INTERVAL
lock.cleanup.interval=$LOCK_CLEANUP_INTERVAL

# Monitoring Configuration
metrics.port=$((METRICS_PORT + ${instance: -1}))  # Increment port per instance
monitoring.interval=$MONITORING_INTERVAL

# Security Configuration  
ssl.enabled=$SSL_ENABLED
ssl.cert.path=$SSL_CERT_PATH
ssl.key.path=$SSL_KEY_PATH
EOF
    
    log_info "Instance configuration updated for $instance"
}

# Remove instance from load balancer
remove_from_load_balancer() {
    local instance="$1"
    local port="$2"
    
    log_info "Removing instance $instance (port: $port) from load balancer"
    
    # Backup current configuration
    backup_file "$LOAD_BALANCER_CONFIG"
    
    # Create temporary configuration without this instance
    local temp_config="/tmp/nginx-rolling-$(date +%s)"
    
    # Remove or comment out the upstream server for this instance
    sed "/server.*:$port/s/^/#/" "$LOAD_BALANCER_CONFIG" > "$temp_config"
    
    # Validate and apply configuration
    if nginx -t -c "$temp_config" 2>/dev/null; then
        mv "$temp_config" "$LOAD_BALANCER_CONFIG"
        systemctl reload nginx
        log_info "Instance $instance removed from load balancer"
    else
        log_error "Failed to create valid nginx configuration"
        rm -f "$temp_config"
        return 1
    fi
    
    # Wait for connections to drain
    sleep "$BATCH_DELAY"
}

# Add instance to load balancer
add_to_load_balancer() {
    local instance="$1"
    local port="$2"
    
    log_info "Adding instance $instance (port: $port) to load balancer"
    
    # Backup current configuration
    backup_file "$LOAD_BALANCER_CONFIG"
    
    # Create temporary configuration with this instance enabled
    local temp_config="/tmp/nginx-rolling-$(date +%s)"
    
    # Enable the upstream server for this instance
    sed "/server.*:$port/s/^#//" "$LOAD_BALANCER_CONFIG" > "$temp_config"
    
    # Validate and apply configuration
    if nginx -t -c "$temp_config" 2>/dev/null; then
        mv "$temp_config" "$LOAD_BALANCER_CONFIG"
        systemctl reload nginx
        log_info "Instance $instance added to load balancer"
    else
        log_error "Failed to create valid nginx configuration"
        rm -f "$temp_config"
        return 1
    fi
}

# Validate deployment across all instances
validate_deployment() {
    local version="$1"
    log_info "Validating deployment across all instances..."
    
    local failed_instances=()
    
    for instance in "${INSTANCES[@]}"; do
        local port
        port=$(get_instance_port "$instance")
        
        log_info "Validating instance: $instance (port: $port)"
        
        # Check health
        if ! check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 3 5; then
            log_error "Health check failed for instance: $instance"
            failed_instances+=("$instance")
            continue
        fi
        
        # Check version
        local instance_version
        instance_version=$(http_get "http://localhost:$port/version" 5 2>/dev/null | jq -r '.version // empty' || echo "")
        
        if [[ "$instance_version" != "$version" ]]; then
            log_error "Version mismatch for instance $instance: expected $version, got $instance_version"
            failed_instances+=("$instance")
            continue
        fi
        
        log_info "Instance $instance validation successful"
    done
    
    if [[ ${#failed_instances[@]} -gt 0 ]]; then
        log_error "Validation failed for instances: ${failed_instances[*]}"
        return 1
    fi
    
    log_info "All instances validated successfully"
    return 0
}

# Rollback failed instances
rollback_failed_instances() {
    local failed_instances=("$@")
    
    for instance in "${failed_instances[@]}"; do
        log_info "Rolling back instance: $instance"
        
        local port
        port=$(get_instance_port "$instance")
        
        # Remove from load balancer
        remove_from_load_balancer "$instance" "$port"
        
        # Stop service
        local service_name="${SERVICE_NAME}-${instance}"
        if is_service_running "$service_name"; then
            systemctl stop "$service_name"
            wait_for_service_stop "$service_name" 30
        fi
        
        # Restore backup
        local instance_deployment_dir="$DEPLOYMENT_DIR/$instance"
        local backup_dir
        backup_dir=$(find "$instance_deployment_dir" -maxdepth 1 -name "backup-*" -type d | sort -r | head -1)
        
        if [[ -n "$backup_dir" && -d "$backup_dir" ]]; then
            log_info "Restoring backup for instance $instance: $backup_dir"
            rm -rf "$instance_deployment_dir/current"
            mv "$backup_dir" "$instance_deployment_dir/current"
        else
            log_error "No backup found for instance $instance"
            continue
        fi
        
        # Start service
        systemctl start "$service_name"
        
        # Wait for readiness
        if check_service_health localhost "$port" "$APP_READINESS_ENDPOINT" 5 10; then
            # Add back to load balancer
            add_to_load_balancer "$instance" "$port"
            log_info "Instance $instance rollback completed"
        else
            log_error "Instance $instance failed to start after rollback"
        fi
    done
}

# Main rolling deployment function
main() {
    local version="$1"
    
    if [[ -z "$version" ]]; then
        log_error "Version parameter required"
        exit 1
    fi
    
    DEPLOYMENT_VERSION="$version"
    
    log_info "Starting rolling deployment for version $version"
    log_info "Batch size: $BATCH_SIZE, Batch delay: ${BATCH_DELAY}s"
    
    # Acquire deployment lock
    LOCK_ID=$(acquire_deployment_lock)
    if [[ -z "$LOCK_ID" ]]; then
        log_error "Failed to acquire deployment lock"
        exit 1
    fi
    
    trap 'release_deployment_lock "deployment_lock" "$LOCK_ID"' EXIT
    
    # Send deployment start notification
    send_notification "Rolling deployment started for version $version" "info"
    
    # Run database migrations once before deploying instances
    log_info "Running database migrations for version $version..."
    if ! "$DEPLOYMENT_ROOT/validation/db_migration_check.sh" "$version"; then
        log_error "Database migration safety checks failed"
        send_notification "Rolling deployment failed: database migration safety checks failed" "error"
        exit 1
    fi
    
    # Execute migrations
    case "$DB_TYPE" in
        "oracle")
            run_oracle_migrations "$version"
            ;;
        "sqlserver")
            run_sqlserver_migrations "$version"
            ;;
    esac
    
    # Deploy instances in batches
    local failed_instances=()
    local batch_start=0
    
    while [[ $batch_start -lt ${#INSTANCES[@]} ]]; do
        local batch_end=$((batch_start + BATCH_SIZE))
        if [[ $batch_end -gt ${#INSTANCES[@]} ]]; then
            batch_end=${#INSTANCES[@]}
        fi
        
        log_info "Deploying batch: instances ${batch_start} to $((batch_end - 1))"
        
        # Deploy instances in current batch
        for ((i=batch_start; i<batch_end; i++)); do
            local instance="${INSTANCES[i]}"
            
            if ! deploy_instance "$instance" "$version"; then
                log_error "Deployment failed for instance: $instance"
                failed_instances+=("$instance")
            fi
        done
        
        # If any instance in the batch failed, stop and rollback
        if [[ ${#failed_instances[@]} -gt 0 ]]; then
            log_error "Batch deployment failed, rolling back failed instances"
            rollback_failed_instances "${failed_instances[@]}"
            send_notification "Rolling deployment failed for version $version" "error"
            exit 1
        fi
        
        # Wait before next batch (except for the last batch)
        batch_start=$batch_end
        if [[ $batch_start -lt ${#INSTANCES[@]} ]]; then
            log_info "Waiting ${BATCH_DELAY}s before next batch..."
            sleep "$BATCH_DELAY"
        fi
    done
    
    # Final validation
    if ! validate_deployment "$version"; then
        log_error "Final validation failed, initiating rollback"
        send_notification "Rolling deployment validation failed for version $version" "error"
        "$DEPLOYMENT_ROOT/rollback/execute_rollback.sh" "Rolling deployment validation failure"
        exit 1
    fi
    
    # Update current version
    set_current_version "$version"
    
    log_info "Rolling deployment completed successfully"
    send_notification "Rolling deployment completed successfully for version $version" "success"
}

# Include migration functions (same as blue-green deploy)
run_oracle_migrations() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/oracle"
    
    local migration_files=()
    mapfile -t migration_files < <(find "$migration_dir" -name "*$version*.sql" | sort)
    
    if [[ ${#migration_files[@]} -eq 0 ]]; then
        log_info "No Oracle migration files found for version $version"
        return 0
    fi
    
    for migration_file in "${migration_files[@]}"; do
        log_info "Executing Oracle migration: $(basename "$migration_file")"
        
        if ! sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" @"$migration_file"; then
            log_error "Oracle migration failed: $(basename "$migration_file")"
            return 1
        fi
    done
}

run_sqlserver_migrations() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/sqlserver"
    
    local migration_files=()
    mapfile -t migration_files < <(find "$migration_dir" -name "*$version*.sql" | sort)
    
    if [[ ${#migration_files[@]} -eq 0 ]]; then
        log_info "No SQL Server migration files found for version $version"
        return 0
    fi
    
    for migration_file in "${migration_files[@]}"; do
        log_info "Executing SQL Server migration: $(basename "$migration_file")"
        
        if ! sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" -i "$migration_file"; then
            log_error "SQL Server migration failed: $(basename "$migration_file")"
            return 1
        fi
    done
}

# Execute main function
main "$@"