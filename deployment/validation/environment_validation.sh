#!/bin/bash

# Environment Validation Script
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

# Validate specific environment (blue or green)
validate_environment() {
    local env="$1"
    
    if [[ -z "$env" ]]; then
        log_error "Environment parameter required (blue|green)"
        return 1
    fi
    
    log_info "Starting validation for $env environment..."
    
    local validation_failed=false
    
    # Validate environment setup
    validate_environment_setup "$env" || validation_failed=true
    
    # Validate application deployment
    validate_application_deployment "$env" || validation_failed=true
    
    # Validate service health
    validate_service_health "$env" || validation_failed=true
    
    # Validate configuration
    validate_environment_configuration "$env" || validation_failed=true
    
    # Validate file permissions
    validate_file_permissions "$env" || validation_failed=true
    
    # Validate application functionality
    validate_application_functionality "$env" || validation_failed=true
    
    if [[ "$validation_failed" == "true" ]]; then
        log_error "Environment validation failed for $env"
        return 1
    else
        log_info "Environment validation passed for $env"
        return 0
    fi
}

# Validate environment setup
validate_environment_setup() {
    local env="$1"
    local env_dir="$DEPLOYMENT_DIR/$env"
    
    log_info "Validating environment setup for $env..."
    
    # Check environment directory exists
    if [[ ! -d "$env_dir" ]]; then
        log_error "Environment directory does not exist: $env_dir"
        return 1
    fi
    
    # Check current deployment directory
    if [[ ! -d "$env_dir/current" ]]; then
        log_error "Current deployment directory does not exist: $env_dir/current"
        return 1
    fi
    
    # Check version file
    if [[ ! -f "$env_dir/current/VERSION" ]]; then
        log_error "VERSION file does not exist in $env environment"
        return 1
    fi
    
    local version=$(cat "$env_dir/current/VERSION")
    log_info "Environment $env version: $version"
    
    # Check required application files
    local required_files=("config/application.properties")
    
    for file in "${required_files[@]}"; do
        if [[ ! -f "$env_dir/current/$file" ]]; then
            log_error "Required file missing in $env environment: $file"
            return 1
        else
            log_info "Required file found: $file"
        fi
    done
    
    # Check required directories
    local required_dirs=("config" "lib" "logs")
    
    for dir in "${required_dirs[@]}"; do
        if [[ ! -d "$env_dir/current/$dir" ]]; then
            log_warn "Expected directory missing in $env environment: $dir"
        else
            log_info "Required directory found: $dir"
        fi
    done
    
    log_info "Environment setup validation passed for $env"
    return 0
}

# Validate application deployment
validate_application_deployment() {
    local env="$1"
    local env_dir="$DEPLOYMENT_DIR/$env"
    
    log_info "Validating application deployment for $env..."
    
    # Check if application files are properly extracted
    local file_count
    file_count=$(find "$env_dir/current" -type f | wc -l)
    
    log_info "Environment $env contains $file_count files"
    
    if [[ "$file_count" -lt 10 ]]; then
        log_error "Environment $env seems to have too few files: $file_count"
        return 1
    fi
    
    # Check for Java/application files (adjust based on your application type)
    if [[ -d "$env_dir/current/lib" ]]; then
        local jar_count
        jar_count=$(find "$env_dir/current/lib" -name "*.jar" | wc -l)
        log_info "Environment $env contains $jar_count JAR files"
        
        if [[ "$jar_count" -eq 0 ]]; then
            log_warn "No JAR files found in $env environment"
        fi
    fi
    
    # Check main application executable/script
    local main_script="$env_dir/current/bin/start.sh"
    if [[ -f "$main_script" ]]; then
        if [[ -x "$main_script" ]]; then
            log_info "Main application script is executable: $main_script"
        else
            log_error "Main application script is not executable: $main_script"
            return 1
        fi
    else
        log_warn "Main application script not found: $main_script"
    fi
    
    log_info "Application deployment validation passed for $env"
    return 0
}

# Validate service health
validate_service_health() {
    local env="$1"
    local service_name="${SERVICE_NAME}-${env}"
    
    log_info "Validating service health for $env..."
    
    # Determine port for this environment
    local port
    if [[ "$env" == "blue" ]]; then
        port="$BLUE_ENV_PORT"
    else
        port="$GREEN_ENV_PORT"
    fi
    
    # Check if service is supposed to be running
    local service_should_run=false
    
    # Check if this is the active environment by checking load balancer config
    if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
        if grep -q ":$port" "$LOAD_BALANCER_CONFIG"; then
            service_should_run=true
            log_info "Environment $env appears to be active (found in load balancer config)"
        else
            log_info "Environment $env appears to be standby (not in load balancer config)"
        fi
    fi
    
    # Check service status
    if systemctl is-active --quiet "$service_name"; then
        log_info "Service $service_name is running"
        
        # If service is running, it should be healthy
        if check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 3 5; then
            log_info "Service $service_name is healthy on port $port"
        else
            log_error "Service $service_name is running but not healthy on port $port"
            return 1
        fi
        
        # Check readiness
        if check_service_health localhost "$port" "$APP_READINESS_ENDPOINT" 3 5; then
            log_info "Service $service_name is ready on port $port"
        else
            log_warn "Service $service_name is not ready on port $port"
        fi
        
    else
        log_info "Service $service_name is not running"
        
        if [[ "$service_should_run" == "true" ]]; then
            log_error "Service $service_name should be running but is not"
            return 1
        fi
    fi
    
    log_info "Service health validation passed for $env"
    return 0
}

# Validate environment configuration
validate_environment_configuration() {
    local env="$1"
    local env_dir="$DEPLOYMENT_DIR/$env"
    
    log_info "Validating configuration for $env..."
    
    # Check main configuration file
    local config_file="$env_dir/current/config/application.properties"
    
    if [[ ! -f "$config_file" ]]; then
        log_error "Main configuration file not found: $config_file"
        return 1
    fi
    
    # Check environment-specific configuration
    local env_config_file="$env_dir/current/config/application-$env.properties"
    
    if [[ ! -f "$env_config_file" ]]; then
        log_error "Environment-specific configuration file not found: $env_config_file"
        return 1
    fi
    
    # Validate configuration values
    local required_configs=(
        "server.port"
        "app.environment"
        "db.host"
        "redis.host"
    )
    
    for config in "${required_configs[@]}"; do
        if grep -q "^$config=" "$env_config_file"; then
            local value=$(grep "^$config=" "$env_config_file" | cut -d'=' -f2-)
            log_info "Configuration $config = $value"
        else
            log_error "Required configuration missing: $config"
            return 1
        fi
    done
    
    # Validate port configuration
    local configured_port
    configured_port=$(grep "^server.port=" "$env_config_file" | cut -d'=' -f2)
    
    local expected_port
    if [[ "$env" == "blue" ]]; then
        expected_port="$BLUE_ENV_PORT"
    else
        expected_port="$GREEN_ENV_PORT"
    fi
    
    if [[ "$configured_port" == "$expected_port" ]]; then
        log_info "Port configuration is correct for $env: $configured_port"
    else
        log_error "Port configuration mismatch for $env: expected $expected_port, got $configured_port"
        return 1
    fi
    
    # Validate environment setting
    local configured_env
    configured_env=$(grep "^app.environment=" "$env_config_file" | cut -d'=' -f2)
    
    if [[ "$configured_env" == "$env" ]]; then
        log_info "Environment configuration is correct: $configured_env"
    else
        log_error "Environment configuration mismatch: expected $env, got $configured_env"
        return 1
    fi
    
    log_info "Configuration validation passed for $env"
    return 0
}

# Validate file permissions
validate_file_permissions() {
    local env="$1"
    local env_dir="$DEPLOYMENT_DIR/$env"
    
    log_info "Validating file permissions for $env..."
    
    # Check ownership
    local owner
    owner=$(stat -f "%Su" "$env_dir/current" 2>/dev/null || stat -c "%U" "$env_dir/current" 2>/dev/null)
    
    if [[ "$owner" == "$SERVICE_USER" ]]; then
        log_info "Correct ownership for $env: $owner"
    else
        log_error "Incorrect ownership for $env: expected $SERVICE_USER, got $owner"
        return 1
    fi
    
    # Check directory permissions
    local dir_perms
    dir_perms=$(stat -f "%Lp" "$env_dir/current" 2>/dev/null || stat -c "%a" "$env_dir/current" 2>/dev/null)
    
    if [[ "$dir_perms" =~ ^75[0-9]$ ]]; then
        log_info "Correct directory permissions for $env: $dir_perms"
    else
        log_warn "Directory permissions for $env: $dir_perms (expected 755)"
    fi
    
    # Check executable files
    local executable_files=()
    mapfile -t executable_files < <(find "$env_dir/current" -name "*.sh" -o -name "start" -o -name "run")
    
    for file in "${executable_files[@]}"; do
        if [[ -x "$file" ]]; then
            log_info "Executable file has correct permissions: $(basename "$file")"
        else
            log_warn "Executable file may need execute permissions: $(basename "$file")"
        fi
    done
    
    # Check log directory permissions
    local log_dir="$env_dir/current/logs"
    if [[ -d "$log_dir" ]]; then
        if [[ -w "$log_dir" ]]; then
            log_info "Log directory is writable: $log_dir"
        else
            log_error "Log directory is not writable: $log_dir"
            return 1
        fi
    fi
    
    log_info "File permissions validation passed for $env"
    return 0
}

# Validate application functionality
validate_application_functionality() {
    local env="$1"
    
    log_info "Validating application functionality for $env..."
    
    # Determine port for this environment
    local port
    if [[ "$env" == "blue" ]]; then
        port="$BLUE_ENV_PORT"
    else
        port="$GREEN_ENV_PORT"
    fi
    
    # Check if service is running before testing functionality
    local service_name="${SERVICE_NAME}-${env}"
    if ! systemctl is-active --quiet "$service_name"; then
        log_info "Service $service_name is not running, skipping functionality tests"
        return 0
    fi
    
    # Test version endpoint
    local version_response
    version_response=$(http_get "http://localhost:$port/version" 5 2>/dev/null || echo "")
    
    if [[ -n "$version_response" ]]; then
        local app_version
        app_version=$(echo "$version_response" | jq -r '.version // empty' 2>/dev/null || echo "")
        
        if [[ -n "$app_version" ]]; then
            log_info "Application version endpoint working: $app_version"
        else
            log_warn "Version endpoint responded but version not found"
        fi
    else
        log_warn "Version endpoint not responding for $env on port $port"
    fi
    
    # Test health endpoint (already tested in service health)
    if check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 1 3; then
        log_info "Health endpoint working for $env"
    else
        log_warn "Health endpoint not working for $env"
    fi
    
    # Test readiness endpoint
    if check_service_health localhost "$port" "$APP_READINESS_ENDPOINT" 1 3; then
        log_info "Readiness endpoint working for $env"
    else
        log_warn "Readiness endpoint not working for $env"
    fi
    
    # Test metrics endpoint if available
    local metrics_port
    if [[ "$env" == "blue" ]]; then
        metrics_port=$((METRICS_PORT))
    else
        metrics_port=$((METRICS_PORT + 1))
    fi
    
    local metrics_response
    metrics_response=$(http_get "http://localhost:$metrics_port/metrics" 5 2>/dev/null || echo "")
    
    if [[ -n "$metrics_response" ]]; then
        log_info "Metrics endpoint working for $env on port $metrics_port"
    else
        log_info "Metrics endpoint not available for $env (may not be configured)"
    fi
    
    # Test database connectivity from application perspective
    test_application_database_connectivity "$port"
    
    # Test Redis connectivity from application perspective  
    test_application_redis_connectivity "$port"
    
    log_info "Application functionality validation completed for $env"
    return 0
}

# Test application database connectivity
test_application_database_connectivity() {
    local port="$1"
    
    # This would typically hit an application endpoint that tests database connectivity
    # For now, we'll use a simple approach
    local db_health_response
    db_health_response=$(http_get "http://localhost:$port/health/db" 5 2>/dev/null || echo "")
    
    if [[ -n "$db_health_response" ]]; then
        local db_status
        db_status=$(echo "$db_health_response" | jq -r '.status // empty' 2>/dev/null || echo "")
        
        if [[ "$db_status" == "UP" || "$db_status" == "healthy" ]]; then
            log_info "Application database connectivity is healthy"
        else
            log_warn "Application database connectivity may have issues: $db_status"
        fi
    else
        log_info "Application database health endpoint not available"
    fi
}

# Test application Redis connectivity
test_application_redis_connectivity() {
    local port="$1"
    
    # This would typically hit an application endpoint that tests Redis connectivity
    local redis_health_response
    redis_health_response=$(http_get "http://localhost:$port/health/redis" 5 2>/dev/null || echo "")
    
    if [[ -n "$redis_health_response" ]]; then
        local redis_status
        redis_status=$(echo "$redis_health_response" | jq -r '.status // empty' 2>/dev/null || echo "")
        
        if [[ "$redis_status" == "UP" || "$redis_status" == "healthy" ]]; then
            log_info "Application Redis connectivity is healthy"
        else
            log_warn "Application Redis connectivity may have issues: $redis_status"
        fi
    else
        log_info "Application Redis health endpoint not available"
    fi
}

# Compare environments
compare_environments() {
    log_info "Comparing blue and green environments..."
    
    # Get versions
    local blue_version=""
    local green_version=""
    
    if [[ -f "$DEPLOYMENT_DIR/blue/current/VERSION" ]]; then
        blue_version=$(cat "$DEPLOYMENT_DIR/blue/current/VERSION")
    fi
    
    if [[ -f "$DEPLOYMENT_DIR/green/current/VERSION" ]]; then
        green_version=$(cat "$DEPLOYMENT_DIR/green/current/VERSION")
    fi
    
    log_info "Blue environment version: ${blue_version:-"not deployed"}"
    log_info "Green environment version: ${green_version:-"not deployed"}"
    
    # Check which environment is active
    local active_env="unknown"
    if [[ -f "$LOAD_BALANCER_CONFIG" ]]; then
        if grep -q ":$BLUE_ENV_PORT" "$LOAD_BALANCER_CONFIG"; then
            active_env="blue"
        elif grep -q ":$GREEN_ENV_PORT" "$LOAD_BALANCER_CONFIG"; then
            active_env="green"
        fi
    fi
    
    log_info "Active environment: $active_env"
    
    # Check service status
    local blue_service="${SERVICE_NAME}-blue"
    local green_service="${SERVICE_NAME}-green"
    
    local blue_status="stopped"
    local green_status="stopped"
    
    if systemctl is-active --quiet "$blue_service"; then
        blue_status="running"
    fi
    
    if systemctl is-active --quiet "$green_service"; then
        green_status="running"
    fi
    
    log_info "Blue service status: $blue_status"
    log_info "Green service status: $green_status"
    
    # Health check comparison
    local blue_health="unhealthy"
    local green_health="unhealthy"
    
    if check_service_health localhost "$BLUE_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null; then
        blue_health="healthy"
    fi
    
    if check_service_health localhost "$GREEN_ENV_PORT" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null; then
        green_health="healthy"
    fi
    
    log_info "Blue health status: $blue_health"
    log_info "Green health status: $green_health"
}

# Generate environment validation report
generate_validation_report() {
    local env="$1"
    local report_file="$BACKUP_DIR/environment_validation_${env}_$(date +%Y%m%d_%H%M%S).txt"
    
    log_info "Generating environment validation report for $env..."
    
    cat > "$report_file" << EOF
# Environment Validation Report: $env
Generated: $(date)
Environment: $DEPLOYMENT_ENV

## Environment Information
- Name: $env
- Directory: $DEPLOYMENT_DIR/$env
- Service: ${SERVICE_NAME}-${env}
- Port: $(if [[ "$env" == "blue" ]]; then echo "$BLUE_ENV_PORT"; else echo "$GREEN_ENV_PORT"; fi)

## Version Information
$(if [[ -f "$DEPLOYMENT_DIR/$env/current/VERSION" ]]; then
    echo "- Version: $(cat "$DEPLOYMENT_DIR/$env/current/VERSION")"
else
    echo "- Version: Not deployed"
fi)

## Service Status
$(if systemctl is-active --quiet "${SERVICE_NAME}-${env}"; then
    echo "- Service Status: Running"
else
    echo "- Service Status: Stopped"
fi)

## Health Status
$(local port; if [[ "$env" == "blue" ]]; then port="$BLUE_ENV_PORT"; else port="$GREEN_ENV_PORT"; fi
if check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 1 1 2>/dev/null; then
    echo "- Health Status: Healthy"
else
    echo "- Health Status: Unhealthy"
fi)

## File System
- Deployment Directory: $(if [[ -d "$DEPLOYMENT_DIR/$env/current" ]]; then echo "Present"; else echo "Missing"; fi)
- Configuration Files: $(if [[ -f "$DEPLOYMENT_DIR/$env/current/config/application-$env.properties" ]]; then echo "Present"; else echo "Missing"; fi)
- Permissions: $(stat -f "%Su:%Sg %Lp" "$DEPLOYMENT_DIR/$env/current" 2>/dev/null || stat -c "%U:%G %a" "$DEPLOYMENT_DIR/$env/current" 2>/dev/null || echo "Unable to determine")

## Validation Result
$(if validate_environment "$env" >/dev/null 2>&1; then echo "PASSED"; else echo "FAILED"; fi)

Generated by: Agent 12 - Production Deployment Orchestration Agent
EOF
    
    log_info "Environment validation report generated: $report_file"
    echo "$report_file"
}

# Main validation function
main() {
    local env="${1:-}"
    local action="${2:-validate}"
    
    case "$action" in
        "validate")
            if [[ -z "$env" ]]; then
                log_error "Environment parameter required for validation (blue|green)"
                exit 1
            fi
            
            if validate_environment "$env"; then
                log_info "Environment validation PASSED for $env"
                
                # Generate report
                local report_file
                report_file=$(generate_validation_report "$env")
                log_info "Validation report: $report_file"
                
                exit 0
            else
                log_error "Environment validation FAILED for $env"
                
                # Generate report anyway
                generate_validation_report "$env" >/dev/null 2>&1
                
                exit 1
            fi
            ;;
        "compare")
            compare_environments
            ;;
        *)
            echo "Usage: $0 <environment> [action]"
            echo "  environment: blue|green"
            echo "  action: validate|compare (default: validate)"
            exit 1
            ;;
    esac
}

# Execute main function
main "$@"