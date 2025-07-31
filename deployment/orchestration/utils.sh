#!/bin/bash

# Utility Functions for Deployment Orchestration
# Agent 12: Production Deployment Orchestration Agent

# Logging utilities
log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_warn() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] WARN: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

log_debug() {
    if [[ "${DEBUG_MODE:-false}" == "true" ]]; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] DEBUG: $*" | tee -a "${LOG_FILE:-/dev/null}"
    fi
}

# HTTP utilities
http_get() {
    local url="$1"
    local timeout="${2:-10}"
    curl -s -f --connect-timeout "$timeout" --max-time "$timeout" "$url"
}

http_post() {
    local url="$1"
    local data="$2"
    local timeout="${3:-10}"
    curl -s -f --connect-timeout "$timeout" --max-time "$timeout" \
         -H "Content-Type: application/json" \
         -X POST -d "$data" "$url"
}

# Health check utilities
check_service_health() {
    local host="$1"
    local port="$2"
    local endpoint="${3:-/health}"
    local retries="${4:-3}"
    local interval="${5:-5}"
    
    local url="http://$host:$port$endpoint"
    
    for ((i=1; i<=retries; i++)); do
        log_debug "Health check attempt $i/$retries for $url"
        
        if http_get "$url" >/dev/null 2>&1; then
            log_info "Health check passed for $url"
            return 0
        fi
        
        if [[ $i -lt $retries ]]; then
            log_debug "Health check failed, waiting $interval seconds..."
            sleep "$interval"
        fi
    done
    
    log_error "Health check failed for $url after $retries attempts"
    return 1
}

# Database utilities
check_db_connection() {
    local retries="${1:-3}"
    local interval="${2:-5}"
    
    for ((i=1; i<=retries; i++)); do
        log_debug "Database connection attempt $i/$retries"
        
        case "$DB_TYPE" in
            "oracle")
                if echo "SELECT 1 FROM DUAL;" | sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" >/dev/null 2>&1; then
                    log_info "Database connection successful (Oracle)"
                    return 0
                fi
                ;;
            "sqlserver")
                if sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" -Q "SELECT 1" >/dev/null 2>&1; then
                    log_info "Database connection successful (SQL Server)"
                    return 0
                fi
                ;;
            *)
                log_error "Unsupported database type: $DB_TYPE"
                return 1
                ;;
        esac
        
        if [[ $i -lt $retries ]]; then
            log_debug "Database connection failed, waiting $interval seconds..."
            sleep "$interval"
        fi
    done
    
    log_error "Database connection failed after $retries attempts"
    return 1
}

# Redis utilities
check_redis_connection() {
    local retries="${1:-3}"
    local interval="${2:-5}"
    
    for ((i=1; i<=retries; i++)); do
        log_debug "Redis connection attempt $i/$retries"
        
        local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
        if [[ -n "$REDIS_PASSWORD" ]]; then
            redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
        fi
        
        if $redis_cmd ping >/dev/null 2>&1; then
            log_info "Redis connection successful"
            return 0
        fi
        
        if [[ $i -lt $retries ]]; then
            log_debug "Redis connection failed, waiting $interval seconds..."
            sleep "$interval"
        fi
    done
    
    log_error "Redis connection failed after $retries attempts"
    return 1
}

# Process utilities
is_service_running() {
    local service_name="$1"
    systemctl is-active --quiet "$service_name"
}

wait_for_service_stop() {
    local service_name="$1"
    local timeout="${2:-60}"
    local interval="${3:-2}"
    
    local elapsed=0
    while is_service_running "$service_name" && [[ $elapsed -lt $timeout ]]; do
        log_debug "Waiting for $service_name to stop... ($elapsed/$timeout seconds)"
        sleep "$interval"
        elapsed=$((elapsed + interval))
    done
    
    if is_service_running "$service_name"; then
        log_error "Service $service_name did not stop within $timeout seconds"
        return 1
    fi
    
    log_info "Service $service_name stopped successfully"
    return 0
}

# File utilities
backup_file() {
    local source="$1"
    local backup_dir="${2:-$BACKUP_DIR}"
    local timestamp="${3:-$(date +%Y%m%d_%H%M%S)}"
    
    if [[ ! -f "$source" ]]; then
        log_error "Source file does not exist: $source"
        return 1
    fi
    
    mkdir -p "$backup_dir"
    local backup_path="$backup_dir/$(basename "$source").$timestamp"
    
    if cp "$source" "$backup_path"; then
        log_info "File backed up: $source -> $backup_path"
        echo "$backup_path"
        return 0
    else
        log_error "Failed to backup file: $source"
        return 1
    fi
}

# Version utilities
get_current_version() {
    local version_file="${1:-$DEPLOYMENT_DIR/VERSION}"
    if [[ -f "$version_file" ]]; then
        cat "$version_file"
    else
        echo "unknown"
    fi
}

set_current_version() {
    local version="$1"
    local version_file="${2:-$DEPLOYMENT_DIR/VERSION}"
    
    mkdir -p "$(dirname "$version_file")"
    echo "$version" > "$version_file"
    log_info "Current version set to: $version"
}

# Notification utilities
send_notification() {
    local message="$1"
    local level="${2:-info}"
    local webhook="${3:-$ALERTS_WEBHOOK}"
    
    if [[ -n "$webhook" ]]; then
        local payload="{\"text\":\"[$level] $message\",\"timestamp\":\"$(date -Iseconds)\"}"
        if http_post "$webhook" "$payload" >/dev/null 2>&1; then
            log_debug "Notification sent: $message"
        else
            log_warn "Failed to send notification: $message"
        fi
    fi
}

# Cleanup utilities
cleanup_old_versions() {
    local keep_versions="${1:-$KEEP_VERSIONS}"
    local deployment_dir="${2:-$DEPLOYMENT_DIR}"
    
    if [[ ! -d "$deployment_dir" ]]; then
        log_warn "Deployment directory does not exist: $deployment_dir"
        return 0
    fi
    
    # Find version directories and sort by modification time
    local version_dirs
    mapfile -t version_dirs < <(find "$deployment_dir" -maxdepth 1 -type d -name "v*" | sort -t. -k1,1n -k2,2n -k3,3n | head -n -"$keep_versions")
    
    for dir in "${version_dirs[@]}"; do
        if [[ -d "$dir" ]]; then
            log_info "Removing old version: $(basename "$dir")"
            rm -rf "$dir"
        fi
    done
}

# Lock utilities for distributed lock system
acquire_deployment_lock() {
    local lock_key="${1:-deployment_lock}"
    local lock_timeout="${2:-$LOCK_TIMEOUT}"
    local lock_id="$(hostname)-$$-$(date +%s)"
    
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    if $redis_cmd SET "$lock_key" "$lock_id" EX "$lock_timeout" NX >/dev/null 2>&1; then
        log_info "Deployment lock acquired: $lock_id"
        echo "$lock_id"
        return 0
    else
        log_error "Failed to acquire deployment lock"
        return 1
    fi
}

release_deployment_lock() {
    local lock_key="${1:-deployment_lock}"
    local lock_id="$2"
    
    if [[ -z "$lock_id" ]]; then
        log_error "Lock ID required for release"
        return 1
    fi
    
    local redis_cmd="redis-cli -h $REDIS_HOST -p $REDIS_PORT"
    if [[ -n "$REDIS_PASSWORD" ]]; then
        redis_cmd="$redis_cmd -a $REDIS_PASSWORD"
    fi
    
    # Lua script for atomic lock release
    local lua_script='
    if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
    else
        return 0
    end'
    
    if $redis_cmd EVAL "$lua_script" 1 "$lock_key" "$lock_id" >/dev/null 2>&1; then
        log_info "Deployment lock released: $lock_id"
        return 0
    else
        log_warn "Failed to release deployment lock (may have expired): $lock_id"
        return 1
    fi
}