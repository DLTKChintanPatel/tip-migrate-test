#!/bin/bash
# Redis Performance Validation Script for TIP QA Lock Record Synchronization
# Tests Redis performance under various lock record scenarios

set -e

REDIS_CLI="redis-cli"
REDIS_HOST="localhost"
REDIS_PORT="6379"
TEST_DURATION=30
CONCURRENT_USERS=10
LOCK_OPERATIONS=1000

echo "=== Redis Performance Validation for TIP QA Lock Records ==="
echo "Host: $REDIS_HOST:$REDIS_PORT"
echo "Test Duration: ${TEST_DURATION}s"
echo "Concurrent Users: $CONCURRENT_USERS"
echo "Lock Operations: $LOCK_OPERATIONS"
echo ""

# Check Redis availability
if ! $REDIS_CLI -h $REDIS_HOST -p $REDIS_PORT ping > /dev/null 2>&1; then
    echo "❌ Redis is not available at $REDIS_HOST:$REDIS_PORT"
    echo "Please start Redis server first"
    exit 1
fi

echo "✅ Redis is available"
echo ""

# Function to generate test data
generate_lock_data() {
    local record_id=$1
    local user_id=$2
    local session_id=$3
    local server_instance=$4
    local action=$5
    local timestamp=$(date -Iseconds)
    
    echo "{\"recordId\":\"$record_id\",\"userId\":\"$user_id\",\"sessionId\":\"$session_id\",\"serverInstance\":\"$server_instance\",\"action\":\"$action\",\"timestamp\":\"$timestamp\"}"
}

# Function to cleanup test data
cleanup_test_data() {
    echo "Cleaning up test data..."
    $REDIS_CLI --scan --pattern "test_lock:*" | xargs -r $REDIS_CLI del > /dev/null 2>&1 || true
    $REDIS_CLI --scan --pattern "perf_test:*" | xargs -r $REDIS_CLI del > /dev/null 2>&1 || true
}

# Trap cleanup on exit
trap cleanup_test_data EXIT

echo "=== Test 1: Basic Redis Performance ==="
echo "Running redis-benchmark for baseline performance..."

# Basic performance test
redis-benchmark -h $REDIS_HOST -p $REDIS_PORT -q -t set,get -n 10000 -c 10 -d 1024

echo ""
echo "=== Test 2: Lock Acquisition Performance ==="

# Test lock acquisition speed
start_time=$(date +%s)
for i in $(seq 1 $LOCK_OPERATIONS); do
    record_id="NC$(printf "%06d" $i)"
    user_id="user$i"
    session_id="sess$i"
    server_instance="server1"
    
    lock_data=$(generate_lock_data "$record_id" "$user_id" "$session_id" "$server_instance" "ACQUIRE")
    
    # Set lock with 30 second TTL
    $REDIS_CLI setex "test_lock:$record_id" 30 "$lock_data" > /dev/null
done
end_time=$(date +%s)

duration=$((end_time - start_time))
ops_per_sec=$((LOCK_OPERATIONS / duration))

echo "Lock acquisition test completed:"
echo "  Operations: $LOCK_OPERATIONS"
echo "  Duration: ${duration}s"
echo "  Operations/sec: $ops_per_sec"
echo ""

# Check memory usage
memory_info=$($REDIS_CLI info memory | grep used_memory_human)
echo "Memory usage after lock creation: $memory_info"
echo ""

echo "=== Test 3: Pub/Sub Performance ==="

# Start background subscriber
$REDIS_CLI subscribe lock_record > /tmp/redis_pubsub_test.log 2>&1 &
SUBSCRIBER_PID=$!
sleep 1

# Publish messages
start_time=$(date +%s)
for i in $(seq 1 1000); do
    record_id="NC$(printf "%06d" $i)"
    user_id="user$i"
    session_id="sess$i"
    server_instance="server1"
    
    lock_data=$(generate_lock_data "$record_id" "$user_id" "$session_id" "$server_instance" "ACQUIRE")
    $REDIS_CLI publish lock_record "$lock_data" > /dev/null
done
end_time=$(date +%s)

# Stop subscriber
kill $SUBSCRIBER_PID 2>/dev/null || true
wait $SUBSCRIBER_PID 2>/dev/null || true

duration=$((end_time - start_time))
ops_per_sec=$((1000 / duration))

echo "Pub/Sub test completed:"
echo "  Messages published: 1000"
echo "  Duration: ${duration}s"
echo "  Messages/sec: $ops_per_sec"

# Check how many messages were received
received_messages=$(grep -c "lock_record" /tmp/redis_pubsub_test.log 2>/dev/null || echo "0")
echo "  Messages received: $received_messages"
rm -f /tmp/redis_pubsub_test.log
echo ""

echo "=== Test 4: Concurrent Lock Conflicts ==="

# Function for concurrent lock attempts
test_concurrent_locks() {
    local user_id=$1
    local conflicts=0
    local successes=0
    
    for i in $(seq 1 100); do
        record_id="conflict_test_record"
        session_id="sess_${user_id}_$i"
        
        lock_data=$(generate_lock_data "$record_id" "$user_id" "$session_id" "server1" "ACQUIRE")
        
        # Try to acquire lock (NX = only if not exists)
        result=$($REDIS_CLI set "test_lock:$record_id" "$lock_data" NX EX 1)
        
        if [ "$result" = "OK" ]; then
            successes=$((successes + 1))
            # Hold lock briefly then release
            sleep 0.01
            $REDIS_CLI del "test_lock:$record_id" > /dev/null
        else
            conflicts=$((conflicts + 1))
        fi
    done
    
    echo "$user_id,$successes,$conflicts"
}

echo "Testing concurrent lock conflicts with $CONCURRENT_USERS simulated users..."

# Start concurrent processes
for user in $(seq 1 $CONCURRENT_USERS); do
    test_concurrent_locks "user$user" > "/tmp/user${user}_results.txt" &
done

# Wait for all processes to complete
wait

# Collect results
total_successes=0
total_conflicts=0

echo "Results per user:"
echo "User ID | Successes | Conflicts"
echo "--------|-----------|----------"

for user in $(seq 1 $CONCURRENT_USERS); do
    if [ -f "/tmp/user${user}_results.txt" ]; then
        results=$(cat "/tmp/user${user}_results.txt")
        IFS=',' read -r user_id successes conflicts <<< "$results"
        printf "%-7s | %-9s | %-9s\n" "$user_id" "$successes" "$conflicts"
        total_successes=$((total_successes + successes))
        total_conflicts=$((total_conflicts + conflicts))
        rm -f "/tmp/user${user}_results.txt"
    fi
done

echo "--------|-----------|----------"
printf "%-7s | %-9s | %-9s\n" "TOTAL" "$total_successes" "$total_conflicts"

conflict_rate=$((total_conflicts * 100 / (total_successes + total_conflicts)))
echo "Conflict rate: ${conflict_rate}%"
echo ""

echo "=== Test 5: Memory and Connection Stress Test ==="

# Create many locks to test memory usage
echo "Creating $LOCK_OPERATIONS locks to test memory usage..."
start_time=$(date +%s)

for i in $(seq 1 $LOCK_OPERATIONS); do
    record_id="stress_$(printf "%06d" $i)"
    user_id="stress_user_$i"
    session_id="stress_sess_$i"
    
    lock_data=$(generate_lock_data "$record_id" "$user_id" "$session_id" "server1" "ACQUIRE")
    $REDIS_CLI setex "perf_test:$record_id" 300 "$lock_data" > /dev/null
done

end_time=$(date +%s)
duration=$((end_time - start_time))

# Check memory usage
memory_before=$($REDIS_CLI info memory | grep used_memory: | cut -d: -f2 | tr -d '\r')
key_count=$($REDIS_CLI dbsize)

echo "Stress test completed:"
echo "  Locks created: $LOCK_OPERATIONS in ${duration}s"
echo "  Total keys in database: $key_count"
echo "  Memory usage: $($REDIS_CLI info memory | grep used_memory_human | cut -d: -f2 | tr -d '\r')"
echo "  Connected clients: $($REDIS_CLI info clients | grep connected_clients | cut -d: -f2 | tr -d '\r')"
echo ""

echo "=== Test 6: Lock Expiration and Cleanup ==="

# Test TTL functionality
echo "Testing lock expiration (TTL) functionality..."
test_keys=("ttl_test_1" "ttl_test_2" "ttl_test_3")
ttl_values=(2 5 10)

for i in "${!test_keys[@]}"; do
    key="${test_keys[$i]}"
    ttl="${ttl_values[$i]}"
    
    lock_data=$(generate_lock_data "$key" "ttl_user" "ttl_session" "server1" "ACQUIRE")
    $REDIS_CLI setex "test_lock:$key" $ttl "$lock_data" > /dev/null
    
    echo "Created lock with ${ttl}s TTL: $key"
done

echo "Waiting for locks to expire..."
sleep 12

expired_count=0
for key in "${test_keys[@]}"; do
    if ! $REDIS_CLI exists "test_lock:$key" > /dev/null; then
        expired_count=$((expired_count + 1))
    fi
done

echo "Expired locks: $expired_count/${#test_keys[@]}"
if [ $expired_count -eq ${#test_keys[@]} ]; then
    echo "✅ TTL functionality working correctly"
else
    echo "❌ TTL functionality may have issues"
fi
echo ""

echo "=== Performance Test Summary ==="
echo "================================="

# Final statistics
final_memory=$($REDIS_CLI info memory | grep used_memory_human | cut -d: -f2 | tr -d '\r')
final_keys=$($REDIS_CLI dbsize)
connected_clients=$($REDIS_CLI info clients | grep connected_clients | cut -d: -f2 | tr -d '\r')

echo "Final Statistics:"
echo "  Memory Usage: $final_memory"
echo "  Total Keys: $final_keys"
echo "  Connected Clients: $connected_clients"
echo ""

# Performance recommendations
echo "Performance Recommendations:"
echo "=============================="

if [ $ops_per_sec -gt 5000 ]; then
    echo "✅ Lock acquisition performance is excellent (${ops_per_sec} ops/sec)"
elif [ $ops_per_sec -gt 1000 ]; then
    echo "✅ Lock acquisition performance is good (${ops_per_sec} ops/sec)"
else
    echo "⚠️  Lock acquisition performance is below optimal (${ops_per_sec} ops/sec)"
    echo "   Consider Redis optimization or hardware upgrade"
fi

if [ $conflict_rate -lt 10 ]; then
    echo "✅ Lock conflict rate is acceptable (${conflict_rate}%)"
elif [ $conflict_rate -lt 25 ]; then
    echo "⚠️  Lock conflict rate is moderate (${conflict_rate}%)"
    echo "   Monitor application lock patterns"
else
    echo "❌ Lock conflict rate is high (${conflict_rate}%)"
    echo "   Review application logic and lock duration"
fi

echo ""
echo "Production readiness checklist:"
echo "- Set appropriate Redis memory limits"
echo "- Configure Redis persistence (RDB + AOF)"
echo "- Set up monitoring and alerting"
echo "- Implement backup procedures"
echo "- Configure Redis clustering for high availability"
echo ""

echo "=== Performance Test Complete ==="