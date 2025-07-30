#!/bin/bash
# Redis Server Setup Script for TIP QA Lock Record Synchronization
# This script installs and configures Redis for production use

set -e

# Configuration variables
REDIS_VERSION="7.2.4"
REDIS_PORT="6379"
REDIS_PASSWORD=""
REDIS_DATA_DIR="/var/lib/redis"
REDIS_LOG_DIR="/var/log/redis"
REDIS_CONFIG_DIR="/etc/redis"
REDIS_USER="redis"

echo "=== Redis Infrastructure Setup for TIP QA Lock Record Synchronization ==="
echo "Redis Version: $REDIS_VERSION"
echo "Port: $REDIS_PORT"
echo "Data Directory: $REDIS_DATA_DIR"
echo ""

# Check if running as root
if [[ $EUID -ne 0 ]]; then
   echo "This script must be run as root for system installation"
   echo "For development setup, run: ./redis-dev-setup.sh"
   exit 1
fi

# Update system packages
echo "Updating system packages..."
if command -v yum &> /dev/null; then
    yum update -y
    yum groupinstall -y "Development Tools"
    yum install -y wget curl tcl
elif command -v apt-get &> /dev/null; then
    apt-get update
    apt-get install -y build-essential wget curl tcl
else
    echo "Unsupported package manager. Please install Redis manually."
    exit 1
fi

# Create Redis user
if ! id "$REDIS_USER" &>/dev/null; then
    echo "Creating Redis user..."
    useradd --system --home /var/lib/redis --shell /bin/false redis
fi

# Create directories
echo "Creating Redis directories..."
mkdir -p $REDIS_DATA_DIR
mkdir -p $REDIS_LOG_DIR
mkdir -p $REDIS_CONFIG_DIR
mkdir -p /etc/systemd/system

# Set directory permissions
chown redis:redis $REDIS_DATA_DIR
chown redis:redis $REDIS_LOG_DIR
chmod 755 $REDIS_DATA_DIR
chmod 755 $REDIS_LOG_DIR

# Download and compile Redis
echo "Downloading Redis $REDIS_VERSION..."
cd /tmp
wget http://download.redis.io/releases/redis-$REDIS_VERSION.tar.gz
tar xzf redis-$REDIS_VERSION.tar.gz
cd redis-$REDIS_VERSION

echo "Compiling Redis..."
make
make install

# Create Redis configuration
echo "Creating Redis configuration..."
cat > $REDIS_CONFIG_DIR/redis.conf << EOF
# Redis Configuration for TIP QA Lock Record Synchronization
# Generated on $(date)

# Network Configuration
bind 127.0.0.1
port $REDIS_PORT
timeout 300
tcp-keepalive 300

# General Configuration
daemonize yes
supervised systemd
pidfile /var/run/redis/redis-server.pid
loglevel notice
logfile $REDIS_LOG_DIR/redis-server.log
databases 16

# Persistence Configuration for Lock Records
save 900 1
save 300 10
save 60 10000
stop-writes-on-bgsave-error yes
rdbcompression yes
rdbchecksum yes
dbfilename dump.rdb
dir $REDIS_DATA_DIR

# AOF Configuration
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
no-appendfsync-on-rewrite no
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb
aof-load-truncated yes

# Memory Management
maxmemory-policy allkeys-lru
maxmemory-samples 5

# Security (uncomment and set password in production)
# requirepass your_secure_password_here

# Client Configuration
maxclients 10000

# Pub/Sub Configuration
client-output-buffer-limit pubsub 32mb 8mb 60

# Slow Log Configuration  
slowlog-log-slower-than 10000
slowlog-max-len 128

# Advanced Configuration
hash-max-ziplist-entries 512
hash-max-ziplist-value 64
list-max-ziplist-size -2
list-compress-depth 0
set-max-intset-entries 512
zset-max-ziplist-entries 128
zset-max-ziplist-value 64
hll-sparse-max-bytes 3000
stream-node-max-bytes 4096
stream-node-max-entries 100
activerehashing yes
hz 10
dynamic-hz yes
aof-rewrite-incremental-fsync yes
rdb-save-incremental-fsync yes
EOF

# Create systemd service file
echo "Creating systemd service..."
cat > /etc/systemd/system/redis.service << EOF
[Unit]
Description=Advanced key-value store for TIP QA Lock Synchronization
After=network.target
Documentation=http://redis.io/documentation, man:redis-server(1)

[Service]
Type=notify
ExecStart=/usr/local/bin/redis-server $REDIS_CONFIG_DIR/redis.conf
ExecStop=/usr/local/bin/redis-cli shutdown
TimeoutStopSec=0
Restart=always
User=redis
Group=redis
RuntimeDirectory=redis
RuntimeDirectoryMode=0755

[Install]
WantedBy=multi-user.target
EOF

# Create Redis CLI wrapper for easy administration
cat > /usr/local/bin/tipqa-redis-cli << 'EOF'
#!/bin/bash
# TIP QA Redis CLI Wrapper
REDIS_CLI="/usr/local/bin/redis-cli"

if [ -z "$1" ]; then
    echo "TIP QA Redis Administration Tool"
    echo "Usage: tipqa-redis-cli <command>"
    echo ""
    echo "Common commands:"
    echo "  status        - Show Redis server status"
    echo "  locks         - Show all active record locks"
    echo "  monitor       - Monitor Redis commands in real-time"
    echo "  info          - Show Redis information"
    echo "  stats         - Show Redis statistics"
    echo "  clients       - Show connected clients"
    echo "  memory        - Show memory usage"
    echo "  channels      - Show pub/sub channels"
    echo "  cli           - Open interactive Redis CLI"
    echo ""
    exit 1
fi

case $1 in
    "status")
        $REDIS_CLI ping
        ;;
    "locks")
        echo "Active Record Locks:"
        $REDIS_CLI --scan --pattern "record_lock:*"
        ;;
    "monitor")
        echo "Monitoring Redis commands (Ctrl+C to exit):"
        $REDIS_CLI monitor
        ;;
    "info")
        $REDIS_CLI info
        ;;
    "stats")
        $REDIS_CLI info stats
        ;;
    "clients")
        $REDIS_CLI client list
        ;;
    "memory")
        $REDIS_CLI info memory
        ;;
    "channels")
        echo "Active Pub/Sub Channels:"
        $REDIS_CLI pubsub channels
        ;;
    "cli")
        $REDIS_CLI
        ;;
    *)
        $REDIS_CLI "$@"
        ;;
esac
EOF

chmod +x /usr/local/bin/tipqa-redis-cli

# Set proper permissions
chown redis:redis $REDIS_CONFIG_DIR/redis.conf
chmod 640 $REDIS_CONFIG_DIR/redis.conf

# Enable and start Redis service
echo "Enabling and starting Redis service..."
systemctl daemon-reload
systemctl enable redis
systemctl start redis

echo ""
echo "=== Redis Installation Complete ==="
echo "Service Status:"
systemctl status redis --no-pager

echo ""
echo "Testing Redis connection..."
if redis-cli ping | grep -q PONG; then
    echo "✓ Redis is running and responding"
else
    echo "✗ Redis is not responding"
    exit 1
fi

echo ""
echo "=== Installation Summary ==="
echo "Redis Version: $REDIS_VERSION"
echo "Port: $REDIS_PORT"
echo "Configuration: $REDIS_CONFIG_DIR/redis.conf"
echo "Data Directory: $REDIS_DATA_DIR"
echo "Log Directory: $REDIS_LOG_DIR"
echo "Admin Tool: tipqa-redis-cli"
echo ""
echo "Next Steps:"
echo "1. Configure application.properties with Redis connection details"
echo "2. Test the lock record functionality"
echo "3. Monitor Redis performance with: tipqa-redis-cli monitor"
echo "4. Check active locks with: tipqa-redis-cli locks"
echo ""
echo "For production deployment:"
echo "1. Set a secure password in redis.conf (requirepass)"
echo "2. Configure firewall rules for port $REDIS_PORT"
echo "3. Set up monitoring and alerting"
echo "4. Configure backup procedures"