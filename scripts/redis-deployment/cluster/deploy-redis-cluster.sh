#!/bin/bash

# Redis Cluster Deployment Script for TIP Application
# This script deploys Redis in cluster mode for high availability and scalability

set -e

REDIS_VERSION="7.2.4"
REDIS_BASE_PORT="7000"
REDIS_NODES="6"
REDIS_DATA_DIR="/opt/redis-cluster"
REDIS_LOG_DIR="/opt/redis-cluster/logs"
REDIS_CONFIG_DIR="/opt/redis-cluster/config"
REDIS_USER="redis"
REDIS_GROUP="redis"

echo "Starting Redis cluster deployment..."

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
        yum install -y wget gcc make tcl ruby rubygems
    elif command -v apt-get &> /dev/null; then
        apt-get update
        apt-get install -y wget gcc make tcl ruby ruby-dev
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
    
    # Install Redis gem for cluster management
    gem install redis
    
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
    
    # Create base directories
    mkdir -p $REDIS_DATA_DIR
    mkdir -p $REDIS_LOG_DIR
    mkdir -p $REDIS_CONFIG_DIR
    
    # Create directories for each node
    for i in $(seq 0 $((REDIS_NODES-1))); do
        NODE_PORT=$((REDIS_BASE_PORT + i))
        mkdir -p $REDIS_DATA_DIR/node-$NODE_PORT
        mkdir -p $REDIS_LOG_DIR/node-$NODE_PORT
        mkdir -p $REDIS_CONFIG_DIR/node-$NODE_PORT
    done
    
    # Set ownership
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_DATA_DIR
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_LOG_DIR
    chown -R $REDIS_USER:$REDIS_GROUP $REDIS_CONFIG_DIR
    
    echo "Redis user and directories setup completed"
}

# Create Redis cluster configuration
create_cluster_configs() {
    echo "Creating Redis cluster configurations..."
    
    for i in $(seq 0 $((REDIS_NODES-1))); do
        NODE_PORT=$((REDIS_BASE_PORT + i))
        
        cat > $REDIS_CONFIG_DIR/node-$NODE_PORT/redis.conf << EOF
# Redis Cluster Node Configuration for TIP Application
port $NODE_PORT
bind 127.0.0.1 0.0.0.0
protected-mode yes

# Cluster
cluster-enabled yes
cluster-config-file $REDIS_DATA_DIR/node-$NODE_PORT/nodes-$NODE_PORT.conf
cluster-node-timeout 15000
cluster-announce-port $NODE_PORT
cluster-announce-bus-port $((NODE_PORT + 10000))

# Authentication (uncomment and set password for production)
# requirepass your_strong_password_here
# masterauth your_strong_password_here

# Persistence
save 900 1
save 300 10
save 60 10000
rdbcompression yes
rdbchecksum yes
dbfilename dump-$NODE_PORT.rdb
dir $REDIS_DATA_DIR/node-$NODE_PORT

# Logging
loglevel notice
logfile $REDIS_LOG_DIR/node-$NODE_PORT/redis-$NODE_PORT.log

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

# Performance tuning
tcp-backlog 511
databases 1

# Cluster specific
cluster-require-full-coverage no
EOF

        chown $REDIS_USER:$REDIS_GROUP $REDIS_CONFIG_DIR/node-$NODE_PORT/redis.conf
        chmod 640 $REDIS_CONFIG_DIR/node-$NODE_PORT/redis.conf
    done
    
    echo "Redis cluster configurations created"
}

# Create systemd services
create_systemd_services() {
    echo "Creating systemd services..."
    
    for i in $(seq 0 $((REDIS_NODES-1))); do
        NODE_PORT=$((REDIS_BASE_PORT + i))
        
        cat > /etc/systemd/system/redis-$NODE_PORT.service << EOF
[Unit]
Description=Redis Cluster Node $NODE_PORT
After=network.target

[Service]
User=$REDIS_USER
Group=$REDIS_GROUP
ExecStart=/usr/local/bin/redis-server $REDIS_CONFIG_DIR/node-$NODE_PORT/redis.conf
ExecStop=/usr/local/bin/redis-cli -p $NODE_PORT shutdown
Restart=always
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
EOF

        systemctl enable redis-$NODE_PORT
    done
    
    systemctl daemon-reload
    echo "Systemd services created and enabled"
}

# Start Redis nodes
start_redis_nodes() {
    echo "Starting Redis cluster nodes..."
    
    for i in $(seq 0 $((REDIS_NODES-1))); do
        NODE_PORT=$((REDIS_BASE_PORT + i))
        systemctl start redis-$NODE_PORT
        echo "Started Redis node on port $NODE_PORT"
        sleep 2
    done
    
    # Wait for all nodes to start
    sleep 10
    
    echo "All Redis nodes started"
}

# Create Redis cluster
create_cluster() {
    echo "Creating Redis cluster..."
    
    # Build cluster nodes list
    CLUSTER_NODES=""
    for i in $(seq 0 $((REDIS_NODES-1))); do
        NODE_PORT=$((REDIS_BASE_PORT + i))
        CLUSTER_NODES="$CLUSTER_NODES 127.0.0.1:$NODE_PORT"
    done
    
    # Create cluster
    echo "yes" | redis-cli --cluster create $CLUSTER_NODES --cluster-replicas 1
    
    echo "Redis cluster created successfully"
}

# Create firewall rules (if firewalld is installed)
setup_firewall() {
    if command -v firewall-cmd &> /dev/null; then
        echo "Configuring firewall..."
        for i in $(seq 0 $((REDIS_NODES-1))); do
            NODE_PORT=$((REDIS_BASE_PORT + i))
            BUS_PORT=$((NODE_PORT + 10000))
            firewall-cmd --permanent --add-port=$NODE_PORT/tcp
            firewall-cmd --permanent --add-port=$BUS_PORT/tcp
        done
        firewall-cmd --reload
        echo "Firewall configured"
    else
        echo "Firewalld not found, skipping firewall configuration"
    fi
}

# Create cluster management script
create_management_script() {
    echo "Creating cluster management script..."
    
    cat > /usr/local/bin/redis-cluster-manage << 'EOF'
#!/bin/bash

REDIS_BASE_PORT="7000"
REDIS_NODES="6"

case "$1" in
    status)
        echo "Redis Cluster Status:"
        redis-cli -p $REDIS_BASE_PORT cluster info
        redis-cli -p $REDIS_BASE_PORT cluster nodes
        ;;
    start)
        echo "Starting Redis cluster..."
        for i in $(seq 0 $((REDIS_NODES-1))); do
            NODE_PORT=$((REDIS_BASE_PORT + i))
            systemctl start redis-$NODE_PORT
        done
        ;;
    stop)
        echo "Stopping Redis cluster..."
        for i in $(seq 0 $((REDIS_NODES-1))); do
            NODE_PORT=$((REDIS_BASE_PORT + i))
            systemctl stop redis-$NODE_PORT
        done
        ;;
    restart)
        $0 stop
        sleep 5
        $0 start
        ;;
    test)
        echo "Testing Redis cluster..."
        redis-cli -p $REDIS_BASE_PORT ping
        redis-cli -p $REDIS_BASE_PORT set test_key "Hello from TIP Redis Cluster"
        redis-cli -p $REDIS_BASE_PORT get test_key
        redis-cli -p $REDIS_BASE_PORT del test_key
        ;;
    *)
        echo "Usage: $0 {status|start|stop|restart|test}"
        exit 1
        ;;
esac
EOF

    chmod +x /usr/local/bin/redis-cluster-manage
    echo "Cluster management script created at /usr/local/bin/redis-cluster-manage"
}

# Test cluster
test_cluster() {
    echo "Testing Redis cluster..."
    
    # Test connectivity
    redis-cli -p $REDIS_BASE_PORT ping
    
    # Test cluster operations
    redis-cli -p $REDIS_BASE_PORT set test_key "Hello from TIP Redis Cluster"
    redis-cli -p $REDIS_BASE_PORT get test_key
    redis-cli -p $REDIS_BASE_PORT del test_key
    
    # Show cluster info
    redis-cli -p $REDIS_BASE_PORT cluster info
    
    echo "Cluster test completed successfully"
}

# Main execution
echo "Redis Cluster Deployment for TIP Application"
echo "============================================="

install_redis
setup_redis_user_and_dirs
create_cluster_configs
create_systemd_services
setup_firewall
start_redis_nodes
create_cluster
create_management_script
test_cluster

echo ""
echo "Redis cluster deployment completed successfully!"
echo "Cluster nodes running on ports: $REDIS_BASE_PORT-$((REDIS_BASE_PORT + REDIS_NODES - 1))"
echo ""
echo "Configuration directory: $REDIS_CONFIG_DIR"
echo "Data directory: $REDIS_DATA_DIR"
echo "Log directory: $REDIS_LOG_DIR"
echo ""
echo "To manage the cluster:"
echo "  redis-cluster-manage {status|start|stop|restart|test}"
echo ""
echo "To connect to cluster:"
echo "  redis-cli -c -p $REDIS_BASE_PORT"
echo ""
echo "To monitor cluster:"
echo "  redis-cli -p $REDIS_BASE_PORT cluster info"
echo "  redis-cli -p $REDIS_BASE_PORT cluster nodes"
echo ""
echo "IMPORTANT: For production use, please:"
echo "1. Set strong passwords in all node configs (uncomment requirepass/masterauth)"
echo "2. Configure SSL/TLS encryption"
echo "3. Set up monitoring and alerting"
echo "4. Configure backup procedures"
echo "5. Review and adjust cluster-require-full-coverage setting"