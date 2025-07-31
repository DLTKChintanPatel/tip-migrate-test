#!/bin/bash

# Configuration Monitoring Script for Distributed Lock System
# Monitors configuration files for changes and validates configurations
# Author: Configuration Management Agent
# Version: 1.0.0

set -euo pipefail

# Script configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_ROOT="${SCRIPT_DIR}/../environments"
MONITORING_LOG="${SCRIPT_DIR}/monitoring.log"
ALERT_LOG="${SCRIPT_DIR}/alerts.log"
PID_FILE="${SCRIPT_DIR}/monitor.pid"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default monitoring configuration
CHECK_INTERVAL=30          # Seconds between configuration checks
HEALTH_CHECK_INTERVAL=300  # Seconds between health checks
LOG_RETENTION_DAYS=30      # Days to keep log files

# Alert configuration
ALERT_EMAIL=""             # Email for alerts (empty = no email alerts)
SLACK_WEBHOOK=""          # Slack webhook for alerts (empty = no Slack alerts)

# Configuration state tracking
declare -A CONFIG_CHECKSUMS
declare -A CONFIG_MODIFIED_TIMES
declare -A LAST_ALERT_TIMES

# Logging function
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "${MONITORING_LOG}"
}

# Alert logging function
alert_log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - ALERT: $1" | tee -a "${ALERT_LOG}"
    log "ALERT: $1"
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

# Initialize monitoring
init_monitoring() {
    info "Initializing configuration monitoring"
    
    # Create necessary directories
    mkdir -p "$(dirname "$MONITORING_LOG")"
    mkdir -p "$(dirname "$ALERT_LOG")"
    
    # Initialize log files
    echo "=== Configuration Monitoring Started at $(date) ===" >> "${MONITORING_LOG}"
    echo "=== Configuration Alerts Started at $(date) ===" >> "${ALERT_LOG}"
    
    # Load initial configuration states
    load_initial_states
    
    success "Monitoring initialization completed"
}

# Load initial configuration states
load_initial_states() {
    local environments=("dev" "staging" "prod")
    
    for env in "${environments[@]}"; do
        local config_file="${CONFIG_ROOT}/${env}/distributed-lock-config.properties"
        
        if [[ -f "$config_file" ]]; then
            CONFIG_CHECKSUMS["$env"]=$(calculate_checksum "$config_file")
            CONFIG_MODIFIED_TIMES["$env"]=$(stat -f %m "$config_file" 2>/dev/null || stat -c %Y "$config_file" 2>/dev/null)
            LAST_ALERT_TIMES["$env"]=0
            
            info "Loaded initial state for $env environment"
        else
            warning "Configuration file not found for $env environment: $config_file"
        fi
    done
}

# Calculate file checksum
calculate_checksum() {
    local file="$1"
    
    if [[ -f "$file" ]]; then
        if command -v sha256sum &> /dev/null; then
            sha256sum "$file" | cut -d' ' -f1
        elif command -v shasum &> /dev/null; then
            shasum -a 256 "$file" | cut -d' ' -f1
        else
            # Fallback to basic checksum
            cksum "$file" | cut -d' ' -f1
        fi
    else
        echo "FILE_NOT_FOUND"
    fi
}

# Check for configuration changes
check_configuration_changes() {
    local environments=("dev" "staging" "prod")
    local changes_detected=false
    
    for env in "${environments[@]}"; do
        if check_environment_change "$env"; then
            changes_detected=true
        fi
    done
    
    if [[ "$changes_detected" == "false" ]]; then
        log "No configuration changes detected"
    fi
}

# Check for changes in specific environment
check_environment_change() {
    local env="$1"
    local config_file="${CONFIG_ROOT}/${env}/distributed-lock-config.properties"
    
    if [[ ! -f "$config_file" ]]; then
        if [[ -n "${CONFIG_CHECKSUMS[$env]:-}" ]]; then
            # File was deleted
            warning "Configuration file deleted for $env environment: $config_file"
            handle_configuration_change "$env" "DELETED" ""
            unset CONFIG_CHECKSUMS["$env"]
            unset CONFIG_MODIFIED_TIMES["$env"]
            return 0
        fi
        return 1
    fi
    
    local current_checksum=$(calculate_checksum "$config_file")
    local current_modified=$(stat -f %m "$config_file" 2>/dev/null || stat -c %Y "$config_file" 2>/dev/null)
    
    local previous_checksum="${CONFIG_CHECKSUMS[$env]:-}"
    local previous_modified="${CONFIG_MODIFIED_TIMES[$env]:-0}"
    
    if [[ "$current_checksum" != "$previous_checksum" ]] || [[ "$current_modified" != "$previous_modified" ]]; then
        info "Configuration change detected for $env environment"
        
        # Update stored state
        CONFIG_CHECKSUMS["$env"]="$current_checksum"
        CONFIG_MODIFIED_TIMES["$env"]="$current_modified"
        
        # Handle the change
        handle_configuration_change "$env" "MODIFIED" "$config_file"
        return 0
    fi
    
    return 1
}

# Handle configuration change
handle_configuration_change() {
    local env="$1"
    local change_type="$2"
    local config_file="$3"
    
    log "Handling configuration change: environment=$env, type=$change_type"
    
    case "$change_type" in
        "MODIFIED")
            # Validate the modified configuration
            if validate_configuration "$env"; then
                success "Configuration change validated successfully for $env environment"
            else
                warning "Configuration validation failed for $env environment"
                send_alert "$env" "Configuration validation failed after change"
            fi
            ;;
        "DELETED")
            send_alert "$env" "Configuration file was deleted"
            ;;
    esac
    
    # Log change details
    log "Configuration change processed: environment=$env, type=$change_type, file=$config_file"
}

# Validate configuration
validate_configuration() {
    local env="$1"
    local validation_script="${SCRIPT_DIR}/../validation/validate-config.sh"
    
    if [[ -x "$validation_script" ]]; then
        if "$validation_script" "$env" &>/dev/null; then
            return 0
        else
            return 1
        fi
    else
        warning "Validation script not found or not executable: $validation_script"
        return 1
    fi
}

# Perform health checks
perform_health_checks() {
    info "Performing configuration health checks"
    
    local environments=("dev" "staging" "prod")
    local issues_found=false
    
    for env in "${environments[@]}"; do
        if ! perform_environment_health_check "$env"; then
            issues_found=true
        fi
    done
    
    if [[ "$issues_found" == "false" ]]; then
        log "All health checks passed"
    fi
}

# Perform health check for specific environment
perform_environment_health_check() {
    local env="$1"
    local config_file="${CONFIG_ROOT}/${env}/distributed-lock-config.properties"
    local issues=()
    
    # Check if configuration file exists
    if [[ ! -f "$config_file" ]]; then
        issues+=("Configuration file does not exist")
    else
        # Check file permissions
        if [[ ! -r "$config_file" ]]; then
            issues+=("Configuration file is not readable")
        fi
        
        # Check file size
        local file_size=$(stat -f %z "$config_file" 2>/dev/null || stat -c %s "$config_file" 2>/dev/null)
        
        if [[ $file_size -lt 100 ]]; then
            issues+=("Configuration file is suspiciously small ($file_size bytes)")
        elif [[ $file_size -gt 1048576 ]]; then  # 1MB
            issues+=("Configuration file is suspiciously large ($file_size bytes)")
        fi
        
        # Check for recent changes without validation
        local last_modified="${CONFIG_MODIFIED_TIMES[$env]:-0}"
        local current_time=$(date +%s)
        local hours_since_change=$(( (current_time - last_modified) / 3600 ))
        
        if [[ $last_modified -gt 0 ]] && [[ $hours_since_change -lt 1 ]]; then
            issues+=("Configuration changed recently (within last hour)")
        fi
        
        # Validate configuration content
        if ! validate_configuration "$env"; then
            issues+=("Configuration validation failed")
        fi
    fi
    
    if [[ ${#issues[@]} -gt 0 ]]; then
        warning "Health check failed for $env environment: ${issues[*]}"
        
        # Send alert if this is a new issue or it's been a while since last alert
        local last_alert="${LAST_ALERT_TIMES[$env]:-0}"
        local current_time=$(date +%s)
        local hours_since_alert=$(( (current_time - last_alert) / 3600 ))
        
        if [[ $hours_since_alert -ge 24 ]]; then  # Send alert at most once per day
            send_alert "$env" "Health check failed: ${issues[*]}"
            LAST_ALERT_TIMES["$env"]=$current_time
        fi
        
        return 1
    else
        log "Health check passed for $env environment"
        return 0
    fi
}

# Send alert
send_alert() {
    local env="$1"
    local message="$2"
    
    alert_log "Environment: $env, Message: $message"
    
    # Send email alert if configured
    if [[ -n "$ALERT_EMAIL" ]]; then
        send_email_alert "$env" "$message"
    fi
    
    # Send Slack alert if configured
    if [[ -n "$SLACK_WEBHOOK" ]]; then
        send_slack_alert "$env" "$message"
    fi
    
    # Always log to console if running interactively
    if [[ -t 1 ]]; then
        echo -e "${RED}ALERT: [$env] $message${NC}"
    fi
}

# Send email alert
send_email_alert() {
    local env="$1"
    local message="$2"
    
    local subject="Configuration Alert - $env Environment"
    local body="Configuration monitoring alert for $env environment:

Message: $message
Timestamp: $(date)
Host: $(hostname)

Please investigate and take appropriate action.

Configuration Monitoring System"
    
    if command -v mail &> /dev/null; then
        echo "$body" | mail -s "$subject" "$ALERT_EMAIL"
        log "Email alert sent to $ALERT_EMAIL"
    else
        warning "mail command not available, cannot send email alert"
    fi
}

# Send Slack alert
send_slack_alert() {
    local env="$1"
    local message="$2"
    
    local payload=$(cat << EOF
{
    "text": "Configuration Alert - $env Environment",
    "attachments": [
        {
            "color": "danger",
            "fields": [
                {
                    "title": "Environment",
                    "value": "$env",
                    "short": true
                },
                {
                    "title": "Message",
                    "value": "$message",
                    "short": false
                },
                {
                    "title": "Timestamp",
                    "value": "$(date)",
                    "short": true
                },
                {
                    "title": "Host",
                    "value": "$(hostname)",
                    "short": true
                }
            ]
        }
    ]
}
EOF
    )
    
    if command -v curl &> /dev/null; then
        if curl -X POST -H 'Content-type: application/json' \
               --data "$payload" "$SLACK_WEBHOOK" &>/dev/null; then
            log "Slack alert sent successfully"
        else
            warning "Failed to send Slack alert"
        fi
    else
        warning "curl command not available, cannot send Slack alert"
    fi
}

# Clean up old log files
cleanup_logs() {
    info "Cleaning up old log files"
    
    # Find and remove log files older than retention period
    find "$(dirname "$MONITORING_LOG")" -name "*.log" -type f -mtime +${LOG_RETENTION_DAYS} -delete 2>/dev/null || true
    find "$(dirname "$ALERT_LOG")" -name "*.log" -type f -mtime +${LOG_RETENTION_DAYS} -delete 2>/dev/null || true
    
    log "Log cleanup completed"
}

# Start monitoring daemon
start_daemon() {
    if [[ -f "$PID_FILE" ]] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
        error_exit "Monitoring daemon is already running (PID: $(cat "$PID_FILE"))"
    fi
    
    info "Starting configuration monitoring daemon"
    
    # Start daemon in background
    {
        echo $$ > "$PID_FILE"
        
        init_monitoring
        
        # Main monitoring loop
        while true; do
            check_configuration_changes
            sleep "$CHECK_INTERVAL"
            
            # Perform health checks every HEALTH_CHECK_INTERVAL seconds
            if (( $(date +%s) % HEALTH_CHECK_INTERVAL == 0 )); then
                perform_health_checks
            fi
            
            # Clean up logs daily
            if (( $(date +%s) % 86400 == 0 )); then  # 86400 seconds = 24 hours
                cleanup_logs
            fi
        done
    } &
    
    success "Configuration monitoring daemon started (PID: $$)"
}

# Stop monitoring daemon
stop_daemon() {
    if [[ ! -f "$PID_FILE" ]]; then
        warning "PID file not found, daemon may not be running"
        return 1
    fi
    
    local pid=$(cat "$PID_FILE")
    
    if kill -0 "$pid" 2>/dev/null; then
        info "Stopping configuration monitoring daemon (PID: $pid)"
        
        if kill "$pid" 2>/dev/null; then
            # Wait for process to stop
            local count=0
            while kill -0 "$pid" 2>/dev/null && [[ $count -lt 30 ]]; do
                sleep 1
                ((count++))
            done
            
            if kill -0 "$pid" 2>/dev/null; then
                warning "Daemon did not stop gracefully, forcing termination"
                kill -9 "$pid" 2>/dev/null || true
            fi
            
            rm -f "$PID_FILE"
            success "Configuration monitoring daemon stopped"
        else
            error_exit "Failed to stop daemon"
        fi
    else
        warning "Daemon with PID $pid is not running"
        rm -f "$PID_FILE"
    fi
}

# Check daemon status
check_status() {
    if [[ -f "$PID_FILE" ]]; then
        local pid=$(cat "$PID_FILE")
        
        if kill -0 "$pid" 2>/dev/null; then
            success "Configuration monitoring daemon is running (PID: $pid)"
            
            # Show recent activity
            info "Recent monitoring activity:"
            tail -n 10 "$MONITORING_LOG" 2>/dev/null || echo "No recent activity"
            
            return 0
        else
            warning "PID file exists but daemon is not running"
            rm -f "$PID_FILE"
            return 1
        fi
    else
        info "Configuration monitoring daemon is not running"
        return 1
    fi
}

# Run one-time check
run_check() {
    info "Running one-time configuration check"
    
    init_monitoring
    check_configuration_changes
    perform_health_checks
    
    success "One-time configuration check completed"
}

# Show help
show_help() {
    cat << EOF
Configuration Monitoring Script

Usage: $0 <command> [options]

Commands:
  start                     Start monitoring daemon
  stop                      Stop monitoring daemon
  restart                   Restart monitoring daemon
  status                    Check daemon status
  check                     Run one-time check
  logs                      Show recent monitoring logs
  alerts                    Show recent alerts

Options:
  --check-interval <sec>    Check interval in seconds (default: $CHECK_INTERVAL)
  --health-interval <sec>   Health check interval in seconds (default: $HEALTH_CHECK_INTERVAL)
  --retention-days <days>   Log retention in days (default: $LOG_RETENTION_DAYS)
  --alert-email <email>     Email address for alerts
  --slack-webhook <url>     Slack webhook URL for alerts
  -h, --help               Show this help message

Examples:
  $0 start                                    # Start monitoring with default settings
  $0 start --check-interval 60               # Start with 60-second check interval
  $0 start --alert-email admin@example.com   # Start with email alerts
  $0 check                                    # Run one-time check
  $0 status                                   # Check if daemon is running

EOF
}

# Main script execution
main() {
    local command="${1:-}"
    
    if [[ -z "$command" ]]; then
        show_help
        exit 0
    fi
    
    # Parse options
    shift
    while [[ $# -gt 0 ]]; do
        case $1 in
            --check-interval)
                CHECK_INTERVAL="$2"
                shift 2
                ;;
            --health-interval)
                HEALTH_CHECK_INTERVAL="$2"
                shift 2
                ;;
            --retention-days)
                LOG_RETENTION_DAYS="$2"
                shift 2
                ;;
            --alert-email)
                ALERT_EMAIL="$2"
                shift 2
                ;;
            --slack-webhook)
                SLACK_WEBHOOK="$2"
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
        "start")
            start_daemon
            ;;
        "stop")
            stop_daemon
            ;;
        "restart")
            stop_daemon
            sleep 2
            start_daemon
            ;;
        "status")
            check_status
            ;;
        "check")
            run_check
            ;;
        "logs")
            if [[ -f "$MONITORING_LOG" ]]; then
                tail -n 50 "$MONITORING_LOG"
            else
                info "No monitoring log found"
            fi
            ;;
        "alerts")
            if [[ -f "$ALERT_LOG" ]]; then
                tail -n 20 "$ALERT_LOG"
            else
                info "No alerts found"
            fi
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

# Handle script termination
trap 'log "Monitoring script terminated"; exit 0' SIGTERM SIGINT

# Execute main function with all arguments
main "$@"