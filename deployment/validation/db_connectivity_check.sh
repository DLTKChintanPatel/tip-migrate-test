#!/bin/bash

# Database Connectivity Check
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

# Test basic database connectivity
test_basic_connectivity() {
    log_info "Testing basic database connectivity..."
    
    case "$DB_TYPE" in
        "oracle")
            test_oracle_connectivity
            ;;
        "sqlserver")
            test_sqlserver_connectivity
            ;;
        *)
            log_error "Unsupported database type: $DB_TYPE"
            return 1
            ;;
    esac
}

# Test Oracle connectivity
test_oracle_connectivity() {
    log_info "Testing Oracle database connectivity..."
    
    # Test connection with a simple query
    local result
    result=$(echo "SELECT 'Connection OK' FROM DUAL;" | \
             sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
             grep "Connection OK" || echo "")
    
    if [[ "$result" == "Connection OK" ]]; then
        log_info "Oracle database connection successful"
        return 0
    else
        log_error "Oracle database connection failed"
        return 1
    fi
}

# Test SQL Server connectivity
test_sqlserver_connectivity() {
    log_info "Testing SQL Server database connectivity..."
    
    # Test connection with a simple query
    local result
    result=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
             -Q "SELECT 'Connection OK' as Status" -h -1 2>/dev/null | \
             grep "Connection OK" || echo "")
    
    if [[ "$result" == "Connection OK" ]]; then
        log_info "SQL Server database connection successful"
        return 0
    else
        log_error "SQL Server database connection failed"
        return 1
    fi
}

# Test database performance
test_database_performance() {
    log_info "Testing database performance..."
    
    case "$DB_TYPE" in
        "oracle")
            test_oracle_performance
            ;;
        "sqlserver")
            test_sqlserver_performance
            ;;
    esac
}

# Test Oracle performance
test_oracle_performance() {
    log_info "Testing Oracle database performance..."
    
    # Test query execution time
    local start_time=$(date +%s.%N)
    
    local result
    result=$(echo "SELECT COUNT(*) FROM USER_TABLES;" | \
             sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
             tail -n 1 | tr -d ' ')
    
    local end_time=$(date +%s.%N)
    local duration=$(echo "$end_time - $start_time" | bc)
    
    log_info "Oracle query executed in ${duration}s, found $result tables"
    
    # Check if response time is acceptable (< 5 seconds)
    if (( $(echo "$duration > 5.0" | bc -l) )); then
        log_error "Oracle database response time too slow: ${duration}s"
        return 1
    fi
    
    return 0
}

# Test SQL Server performance
test_sqlserver_performance() {
    log_info "Testing SQL Server database performance..."
    
    # Test query execution time
    local start_time=$(date +%s.%N)
    
    local result
    result=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
             -Q "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES" -h -1 2>/dev/null | \
             tr -d ' ' | tail -n 1)
    
    local end_time=$(date +%s.%N)
    local duration=$(echo "$end_time - $start_time" | bc)
    
    log_info "SQL Server query executed in ${duration}s, found $result tables"
    
    # Check if response time is acceptable (< 5 seconds)
    if (( $(echo "$duration > 5.0" | bc -l) )); then
        log_error "SQL Server database response time too slow: ${duration}s"
        return 1
    fi
    
    return 0
}

# Check database locks
check_database_locks() {
    log_info "Checking for database locks..."
    
    case "$DB_TYPE" in
        "oracle")
            check_oracle_locks
            ;;
        "sqlserver")
            check_sqlserver_locks
            ;;
    esac
}

# Check Oracle locks
check_oracle_locks() {
    log_info "Checking Oracle database locks..."
    
    local lock_count
    lock_count=$(echo "SELECT COUNT(*) FROM V\$LOCK WHERE BLOCK > 0;" | \
                 sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
                 tail -n 1 | tr -d ' ')
    
    if [[ "$lock_count" -gt 0 ]]; then
        log_error "Found $lock_count blocking locks in Oracle database"
        
        # Get lock details
        echo "SELECT sid, type, lmode, request, block FROM V\$LOCK WHERE BLOCK > 0;" | \
        sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" | \
        tee -a "${LOG_FILE:-/dev/null}"
        
        return 1
    else
        log_info "No blocking locks found in Oracle database"
        return 0
    fi
}

# Check SQL Server locks
check_sqlserver_locks() {
    log_info "Checking SQL Server database locks..."
    
    local lock_count
    lock_count=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                 -Q "SELECT COUNT(*) FROM sys.dm_tran_locks WHERE request_status = 'WAIT'" \
                 -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
    
    if [[ "$lock_count" -gt 0 ]]; then
        log_error "Found $lock_count waiting locks in SQL Server database"
        
        # Get lock details
        sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
        -Q "SELECT request_session_id, resource_type, request_mode, request_status FROM sys.dm_tran_locks WHERE request_status = 'WAIT'" | \
        tee -a "${LOG_FILE:-/dev/null}"
        
        return 1
    else
        log_info "No waiting locks found in SQL Server database"
        return 0
    fi
}

# Check database space
check_database_space() {
    log_info "Checking database space usage..."
    
    case "$DB_TYPE" in
        "oracle")
            check_oracle_space
            ;;
        "sqlserver")
            check_sqlserver_space
            ;;
    esac
}

# Check Oracle space
check_oracle_space() {
    log_info "Checking Oracle database space usage..."
    
    # Check tablespace usage
    local space_info
    space_info=$(echo "
        SELECT tablespace_name, 
               ROUND(((total_space - free_space) / total_space) * 100, 2) as used_percent
        FROM (
            SELECT tablespace_name,
                   SUM(bytes) as total_space
            FROM dba_data_files
            GROUP BY tablespace_name
        ) total,
        (
            SELECT tablespace_name,
                   SUM(bytes) as free_space
            FROM dba_free_space
            GROUP BY tablespace_name
        ) free
        WHERE total.tablespace_name = free.tablespace_name
        AND total.tablespace_name NOT LIKE '%TEMP%';
    " | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null)
    
    echo "$space_info" | while read -r line; do
        if [[ -n "$line" && "$line" != *"TABLESPACE_NAME"* ]]; then
            local usage=$(echo "$line" | awk '{print $2}')
            if (( $(echo "$usage > 85.0" | bc -l) )); then
                log_error "High tablespace usage detected: $line"
                return 1
            fi
        fi
    done
}

# Check SQL Server space
check_sqlserver_space() {
    log_info "Checking SQL Server database space usage..."
    
    # Check database file usage
    local space_info
    space_info=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                 -Q "
                 SELECT name, 
                        CAST(FILEPROPERTY(name, 'SpaceUsed') AS BIGINT) * 8 / 1024 AS used_mb,
                        size * 8 / 1024 AS total_mb,
                        CAST(ROUND(((CAST(FILEPROPERTY(name, 'SpaceUsed') AS BIGINT) * 8.0) / (size * 8)) * 100, 2) AS DECIMAL(5,2)) AS used_percent
                 FROM sys.database_files
                 " -h -1 2>/dev/null)
    
    echo "$space_info" | while read -r line; do
        if [[ -n "$line" ]]; then
            local usage=$(echo "$line" | awk '{print $4}')
            if (( $(echo "$usage > 85.0" | bc -l) 2>/dev/null )); then
                log_error "High database file usage detected: $line"
                return 1
            fi
        fi
    done
}

# Test connection pool
test_connection_pool() {
    log_info "Testing database connection pool..."
    
    # Test multiple concurrent connections
    local max_connections=5
    local pids=()
    
    for ((i=1; i<=max_connections; i++)); do
        test_single_connection "$i" &
        pids+=($!)
    done
    
    # Wait for all connections to complete
    local failed=0
    for pid in "${pids[@]}"; do
        if ! wait "$pid"; then
            failed=$((failed + 1))
        fi
    done
    
    if [[ $failed -gt 0 ]]; then
        log_error "$failed out of $max_connections connection tests failed"
        return 1
    else
        log_info "All $max_connections connection tests passed"
        return 0
    fi
}

# Test single connection
test_single_connection() {
    local conn_id="$1"
    
    case "$DB_TYPE" in
        "oracle")
            echo "SELECT 'Connection $conn_id OK' FROM DUAL;" | \
            sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" >/dev/null 2>&1
            ;;
        "sqlserver")
            sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
            -Q "SELECT 'Connection $conn_id OK'" >/dev/null 2>&1
            ;;
    esac
}

# Main connectivity check function
main() {
    log_info "Starting database connectivity checks"
    
    # Validate configuration
    if ! validate_config; then
        log_error "Configuration validation failed"
        exit 1
    fi
    
    # Test basic connectivity
    if ! test_basic_connectivity; then
        log_error "Basic connectivity test failed"
        exit 1
    fi
    
    # Test database performance
    if ! test_database_performance; then
        log_error "Database performance test failed"
        exit 1
    fi
    
    # Check for database locks
    if ! check_database_locks; then
        log_error "Database lock check failed"
        exit 1
    fi
    
    # Check database space
    if ! check_database_space; then
        log_error "Database space check failed"
        exit 1
    fi
    
    # Test connection pool
    if ! test_connection_pool; then
        log_error "Connection pool test failed"
        exit 1
    fi
    
    log_info "All database connectivity checks passed successfully"
    return 0
}

# Execute main function
main "$@"