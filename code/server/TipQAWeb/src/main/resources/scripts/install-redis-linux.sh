#!/bin/bash

# Redis Installation Script for Linux/Production
# This script installs and configures Redis for production use

set -e

echo "============================================"
echo "TIP QA Redis Infrastructure Setup"
echo "Installing Redis for Linux/Production Environment"
echo "============================================"

# Detect Linux distribution
if [ -f /etc/os-release ]; then
    . /etc/os-release
    OS=$NAME
    DISTRO=$ID
else
    echo "Cannot detect Linux distribution"
    exit 1
fi

echo "Detected OS: $OS"

# Install Redis based on distribution
install_redis() {
    case $DISTRO in
        "ubuntu"|"debian")
            echo "Installing Redis on Ubuntu/Debian..."
            sudo apt update
            sudo apt install -y redis-server redis-tools
            ;;
        "centos"|"rhel"|"fedora")
            echo "Installing Redis on CentOS/RHEL/Fedora..."
            if command -v dnf > /dev/null; then
                sudo dnf install -y redis redis-tools
            else
                sudo yum install -y redis redis-tools
            fi
            ;;
        *)
            echo "Unsupported Linux distribution: $DISTRO"
            echo "Please install Redis manually and run configure_redis.sh"
            exit 1
            ;;
    esac
}

# Configure Redis for TIP QA
configure_redis() {
    echo "Configuring Redis for TIP QA..."
    
    local redis_conf="/etc/redis/redis.conf"
    if [ ! -f "$redis_conf" ]; then
        redis_conf="/etc/redis.conf"
    fi
    
    if [ ! -f "$redis_conf" ]; then
        echo "ERROR: Redis configuration file not found"
        exit 1
    fi
    
    echo "Backing up original Redis configuration..."
    sudo cp "$redis_conf" "${redis_conf}.backup.$(date +%Y%m%d_%H%M%S)"
    
    # Basic configuration
    echo "Applying TIP QA Redis configuration..."
    sudo sed -i 's/^bind .*/bind 127.0.0.1/' "$redis_conf"
    sudo sed -i 's/^protected-mode yes/protected-mode no/' "$redis_conf"
    
    # Memory configuration
    sudo sed -i 's/^# maxmemory .*/maxmemory 512mb/' "$redis_conf"
    sudo sed -i 's/^# maxmemory-policy .*/maxmemory-policy allkeys-lru/' "$redis_conf"
    
    # Persistence configuration
    sudo sed -i 's/^# save /save /' "$redis_conf"
    echo "save 900 1" | sudo tee -a "$redis_conf"
    echo "save 300 10" | sudo tee -a "$redis_conf"
    echo "save 60 10000" | sudo tee -a "$redis_conf"
    
    # Logging
    sudo sed -i 's/^# logfile .*/logfile \/var\/log\/redis\/redis-server.log/' "$redis_conf"
    sudo mkdir -p /var/log/redis
    sudo chown redis:redis /var/log/redis 2>/dev/null || sudo chown redis:redis /var/log/redis
    
    # Performance tuning
    echo "tcp-keepalive 300" | sudo tee -a "$redis_conf"
    echo "timeout 0" | sudo tee -a "$redis_conf"
    
    # Security hardening for production
    if [ "${ENVIRONMENT:-dev}" = "prod" ]; then
        echo "Applying production security settings..."
        echo "requirepass ${REDIS_PASSWORD:-changeme123}" | sudo tee -a "$redis_conf"
        echo "rename-command FLUSHDB \"\"" | sudo tee -a "$redis_conf"
        echo "rename-command FLUSHALL \"\"" | sudo tee -a "$redis_conf"
        echo "rename-command SHUTDOWN SHUTDOWN_$(openssl rand -hex 8)" | sudo tee -a "$redis_conf"
    fi
}

# Start and enable Redis service
start_redis_service() {
    echo "Starting Redis service..."
    
    if command -v systemctl > /dev/null; then
        sudo systemctl start redis-server 2>/dev/null || sudo systemctl start redis
        sudo systemctl enable redis-server 2>/dev/null || sudo systemctl enable redis
        
        # Check status
        if sudo systemctl is-active --quiet redis-server 2>/dev/null || sudo systemctl is-active --quiet redis; then
            echo "SUCCESS: Redis service is running"
        else
            echo "WARNING: Redis service may not be running correctly"
        fi
    else
        # Fallback for systems without systemd
        sudo service redis-server start 2>/dev/null || sudo service redis start
        echo "Redis service started (using service command)"
    fi
}

# Test Redis installation
test_redis() {
    echo "Testing Redis installation..."
    
    if redis-cli ping | grep -q "PONG"; then
        echo "SUCCESS: Redis is responding to ping"
        
        # Test basic operations
        redis-cli set tip:test "installation_test" > /dev/null
        local test_value=$(redis-cli get tip:test)
        if [ "$test_value" = "installation_test" ]; then
            echo "SUCCESS: Redis read/write operations working"
            redis-cli del tip:test > /dev/null
        else
            echo "WARNING: Redis read/write test failed"
        fi
    else
        echo "ERROR: Redis is not responding to ping"
        exit 1
    fi
}

# Create management scripts
create_management_scripts() {
    echo "Creating Redis management scripts..."
    
    # Start script
    cat > start-redis.sh << 'EOF'
#!/bin/bash
echo "Starting Redis service..."
sudo systemctl start redis-server 2>/dev/null || sudo systemctl start redis || sudo service redis-server start || sudo service redis start
redis-cli ping
EOF
    
    # Stop script
    cat > stop-redis.sh << 'EOF'
#!/bin/bash
echo "Stopping Redis service..."
sudo systemctl stop redis-server 2>/dev/null || sudo systemctl stop redis || sudo service redis-server stop || sudo service redis stop
EOF
    
    # Status script
    cat > redis-status.sh << 'EOF'
#!/bin/bash
echo "Redis Service Status:"
sudo systemctl status redis-server 2>/dev/null || sudo systemctl status redis || sudo service redis-server status || sudo service redis status
echo ""
echo "Redis Connection Test:"
redis-cli ping
EOF
    
    # Monitor script
    cat > redis-monitor.sh << 'EOF'
#!/bin/bash
echo "Redis Monitor - Press Ctrl+C to exit"
redis-cli monitor
EOF
    
    chmod +x start-redis.sh stop-redis.sh redis-status.sh redis-monitor.sh
    
    echo "Management scripts created:"
    echo "  ./start-redis.sh   - Start Redis service"
    echo "  ./stop-redis.sh    - Stop Redis service"
    echo "  ./redis-status.sh  - Check Redis status"
    echo "  ./redis-monitor.sh - Monitor Redis commands"
}

# Main installation flow
main() {
    install_redis
    configure_redis
    start_redis_service
    test_redis
    create_management_scripts
    
    echo ""
    echo "============================================"
    echo "Redis Installation Complete!"
    echo "============================================"
    echo ""
    echo "Redis Connection Details:"
    echo "  Host: localhost"
    echo "  Port: 6379"
    if [ "${ENVIRONMENT:-dev}" = "prod" ]; then
        echo "  Password: ${REDIS_PASSWORD:-changeme123}"
        echo "  Note: Change the default password!"
    else
        echo "  No authentication required (development setup)"
    fi
    echo ""
    echo "Configuration file: $(find /etc -name "redis.conf" 2>/dev/null | head -1)"
    echo "Log file: /var/log/redis/redis-server.log"
    echo ""
    echo "Security Note: This is configured for ${ENVIRONMENT:-development} use."
    echo "For production, review and enhance security settings."
    echo "============================================"
}

# Run main installation
main "$@"