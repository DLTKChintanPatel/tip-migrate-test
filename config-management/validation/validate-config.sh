#!/bin/bash

# Configuration Validation Script for Distributed Lock System
# Validates configuration files across all environments
# Author: Configuration Management Agent
# Version: 1.0.0

set -euo pipefail

# Script configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_ROOT="${SCRIPT_DIR}/../environments"
VALIDATION_LOG="${SCRIPT_DIR}/validation.log"
JAVA_VALIDATOR="${SCRIPT_DIR}/ConfigurationValidator.java"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "${VALIDATION_LOG}"
}

# Error handling
error_exit() {
    echo -e "${RED}ERROR: $1${NC}" >&2
    log "ERROR: $1"
    exit 1
}

# Success message
success() {
    echo -e "${GREEN}SUCCESS: $1${NC}"
    log "SUCCESS: $1"
}

# Warning message
warning() {
    echo -e "${YELLOW}WARNING: $1${NC}"
    log "WARNING: $1"
}

# Info message
info() {
    echo -e "${BLUE}INFO: $1${NC}"
    log "INFO: $1"
}

# Initialize validation log
init_validation() {
    echo "=== Configuration Validation Started at $(date) ===" > "${VALIDATION_LOG}"
    info "Starting configuration validation process"
    info "Configuration root: ${CONFIG_ROOT}"
    info "Validation log: ${VALIDATION_LOG}"
}

# Validate file existence and permissions
validate_file_basics() {
    local config_file="$1"
    local env_name="$2"
    
    if [[ ! -f "$config_file" ]]; then
        error_exit "Configuration file not found: $config_file"
    fi
    
    if [[ ! -r "$config_file" ]]; then
        error_exit "Configuration file not readable: $config_file"
    fi
    
    # Check file size (should not be empty, should not be too large)
    local file_size=$(stat -f%z "$config_file" 2>/dev/null || stat -c%s "$config_file" 2>/dev/null)
    if [[ $file_size -eq 0 ]]; then
        error_exit "Configuration file is empty: $config_file"
    fi
    
    if [[ $file_size -gt 1048576 ]]; then  # 1MB limit
        warning "Configuration file is unusually large (${file_size} bytes): $config_file"
    fi
    
    success "Basic file validation passed for $env_name environment"
}

# Validate configuration syntax
validate_syntax() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating syntax for $env_name environment"
    
    # Check for required properties format
    if ! grep -q "^environment\.name=" "$config_file"; then
        error_exit "Missing environment.name property in $config_file"
    fi
    
    # Check for valid property format (key=value)
    local invalid_lines=$(grep -n "^[^#]" "$config_file" | grep -v "^[0-9]*:[a-zA-Z0-9._-]*=" || true)
    if [[ -n "$invalid_lines" ]]; then
        warning "Found potentially invalid property lines in $config_file:"
        echo "$invalid_lines"
    fi
    
    # Check for duplicate keys
    local duplicate_keys=$(grep "^[^#]" "$config_file" | cut -d'=' -f1 | sort | uniq -d)
    if [[ -n "$duplicate_keys" ]]; then
        error_exit "Found duplicate configuration keys: $duplicate_keys"
    fi
    
    success "Syntax validation passed for $env_name environment"
}

# Validate required configuration keys
validate_required_keys() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating required keys for $env_name environment"
    
    # Define required keys
    local required_keys=(
        "environment.name"
        "environment.id"
        "redis.host"
        "redis.port"
        "websocket.servers"
        "distributed.lock.timeout.seconds"
        "database.port"
        "database.name"
        "logging.level.root"
        "monitoring.enabled"
    )
    
    # Special handling for production environment database host
    if [[ "$env_name" == "prod" ]]; then
        required_keys+=("database.primary.host")
    else
        required_keys+=("database.host")
    fi
    
    local missing_keys=()
    
    for key in "${required_keys[@]}"; do
        if ! grep -q "^${key}=" "$config_file"; then
            missing_keys+=("$key")
        fi
    done
    
    if [[ ${#missing_keys[@]} -gt 0 ]]; then
        error_exit "Missing required configuration keys in $env_name: ${missing_keys[*]}"
    fi
    
    success "Required keys validation passed for $env_name environment"
}

# Validate environment-specific requirements
validate_environment_specific() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating environment-specific requirements for $env_name"
    
    case "$env_name" in
        "prod")
            # Production-specific validations
            local prod_required=("ssl.enabled" "backup.enabled" "failover.enabled")
            for key in "${prod_required[@]}"; do
                if ! grep -q "^${key}=true" "$config_file"; then
                    error_exit "Production environment requires $key to be enabled"
                fi
            done
            
            # Check for development settings in production
            if grep -q "feature.debug.mode.enabled=true" "$config_file"; then
                error_exit "Debug mode should be disabled in production"
            fi
            
            if grep -q "feature.test.mode.enabled=true" "$config_file"; then
                error_exit "Test mode should be disabled in production"
            fi
            ;;
            
        "staging")
            # Staging-specific validations
            if ! grep -q "^ssl.enabled=true" "$config_file"; then
                error_exit "SSL must be enabled in staging environment"
            fi
            ;;
            
        "dev")
            # Development-specific validations
            if ! grep -q "^feature.debug.mode.enabled=" "$config_file"; then
                warning "Debug mode configuration not found in development environment"
            fi
            ;;
    esac
    
    success "Environment-specific validation passed for $env_name"
}

# Validate security configuration
validate_security() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating security configuration for $env_name environment"
    
    # Check for password placeholders
    if grep -q "password.*=.*password" "$config_file"; then
        error_exit "Found placeholder passwords in $config_file - passwords must be properly configured"
    fi
    
    # Check for weak JWT secrets
    local jwt_secret=$(grep "^jwt.secret=" "$config_file" | cut -d'=' -f2)
    if [[ -n "$jwt_secret" && ${#jwt_secret} -lt 32 ]]; then
        error_exit "JWT secret is too short (minimum 32 characters required)"
    fi
    
    # Production security checks
    if [[ "$env_name" == "prod" ]]; then
        if grep -qi "dev\|test\|demo" "$config_file"; then
            warning "Production config contains development/test keywords - please review"
        fi
        
        # Check SSL configuration
        if grep -q "^ssl.enabled=true" "$config_file"; then
            if ! grep -q "^ssl.keystore.path=" "$config_file"; then
                error_exit "SSL keystore path must be configured when SSL is enabled"
            fi
        fi
    fi
    
    success "Security validation passed for $env_name environment"
}

# Validate network configuration
validate_network() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating network configuration for $env_name environment"
    
    # Validate port numbers
    local ports=$(grep "\.port=" "$config_file" | cut -d'=' -f2)
    for port in $ports; do
        if [[ ! "$port" =~ ^[0-9]+$ ]] || [[ $port -lt 1 ]] || [[ $port -gt 65535 ]]; then
            error_exit "Invalid port number: $port"
        fi
    done
    
    # Validate host names
    local hosts=$(grep "\.host=" "$config_file" | cut -d'=' -f2)
    for host in $hosts; do
        if [[ ! "$host" =~ ^[a-zA-Z0-9.-]+$ ]]; then
            error_exit "Invalid host name format: $host"
        fi
    done
    
    success "Network configuration validation passed for $env_name environment"
}

# Validate performance settings
validate_performance() {
    local config_file="$1"
    local env_name="$2"
    
    info "Validating performance configuration for $env_name environment"
    
    # Check thread pool configuration
    local core_size=$(grep "^thread.pool.core.size=" "$config_file" | cut -d'=' -f2)
    local max_size=$(grep "^thread.pool.max.size=" "$config_file" | cut -d'=' -f2)
    
    if [[ -n "$core_size" && -n "$max_size" ]]; then
        if [[ $core_size -gt $max_size ]]; then
            error_exit "Thread pool core size ($core_size) cannot be greater than max size ($max_size)"
        fi
    fi
    
    # Environment-specific performance checks
    case "$env_name" in
        "prod")
            if [[ -n "$core_size" && $core_size -lt 20 ]]; then
                warning "Production thread pool core size might be too low: $core_size"
            fi
            ;;
    esac
    
    success "Performance configuration validation passed for $env_name environment"
}

# Validate single environment
validate_environment() {
    local env_name="$1"
    local config_file="${CONFIG_ROOT}/${env_name}/distributed-lock-config.properties"
    
    info "Starting validation for $env_name environment"
    info "Configuration file: $config_file"
    
    # Run all validation checks
    validate_file_basics "$config_file" "$env_name"
    validate_syntax "$config_file" "$env_name"
    validate_required_keys "$config_file" "$env_name"
    validate_environment_specific "$config_file" "$env_name"
    validate_security "$config_file" "$env_name"
    validate_network "$config_file" "$env_name"
    validate_performance "$config_file" "$env_name"
    
    success "All validations passed for $env_name environment"
}

# Cross-environment validation
validate_cross_environment() {
    info "Performing cross-environment validation"
    
    local environments=("dev" "staging" "prod")
    
    # Check environment naming consistency
    for env in "${environments[@]}"; do
        local config_file="${CONFIG_ROOT}/${env}/distributed-lock-config.properties"
        local env_name=$(grep "^environment.name=" "$config_file" | cut -d'=' -f2)
        local env_id=$(grep "^environment.id=" "$config_file" | cut -d'=' -f2)
        
        case "$env" in
            "dev")
                if [[ "$env_name" != "development" ]]; then
                    error_exit "Development environment name mismatch: expected 'development', got '$env_name'"
                fi
                ;;
            "staging")
                if [[ "$env_name" != "staging" ]]; then
                    error_exit "Staging environment name mismatch: expected 'staging', got '$env_name'"
                fi
                ;;
            "prod")
                if [[ "$env_name" != "production" ]]; then
                    error_exit "Production environment name mismatch: expected 'production', got '$env_name'"
                fi
                ;;
        esac
    done
    
    success "Cross-environment validation passed"
}

# Generate validation report
generate_report() {
    local report_file="${SCRIPT_DIR}/validation-report-$(date +%Y%m%d-%H%M%S).txt"
    
    info "Generating validation report: $report_file"
    
    {
        echo "=== Configuration Validation Report ==="
        echo "Generated: $(date)"
        echo "Script: $0"
        echo "Configuration Root: $CONFIG_ROOT"
        echo ""
        echo "=== Validation Log ==="
        cat "$VALIDATION_LOG"
    } > "$report_file"
    
    success "Validation report generated: $report_file"
}

# Main validation function
main() {
    local environment="${1:-all}"
    
    init_validation
    
    if [[ "$environment" == "all" ]]; then
        info "Validating all environments"
        
        for env in dev staging prod; do
            echo ""
            echo "========================================"
            echo "Validating $env environment"
            echo "========================================"
            validate_environment "$env"
        done
        
        echo ""
        echo "========================================"
        echo "Cross-environment validation"
        echo "========================================"
        validate_cross_environment
        
    else
        info "Validating single environment: $environment"
        validate_environment "$environment"
    fi
    
    generate_report
    
    echo ""
    success "Configuration validation completed successfully!"
    info "Check validation report and log for details"
}

# Help function
show_help() {
    cat << EOF
Configuration Validation Script

Usage: $0 [environment]

Arguments:
  environment    Environment to validate (dev, staging, prod, or all)
                Default: all

Examples:
  $0              # Validate all environments
  $0 all          # Validate all environments
  $0 dev          # Validate development environment only
  $0 staging      # Validate staging environment only
  $0 prod         # Validate production environment only

Options:
  -h, --help      Show this help message

EOF
}

# Handle command line arguments
case "${1:-all}" in
    -h|--help)
        show_help
        exit 0
        ;;
    dev|staging|prod|all)
        main "$1"
        ;;
    *)
        error_exit "Invalid environment: $1. Use 'dev', 'staging', 'prod', or 'all'"
        ;;
esac