#!/bin/bash

# Configuration Deployment Script for Distributed Lock System
# Automates deployment of configuration files across environments
# Author: Configuration Management Agent
# Version: 1.0.0

set -euo pipefail

# Script configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_ROOT="${SCRIPT_DIR}/../environments"
DEPLOYMENT_LOG="${SCRIPT_DIR}/deployment.log"
BACKUP_ROOT="${SCRIPT_DIR}/../backup"
ANSIBLE_PLAYBOOK_DIR="${SCRIPT_DIR}/ansible"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Deployment configuration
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

# Default configuration
DEFAULT_USER="tiptech"
DEFAULT_CONFIG_PATH="/opt/tiptech/config"
DEFAULT_SERVICE_NAME="distributed-lock-service"

# Logging function
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "${DEPLOYMENT_LOG}"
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

# Initialize deployment
init_deployment() {
    echo "=== Configuration Deployment Started at $(date) ===" >> "${DEPLOYMENT_LOG}"
    info "Starting configuration deployment process"
    
    # Create necessary directories
    mkdir -p "${BACKUP_ROOT}"
    mkdir -p "${ANSIBLE_PLAYBOOK_DIR}"
    
    # Check prerequisites
    check_prerequisites
}

# Check deployment prerequisites
check_prerequisites() {
    info "Checking deployment prerequisites"
    
    # Check if SSH key exists
    if [[ ! -f ~/.ssh/id_rsa ]] && [[ ! -f ~/.ssh/id_ed25519 ]]; then
        warning "No SSH key found. Make sure SSH key-based authentication is set up"
    fi
    
    # Check if scp is available
    if ! command -v scp &> /dev/null; then
        error_exit "scp command not found. Please install openssh-client"
    fi
    
    # Check if ansible is available for production deployments
    if ! command -v ansible-playbook &> /dev/null; then
        warning "ansible-playbook not found. Production deployments will use scp instead"
    fi
    
    success "Prerequisites check completed"
}

# Validate configuration before deployment
validate_configuration() {
    local environment="$1"
    
    info "Validating configuration for $environment environment"
    
    local validation_script="${SCRIPT_DIR}/../validation/validate-config.sh"
    
    if [[ ! -x "$validation_script" ]]; then
        error_exit "Configuration validation script not found or not executable: $validation_script"
    fi
    
    if ! "$validation_script" "$environment"; then
        error_exit "Configuration validation failed for $environment environment"
    fi
    
    success "Configuration validation passed for $environment environment"
}

# Create backup of existing configurations
create_backup() {
    local environment="$1"
    local servers_ref="$2"
    
    info "Creating backup for $environment environment"
    
    local timestamp=$(date +%Y%m%d-%H%M%S)
    local backup_dir="${BACKUP_ROOT}/${environment}/${timestamp}"
    
    mkdir -p "$backup_dir"
    
    # Backup local configuration
    local config_file="${CONFIG_ROOT}/${environment}/distributed-lock-config.properties"
    if [[ -f "$config_file" ]]; then
        cp "$config_file" "${backup_dir}/distributed-lock-config.properties.local"
        success "Local configuration backed up"
    fi
    
    # Backup remote configurations
    declare -n servers=$servers_ref
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        local remote_backup="${backup_dir}/distributed-lock-config.properties.${server_name}"
        
        info "Backing up configuration from $server_name ($server_host)"
        
        if scp "${DEFAULT_USER}@${server_host}:${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties" \
               "$remote_backup" 2>/dev/null; then
            success "Backup created for $server_name"
        else
            warning "Failed to backup configuration from $server_name (might not exist)"
        fi
    done
    
    echo "$backup_dir" > "${SCRIPT_DIR}/.last_backup_${environment}"
    success "Backup completed: $backup_dir"
}

# Deploy configuration via SCP
deploy_via_scp() {
    local environment="$1"
    local servers_ref="$2"
    local config_file="$3"
    
    info "Deploying configuration via SCP to $environment environment"
    
    declare -n servers=$servers_ref
    local success_count=0
    local total_count=${#servers[@]}
    
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        
        info "Deploying to $server_name ($server_host)"
        
        # Create remote directory if it doesn't exist
        if ssh "${DEFAULT_USER}@${server_host}" "mkdir -p ${DEFAULT_CONFIG_PATH}" 2>/dev/null; then
            # Deploy configuration file
            if scp "$config_file" "${DEFAULT_USER}@${server_host}:${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties"; then
                success "Configuration deployed to $server_name"
                ((success_count++))
                
                # Restart service if available
                restart_service "$server_name" "$server_host"
            else
                warning "Failed to deploy configuration to $server_name"
            fi
        else
            warning "Failed to create remote directory on $server_name"
        fi
    done
    
    info "SCP deployment completed: $success_count/$total_count servers successful"
    
    if [[ $success_count -lt $total_count ]]; then
        warning "Not all servers were deployed successfully"
        return 1
    fi
    
    return 0
}

# Deploy configuration via Ansible
deploy_via_ansible() {
    local environment="$1"
    local servers_ref="$2"
    local config_file="$3"
    
    info "Deploying configuration via Ansible to $environment environment"
    
    # Create Ansible inventory
    local inventory_file="${ANSIBLE_PLAYBOOK_DIR}/inventory_${environment}"
    create_ansible_inventory "$servers_ref" "$inventory_file"
    
    # Create Ansible playbook
    local playbook_file="${ANSIBLE_PLAYBOOK_DIR}/deploy_${environment}.yml"
    create_ansible_playbook "$environment" "$config_file" "$playbook_file"
    
    # Run Ansible playbook
    if ansible-playbook -i "$inventory_file" "$playbook_file"; then
        success "Ansible deployment completed successfully"
        return 0
    else
        warning "Ansible deployment failed, falling back to SCP"
        deploy_via_scp "$environment" "$servers_ref" "$config_file"
        return $?
    fi
}

# Create Ansible inventory file
create_ansible_inventory() {
    local servers_ref="$1"
    local inventory_file="$2"
    
    declare -n servers=$servers_ref
    
    cat > "$inventory_file" << EOF
[distributed_lock_servers]
EOF
    
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        echo "${server_host} ansible_user=${DEFAULT_USER} server_name=${server_name}" >> "$inventory_file"
    done
}

# Create Ansible playbook
create_ansible_playbook() {
    local environment="$1"
    local config_file="$2"
    local playbook_file="$3"
    
    cat > "$playbook_file" << EOF
---
- hosts: distributed_lock_servers
  become: yes
  vars:
    config_file: ${config_file}
    target_path: ${DEFAULT_CONFIG_PATH}
    service_name: ${DEFAULT_SERVICE_NAME}
    environment: ${environment}
  
  tasks:
    - name: Create configuration directory
      file:
        path: "{{ target_path }}"
        state: directory
        owner: ${DEFAULT_USER}
        group: ${DEFAULT_USER}
        mode: '0755'
    
    - name: Backup existing configuration
      copy:
        src: "{{ target_path }}/distributed-lock-config.properties"
        dest: "{{ target_path }}/distributed-lock-config.properties.bak.{{ ansible_date_time.epoch }}"
        remote_src: yes
      ignore_errors: yes
    
    - name: Deploy new configuration
      copy:
        src: "{{ config_file }}"
        dest: "{{ target_path }}/distributed-lock-config.properties"
        owner: ${DEFAULT_USER}
        group: ${DEFAULT_USER}
        mode: '0644'
        backup: yes
      notify: restart service
    
    - name: Validate deployed configuration
      shell: |
        if ! grep -q "^environment.name={{ environment }}" "{{ target_path }}/distributed-lock-config.properties"; then
          echo "Configuration validation failed"
          exit 1
        fi
      
    - name: Set configuration file permissions
      file:
        path: "{{ target_path }}/distributed-lock-config.properties"
        owner: ${DEFAULT_USER}
        group: ${DEFAULT_USER}
        mode: '0644'
  
  handlers:
    - name: restart service
      systemd:
        name: "{{ service_name }}"
        state: restarted
      ignore_errors: yes
EOF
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

# Verify deployment
verify_deployment() {
    local environment="$1"
    local servers_ref="$2"
    
    info "Verifying deployment for $environment environment"
    
    declare -n servers=$servers_ref
    local success_count=0
    local total_count=${#servers[@]}
    
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        
        info "Verifying deployment on $server_name"
        
        # Check if configuration file exists
        if ssh "${DEFAULT_USER}@${server_host}" "test -f ${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties" 2>/dev/null; then
            # Verify configuration content
            local remote_env=$(ssh "${DEFAULT_USER}@${server_host}" \
                "grep '^environment.name=' ${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties | cut -d'=' -f2" 2>/dev/null)
            
            case "$environment" in
                "dev") expected_env="development" ;;
                "staging") expected_env="staging" ;;
                "prod") expected_env="production" ;;
                *) expected_env="$environment" ;;
            esac
            
            if [[ "$remote_env" == "$expected_env" ]]; then
                success "Deployment verified on $server_name"
                ((success_count++))
            else
                warning "Configuration environment mismatch on $server_name: expected $expected_env, got $remote_env"
            fi
        else
            warning "Configuration file not found on $server_name"
        fi
    done
    
    info "Deployment verification: $success_count/$total_count servers verified"
    
    if [[ $success_count -eq $total_count ]]; then
        success "All servers verified successfully"
        return 0
    else
        warning "Some servers failed verification"
        return 1
    fi
}

# Rollback deployment
rollback_deployment() {
    local environment="$1"
    
    info "Rolling back deployment for $environment environment"
    
    local last_backup_file="${SCRIPT_DIR}/.last_backup_${environment}"
    
    if [[ ! -f "$last_backup_file" ]]; then
        error_exit "No backup information found for $environment environment"
    fi
    
    local backup_dir=$(cat "$last_backup_file")
    
    if [[ ! -d "$backup_dir" ]]; then
        error_exit "Backup directory not found: $backup_dir"
    fi
    
    # Get servers for environment
    local servers_ref
    case "$environment" in
        "dev") servers_ref="DEV_SERVERS" ;;
        "staging") servers_ref="STAGING_SERVERS" ;;
        "prod") servers_ref="PROD_SERVERS" ;;
        *) error_exit "Invalid environment: $environment" ;;
    esac
    
    declare -n servers=$servers_ref
    
    # Rollback each server
    for server_name in "${!servers[@]}"; do
        local server_host="${servers[$server_name]}"
        local backup_file="${backup_dir}/distributed-lock-config.properties.${server_name}"
        
        if [[ -f "$backup_file" ]]; then
            info "Rolling back configuration on $server_name"
            
            if scp "$backup_file" "${DEFAULT_USER}@${server_host}:${DEFAULT_CONFIG_PATH}/distributed-lock-config.properties"; then
                success "Configuration rolled back on $server_name"
                restart_service "$server_name" "$server_host"
            else
                warning "Failed to rollback configuration on $server_name"
            fi
        else
            warning "No backup found for $server_name"
        fi
    done
    
    success "Rollback completed for $environment environment"
}

# Main deployment function
deploy_configuration() {
    local environment="$1"
    local skip_validation="${2:-false}"
    local skip_backup="${3:-false}"
    local deployment_method="${4:-auto}"
    
    info "Starting deployment for $environment environment"
    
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
    
    local config_file="${CONFIG_ROOT}/${environment}/distributed-lock-config.properties"
    
    # Check if configuration file exists
    if [[ ! -f "$config_file" ]]; then
        error_exit "Configuration file not found: $config_file"
    fi
    
    # Validate configuration
    if [[ "$skip_validation" != "true" ]]; then
        validate_configuration "$environment"
    fi
    
    # Create backup
    if [[ "$skip_backup" != "true" ]]; then
        create_backup "$environment" "$servers_ref"
    fi
    
    # Deploy configuration
    local deployment_success=false
    
    case "$deployment_method" in
        "scp")
            if deploy_via_scp "$environment" "$servers_ref" "$config_file"; then
                deployment_success=true
            fi
            ;;
        "ansible")
            if command -v ansible-playbook &> /dev/null; then
                if deploy_via_ansible "$environment" "$servers_ref" "$config_file"; then
                    deployment_success=true
                fi
            else
                warning "Ansible not available, falling back to SCP"
                if deploy_via_scp "$environment" "$servers_ref" "$config_file"; then
                    deployment_success=true
                fi
            fi
            ;;
        "auto")
            if [[ "$environment" == "prod" ]] && command -v ansible-playbook &> /dev/null; then
                if deploy_via_ansible "$environment" "$servers_ref" "$config_file"; then
                    deployment_success=true
                fi
            else
                if deploy_via_scp "$environment" "$servers_ref" "$config_file"; then
                    deployment_success=true
                fi
            fi
            ;;
        *)
            error_exit "Invalid deployment method: $deployment_method. Use 'scp', 'ansible', or 'auto'"
            ;;
    esac
    
    if [[ "$deployment_success" == "true" ]]; then
        # Verify deployment
        if verify_deployment "$environment" "$servers_ref"; then
            success "Deployment completed successfully for $environment environment"
        else
            warning "Deployment completed but verification failed"
        fi
    else
        error_exit "Deployment failed for $environment environment"
    fi
}

# Show help
show_help() {
    cat << EOF
Configuration Deployment Script

Usage: $0 <command> [options]

Commands:
  deploy <env>              Deploy configuration to environment
  rollback <env>            Rollback to previous configuration
  verify <env>              Verify current deployment
  backup <env>              Create backup of current configuration

Environments:
  dev, development          Development environment
  staging, stg              Staging environment
  prod, production          Production environment

Options:
  --skip-validation         Skip configuration validation
  --skip-backup            Skip backup creation
  --method <method>        Deployment method (scp, ansible, auto)
  -h, --help               Show this help message

Examples:
  $0 deploy dev                    # Deploy to development
  $0 deploy prod --method ansible  # Deploy to production using Ansible
  $0 rollback staging              # Rollback staging deployment
  $0 verify prod                   # Verify production deployment

EOF
}

# Main script execution
main() {
    local command="${1:-}"
    local environment="${2:-}"
    
    if [[ -z "$command" ]]; then
        show_help
        exit 0
    fi
    
    init_deployment
    
    # Parse additional options
    local skip_validation=false
    local skip_backup=false
    local deployment_method="auto"
    
    shift 2 2>/dev/null || true
    
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-validation)
                skip_validation=true
                shift
                ;;
            --skip-backup)
                skip_backup=true  
                shift
                ;;
            --method)
                deployment_method="$2"
                shift 2
                ;;
            -h|--help)
                show_help
                exit 0
                ;;
            *)
                warning "Unknown option: $1"
                shift
                ;;
        esac
    done
    
    case "$command" in
        "deploy")
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for deploy command"
            fi
            deploy_configuration "$environment" "$skip_validation" "$skip_backup" "$deployment_method"
            ;;
        "rollback")
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for rollback command"
            fi
            rollback_deployment "$environment"
            ;;
        "verify")
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for verify command"
            fi
            case "$environment" in
                "dev") verify_deployment "$environment" "DEV_SERVERS" ;;
                "staging") verify_deployment "$environment" "STAGING_SERVERS" ;;
                "prod") verify_deployment "$environment" "PROD_SERVERS" ;;
                *) error_exit "Invalid environment: $environment" ;;
            esac
            ;;
        "backup")
            if [[ -z "$environment" ]]; then
                error_exit "Environment not specified for backup command"
            fi
            case "$environment" in
                "dev") create_backup "$environment" "DEV_SERVERS" ;;
                "staging") create_backup "$environment" "STAGING_SERVERS" ;;
                "prod") create_backup "$environment" "PROD_SERVERS" ;;
                *) error_exit "Invalid environment: $environment" ;;
            esac
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        *)
            error_exit "Invalid command: $command. Use 'deploy', 'rollback', 'verify', 'backup', or '--help'"
            ;;
    esac
}

# Execute main function with all arguments
main "$@"