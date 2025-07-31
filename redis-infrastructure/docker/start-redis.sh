#!/bin/bash

# Redis Infrastructure Startup Script for TIP QA System
# Starts Redis server with proper configuration for record lock synchronization

set -e

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# Configuration
COMPOSE_FILE="$SCRIPT_DIR/docker-compose.yml"
ENV_FILE="$PROJECT_DIR/config/.env"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if Docker is running
check_docker() {
    if ! docker info >/dev/null 2>&1; then
        print_error "Docker is not running. Please start Docker and try again."
        exit 1
    fi
    print_status "Docker is running"
}

# Function to check if Redis is already running
check_existing_redis() {
    if docker ps --format "table {{.Names}}" | grep -q "tip-redis"; then
        print_warning "Redis container is already running"
        echo "Would you like to restart it? (y/N)"
        read -r response
        if [[ "$response" =~ ^[Yy]$ ]]; then
            print_status "Stopping existing Redis containers..."
            docker-compose -f "$COMPOSE_FILE" down
        else
            print_status "Keeping existing Redis containers running"
            exit 0
        fi
    fi
}

# Function to create environment file if it doesn't exist
create_env_file() {
    if [ ! -f "$ENV_FILE" ]; then
        print_status "Creating environment configuration file..."
        mkdir -p "$(dirname "$ENV_FILE")"
        cat > "$ENV_FILE" << EOF
# Redis Environment Configuration for TIP QA System

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DATABASE=0

# Connection Pool Settings
REDIS_POOL_MAX_TOTAL=20
REDIS_POOL_MAX_IDLE=10
REDIS_POOL_MIN_IDLE=2

# High Availability
REDIS_SENTINEL_ENABLED=false
REDIS_SENTINEL_MASTER=tip-master

# Monitoring
REDIS_METRICS_ENABLED=true
REDIS_HEALTH_CHECK_ENABLED=true

# Environment
ENVIRONMENT=development
EOF
        print_success "Environment file created at $ENV_FILE"
    else
        print_status "Using existing environment file: $ENV_FILE"
    fi
}

# Function to validate configuration files
validate_config() {
    local redis_conf="$PROJECT_DIR/config/redis.conf"
    local sentinel_conf="$PROJECT_DIR/config/sentinel.conf"
    
    if [ ! -f "$redis_conf" ]; then
        print_error "Redis configuration file not found: $redis_conf"
        exit 1
    fi
    
    if [ ! -f "$sentinel_conf" ]; then
        print_error "Sentinel configuration file not found: $sentinel_conf"
        exit 1
    fi
    
    print_status "Configuration files validated"
}

# Function to start Redis infrastructure
start_redis() {
    print_status "Starting Redis infrastructure for TIP QA System..."
    
    # Start Redis services
    if docker-compose -f "$COMPOSE_FILE" up -d redis; then
        print_success "Redis server started successfully"
    else
        print_error "Failed to start Redis server"
        exit 1
    fi
    
    # Wait for Redis to be ready
    print_status "Waiting for Redis to be ready..."
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if docker exec tip-redis redis-cli ping >/dev/null 2>&1; then
            print_success "Redis is ready and responding to commands"
            break
        fi
        
        if [ $attempt -eq $max_attempts ]; then
            print_error "Redis failed to start within expected time"
            exit 1
        fi
        
        print_status "Attempt $attempt/$max_attempts - waiting for Redis..."
        sleep 2
        ((attempt++))
    done
}

# Function to start optional services
start_optional_services() {
    local start_sentinel=false
    local start_monitor=false
    
    # Check if sentinel should be started
    if grep -q "REDIS_SENTINEL_ENABLED=true" "$ENV_FILE" 2>/dev/null; then
        start_sentinel=true
    fi
    
    # Ask user about optional services
    echo
    print_status "Optional services:"
    
    if [ "$start_sentinel" = false ]; then
        echo "Start Redis Sentinel for high availability? (y/N)"
        read -r response
        if [[ "$response" =~ ^[Yy]$ ]]; then
            start_sentinel=true
        fi
    fi
    
    echo "Start Redis monitoring interface (RedisInsight)? (y/N)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        start_monitor=true
    fi
    
    # Start selected services
    if [ "$start_sentinel" = true ]; then
        print_status "Starting Redis Sentinel..."
        if docker-compose -f "$COMPOSE_FILE" up -d redis-sentinel; then
            print_success "Redis Sentinel started successfully"
        else
            print_warning "Failed to start Redis Sentinel"
        fi
    fi
    
    if [ "$start_monitor" = true ]; then
        print_status "Starting Redis monitoring interface..."
        if docker-compose -f "$COMPOSE_FILE" up -d redis-monitor; then
            print_success "Redis monitoring interface started successfully"
            print_status "RedisInsight available at: http://localhost:8001"
        else
            print_warning "Failed to start Redis monitoring interface"
        fi
    fi
}

# Function to show status and connection info
show_status() {
    echo
    print_success "Redis Infrastructure Status:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    # Show running containers
    echo "Running Containers:"
    docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep -E "(tip-redis|NAMES)" || true
    
    echo
    echo "Connection Information:"
    echo "  Redis Server: localhost:6379"
    echo "  Health Check: http://localhost:8080/TipQAWeb/api/redis/health"
    echo "  Lock API: http://localhost:8080/TipQAWeb/api/locks"
    
    if docker ps --format "{{.Names}}" | grep -q "tip-redis-monitor"; then
        echo "  Monitoring: http://localhost:8001"
    fi
    
    echo
    echo "Useful Commands:"
    echo "  Check logs: docker logs tip-redis"
    echo "  Redis CLI: docker exec -it tip-redis redis-cli"
    echo "  Stop services: docker-compose -f $COMPOSE_FILE down"
    
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
}

# Main execution
main() {
    echo "TIP QA System - Redis Infrastructure Startup"
    echo "============================================="
    echo
    
    check_docker
    create_env_file
    validate_config
    check_existing_redis
    start_redis
    start_optional_services
    show_status
    
    print_success "Redis infrastructure for TIP QA System is now running!"
    print_status "The record lock synchronization system is ready for multi-server deployment."
}

# Run main function
main "$@"