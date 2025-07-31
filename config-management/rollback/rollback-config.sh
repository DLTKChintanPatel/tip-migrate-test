#!/bin/bash

# Configuration Rollback Script for Distributed Lock System
# Manages rollback operations for configuration changes
# Author: Configuration Management Agent
# Version: 1.0.0

set -euo pipefail

# Script configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_ROOT="${SCRIPT_DIR}/../environments"
BACKUP_ROOT="${SCRIPT_DIR}/../backup"
ROLLBACK_LOG="${SCRIPT_DIR}/rollback.log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default configuration
DEFAULT_USER="tiptech"
DEFAULT_CONFIG_PATH="/opt/tiptech/config"
DEFAULT_SERVICE_NAME="distributed-lock-service"

# Server configuration
declare -A DEV_SERVERS=(
    ["dev-ws1"]="dev-ws1.tiptech.local"
    ["dev-ws2"]="dev-ws2.tiptech.local"
    ["dev-ws3"]="dev-ws3.tiptech.local"
)

declare -A STAGING_SERVERS=(
    ["staging-ws1"]="staging-ws1.tiptech.local"
    ["staging-ws2"]="staging-ws2.tiptech.local"
    ["staging-ws3"]="staging-ws3.tiptech.local"
)

declare -A PROD_SERVERS=(
    ["prod-ws1"]="prod-ws1.tiptech.local"
    ["prod-ws2"]="prod-ws2.tiptech.local"
    ["prod-ws3"]="prod-ws3.tiptech.local"
    ["prod-ws4"]="prod-ws4.tiptech.local"
    ["prod-ws5"]="prod-ws5.tiptech.local"
)

# Logging function
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "${ROLLBACK_LOG}"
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

# Initialize rollback system
init_rollback() {
    info "Initializing configuration rollback system"
    
    # Create necessary directories
    mkdir -p "${BACKUP_ROOT}"
    mkdir -p "$(dirname "$ROLLBACK_LOG")"
    
    # Initialize log file
    echo "=== Configuration Rollback System Started at $(date) ===" >> "${ROLLBACK_LOG}"
    
    success "Rollback system initialization completed"
}

# Create configuration backup
create_backup() {
    local environment="$1"
    local description="${2:-Automatic backup}"
    
    info "Creating configuration backup for $environment environment"
    
    # Validate environment
    case "$environment" in
        "dev"|"development")
            environment="dev"
            servers_ref="DEV_SERVERS"
            ;;
        "staging"|"stg")
            environment="staging"
            servers_ref="STAGING_SERVERS"
            ;;
        "prod"|"production")
            environment="prod"
            servers_ref="PROD_SERVERS"
            ;;
        *)
            error_exit "Invalid environment: $environment. Use 'dev', 'staging', or 'prod'"
            ;;
    esac
    
    local timestamp=$(date +%Y%m%d-%H%M%S)
    local backup_dir="${BACKUP_ROOT}/${environment}/${timestamp}"
    
    mkdir -p "$backup_dir"
    
    # Backup local configuration
    local config_file="${CONFIG_ROOT}/${environment}/distributed-lock-config.properties"
    if [[ -f "$config_file" ]]; then
        cp "$config_file" "${backup_dir}/distributed-lock-config.properties.local"
        success "Local configuration backed up"
    else
        warning "Local configuration file not found: $config_file"
    fi
    
    # Backup remote configurations
    declare -n servers=$servers_ref
    local backup_count=0
    local total_servers=${#servers[@]}
    
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        local remote_backup="${backup_dir}/distributed-lock-config.properties.${server_name}"
        
        info "Backing up configuration from $server_name ($server_host)"
        
        if scp "${DEFAULT_USER}@${server_host}:${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties" \
               "$remote_backup" 2>/dev/null; then
            success "Backup created for $server_name"
            ((backup_count++))
        else
            warning "Failed to backup configuration from $server_name (might not exist)"
        fi
    done
    
    # Create backup metadata
    create_backup_metadata "$backup_dir" "$environment" "$description" "$backup_count" "$total_servers"
    
    success "Backup completed: $backup_dir ($backup_count/$total_servers servers backed up)"
    echo "$backup_dir"
}

# Create backup metadata
create_backup_metadata() {
    local backup_dir="$1"
    local environment="$2"
    local description="$3"
    local backup_count="$4"
    local total_servers="$5"
    
    local metadata_file="${backup_dir}/backup-metadata.properties"
    
    cat > "$metadata_file" << EOF
# Configuration Backup Metadata
environment=$environment
timestamp=$(date -Iseconds)
description=$description
created.by=rollback-config.sh
backup.count=$backup_count
total.servers=$total_servers
backup.success.rate=$(( backup_count * 100 / total_servers ))%
host=$(hostname)
user=$(whoami)
EOF
    
    log "Backup metadata created: $metadata_file"
}

# List available backups
list_backups() {
    local environment="$1"
    
    info "Listing available backups for $environment environment"
    
    local backup_env_dir="${BACKUP_ROOT}/${environment}"
    
    if [[ ! -d "$backup_env_dir" ]]; then
        warning "No backup directory found for $environment environment"
        return 1
    fi
    
    echo ""
    echo "Available backups for $environment environment:"
    echo "=============================================="
    
    local backup_count=0
    
    # List backups in reverse chronological order (newest first)
    for backup_dir in $(find "$backup_env_dir" -maxdepth 1 -type d -name "????????-??????" | sort -r); do
        local timestamp=$(basename "$backup_dir")
        local metadata_file="${backup_dir}/backup-metadata.properties"
        
        ((backup_count++))
        
        echo ""
        echo "Backup #$backup_count:"
        echo "  Timestamp: $timestamp"
        echo "  Directory: $backup_dir"
        
        if [[ -f "$metadata_file" ]]; then
            local description=$(grep "^description=" "$metadata_file" | cut -d'=' -f2- || echo "No description")
            local success_rate=$(grep "^backup.success.rate=" "$metadata_file" | cut -d'=' -f2 || echo "Unknown")
            local backup_count_meta=$(grep "^backup.count=" "$metadata_file" | cut -d'=' -f2 || echo "Unknown")
            local total_servers=$(grep "^total.servers=" "$metadata_file" | cut -d'=' -f2 || echo "Unknown")
            
            echo "  Description: $description"
            echo "  Success Rate: $success_rate ($backup_count_meta/$total_servers servers)"
        fi
        
        # List backup files
        echo "  Files:"
        if ls "$backup_dir"/distributed-lock-config.properties.* &>/dev/null; then
            for file in "$backup_dir"/distributed-lock-config.properties.*; do
                local target=$(basename "$file" | sed 's/distributed-lock-config\.properties\.//')
                local file_size=$(stat -f %z "$file" 2>/dev/null || stat -c %s "$file" 2>/dev/null)
                echo "    - $target (${file_size} bytes)"
            done
        else
            echo "    - No backup files found"
        fi
    done
    
    if [[ $backup_count -eq 0 ]]; then
        warning "No backups found for $environment environment"
        return 1
    fi
    
    echo ""
    success "Found $backup_count backup(s) for $environment environment"
}

# Get latest backup
get_latest_backup() {
    local environment="$1"
    
    local backup_env_dir="${BACKUP_ROOT}/${environment}"
    
    if [[ ! -d "$backup_env_dir" ]]; then
        return 1
    fi
    
    # Find the most recent backup
    local latest_backup=$(find "$backup_env_dir" -maxdepth 1 -type d -name "????????-??????" | sort -r | head -n 1)
    
    if [[ -n "$latest_backup" ]]; then
        echo "$latest_backup"
        return 0
    fi
    
    return 1
}

# Validate backup before rollback
validate_backup() {
    local backup_dir="$1"
    
    info "Validating backup: $backup_dir"
    
    if [[ ! -d "$backup_dir" ]]; then
        warning "Backup directory does not exist: $backup_dir"
        return 1
    fi
    
    local validation_errors=0
    
    # Check for backup files
    if ! ls "$backup_dir"/distributed-lock-config.properties.* &>/dev/null; then
        warning "No backup files found in: $backup_dir"
        ((validation_errors++))
    fi
    
    # Validate each backup file
    for file in "$backup_dir"/distributed-lock-config.properties.*; do
        if [[ -f "$file" ]]; then
            local file_size=$(stat -f %z "$file" 2>/dev/null || stat -c %s "$file" 2>/dev/null)
            
            if [[ $file_size -eq 0 ]]; then
                warning "Backup file is empty: $file"
                ((validation_errors++))
            elif [[ $file_size -lt 100 ]]; then
                warning "Backup file is suspiciously small: $file ($file_size bytes)"
                ((validation_errors++))
            fi
            
            # Validate configuration syntax
            if ! grep -q "^environment\.name=" "$file" 2>/dev/null; then
                warning "Backup file appears to be invalid (missing environment.name): $file"
                ((validation_errors++))
            fi
        fi
    done
    
    if [[ $validation_errors -eq 0 ]]; then
        success "Backup validation passed"
        return 0
    else
        warning "Backup validation failed with $validation_errors error(s)"
        return 1
    fi
}

# Rollback to specific backup
rollback_to_backup() {
    local environment="$1"
    local backup_timestamp="$2"
    local skip_validation="${3:-false}"
    local skip_service_restart="${4:-false}"
    
    info "Starting rollback for $environment environment to backup: $backup_timestamp"
    
    # Validate environment
    case "$environment" in
        "dev"|"development")
            environment="dev"
            servers_ref="DEV_SERVERS"
            ;;
        "staging"|"stg") 
            environment="staging"
            servers_ref="STAGING_SERVERS"
            ;;
        "prod"|"production")
            environment="prod"
            servers_ref="PROD_SERVERS"
            ;;
        *)
            error_exit "Invalid environment: $environment. Use 'dev', 'staging', or 'prod'"
            ;;
    esac
    
    local backup_dir="${BACKUP_ROOT}/${environment}/${backup_timestamp}"
    
    if [[ ! -d "$backup_dir" ]]; then
        error_exit "Backup not found: $backup_dir"
    fi
    
    # Validate backup before rollback
    if [[ "$skip_validation" != "true" ]]; then
        if ! validate_backup "$backup_dir"; then
            error_exit "Backup validation failed, rollback aborted"
        fi
    fi
    
    # Create pre-rollback backup
    info "Creating pre-rollback backup"
    local pre_rollback_backup=$(create_backup "$environment" "Pre-rollback backup before restoring $backup_timestamp")
    success "Pre-rollback backup created: $pre_rollback_backup"
    
    # Perform rollback operations
    local rollback_success=true
    
    # Rollback local configuration
    local local_backup="${backup_dir}/distributed-lock-config.properties.local"
    if [[ -f "$local_backup" ]]; then
        local config_file="${CONFIG_ROOT}/${environment}/distributed-lock-config.properties"
        
        info "Rolling back local configuration"
        if cp "$local_backup" "$config_file"; then
            success "Local configuration rolled back successfully"
        else
            warning "Failed to rollback local configuration"
            rollback_success=false
        fi
    else
        warning "No local backup found for rollback"
    fi
    
    # Rollback remote configurations
    declare -n servers=$servers_ref
    local rollback_count=0
    local total_servers=${#servers[@]}
    
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        local remote_backup="${backup_dir}/distributed-lock-config.properties.${server_name}"
        
        if [[ -f "$remote_backup" ]]; then
            info "Rolling back configuration on $server_name ($server_host)"
            
            if scp "$remote_backup" "${DEFAULT_USER}@${server_host}:${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties"; then
                success "Configuration rolled back on $server_name"
                ((rollback_count++))
                
                # Restart service if requested
                if [[ "$skip_service_restart" != "true" ]]; then
                    restart_service "$server_name" "$server_host"
                fi
            else
                warning "Failed to rollback configuration on $server_name"
                rollback_success=false
            fi
        else
            warning "No backup found for server: $server_name"
        fi
    done
    
    # Validate configuration after rollback
    if [[ "$rollback_success" == "true" ]]; then
        info "Validating configuration after rollback"
        if validate_configuration_after_rollback "$environment"; then
            success "Post-rollback validation passed"
        else
            warning "Post-rollback validation failed"
            rollback_success=false
        fi
    fi
    
    # Report rollback results
    if [[ "$rollback_success" == "true" ]]; then
        success "Rollback completed successfully for $environment environment"
        success "Rollback summary: $rollback_count/$total_servers remote servers restored"
        log "ROLLBACK SUCCESS: environment=$environment, backup=$backup_timestamp, servers=$rollback_count/$total_servers"
    else
        warning "Rollback completed with errors for $environment environment"
        warning "Some operations may have failed - please check logs and verify system state"
        log "ROLLBACK PARTIAL: environment=$environment, backup=$backup_timestamp, servers=$rollback_count/$total_servers"
    fi
    
    return $([ "$rollback_success" == "true" ] && echo 0 || echo 1)
}

# Rollback to latest backup
rollback_to_latest() {
    local environment="$1"
    local skip_validation="${2:-false}"
    local skip_service_restart="${3:-false}"
    
    info "Rolling back to latest backup for $environment environment"
    
    local latest_backup=$(get_latest_backup "$environment")
    
    if [[ -z "$latest_backup" ]]; then
        error_exit "No backups found for $environment environment"
    fi
    
    local backup_timestamp=$(basename "$latest_backup")
    
    info "Latest backup found: $backup_timestamp"
    rollback_to_backup "$environment" "$backup_timestamp" "$skip_validation" "$skip_service_restart"
}

# Restart service on remote server
restart_service() {
    local server_name="$1"
    local server_host="$2"
    
    info "Restarting service on $server_name"
    
    if ssh "${DEFAULT_USER}@${server_host}" "sudo systemctl restart ${DEFAULT_SERVICE_NAME}" 2>/dev/null; then
        success "Service restarted on $server_name"
    else
        warning "Failed to restart service on $server_name (service might not exist)"
    fi
}

# Validate configuration after rollback
validate_configuration_after_rollback() {
    local environment="$1"
    
    local config_file="${CONFIG_ROOT}/${environment}/distributed-lock-config.properties"
    
    if [[ ! -f "$config_file" ]]; then
        warning "Configuration file not found after rollback: $config_file"
        return 1
    fi
    
    # Basic validation
    if ! grep -q "^environment\.name=" "$config_file"; then
        warning "Configuration file is missing environment.name after rollback"
        return 1
    fi
    
    # Environment consistency check
    local config_environment=$(grep "^environment\.name=" "$config_file" | cut -d'=' -f2)
    local expected_environment
    
    case "$environment" in
        "dev") expected_environment="development" ;;
        "staging") expected_environment="staging" ;;
        "prod") expected_environment="production" ;;
        *) expected_environment="$environment" ;;
    esac
    
    if [[ "$config_environment" != "$expected_environment" ]]; then
        warning "Environment mismatch after rollback: expected $expected_environment, got $config_environment"
        return 1
    fi
    
    # Run full validation if script exists
    local validation_script="${SCRIPT_DIR}/../validation/validate-config.sh"
    if [[ -x "$validation_script" ]]; then
        if "$validation_script" "$environment" &>/dev/null; then
            return 0
        else
            warning "Full configuration validation failed after rollback"
            return 1
        fi
    fi
    
    return 0
}

# Clean up old backups
cleanup_old_backups() {
    local environment="$1"
    local max_backups="${2:-10}"      # Keep last 10 backups by default
    local max_age_days="${3:-30}"     # Keep backups for 30 days by default
    
    info "Cleaning up old backups for $environment environment"
    info "Retention policy: keep last $max_backups backups, max age $max_age_days days"
    
    local backup_env_dir="${BACKUP_ROOT}/${environment}"
    
    if [[ ! -d "$backup_env_dir" ]]; then
        warning "No backup directory found for $environment environment"
        return 1
    fi
    
    # Get list of backups sorted by timestamp (newest first)
    local backups=($(find "$backup_env_dir" -maxdepth 1 -type d -name "????????-??????" | sort -r))
    local total_backups=${#backups[@]}
    
    info "Found $total_backups backup(s) for $environment environment"
    
    if [[ $total_backups -eq 0 ]]; then
        info "No backups to clean up"
        return 0
    fi
    
    local deleted_count=0
    local cutoff_date=$(date -d "$max_age_days days ago" +%Y%m%d-%H%M%S)
    
    # Keep the most recent backups and remove old ones
    for i in "${!backups[@]}"; do
        local backup_dir="${backups[$i]}"
        local backup_timestamp=$(basename "$backup_dir")
        
        local should_delete=false
        
        # Delete if beyond max backup count
        if [[ $i -ge $max_backups ]]; then
            should_delete=true
            info "Backup $backup_timestamp: beyond max count ($i >= $max_backups)"
        fi
        
        # Delete if older than max age
        if [[ "$backup_timestamp" < "$cutoff_date" ]]; then
            should_delete=true
            info "Backup $backup_timestamp: older than $max_age_days days"
        fi
        
        if [[ "$should_delete" == "true" ]]; then
            info "Deleting backup: $backup_timestamp"
            
            if rm -rf "$backup_dir"; then
                success "Deleted backup: $backup_timestamp"
                ((deleted_count++))
            else
                warning "Failed to delete backup: $backup_timestamp"
            fi
        else
            info "Keeping backup: $backup_timestamp"
        fi
    done
    
    success "Cleanup completed: deleted $deleted_count backup(s), kept $((total_backups - deleted_count)) backup(s)"
    log "BACKUP CLEANUP: environment=$environment, deleted=$deleted_count, kept=$((total_backups - deleted_count))"
}

# Show rollback status
show_status() {
    local environment="$1"
    
    info "Configuration rollback status for $environment environment"
    
    echo ""
    echo "Rollback Status for $environment environment:"
    echo "==========================================="
    
    # Show backup directory status
    local backup_env_dir="${BACKUP_ROOT}/${environment}"
    if [[ -d "$backup_env_dir" ]]; then
        local backup_count=$(find "$backup_env_dir" -maxdepth 1 -type d -name "????????-??????" | wc -l)
        echo "Backup directory: $backup_env_dir"
        echo "Available backups: $backup_count"
    else
        echo "Backup directory: Not found"
        echo "Available backups: 0"
    fi
    
    # Show latest backup info
    local latest_backup=$(get_latest_backup "$environment")
    if [[ -n "$latest_backup" ]]; then
        local latest_timestamp=$(basename "$latest_backup")
        echo "Latest backup: $latest_timestamp"
        
        local metadata_file="${latest_backup}/backup-metadata.properties"
        if [[ -f "$metadata_file" ]]; then
            local description=$(grep "^description=" "$metadata_file" | cut -d'=' -f2- || echo "No description")
            local success_rate=$(grep "^backup.success.rate=" "$metadata_file" | cut -d'=' -f2 || echo "Unknown")
            echo "Latest backup description: $description"
            echo "Latest backup success rate: $success_rate"
        fi
    else
        echo "Latest backup: None"
    fi
    
    # Show recent rollback activity
    echo ""
    echo "Recent rollback activity:"
    if [[ -f "$ROLLBACK_LOG" ]]; then
        grep "ROLLBACK" "$ROLLBACK_LOG" | tail -n 5 || echo "No recent rollback activity"
    else
        echo "No rollback log found"
    fi
}

# Show help
show_help() {
    cat << EOF
Configuration Rollback Script

Usage: $0 <command> [options]

Commands:
  backup <env> [description]      Create backup for environment
  list <env>                      List available backups
  rollback <env> <timestamp>      Rollback to specific backup
  rollback-latest <env>           Rollback to latest backup
  status <env>                    Show rollback status
  cleanup <env> [max] [days]      Clean up old backups
  validate <backup_dir>           Validate backup directory

Environments:
  dev, development                Development environment
  staging, stg                    Staging environment
  prod, production                Production environment

Options:
  --skip-validation              Skip backup validation before rollback
  --skip-service-restart         Skip service restart after rollback
  -h, --help                     Show this help message

Examples:
  $0 backup dev "Before config update"       # Create backup with description
  $0 list prod                               # List production backups
  $0 rollback staging 20240731-143022        # Rollback to specific backup
  $0 rollback-latest dev                     # Rollback to latest backup
  $0 cleanup prod 5 14                       # Keep 5 backups, max 14 days old

EOF
}

# Main script execution
main() {
    local command="${1:-}"
    
    if [[ -z "$command" ]]; then
        show_help
        exit 0
    fi
    
    init_rollback
    
    case "$command" in
        "backup")
            local environment="${2:-}"
            local description="${3:-Automatic backup}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for backup command"
            fi
            
            create_backup "$environment" "$description"
            ;;
        "list")
            local environment="${2:-}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for list command"
            fi
            
            list_backups "$environment"
            ;;
        "rollback")
            local environment="${2:-}"
            local timestamp="${3:-}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for rollback command"
            fi
            
            if [[ -z "$timestamp" ]]; then
                error_exit "Backup timestamp not specified for rollback command"
            fi
            
            # Parse additional options
            local skip_validation=false
            local skip_service_restart=false
            
            shift 3
            while [[ $# -gt 0 ]]; do
                case $1 in
                    --skip-validation)
                        skip_validation=true
                        shift
                        ;;
                    --skip-service-restart)
                        skip_service_restart=true
                        shift
                        ;;
                    *)
                        warning "Unknown option: $1"
                        shift
                        ;;
                esac
            done
            
            rollback_to_backup "$environment" "$timestamp" "$skip_validation" "$skip_service_restart"
            ;;
        "rollback-latest")
            local environment="${2:-}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for rollback-latest command"
            fi
            
            # Parse additional options
            local skip_validation=false
            local skip_service_restart=false
            
            shift 2
            while [[ $# -gt 0 ]]; do
                case $1 in
                    --skip-validation)
                        skip_validation=true
                        shift
                        ;;
                    --skip-service-restart)
                        skip_service_restart=true
                        shift
                        ;;
                    *)
                        warning "Unknown option: $1"
                        shift
                        ;;
                esac
            done
            
            rollback_to_latest "$environment" "$skip_validation" "$skip_service_restart"
            ;;
        "status")
            local environment="${2:-}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for status command"
            fi
            
            show_status "$environment"
            ;;
        "cleanup")
            local environment="${2:-}"
            local max_backups="${3:-10}"
            local max_age_days="${4:-30}"
            
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for cleanup command"
            fi
            
            cleanup_old_backups "$environment" "$max_backups" "$max_age_days"
            ;;
        "validate")
            local backup_dir="${2:-}"
            
            if [[ -z "$backup_dir" ]]; then
                error_exit "Backup directory not specified for validate command"
            fi
            
            validate_backup "$backup_dir"
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        *)
            error_exit "Invalid command: $command. Use --help for usage information"
            ;;
    esac
}

# Execute main function with all arguments
main "$@"