#!/bin/bash

# Health Check Script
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

# Comprehensive health check
comprehensive_health_check() {
    log_info "Starting comprehensive health check..."
    
    local health_status=0
    
    # Check application services
    check_application_services || health_status=1
    
    # Check database health
    check_database_health || health_status=1
    
    # Check Redis health
    check_redis_health || health_status=1
    
    # Check system resources
    check_system_resources || health_status=1
    
    # Check network connectivity
    check_network_connectivity || health_status=1
    
    # Check file system health
    check_filesystem_health || health_status=1
    
    return $health_status
}

# Check application services
check_application_services() {
    log_info "Checking application services..."
    
    local services_healthy=true
    
    # Check main application endpoints
    local endpoints=("$APP_HEALTH_ENDPOINT" "$APP_READINESS_ENDPOINT" "/version")
    
    for endpoint in "${endpoints[@]}"; do
        if check_service_health localhost 80 "$endpoint" 3 2; then
            log_info "Endpoint $endpoint is healthy"
        else
            log_error "Endpoint $endpoint is not responding"
            services_healthy=false
        fi
    done
    
    # Check blue/green environments
    check_environment_health "blue" "$BLUE_ENV_PORT" || services_healthy=false
    check_environment_health "green" "$GREEN_ENV_PORT" || services_healthy=false
    
    # Check WebSocket service
    if netstat -tuln | grep -q ":$WS_PORT "; then
        log_info "WebSocket service is running on port $WS_PORT"
    else
        log_error "WebSocket service is not running on port $WS_PORT"
        services_healthy=false
    fi
    
    if [[ "$services_healthy" == "true" ]]; then
        log_info "All application services are healthy"
        return 0
    else
        log_error "Some application services are unhealthy"
        return 1
    fi
}

# Check individual environment health
check_environment_health() {
    local env="$1"
    local port="$2"
    
    local service_name="${SERVICE_NAME}-${env}"
    
    # Check if service is running
    if systemctl is-active --quiet "$service_name"; then
        log_info "Service $service_name is running"
        
        # Check if port is responding
        if check_service_health localhost "$port" "$APP_HEALTH_ENDPOINT" 2 2; then
            log_info "Environment $env is healthy on port $port"
            return 0
        else
            log_warn "Environment $env service is running but not responding on port $port"
            return 1
        fi
    else
        log_info "Service $service_name is not running (may be intentional)"
        return 0  # This is not necessarily an error in blue-green deployment
    fi
}

# Check database health
check_database_health() {
    log_info "Checking database health..."
    
    # Basic connectivity
    if ! check_db_connection 3 5; then
        log_error "Database connectivity check failed"
        return 1
    fi
    
    # Check database performance
    local start_time=$(date +%s.%N)
    
    case "$DB_TYPE" in
        "oracle")
            local result
            result=$(echo "SELECT 1 FROM DUAL;" | \
                     sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
                     tail -n 1 | tr -d ' ')
            ;;
        "sqlserver")
            local result
            result=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                     -Q "SELECT 1" -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
            ;;
    esac
    
    local end_time=$(date +%s.%N)
    local duration=$(echo "$end_time - $start_time" | bc)
    
    log_info "Database query executed in ${duration}s"
    
    if (( $(echo "$duration > 5.0" | bc -l) )); then
        log_warn "Database response time is slow: ${duration}s"
    fi
    
    # Check for blocking locks
    check_database_locks
    
    # Check database space
    check_database_space_usage
    
    log_info "Database health check completed"
    return 0
}

# Check database locks
check_database_locks() {
    log_info "Checking for database locks..."
    
    case "$DB_TYPE" in
        "oracle")
            local lock_count
            lock_count=$(echo "SELECT COUNT(*) FROM V\$LOCK WHERE BLOCK > 0;" | \
                        sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | \
                        tail -n 1 | tr -d ' ')
            
            if [[ "$lock_count" -gt 0 ]]; then
                log_warn "Found $lock_count blocking locks in Oracle database"
            else
                log_info "No blocking locks in Oracle database"
            fi
            ;;
        "sqlserver")
            local lock_count
            lock_count=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                        -Q "SELECT COUNT(*) FROM sys.dm_tran_locks WHERE request_status = 'WAIT'" \
                        -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
            
            if [[ "$lock_count" -gt 0 ]]; then
                log_warn "Found $lock_count waiting locks in SQL Server database"
            else
                log_info "No waiting locks in SQL Server database"
            fi
            ;;
    esac
}

# Check database space usage
check_database_space_usage() {
    log_info "Checking database space usage..."
    
    case "$DB_TYPE" in
        "oracle")
            # Check tablespace usage
            local high_usage_count
            high_usage_count=$(echo "
                SELECT COUNT(*)
                FROM (
                    SELECT tablespace_name, 
                           ROUND(((total_space - free_space) / total_space) * 100, 2) as used_percent
                    FROM (
                        SELECT tablespace_name, SUM(bytes) as total_space
                        FROM dba_data_files
                        GROUP BY tablespace_name
                    ) total,
                    (
                        SELECT tablespace_name, SUM(bytes) as free_space
                        FROM dba_free_space
                        GROUP BY tablespace_name
                    ) free
                    WHERE total.tablespace_name = free.tablespace_name
                    AND total.tablespace_name NOT LIKE '%TEMP%'
                ) WHERE used_percent > 85;
            " | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" 2>/dev/null | tail -n 1 | tr -d ' ')
            
            if [[ "$high_usage_count" -gt 0 ]]; then
                log_warn "Found $high_usage_count tablespaces with high usage (>85%)"
            else
                log_info "All tablespaces have acceptable usage levels"
            fi
            ;;
        "sqlserver")
            # Check database file usage
            local high_usage_files
            high_usage_files=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                              -Q "
                              SELECT COUNT(*) 
                              FROM sys.database_files
                              WHERE CAST(ROUND(((CAST(FILEPROPERTY(name, 'SpaceUsed') AS BIGINT) * 8.0) / (size * 8)) * 100, 2) AS DECIMAL(5,2)) > 85
                              " -h -1 2>/dev/null | tr -d ' ' | tail -n 1)
            
            if [[ "$high_usage_files" -gt 0 ]]; then
                log_warn "Found $high_usage_files database files with high usage (>85%)"
            else
                log_info "All database files have acceptable usage levels"
            fi
            ;;
    esac
}

# Check Redis health
check_redis_health() {
    log_info "Checking Redis health..."
    
    # Basic connectivity
    if ! check_redis_connection 3 5; then
        log_error "Redis connectivity check failed"
        return 1
    fi
    
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    # Check Redis info
    local redis_info
    redis_info=$($redis_cmd INFO server 2>/dev/null || echo "")
    
    if [[ -n "$redis_info" ]]; then
        local redis_version
        redis_version=$(echo "$redis_info" | grep "redis_version:" | cut -d: -f2 | tr -d '\r')
        log_info "Redis version: $redis_version"
        
        local uptime_seconds
        uptime_seconds=$(echo "$redis_info" | grep "uptime_in_seconds:" | cut -d: -f2 | tr -d '\r')
        log_info "Redis uptime: $uptime_seconds seconds"
    fi
    
    # Check Redis memory usage
    local memory_info
    memory_info=$($redis_cmd INFO memory 2>/dev/null || echo "")
    
    if [[ -n "$memory_info" ]]; then
        local used_memory
        used_memory=$(echo "$memory_info" | grep "used_memory_human:" | cut -d: -f2 | tr -d '\r')
        local max_memory
        max_memory=$(echo "$memory_info" | grep "maxmemory_human:" | cut -d: -f2 | tr -d '\r')
        
        log_info "Redis memory usage: $used_memory"
        if [[ -n "$max_memory" && "$max_memory" != "" ]]; then
            log_info "Redis max memory: $max_memory"
        fi
    fi
    
    # Check Redis keyspace
    local keyspace_info
    keyspace_info=$($redis_cmd INFO keyspace 2>/dev/null || echo "")
    
    if [[ -n "$keyspace_info" ]]; then
        local key_count
        key_count=$(echo "$keyspace_info" | grep "db${REDIS_DB}:" | grep -o "keys=[0-9]*" | cut -d= -f2 || echo "0")
        log_info "Redis key count in DB $REDIS_DB: $key_count"
    fi
    
    # Test distributed locking functionality
    test_redis_locking
    
    log_info "Redis health check completed"
    return 0
}

# Test Redis locking functionality
test_redis_locking() {
    log_info "Testing Redis locking functionality..."
    
    local test_key="health_check_lock_$(date +%s)"
    local lock_id="health_check_$$"
    
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    # Test lock acquisition
    if $redis_cmd SET "$test_key" "$lock_id" EX 30 NX >/dev/null 2>&1; then
        log_info "Redis lock acquisition test passed"
        
        # Test lock release
        local lua_script='
        if redis.call("get", KEYS[1]) == ARGV[1] then
            return redis.call("del", KEYS[1])
        else
            return 0
        end'
        
        if $redis_cmd EVAL "$lua_script" 1 "$test_key" "$lock_id" >/dev/null 2>&1; then
            log_info "Redis lock release test passed"
        else
            log_warn "Redis lock release test failed"
        fi
    else
        log_warn "Redis lock acquisition test failed"
    fi
}

# Check system resources
check_system_resources() {
    log_info "Checking system resources..."
    
    local resources_healthy=true
    
    # CPU usage
    local cpu_usage
    cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    
    log_info "CPU usage: ${cpu_usage}%"
    if (( $(echo "$cpu_usage > $CPU_THRESHOLD" | bc -l) )); then
        log_warn "High CPU usage: ${cpu_usage}% (threshold: ${CPU_THRESHOLD}%)"
        resources_healthy=false
    fi
    
    # Memory usage
    local memory_usage
    memory_usage=$(free | grep Mem | awk '{printf "%.1f", $3/$2 * 100.0}')
    
    log_info "Memory usage: ${memory_usage}%"
    if (( $(echo "$memory_usage > $MEMORY_THRESHOLD" | bc -l) )); then
        log_warn "High memory usage: ${memory_usage}% (threshold: ${MEMORY_THRESHOLD}%)"
        resources_healthy=false
    fi
    
    # Disk usage
    local disk_usage
    disk_usage=$(df / | tail -1 | awk '{print $5}' | cut -d'%' -f1)
    
    log_info "Disk usage: ${disk_usage}%"
    if [[ "$disk_usage" -gt 90 ]]; then
        log_warn "High disk usage: ${disk_usage}%"
        resources_healthy=false
    fi
    
    # Load average
    local load_avg
    load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    local cpu_cores=$(nproc)
    
    log_info "Load average: $load_avg (CPU cores: $cpu_cores)"
    if (( $(echo "$load_avg > $cpu_cores * 2" | bc -l) )); then
        log_warn "High system load: $load_avg (cores: $cpu_cores)"
        resources_healthy=false
    fi
    
    # Check swap usage
    local swap_usage
    swap_usage=$(free | grep Swap | awk '{if($2>0) printf "%.1f", $3/$2 * 100.0; else print "0"}')
    
    log_info "Swap usage: ${swap_usage}%"
    if (( $(echo "$swap_usage > 50.0" | bc -l) )); then
        log_warn "High swap usage: ${swap_usage}%"
    fi
    
    if [[ "$resources_healthy" == "true" ]]; then
        log_info "System resources are healthy"
        return 0
    else
        log_warn "Some system resources are under stress"
        return 1
    fi
}

# Check network connectivity
check_network_connectivity() {
    log_info "Checking network connectivity..."
    
    local network_healthy=true
    
    # Check localhost connectivity
    if ping -c 1 localhost >/dev/null 2>&1; then
        log_info "Localhost connectivity is working"
    else
        log_error "Localhost connectivity failed"
        network_healthy=false
    fi
    
    # Check database connectivity
    if nc -z "$DB_HOST" "$DB_PORT" 2>/dev/null; then
        log_info "Database network connectivity is working"
    else
        log_error "Cannot connect to database at $DB_HOST:$DB_PORT"
        network_healthy=false
    fi
    
    # Check Redis connectivity
    if nc -z "$REDIS_HOST" "$REDIS_PORT" 2>/dev/null; then
        log_info "Redis network connectivity is working"
    else
        log_error "Cannot connect to Redis at $REDIS_HOST:$REDIS_PORT"
        network_healthy=false
    fi
    
    # Check external connectivity (if needed)
    if ping -c 1 8.8.8.8 >/dev/null 2>&1; then
        log_info "External network connectivity is working"
    else
        log_warn "External network connectivity may be limited"
    fi
    
    if [[ "$network_healthy" == "true" ]]; then
        log_info "Network connectivity is healthy"
        return 0
    else
        log_error "Network connectivity issues detected"
        return 1
    fi
}

# Check filesystem health
check_filesystem_health() {
    log_info "Checking filesystem health..."
    
    local fs_healthy=true
    
    # Check critical directories
    local critical_dirs=("$DEPLOYMENT_DIR" "$BACKUP_DIR" "$LOG_DIR")
    
    for dir in "${critical_dirs[@]}"; do
        if [[ -d "$dir" ]]; then
            if [[ -w "$dir" ]]; then
                log_info "Directory $dir is accessible and writable"
            else
                log_error "Directory $dir is not writable"
                fs_healthy=false
            fi
        else
            log_warn "Directory $dir does not exist"
            # Try to create it
            if mkdir -p "$dir" 2>/dev/null; then
                log_info "Created directory $dir"
            else
                log_error "Cannot create directory $dir"
                fs_healthy=false
            fi
        fi
    done
    
    # Check disk I/O performance
    local io_test_file="/tmp/health_check_io_test"
    local start_time=$(date +%s.%N)
    
    if dd if=/dev/zero of="$io_test_file" bs=1M count=10 >/dev/null 2>&1; then
        local end_time=$(date +%s.%N)
        local duration=$(echo "$end_time - $start_time" | bc)
        
        log_info "Disk I/O test completed in ${duration}s"
        
        if (( $(echo "$duration > 10.0" | bc -l) )); then
            log_warn "Disk I/O performance is slow: ${duration}s"
        fi
        
        rm -f "$io_test_file"
    else
        log_error "Disk I/O test failed"
        fs_healthy=false
    fi
    
    # Check inodes usage
    local inode_usage
    inode_usage=$(df -i / | tail -1 | awk '{print $5}' | cut -d'%' -f1)
    
    log_info "Inode usage: ${inode_usage}%"
    if [[ "$inode_usage" -gt 90 ]]; then
        log_warn "High inode usage: ${inode_usage}%"
    fi
    
    if [[ "$fs_healthy" == "true" ]]; then
        log_info "Filesystem health is good"
        return 0
    else
        log_error "Filesystem health issues detected"
        return 1
    fi
}

# Quick health check (for frequent monitoring)
quick_health_check() {
    log_info "Performing quick health check..."
    
    # Check main application endpoint
    if ! check_service_health localhost 80 "$APP_HEALTH_ENDPOINT" 1 3; then
        log_error "Quick health check failed: main application not responding"
        return 1
    fi
    
    # Check database connectivity
    if ! check_db_connection 1 3; then
        log_error "Quick health check failed: database not responding"
        return 1
    fi
    
    # Check Redis connectivity
    if ! check_redis_connection 1 3; then
        log_error "Quick health check failed: Redis not responding"
        return 1
    fi
    
    log_info "Quick health check passed"
    return 0
}

# Main health check function
main() {
    local check_type="${1:-comprehensive}"
    
    case "$check_type" in
        "quick")
            quick_health_check
            ;;
        "comprehensive"|*)
            comprehensive_health_check
            ;;
    esac
    
    local exit_code=$?
    
    if [[ $exit_code -eq 0 ]]; then
        log_info "$check_type health check completed successfully"
    else
        log_error "$check_type health check failed"
    fi
    
    return $exit_code
}

# Execute main function
main "$@"