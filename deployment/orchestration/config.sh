#!/bin/bash

# Production Deployment Configuration
# Agent 12: Production Deployment Orchestration Agent

# Environment Configuration
export DEPLOYMENT_ENV="${DEPLOYMENT_ENV:-production}"
export PROJECT_NAME="${PROJECT_NAME:-TipQA}"

# Application Configuration
export APP_NAME="TipQA"
export APP_PORT="${APP_PORT:-8080}"
export APP_HEALTH_ENDPOINT="/health"
export APP_READINESS_ENDPOINT="/ready"

# Database Configuration
export DB_TYPE="${DB_TYPE:-oracle}"  # oracle or sqlserver
export DB_HOST="${DB_HOST:-localhost}"
export DB_PORT="${DB_PORT:-1521}"
export DB_NAME="${DB_NAME:-TIPQA}"
export DB_USER="${DB_USER:-tipqa_user}"
export DB_PASSWORD="${DB_PASSWORD:-}"
export DB_CONNECTION_TIMEOUT="${DB_CONNECTION_TIMEOUT:-30}"
export DB_MAX_RETRIES="${DB_MAX_RETRIES:-3}"

# Redis Configuration for Distributed Locks
export REDIS_HOST="${REDIS_HOST:-localhost}"
export REDIS_PORT="${REDIS_PORT:-6379}"
export REDIS_PASSWORD="${REDIS_PASSWORD:-}"
export REDIS_DB="${REDIS_DB:-0}"
export REDIS_CHANNEL="${REDIS_CHANNEL:-lock_record}"

# Blue-Green Deployment Configuration
export BLUE_ENV_PORT="${BLUE_ENV_PORT:-8080}"
export GREEN_ENV_PORT="${GREEN_ENV_PORT:-8081}"
export LOAD_BALANCER_CONFIG="${LOAD_BALANCER_CONFIG:-/etc/nginx/sites-enabled/tipqa}"
export HEALTH_CHECK_INTERVAL="${HEALTH_CHECK_INTERVAL:-10}"
export HEALTH_CHECK_TIMEOUT="${HEALTH_CHECK_TIMEOUT:-5}"
export HEALTH_CHECK_RETRIES="${HEALTH_CHECK_RETRIES:-3}"

# Deployment Directories
export BUILD_DIR="${BUILD_DIR:-$PROJECT_ROOT/builds}"
export DEPLOYMENT_DIR="${DEPLOYMENT_DIR:-/opt/tipqa}"
export BACKUP_DIR="${BACKUP_DIR:-/opt/tipqa/backups}"
export LOG_DIR="${LOG_DIR:-/var/log/tipqa/deployment}"

# Service Configuration
export SERVICE_NAME="${SERVICE_NAME:-tipqa}"
export SERVICE_USER="${SERVICE_USER:-tipqa}"
export SERVICE_GROUP="${SERVICE_GROUP:-tipqa}"

# Monitoring Configuration
export METRICS_PORT="${METRICS_PORT:-9090}"
export ALERTS_WEBHOOK="${ALERTS_WEBHOOK:-}"
export MONITORING_INTERVAL="${MONITORING_INTERVAL:-30}"

# Rollback Configuration
export ROLLBACK_TIMEOUT="${ROLLBACK_TIMEOUT:-300}"
export MAX_ROLLBACK_RETRIES="${MAX_ROLLBACK_RETRIES:-3}"
export KEEP_VERSIONS="${KEEP_VERSIONS:-5}"

# Security Configuration
export SSL_CERT_PATH="${SSL_CERT_PATH:-/etc/ssl/certs/tipqa.crt}"
export SSL_KEY_PATH="${SSL_KEY_PATH:-/etc/ssl/private/tipqa.key}"
export SSL_ENABLED="${SSL_ENABLED:-true}"

# Validation Thresholds
export ERROR_RATE_THRESHOLD="${ERROR_RATE_THRESHOLD:-0.01}"  # 1%
export RESPONSE_TIME_THRESHOLD="${RESPONSE_TIME_THRESHOLD:-2000}"  # 2 seconds
export SUCCESS_RATE_THRESHOLD="${SUCCESS_RATE_THRESHOLD:-0.99}"  # 99%
export MEMORY_THRESHOLD="${MEMORY_THRESHOLD:-80}"  # 80%
export CPU_THRESHOLD="${CPU_THRESHOLD:-80}"  # 80%

# Lock System Configuration
export LOCK_TIMEOUT="${LOCK_TIMEOUT:-300}"  # 5 minutes
export LOCK_REFRESH_INTERVAL="${LOCK_REFRESH_INTERVAL:-60}"  # 1 minute
export LOCK_CLEANUP_INTERVAL="${LOCK_CLEANUP_INTERVAL:-3600}"  # 1 hour

# WebSocket Configuration
export WS_PORT="${WS_PORT:-8082}"
export WS_PATH="${WS_PATH:-/ws}"
export WS_HEARTBEAT_INTERVAL="${WS_HEARTBEAT_INTERVAL:-30}"

# Environment-specific overrides
case "$DEPLOYMENT_ENV" in
    "production")
        export LOG_LEVEL="INFO"
        export DEBUG_MODE="false"
        export HEALTH_CHECK_INTERVAL=5
        ;;
    "staging")
        export LOG_LEVEL="DEBUG"
        export DEBUG_MODE="true"
        export HEALTH_CHECK_INTERVAL=10
        ;;
    "development")
        export LOG_LEVEL="DEBUG"
        export DEBUG_MODE="true"
        export HEALTH_CHECK_INTERVAL=30
        ;;
esac

# Validate required environment variables
validate_config() {
    local required_vars=(
        "DEPLOYMENT_ENV"
        "DB_HOST"
        "DB_USER"
        "REDIS_HOST"
    )
    
    for var in "${required_vars[@]}"; do
        if [[ -z "${!var:-}" ]]; then
            echo "ERROR: Required environment variable $var is not set" >&2
            return 1
        fi
    done
    
    return 0
}