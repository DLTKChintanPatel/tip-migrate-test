# Redis Infrastructure Foundation for TIP QA

## Overview

This Redis infrastructure implementation provides high-performance, distributed record locking and messaging capabilities for the TIP QA application. It enhances the existing WebSocket-based messaging system with Redis Pub/Sub for improved scalability and reliability across multiple server instances.

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client 1      │    │   Client 2      │    │   Client N      │
│   (Browser)     │    │   (Browser)     │    │   (Browser)     │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌────────────┴─────────────┐
                    │     Load Balancer        │
                    └────────────┬─────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
    ┌─────▼──────┐        ┌─────▼──────┐        ┌──────▼─────┐
    │ TIP Server │        │ TIP Server │        │ TIP Server │
    │     1      │        │     2      │        │     N      │
    │            │        │            │        │            │
    │ WebSocket  │        │ WebSocket  │        │ WebSocket  │
    │ + Redis    │        │ + Redis    │        │ + Redis    │
    └─────┬──────┘        └─────┬──────┘        └──────┬─────┘
          │                     │                      │
          └─────────────────────┼──────────────────────┘
                                │
              ┌─────────────────▼─────────────────┐
              │        Redis Cluster             │
              │                                  │
              │  ┌─────────┐ ┌─────────┐ ┌─────┐ │
              │  │ Master  │ │ Master  │ │ ... │ │
              │  │   +     │ │   +     │ │     │ │
              │  │ Replica │ │ Replica │ │     │ │
              │  └─────────┘ └─────────┘ └─────┘ │
              │                                  │
              │     Channel: lock_record         │
              └──────────────────────────────────┘
```

## Key Features

### ✅ Multi-Server Synchronization
- **Redis Pub/Sub**: Real-time messaging across all server instances
- **Lock Record Channel**: Dedicated `lock_record` channel for record locking events
- **Fallback Support**: Automatic fallback to database-backed MessageJob system

### ✅ High Availability
- **Connection Pooling**: Optimized Lettuce connection pool with configurable limits
- **Health Monitoring**: Continuous Redis availability monitoring with retry logic
- **Cluster Support**: Redis Cluster compatibility for production deployments
- **Automatic Failover**: Seamless fallback to existing messaging infrastructure

### ✅ Cross-Platform Compatibility
- **Windows/WSL Support**: Easy installation and configuration for Windows development
- **Linux Production**: Optimized for Linux production environments
- **Docker Ready**: Container-friendly configuration

### ✅ Security & Performance
- **SSL/TLS Support**: Encrypted connections for production environments
- **Connection Security**: Password authentication and access controls
- **Performance Tuning**: Optimized for high-throughput messaging
- **Resource Management**: Configurable memory limits and eviction policies

## Installation

### Windows/WSL Development Setup

1. **Run the installation script:**
   ```cmd
   cd code/server/TipQAWeb/src/main/resources/scripts
   install-redis-windows.bat
   ```

2. **Verify installation:**
   ```cmd
   redis-status.bat
   ```

### Linux/Production Setup

1. **Run the installation script:**
   ```bash
   cd code/server/TipQAWeb/src/main/resources/scripts
   chmod +x install-redis-linux.sh
   ./install-redis-linux.sh
   ```

2. **For production with security:**
   ```bash
   ENVIRONMENT=prod REDIS_PASSWORD=your_secure_password ./install-redis-linux.sh
   ```

## Configuration

### Environment-Specific Configurations

- **Development**: `redis-dev.properties` - Optimized for local development
- **Staging**: `redis-staging.properties` - Production-like with moderate resources
- **Production**: `redis-prod.properties` - High-availability, secured configuration

### Key Configuration Properties

```properties
# Basic Connection
redis.host=localhost
redis.port=6379
redis.password=

# Connection Pool
redis.pool.max-active=20
redis.pool.max-idle=10
redis.pool.min-idle=2

# Health Monitoring
redis.health.enabled=true
redis.health.interval=30000

# Fallback Configuration
redis.fallback.enabled=true
redis.fallback.timeout=2000
```

## API Endpoints

### Health Monitoring
- `GET /redis/health` - Redis health status
- `POST /redis/health/check` - Perform manual health check
- `GET /redis/statistics` - Message statistics and performance metrics
- `GET /redis/info` - Redis integration information

### Enhanced Record Locking
- `PUT /enhanced/lockRecord` - Lock record with Redis messaging
- `PUT /enhanced/unLockRecord` - Unlock record with Redis messaging
- `PUT /enhanced/recordLockStatus` - Get lock status
- `PUT /enhanced/updateRecordLockWithNewSession` - Update lock session

## Integration Points

### Existing System Integration
- **WebSocket**: Maintains compatibility with existing STOMP over WebSocket
- **Database**: Preserves MessageJob/ServiceRegistry fallback mechanism
- **Security**: Uses existing menu access control system
- **Logging**: Integrates with Log4j2 logging framework

### Message Flow
1. **Lock/Unlock Request** → RecordLockingService
2. **Service Response** → Redis Pub/Sub publish
3. **Redis Distribution** → All connected server instances
4. **WebSocket Broadcast** → Connected clients
5. **Fallback Handling** → Database MessageJob queue if Redis unavailable

## Monitoring & Troubleshooting

### Health Checks
```bash
# Manual health check
curl -X POST http://localhost:8080/redis/health/check

# View statistics
curl -X GET http://localhost:8080/redis/statistics
```

### Redis Direct Commands
```bash
# Connect to Redis
redis-cli

# Monitor messages
redis-cli monitor

# Check lock_record channel
redis-cli psubscribe lock_record
```

### Log Monitoring
```bash
# View application logs
tail -f logs/tipqa.log | grep Redis

# View Redis server logs (Linux)
tail -f /var/log/redis/redis-server.log

# View Redis server logs (WSL)
wsl tail -f /var/log/redis/redis-server.log
```

## Performance Characteristics

### Benchmarks (Expected)
- **Message Latency**: < 5ms within local network
- **Throughput**: 10,000+ messages/second per server
- **Connection Pool**: 20 active connections per server
- **Memory Usage**: ~256MB Redis memory for typical workload

### Scaling Guidelines
- **Single Server**: 1-100 concurrent users
- **Multi-Server**: 100-10,000 concurrent users
- **Redis Cluster**: 10,000+ concurrent users

## Security Considerations

### Development Environment
- No authentication required
- Bound to localhost only
- Minimal security for ease of development

### Production Environment
- **Password Authentication**: Required for all connections
- **SSL/TLS Encryption**: All data in transit encrypted
- **Network Security**: Firewall rules limiting Redis access
- **Command Restrictions**: Dangerous commands disabled/renamed

## Troubleshooting

### Common Issues

1. **Redis Connection Failed**
   - Check if Redis service is running
   - Verify host/port configuration
   - Check firewall settings

2. **Messages Not Distributing**
   - Verify Redis Pub/Sub subscription
   - Check Redis logs for errors
   - Confirm multiple servers are connected

3. **Performance Issues**
   - Monitor connection pool utilization
   - Check Redis memory usage
   - Review slow query logs

### Fallback Behavior
When Redis is unavailable, the system automatically:
1. Falls back to database-backed MessageJob system
2. Continues WebSocket messaging to local clients
3. Logs Redis unavailability warnings
4. Attempts periodic reconnection

## Maintenance

### Regular Tasks
- Monitor Redis memory usage
- Review slow query logs
- Update Redis server (with proper testing)
- Backup Redis data (if persistence enabled)
- Monitor connection pool metrics

### Backup and Recovery
- Redis persistence configured for production
- Automatic snapshots every hour
- AOF (Append Only File) for data durability
- Point-in-time recovery capability

## Support and Documentation

### Additional Resources
- [Redis Official Documentation](https://redis.io/documentation)
- [Spring Data Redis Reference](https://docs.spring.io/spring-data/redis/docs/current/reference/html/)
- [Lettuce Reference Guide](https://lettuce.io/core/release/reference/)

### Team Contact
- **Redis Infrastructure**: Agent 1 (Redis Infrastructure Foundation Agent)
- **Integration Support**: Development Team
- **Production Issues**: Operations Team