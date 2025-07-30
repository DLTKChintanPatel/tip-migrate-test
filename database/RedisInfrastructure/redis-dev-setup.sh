#!/bin/bash
# Redis Development Setup Script for TIP QA Lock Record Synchronization
# This script sets up Redis for development/testing environments

set -e

REDIS_PORT="6379"
REDIS_DIR="./redis-dev"
REDIS_VERSION="7.2.4"

echo "=== Redis Development Setup for TIP QA Lock Record Synchronization ==="
echo "Setting up Redis in: $REDIS_DIR"
echo "Port: $REDIS_PORT"
echo ""

# Create development directory
mkdir -p $REDIS_DIR
cd $REDIS_DIR

# Check if Redis is already installed
if command -v redis-server &> /dev/null; then
    echo "✓ Redis is already installed system-wide"
    REDIS_SERVER="redis-server"
    REDIS_CLI="redis-cli"
else
    echo "Installing Redis locally..."
    
    # Download and compile Redis if not exists
    if [ ! -f "redis-$REDIS_VERSION/src/redis-server" ]; then
        echo "Downloading Redis $REDIS_VERSION..."
        wget -q http://download.redis.io/releases/redis-$REDIS_VERSION.tar.gz
        tar xzf redis-$REDIS_VERSION.tar.gz
        cd redis-$REDIS_VERSION
        echo "Compiling Redis..."
        make > /dev/null 2>&1
        cd ..
    fi
    
    REDIS_SERVER="./redis-$REDIS_VERSION/src/redis-server"
    REDIS_CLI="./redis-$REDIS_VERSION/src/redis-cli"
fi

# Create development Redis configuration
cat > redis-dev.conf << EOF
# Redis Development Configuration for TIP QA Lock Record Synchronization
# Generated on $(date)

# Network Configuration
bind 127.0.0.1
port $REDIS_PORT
timeout 300

# General Configuration
daemonize no
loglevel notice
databases 16

# Development-friendly persistence (less aggressive)
save 60 100
save 30 1000
save 5 10000
rdbcompression yes
rdbchecksum yes
dbfilename dump-dev.rdb
dir ./

# AOF Configuration for development
appendonly yes
appendfilename "appendonly-dev.aof"
appendfsync everysec

# Memory Management (relaxed for development)
maxmemory-policy noeviction

# Client Configuration
maxclients 1000

# Pub/Sub Configuration for lock_record channel
client-output-buffer-limit pubsub 32mb 8mb 60

# Development optimizations
hash-max-ziplist-entries 512
hash-max-ziplist-value 64
list-max-ziplist-size -2
set-max-intset-entries 512
zset-max-ziplist-entries 128
zset-max-ziplist-value 64

# Disable some production features for development
protected-mode no
# requirepass (no password for development)
EOF

# Create startup script
cat > start-redis.sh << EOF
#!/bin/bash
echo "Starting Redis development server..."
echo "Configuration: redis-dev.conf"
echo "Port: $REDIS_PORT"
echo "Press Ctrl+C to stop"
echo ""
$REDIS_SERVER redis-dev.conf
EOF

chmod +x start-redis.sh

# Create stop script
cat > stop-redis.sh << EOF
#!/bin/bash
echo "Stopping Redis development server..."
$REDIS_CLI shutdown
echo "Redis stopped"
EOF

chmod +x stop-redis.sh

# Create monitoring script
cat > monitor-redis.sh << EOF
#!/bin/bash
echo "Redis Development Monitoring Tool"
echo "================================="

if ! $REDIS_CLI ping > /dev/null 2>&1; then
    echo "❌ Redis is not running"
    echo "Start Redis with: ./start-redis.sh"
    exit 1
fi

echo "✅ Redis is running"
echo ""

case "\${1:-status}" in
    "status")
        echo "=== Redis Status ==="
        $REDIS_CLI info server | grep -E "redis_version|uptime_in_seconds|connected_clients"
        echo ""
        echo "=== Memory Usage ==="
        $REDIS_CLI info memory | grep -E "used_memory_human|used_memory_peak_human"
        echo ""
        echo "=== Active Lock Records ==="
        LOCKS=\$($REDIS_CLI --scan --pattern "record_lock:*" | wc -l)
        echo "Active locks: \$LOCKS"
        if [ \$LOCKS -gt 0 ]; then
            echo "Lock keys:"
            $REDIS_CLI --scan --pattern "record_lock:*" | head -10
        fi
        ;;
    "locks")
        echo "=== Active Record Locks ==="
        $REDIS_CLI --scan --pattern "record_lock:*" | while read key; do
            if [ ! -z "\$key" ]; then
                echo "Key: \$key"
                $REDIS_CLI get "\$key" | head -3
                echo ""
            fi
        done
        ;;
    "monitor")
        echo "=== Real-time Redis Commands (Ctrl+C to exit) ==="
        $REDIS_CLI monitor
        ;;
    "channels")
        echo "=== Active Pub/Sub Channels ==="
        $REDIS_CLI pubsub channels
        echo ""
        echo "=== Channel Subscribers ==="
        $REDIS_CLI pubsub numsub lock_record
        ;;
    "test")
        echo "=== Testing Lock Record Functionality ==="
        echo "1. Testing basic Redis operations..."
        $REDIS_CLI set test_key "test_value"
        TEST_VAL=\$($REDIS_CLI get test_key)
        if [ "\$TEST_VAL" = "test_value" ]; then
            echo "✅ Basic operations working"
        else
            echo "❌ Basic operations failed"
        fi
        $REDIS_CLI del test_key
        
        echo "2. Testing pub/sub functionality..."
        timeout 2s $REDIS_CLI subscribe lock_record > /dev/null 2>&1 &
        sleep 1
        $REDIS_CLI publish lock_record '{"test":"message"}' > /dev/null
        echo "✅ Pub/sub test completed"
        
        echo "3. Testing lock key structure..."
        $REDIS_CLI setex "record_lock:test123" 10 '{"recordId":"test123","userId":"testuser","action":"ACQUIRE"}'
        if $REDIS_CLI exists "record_lock:test123" > /dev/null; then
            echo "✅ Lock key structure working"
        else
            echo "❌ Lock key structure failed"
        fi
        ;;
    "cli")
        echo "Opening Redis CLI..."
        $REDIS_CLI
        ;;
    *)
        echo "Usage: ./monitor-redis.sh [status|locks|monitor|channels|test|cli]"
        echo ""
        echo "Commands:"
        echo "  status   - Show Redis status and basic info"
        echo "  locks    - Show all active record locks"
        echo "  monitor  - Monitor Redis commands in real-time"
        echo "  channels - Show pub/sub channel information"
        echo "  test     - Run basic functionality tests"
        echo "  cli      - Open interactive Redis CLI"
        ;;
esac
EOF

chmod +x monitor-redis.sh

# Create test script for lock record functionality
cat > test-lock-functionality.sh << EOF
#!/bin/bash
echo "=== Testing TIP QA Lock Record Functionality ==="

if ! $REDIS_CLI ping > /dev/null 2>&1; then
    echo "❌ Redis is not running. Start with: ./start-redis.sh"
    exit 1
fi

echo "✅ Redis is running"
echo ""

# Test 1: Basic lock acquisition
echo "Test 1: Lock Acquisition"
echo "========================"
LOCK_DATA='{"recordId":"NC001","userId":"user123","sessionId":"sess456","serverInstance":"server1","action":"ACQUIRE","timestamp":"2025-07-30T11:00:00"}'
$REDIS_CLI setex "record_lock:NC001" 30 "\$LOCK_DATA"

if $REDIS_CLI exists "record_lock:NC001" > /dev/null; then
    echo "✅ Lock created successfully"
    echo "Lock data: \$($REDIS_CLI get record_lock:NC001)"
else
    echo "❌ Lock creation failed"
fi
echo ""

# Test 2: Pub/Sub messaging
echo "Test 2: Pub/Sub Messaging"
echo "=========================="
echo "Publishing lock event to lock_record channel..."
$REDIS_CLI publish lock_record "\$LOCK_DATA"
echo "✅ Message published"
echo ""

# Test 3: Lock conflict simulation
echo "Test 3: Lock Conflict Simulation"
echo "================================="
CONFLICT_DATA='{"recordId":"NC001","userId":"user456","sessionId":"sess789","serverInstance":"server2","action":"ACQUIRE","timestamp":"2025-07-30T11:01:00"}'

# Try to set if not exists (should fail)
RESULT=\$($REDIS_CLI set "record_lock:NC001" "\$CONFLICT_DATA" NX EX 30)
if [ "\$RESULT" = "OK" ]; then
    echo "❌ Lock conflict not detected (this shouldn't happen)"
else
    echo "✅ Lock conflict properly detected"
    echo "Existing lock owner: \$($REDIS_CLI get record_lock:NC001 | grep -o '"userId":"[^"]*"')"
fi
echo ""

# Test 4: Lock release
echo "Test 4: Lock Release"
echo "===================="
$REDIS_CLI del "record_lock:NC001"
RELEASE_DATA='{"recordId":"NC001","userId":"user123","sessionId":"sess456","serverInstance":"server1","action":"RELEASE","timestamp":"2025-07-30T11:02:00"}'
$REDIS_CLI publish lock_record "\$RELEASE_DATA"

if ! $REDIS_CLI exists "record_lock:NC001" > /dev/null; then
    echo "✅ Lock released successfully"
else
    echo "❌ Lock still exists after release"
fi
echo ""

# Test 5: TTL functionality
echo "Test 5: TTL (Time To Live) Testing"
echo "==================================="
TTL_DATA='{"recordId":"NC002","userId":"user789","sessionId":"sess321","serverInstance":"server1","action":"ACQUIRE","timestamp":"2025-07-30T11:03:00"}'
$REDIS_CLI setex "record_lock:NC002" 5 "\$TTL_DATA"

TTL=\$($REDIS_CLI ttl "record_lock:NC002")
echo "✅ Lock created with TTL: \$TTL seconds"
echo "Waiting for expiration..."

sleep 6
if ! $REDIS_CLI exists "record_lock:NC002" > /dev/null; then
    echo "✅ Lock automatically expired"
else
    echo "❌ Lock did not expire as expected"
fi
echo ""

echo "=== Test Summary ==="
echo "All basic lock record functionality tests completed."
echo "Check the output above for any failures (❌)."
echo ""
echo "To monitor real-time activity: ./monitor-redis.sh monitor"
echo "To check current locks: ./monitor-redis.sh locks"
EOF

chmod +x test-lock-functionality.sh

echo ""
echo "=== Redis Development Environment Ready ==="
echo "Location: $(pwd)"
echo ""
echo "Available scripts:"
echo "  ./start-redis.sh           - Start Redis development server"
echo "  ./stop-redis.sh            - Stop Redis development server"  
echo "  ./monitor-redis.sh         - Monitor and manage Redis"
echo "  ./test-lock-functionality.sh - Test lock record features"
echo ""
echo "Quick start:"
echo "1. ./start-redis.sh          (in one terminal)"
echo "2. ./test-lock-functionality.sh  (in another terminal)"
echo "3. ./monitor-redis.sh status (to check status)"
echo ""
echo "Note: This is a development setup. For production, use redis-server-setup.sh"