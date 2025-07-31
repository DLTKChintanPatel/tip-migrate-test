#!/bin/bash

# Blue-Green Deployment Script
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

# Blue-Green deployment state
CURRENT_ENV=""
TARGET_ENV=""
DEPLOYMENT_VERSION=""
LOCK_ID=""

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

# Determine current and target environments
determine_environments() {
    log_info "Determining current deployment environment..."
    
    # Check which environment is currently active
    local blue_health=$(check_service_health localhost "$BLUE_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null && echo "healthy" || echo "unhealthy")
    local green_health=$(check_service_health localhost "$GREEN_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null && echo "healthy" || echo "unhealthy")
    
    # Check load balancer configuration to see which is active
    local active_port=""
    if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
        active_port=$(grep -oP "proxy_pass.*:(\d+)" "$LOAD_BALANCER_CONFIG" | grep -oP "\d+" | head -1 || echo "")
    fi
    
    if [[ "$active_port" == "$BLUE_ENV_PORT" ]]; then
        CURRENT_ENV="blue"
        TARGET_ENV="green"
    elif [[ "$active_port" == "$GREEN_ENV_PORT" ]]; then
        CURRENT_ENV="green"
        TARGET_ENV="blue"
    else
        # Default to blue as current if neither is clearly active
        if [[ "$blue_health" == "healthy" ]]; then
            CURRENT_ENV="blue"
            TARGET_ENV="green"
        else
            CURRENT_ENV="green"
            TARGET_ENV="blue"
        fi
    fi
    
    log_info "Current environment: $CURRENT_ENV"
    log_info "Target environment: $TARGET_ENV"
}

# Deploy to target environment
deploy_to_target() {
    local version="$1"
    DEPLOYMENT_VERSION="$version"
    
    log_info "Deploying version $version to $TARGET_ENV environment..."
    
    # Determine target port
    local target_port
    if [[ "$TARGET_ENV" == "blue" ]]; then
        target_port="$BLUE_ENV_PORT"
    else
        target_port="$GREEN_ENV_PORT"
    fi
    
    # Stop target environment service if running
    local service_name="${SERVICE_NAME}-${TARGET_ENV}"
    if is_service_running "$service_name"; then
        log_info "Stopping $service_name service..."
        systemctl stop "$service_name"
        wait_for_service_stop "$service_name" 60
    fi
    
    # Deploy application files
    deploy_application_files "$version" "$TARGET_ENV"
    
    # Update configuration for target environment
    update_environment_config "$TARGET_ENV" "$target_port"
    
    # Run database migrations if needed
    run_database_migrations "$version"
    
    # Start target environment service
    log_info "Starting $service_name service..."
    systemctl start "$service_name"
    
    # Wait for service to be ready
    log_info "Waiting for $TARGET_ENV environment to be ready..."
    if ! check_service_health localhost "$target_port" "$APP_READINESS_ENDPOINT" "$HEALTH_CHECK_RETRIES" "$HEALTH_CHECK_INTERVAL"; then
        error "Target environment failed to start properly"
        return 1
    fi
    
    log_info "Target environment is ready"
}

# Deploy application files
deploy_application_files() {
    local version="$1"
    local env="$2"
    
    local build_path="$BUILD_DIR/tipqa-$version.tar.gz"
    local env_deployment_dir="$DEPLOYMENT_DIR/$env"
    
    # Verify build exists
    if [[ ! -f "$build_path" ]]; then
        log_error "Build file not found: $build_path"
        return 1
    fi
    
    # Create deployment directory
    mkdir -p "$env_deployment_dir"
    
    # Backup current deployment if it exists
    if [[ -d "$env_deployment_dir/current" ]]; then
        local backup_path="$env_deployment_dir/backup-$(date +%Y%m%d_%H%M%S)"
        log_info "Backing up current deployment to $backup_path"
        mv "$env_deployment_dir/current" "$backup_path"
    fi
    
    # Extract new version
    log_info "Extracting $build_path to $env_deployment_dir"
    mkdir -p "$env_deployment_dir/current"
    tar -xzf "$build_path" -C "$env_deployment_dir/current" --strip-components=1
    
    # Set proper permissions
    chown -R "$SERVICE_USER:$SERVICE_GROUP" "$env_deployment_dir/current"
    chmod -R 755 "$env_deployment_dir/current"
    
    # Create version file
    echo "$version" > "$env_deployment_dir/current/VERSION"
    
    log_info "Application files deployed successfully"
}

# Update environment configuration
update_environment_config() {
    local env="$1"
    local port="$2"
    
    local config_file="$DEPLOYMENT_DIR/$env/current/config/application.properties"
    local env_config_file="$DEPLOYMENT_DIR/$env/current/config/application-$env.properties"
    
    # Create environment-specific configuration
    cat > "$env_config_file" << EOF
# Environment: $env
# Generated: $(date)

server.port=$port
app.environment=$env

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
websocket.port=$WS_PORT
websocket.path=$WS_PATH
websocket.heartbeat.interval=$WS_HEARTBEAT_INTERVAL

# Lock Configuration
lock.timeout=$LOCK_TIMEOUT
lock.refresh.interval=$LOCK_REFRESH_INTERVAL
lock.cleanup.interval=$LOCK_CLEANUP_INTERVAL

# Monitoring Configuration
metrics.port=$METRICS_PORT
monitoring.interval=$MONITORING_INTERVAL

# Security Configuration
ssl.enabled=$SSL_ENABLED
ssl.cert.path=$SSL_CERT_PATH
ssl.key.path=$SSL_KEY_PATH
EOF
    
    log_info "Environment configuration updated for $env"
}

# Run database migrations
run_database_migrations() {
    local version="$1"
    
    log_info "Running database migrations for version $version..."
    
    # Run migration safety checks first
    if ! "$DEPLOYMENT_ROOT/validation/db_migration_check.sh" "$version"; then
        log_error "Database migration safety checks failed"
        return 1
    fi
    
    # Execute migrations based on database type
    case "$DB_TYPE" in
        "oracle")
            run_oracle_migrations "$version"
            ;;
        "sqlserver")
            run_sqlserver_migrations "$version"
            ;;
        *)
            log_error "Unsupported database type: $DB_TYPE"
            return 1
            ;;
    esac
    
    log_info "Database migrations completed successfully"
}

# Run Oracle migrations
run_oracle_migrations() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/oracle"
    
    # Find migration files for this version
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

# Run SQL Server migrations
run_sqlserver_migrations() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/sqlserver"
    
    # Find migration files for this version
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

# Switch traffic to target environment
switch_traffic() {
    log_info "Switching traffic to $TARGET_ENV environment..."
    
    # Determine target port
    local target_port
    if [[ "$TARGET_ENV" == "blue" ]]; then
        target_port="$BLUE_ENV_PORT"
    else
        target_port="$GREEN_ENV_PORT"
    fi
    
    # Backup load balancer configuration
    backup_file "$LOAD_BALANCER_CONFIG"
    
    # Update load balancer configuration
    local temp_config="/tmp/nginx-tipqa-$(date +%s)"
    sed "s/:$BLUE_ENV_PORT/:$target_port/g; s/:$GREEN_ENV_PORT/:$target_port/g" "$LOAD_BALANCER_CONFIG" > "$temp_config"
    
    # Validate new configuration
    if nginx -t -c "$temp_config" 2>/dev/null; then
        mv "$temp_config" "$LOAD_BALANCER_CONFIG"
        
        # Reload nginx configuration
        if systemctl reload nginx; then
            log_info "Traffic switched to $TARGET_ENV environment successfully"
        else
            log_error "Failed to reload nginx configuration"
            return 1
        fi
    else
        log_error "Invalid nginx configuration generated"
        rm -f "$temp_config"
        return 1
    fi
    
    # Wait for traffic to settle
    sleep 10
    
    # Verify the switch worked
    if check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 3 5; then
        log_info "Traffic switch verification successful"
        return 0
    else
        log_error "Traffic switch verification failed"
        return 1
    fi
}

# Cleanup old environment
cleanup_old_environment() {
    log_info "Cleaning up old environment: $CURRENT_ENV"
    
    local old_service="${SERVICE_NAME}-${CURRENT_ENV}"
    
    # Stop old service
    if is_service_running "$old_service"; then
        log_info "Stopping old service: $old_service"
        systemctl stop "$old_service"
        wait_for_service_stop "$old_service" 60
    fi
    
    # Keep old environment for rollback purposes
    log_info "Old environment kept for potential rollback"
}

# Main deployment function
main() {
    local version="$1"
    
    if [[ -z "$version" ]]; then
        log_error "Version parameter required"
        exit 1
    fi
    
    log_info "Starting blue-green deployment for version $version"
    
    # Acquire deployment lock
    LOCK_ID=$(acquire_deployment_lock)
    if [[ -z "$LOCK_ID" ]]; then
        log_error "Failed to acquire deployment lock"
        exit 1
    fi
    
    trap 'release_deployment_lock "deployment_lock" "$LOCK_ID"' EXIT
    
    # Send deployment start notification
    send_notification "Blue-green deployment started for version $version" "info"
    
    try {
        # Determine environments
        determine_environments
        
        # Deploy to target environment
        deploy_to_target "$version"
        
        # Run post-deployment validation on target
        "$DEPLOYMENT_ROOT/validation/environment_validation.sh" "$TARGET_ENV"
        
        # Switch traffic to target environment
        switch_traffic
        
        # Run final validation
        "$DEPLOYMENT_ROOT/validation/post_deployment_validation.sh" "$version"
        
        # Cleanup old environment
        cleanup_old_environment
        
        # Update current version
        set_current_version "$version"
        
        log_info "Blue-green deployment completed successfully"
        send_notification "Blue-green deployment completed successfully for version $version" "success"
        
    } catch {
        log_error "Blue-green deployment failed, initiating rollback..."
        send_notification "Blue-green deployment failed for version $version, rolling back" "error"
        
        # Trigger rollback
        "$DEPLOYMENT_ROOT/rollback/execute_rollback.sh" "Blue-green deployment failure"
        
        exit 1
    }
}

# Bash doesn't have try/catch, so we'll use a function and check return codes
try() {
    "$@"
}

catch() {
    local exit_code=$?
    if [[ $exit_code -ne 0 ]]; then
        "$@"
    fi
    return $exit_code
}

# Execute main function
main "$@"