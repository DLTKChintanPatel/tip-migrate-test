#!/bin/bash

# Redis Standalone Deployment Script for TIP Application
# This script deploys Redis in standalone mode for development and small-scale deployments

set -e

REDIS_VERSION="7.2.4"
REDIS_PORT="6379"
REDIS_DATA_DIR="/opt/redis/data"
REDIS_LOG_DIR="/opt/redis/logs"
REDIS_CONFIG_DIR="/opt/redis/config"
REDIS_USER="redis"
REDIS_GROUP="redis"

echo "Starting Redis standalone deployment..."

# Check if running as root
if [[ $EUID -ne 0 ]]; then
   echo "This script must be run as root" 
   exit 1
fi

# Install Redis
install_redis() {
    echo "Installing Redis ${REDIS_VERSION}..."
    
    # Update package manager
    if command -v yum &> /dev/null; then
        yum update -y
        yum install -y wget gcc make tcl
    elif command -v apt-get &> /dev/null; then
        apt-get update
        apt-get install -y wget gcc make tcl
    else
        echo "Unsupported package manager. Please install Redis manually."
        exit 1
    fi
    
    # Download and compile Redis
    cd /tmp
    wget http://download.redis.io/releases/redis-${REDIS_VERSION}.tar.gz
    tar xzf redis-${REDIS_VERSION}.tar.gz
    cd redis-${REDIS_VERSION}
    make
    make install
    
    # Clean up
    cd /
    rm -rf /tmp/redis-${REDIS_VERSION}*
    
    echo "Redis installed successfully"
}

# Create Redis user and directories
setup_redis_user_and_dirs() {
    echo "Setting up Redis user and directories..."
    
    # Create Redis user
    if ! id "$REDIS_USER" &>/dev/null; then
        useradd --system --home-dir /var/lib/redis --shell /bin/false $REDIS_USER
    fi
    
    # Create directories
    mkdir -p $REDIS_DATA_DIR
    mkdir -p $REDIS_LOG_DIR
    mkdir -p $REDIS_CONFIG_DIR
    
    # Set ownership
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_DATA_DIR
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_LOG_DIR
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_CONFIG_DIR
    
    echo "Redis user and directories setup completed"
}

# Create Redis configuration
create_redis_config() {
    echo "Creating Redis configuration..."
    
    cat > $REDIS_CONFIG_DIR/redis.conf << EOF
# Redis Standalone Configuration for TIP Application
port $REDIS_PORT
bind 127.0.0.1 0.0.0.0
protected-mode yes

# Authentication (uncomment and set password for production)
# requirepass your_strong_password_here

# Persistence
save 900 1
save 300 10
save 60 10000
rdbcompression yes
rdbchecksum yes
dbfilename dump.rdb
dir $REDIS_DATA_DIR

# Logging
loglevel notice
logfile $REDIS_LOG_DIR/redis.log

# Memory
maxmemory-policy allkeys-lru

# Network
tcp-keepalive 300
timeout 0

# Pub/Sub
notify-keyspace-events Ex

# Security
rename-command FLUSHDB ""
rename-command FLUSHALL ""
rename-command EVAL ""
rename-command DEBUG ""

# TIP Application specific settings
# Enable keyspace notifications for record locking
notify-keyspace-events "Ex"

# Performance tuning
tcp-backlog 511
databases 16
EOF

    chown $REDIS_USER:$REDIS_GROUP $REDIS_CONFIG_DIR/redis.conf
    chmod 640 $REDIS_CONFIG_DIR/redis.conf
    
    echo "Redis configuration created"
}

# Create systemd service
create_systemd_service() {
    echo "Creating systemd service..."
    
    cat > /etc/systemd/system/redis.service << EOF
[Unit]
Description=Redis In-Memory Data Store
After=network.target

[Service]
User=$REDIS_USER
Group=$REDIS_GROUP
ExecStart=/usr/local/bin/redis-server $REDIS_CONFIG_DIR/redis.conf
ExecStop=/usr/local/bin/redis-cli shutdown
Restart=always
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
EOF

    systemctl daemon-reload
    systemctl enable redis
    
    echo "Systemd service created and enabled"
}

# Start Redis
start_redis() {
    echo "Starting Redis service..."
    
    systemctl start redis
    
    # Wait for Redis to start
    sleep 5
    
    # Check if Redis is running
    if systemctl is-active --quiet redis; then
        echo "Redis service started successfully"
        redis-cli ping
    else
        echo "Failed to start Redis service"
        exit 1
    fi
}

# Create firewall rules (if firewalld is installed)
setup_firewall() {
    if command -v firewall-cmd &> /dev/null; then
        echo "Configuring firewall..."
        firewall-cmd --permanent --add-port=$REDIS_PORT/tcp
        firewall-cmd --reload
        echo "Firewall configured"
    else
        echo "Firewalld not found, skipping firewall configuration"
    fi
}

# Main execution
echo "Redis Standalone Deployment for TIP Application"
echo "================================================"

install_redis
setup_redis_user_and_dirs
create_redis_config
create_systemd_service
setup_firewall
start_redis

echo ""
echo "Redis standalone deployment completed successfully!"
echo "Redis is running on port $REDIS_PORT"
echo ""
echo "Configuration file: $REDIS_CONFIG_DIR/redis.conf"
echo "Data directory: $REDIS_DATA_DIR"
echo "Log file: $REDIS_LOG_DIR/redis.log"
echo ""
echo "To test the connection:"
echo "  redis-cli ping"
echo ""
echo "To monitor Redis:"
echo "  systemctl status redis"
echo "  tail -f $REDIS_LOG_DIR/redis.log"
echo ""
echo "IMPORTANT: For production use, please:"
echo "1. Set a strong password in redis.conf (uncomment requirepass)"
echo "2. Configure SSL/TLS encryption"
echo "3. Set up monitoring and alerting"
echo "4. Configure backup procedures"