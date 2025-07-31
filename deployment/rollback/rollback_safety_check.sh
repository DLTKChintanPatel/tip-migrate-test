#!/bin/bash

# Rollback Safety Check Script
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

# Check if rollback is safe to perform
check_rollback_safety() {
    local target_version="$1"
    
    log_info "Performing rollback safety checks for version $target_version..."
    
    # Check if target version exists
    if ! check_target_version_exists "$target_version"; then
        return 1
    fi
    
    # Check system health before rollback
    if ! check_system_health; then
        return 1
    fi
    
    # Check for active user sessions
    if ! check_active_sessions; then
        return 1
    fi
    
    # Check database state
    if ! check_database_state; then
        return 1
    fi
    
    # Check for pending transactions
    if ! check_pending_transactions; then
        return 1
    fi
    
    # Check backup availability
    if ! check_backup_availability "$target_version"; then
        return 1
    fi
    
    log_info "All rollback safety checks passed"
    return 0
}

# Check if target version exists and is valid
check_target_version_exists() {
    local target_version="$1"
    
    log_info "Checking if target version $target_version exists..."
    
    # Check for backup directories
    local backup_found=false
    
    for env in "blue" "green"; do
        local env_dir="$DEPLOYMENT_DIR/$env"
        local backup_dirs=()
        
        if [[ -d "$env_dir" ]]; then
            mapfile -t backup_dirs < <(find "$env_dir" -maxdepth 1 -name "backup-*" -type d)
            
            for backup_dir in "${backup_dirs[@]}"; do
                if [[ -f "$backup_dir/VERSION" ]]; then
                    local backup_version=$(cat "$backup_dir/VERSION")
                    if [[ "$backup_version" == "$target_version" ]]; then
                        log_info "Found backup for version $target_version in $env environment"
                        backup_found=true
                        break
                    fi
                fi
            done
        fi
        
        if [[ "$backup_found" == "true" ]]; then
            break
        fi
    done
    
    if [[ "$backup_found" != "true" ]]; then
        log_error "No backup found for target version $target_version"
        return 1
    fi
    
    # Check if target version is compatible
    if ! check_version_compatibility "$target_version"; then
        log_error "Target version $target_version is not compatible for rollback"
        return 1
    fi
    
    return 0
}

# Check version compatibility
check_version_compatibility() {
    local target_version="$1"
    
    log_info "Checking version compatibility for $target_version..."
    
    # Parse version numbers
    local current_version=$(get_current_version)
    
    # Basic semantic version comparison
    # This is a simplified check - in production, you'd want more sophisticated version comparison
    local current_major=$(echo "$current_version" | cut -d. -f1)
    local current_minor=$(echo "$current_version" | cut -d. -f2)
    local target_major=$(echo "$target_version" | cut -d. -f1)
    local target_minor=$(echo "$target_version" | cut -d. -f2)
    
    # Don't allow rollback across major versions without explicit approval
    if [[ "$target_major" != "$current_major" ]]; then
        log_error "Cross-major version rollback not allowed without explicit approval: $current_version -> $target_version"
        return 1
    fi
    
    # Check for breaking changes in minor versions (this would be configured per project)
    local breaking_versions=("2.5" "3.1" "3.7")  # Example breaking versions
    local target_version_short="${target_major}.${target_minor}"
    
    for breaking_version in "${breaking_versions[@]}"; do
        if [[ "$target_version_short" == "$breaking_version" ]]; then
            log_warn "Rolling back to potentially breaking version: $target_version"
            # Don't fail, but warn
        fi
    done
    
    log_info "Version compatibility check passed"
    return 0
}

# Check system health
check_system_health() {
    log_info "Checking system health before rollback..."
    
    # Check CPU usage
    local cpu_usage
    cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    
    if (( $(echo "$cpu_usage > $CPU_THRESHOLD" | bc -l) )); then
        log_error "High CPU usage detected: ${cpu_usage}% (threshold: ${CPU_THRESHOLD}%)"
        return 1
    fi
    
    # Check memory usage
    local memory_usage
    memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
    
    if (( $(echo "$memory_usage > $MEMORY_THRESHOLD" | bc -l) )); then
        log_error "High memory usage detected: ${memory_usage}% (threshold: ${MEMORY_THRESHOLD}%)"
        return 1
    fi
    
    # Check disk space
    local disk_usage
    disk_usage=$(df / | tail -1 | awk '{print $5}' | cut -d'%' -f1)
    
    if [[ "$disk_usage" -gt 90 ]]; then
        log_error "High disk usage detected: ${disk_usage}%"
        return 1
    fi
    
    # Check load average
    local load_avg
    load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    local cpu_cores=$(nproc)
    
    if (( $(echo "$load_avg > $cpu_cores * 2" | bc -l) )); then
        log_error "High system load detected: $load_avg (cores: $cpu_cores)"
        return 1
    fi
    
    log_info "System health check passed"
    return 0
}

# Check for active user sessions
check_active_sessions() {
    log_info "Checking for active user sessions..."
    
    # Check web application sessions (this would depend on your session storage)
    local active_sessions=0
    
    # If using Redis for session storage
    if check_redis_connection 1 1 2>/dev/null; then
        local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
        if [[ -n "$REDIS_PASSWORD" ]]; then
            redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
        fi
        
        # Count active sessions (example - adjust based on your session key pattern)
        active_sessions=$($redis_cmd KEYS "session:*" | wc -l 2>/dev/null || echo "0")
    fi
    
    log_info "Found $active_sessions active sessions"
    
    # If there are many active sessions, warn but don't block rollback
    if [[ "$active_sessions" -gt 100 ]]; then
        log_warn "High number of active sessions detected: $active_sessions"
        log_warn "Users may experience disruption during rollback"
    fi
    
    # Check for admin/privileged sessions
    local admin_sessions
    admin_sessions=$(who | grep -c "root\|admin" || echo "0")
    
    if [[ "$admin_sessions" -gt 0 ]]; then
        log_warn "Active administrative sessions detected: $admin_sessions"
    fi
    
    return 0
}

# Check database state
check_database_state() {
    log_info "Checking database state..."
    
    # Check database connectivity
    if ! check_db_connection 3 5; then
        log_error "Database connectivity check failed"
        return 1
    fi
    
    # Check for long-running queries
    case "$DB_TYPE" in
        "oracle")
            check_oracle_long_queries
            ;;
        "sqlserver")
            check_sqlserver_long_queries
            ;;
    esac
    
    # Check database locks
    if ! "$DEPLOYMENT_ROOT/validation/db_connectivity_check.sh" >/dev/null 2>&1; then
        log_error "Database has blocking locks"
        return 1
    fi
    
    log_info "Database state check passed"
    return 0
}

# Check Oracle long-running queries
check_oracle_long_queries() {
    log_info "Checking for long-running Oracle queries..."
    
    local long_queries
    long_queries=$(echo "
        SELECT COUNT(*) 
        FROM V\$SESSION s, V\$SQL sq 
        WHERE s.sql_id = sq.sql_id 
        AND s.status = 'ACTIVE' 
        AND s.last_call_et > 300;
    " | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | tail -n 1 | tr -d ' ')
    
    if [[ "$long_queries" -gt 0 ]]; then
        log_warn "Found $long_queries long-running queries in Oracle"
        
        # Get details of long-running queries
        echo "
            SELECT s.sid, s.serial#, s.username, sq.sql_text, s.last_call_et
            FROM V\$SESSION s, V\$SQL sq 
            WHERE s.sql_id = sq.sql_id 
            AND s.status = 'ACTIVE' 
            AND s.last_call_et > 300;
        " | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" | \
        tee -a "${LOG_FILE:-/dev/null}"
    fi
}

# Check SQL Server long-running queries
check_sqlserver_long_queries() {
    log_info "Checking for long-running SQL Server queries..."
    
    local long_queries
    long_queries=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                   -Q "
                   SELECT COUNT(*) 
                   FROM sys.dm_exec_requests 
                   WHERE status IN ('running', 'runnable') 
                   AND total_elapsed_time > 300000
                   " -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
    
    if [[ "$long_queries" -gt 0 ]]; then
        log_warn "Found $long_queries long-running queries in SQL Server"
        
        # Get details of long-running queries
        sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
        -Q "
        SELECT session_id, command, status, total_elapsed_time, cpu_time
        FROM sys.dm_exec_requests 
        WHERE status IN ('running', 'runnable') 
        AND total_elapsed_time > 300000
        " | tee -a "${LOG_FILE:-/dev/null}"
    fi
}

# Check for pending transactions
check_pending_transactions() {
    log_info "Checking for pending transactions..."
    
    case "$DB_TYPE" in
        "oracle")
            check_oracle_pending_transactions
            ;;
        "sqlserver")
            check_sqlserver_pending_transactions
            ;;
    esac
}

# Check Oracle pending transactions
check_oracle_pending_transactions() {
    local pending_txns
    pending_txns=$(echo "SELECT COUNT(*) FROM V\$TRANSACTION;" | \
                   sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
                   tail -n 1 | tr -d ' ')
    
    if [[ "$pending_txns" -gt 0 ]]; then
        log_warn "Found $pending_txns pending transactions in Oracle"
        
        # Get transaction details
        echo "
            SELECT s.sid, s.serial#, s.username, t.start_time, t.status
            FROM V\$SESSION s, V\$TRANSACTION t
            WHERE s.saddr = t.ses_addr;
        " | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" | \
        tee -a "${LOG_FILE:-/dev/null}"
    fi
}

# Check SQL Server pending transactions
check_sqlserver_pending_transactions() {
    local pending_txns
    pending_txns=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                   -Q "SELECT COUNT(*) FROM sys.dm_tran_active_transactions" \
                   -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
    
    if [[ "$pending_txns" -gt 0 ]]; then
        log_warn "Found $pending_txns pending transactions in SQL Server"
        
        # Get transaction details
        sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
        -Q "
        SELECT transaction_id, name, transaction_begin_time, transaction_type, transaction_state
        FROM sys.dm_tran_active_transactions
        " | tee -a "${LOG_FILE:-/dev/null}"
    fi
}

# Check backup availability
check_backup_availability() {
    local target_version="$1"
    
    log_info "Checking backup availability for version $target_version..."
    
    # Check application backups
    local app_backup_found=false
    for env in "blue" "green"; do
        local env_dir="$DEPLOYMENT_DIR/$env"
        if [[ -d "$env_dir" ]]; then
            local backup_dirs=()
            mapfile -t backup_dirs < <(find "$env_dir" -maxdepth 1 -name "backup-*" -type d)
            
            for backup_dir in "${backup_dirs[@]}"; do
                if [[ -f "$backup_dir/VERSION" ]]; then
                    local backup_version=$(cat "$backup_dir/VERSION")
                    if [[ "$backup_version" == "$target_version" ]]; then
                        # Verify backup integrity
                        if verify_backup_integrity "$backup_dir"; then
                            log_info "Verified application backup for version $target_version in $env"
                            app_backup_found=true
                            break
                        fi
                    fi
                fi
            done
        fi
        
        if [[ "$app_backup_found" == "true" ]]; then
            break
        fi
    done
    
    if [[ "$app_backup_found" != "true" ]]; then
        log_error "No valid application backup found for version $target_version"
        return 1
    fi
    
    # Check database backups
    if ! check_database_backup_availability "$target_version"; then
        log_error "No valid database backup found for version $target_version"
        return 1
    fi
    
    log_info "All required backups are available and verified"
    return 0
}

# Verify backup integrity
verify_backup_integrity() {
    local backup_dir="$1"
    
    # Check if critical files exist
    local required_files=("VERSION")
    
    for file in "${required_files[@]}"; do
        if [[ ! -f "$backup_dir/$file" ]]; then
            log_error "Missing required file in backup: $file"
            return 1
        fi
    done
    
    # Check if backup directory has reasonable size
    local backup_size
    backup_size=$(du -sm "$backup_dir" | awk '{print $1}')
    
    if [[ "$backup_size" -lt 10 ]]; then
        log_error "Backup directory seems too small: ${backup_size}MB"
        return 1
    fi
    
    # Check file permissions
    if [[ ! -r "$backup_dir" ]]; then
        log_error "Backup directory is not readable"
        return 1
    fi
    
    return 0
}

# Check database backup availability
check_database_backup_availability() {
    local target_version="$1"
    
    log_info "Checking database backup availability for version $target_version..."
    
    local backup_dir="$BACKUP_DIR/database"
    
    if [[ ! -d "$backup_dir" ]]; then
        log_error "Database backup directory does not exist: $backup_dir"
        return 1
    fi
    
    # Look for database backups related to this version
    local db_backups=()
    mapfile -t db_backups < <(find "$backup_dir" -name "*$target_version*" -type f)
    
    if [[ ${#db_backups[@]} -eq 0 ]]; then
        log_warn "No specific database backup found for version $target_version"
        
        # Look for recent backups (within last 24 hours)
        mapfile -t db_backups < <(find "$backup_dir" -type f -mtime -1)
        
        if [[ ${#db_backups[@]} -eq 0 ]]; then
            log_error "No recent database backups found"
            return 1
        else
            log_info "Found ${#db_backups[@]} recent database backups"
        fi
    else
        log_info "Found ${#db_backups[@]} database backups for version $target_version"
    fi
    
    # Verify at least one backup is valid
    for backup_file in "${db_backups[@]}"; do
        if verify_database_backup "$backup_file"; then
            log_info "Verified database backup: $(basename "$backup_file")"
            return 0
        fi
    done
    
    log_error "No valid database backups found"
    return 1
}

# Verify database backup
verify_database_backup() {
    local backup_file="$1"
    
    # Check if file exists and is readable
    if [[ ! -r "$backup_file" ]]; then
        log_error "Database backup file is not readable: $backup_file"
        return 1
    fi
    
    # Check file size
    local file_size
    file_size=$(stat -f%z "$backup_file" 2>/dev/null || stat -c%s "$backup_file" 2>/dev/null || echo "0")
    
    if [[ "$file_size" -lt 1048576 ]]; then  # Less than 1MB
        log_error "Database backup file seems too small: $file_size bytes"
        return 1
    fi
    
    # Check file type based on extension
    case "$backup_file" in
        *.dmp)
            # Oracle dump file - basic validation
            if ! file "$backup_file" | grep -q "data"; then
                log_error "Oracle backup file appears corrupt: $backup_file"
                return 1
            fi
            ;;
        *.bak)
            # SQL Server backup file - basic validation
            if ! file "$backup_file" | grep -q "data"; then
                log_error "SQL Server backup file appears corrupt: $backup_file"
                return 1
            fi
            ;;
    esac
    
    return 0
}

# Generate rollback safety report
generate_safety_report() {
    local target_version="$1"
    local report_file="$BACKUP_DIR/rollback_safety_report_$(date +%Y%m%d_%H%M%S).txt"
    
    log_info "Generating rollback safety report..."
    
    cat > "$report_file" << EOF
# Rollback Safety Report
Generated: $(date)
Target Version: $target_version
Current Version: $(get_current_version)

## System Status
- CPU Usage: $(top -bn1 | grep "Cpu(s)" | awk '{print $2}')
- Memory Usage: $(free | grep Mem | awk '{printf "%.1f%%", $3/$2 * 100.0}')
- Disk Usage: $(df / | tail -1 | awk '{print $5}')
- Load Average: $(uptime | awk -F'load average:' '{print $2}')

## Database Status
- Database Type: $DB_TYPE
- Database Host: $DB_HOST:$DB_PORT
- Database Name: $DB_NAME

## Active Sessions
- Web Sessions: $(redis-cli -h $REDIS_HOST -p $REDIS_PORT KEYS "session:*" 2>/dev/null | wc -l || echo "Unknown")
- Admin Sessions: $(who | grep -c "root\|admin" || echo "0")

## Backup Verification
$(check_backup_availability "$target_version" >/dev/null 2>&1 && echo "✓ All backups verified" || echo "✗ Backup verification failed")

## Recommendations
- Ensure all critical processes are aware of the planned rollback
- Notify users of potential service interruption
- Have database administrator on standby
- Monitor system resources during rollback
- Keep current deployment as emergency fallback

EOF
    
    log_info "Rollback safety report generated: $report_file"
    echo "$report_file"
}

# Main safety check function
main() {
    local target_version="${1:-}"
    
    if [[ -z "$target_version" ]]; then
        log_error "Target version parameter required"
        exit 1
    fi
    
    log_info "Starting rollback safety check for version $target_version"
    
    # Perform safety checks
    if check_rollback_safety "$target_version"; then
        log_info "Rollback safety check PASSED for version $target_version"
        
        # Generate safety report
        local report_file
        report_file=$(generate_safety_report "$target_version")
        log_info "Safety report available at: $report_file"
        
        exit 0
    else
        log_error "Rollback safety check FAILED for version $target_version"
        log_error "Rollback is not recommended at this time"
        
        # Generate safety report anyway
        generate_safety_report "$target_version" >/dev/null 2>&1
        
        exit 1
    fi
}

# Execute main function
main "$@"