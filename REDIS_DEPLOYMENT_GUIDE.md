# Redis Infrastructure Deployment Guide for TIP Application

## Overview

This guide provides comprehensive instructions for deploying and configuring Redis Pub/Sub infrastructure to solve the record locking synchronization issue in the TIP application. The solution enables real-time communication between multiple server instances to prevent data overwrites when multiple users work on the same records.

## Problem Statement

The TIP application experiences data overwrite issues when:
- Multiple users open the same Non-Conformance (NC) record simultaneously
- One user has multiple TIP screens open with the same NC
- Users save changes without being aware of concurrent modifications

## Solution Architecture

```
+-----------------------------+
|       Client Devices        |
|    (Web, Mobile, etc.)      |
+-------------+---------------+
              |
              v
+-----------------------------+
|        Load Balancer        |
+-------------+---------------+
     |           |           |
+----+----+ +----+----+ +----+----+
|WS Server 1| | WS 2  | | WS 3    |
+----+----+ +----+----+ +----+----+
     \         |         /
      \        |        /
       \       |       /
     +-----------------------------+
     |     Redis Pub/Sub Broker    |
     | (Channel: `lock_record`)    |
     +-----------------------------+
```

Redis Pub/Sub provides:
- Real-time message distribution across server instances
- High-performance, low-latency communication
- Automatic failover capabilities
- Minimal infrastructure overhead

## Prerequisites

- Windows 10/11 with WSL (Windows Subsystem for Linux) enabled
- Ubuntu 20.04+ in WSL
- Java 16+ 
- Maven 3.6+
- Administrative privileges on Windows and WSL

## Installation Steps

### 1. Install Redis on WSL

```bash
# Run the Redis installation script
chmod +x redis-infrastructure/install-redis-wsl.sh
./redis-infrastructure/install-redis-wsl.sh
```

This script will:
- Install Redis server on WSL
- Create custom configuration for TIP
- Set up Redis service management
- Configure directories with proper permissions
- Test initial connectivity

### 2. Configure Redis Security

```bash
# Run the security setup script
chmod +x redis-infrastructure/setup-redis-security.sh
./redis-infrastructure/setup-redis-security.sh
```

This script will:
- Generate strong authentication password
- Disable dangerous commands
- Create connection properties files
- Set up secure file permissions
- Test authentication

### 3. Configure Redis Persistence

```bash
# Run the persistence configuration script
chmod +x redis-infrastructure/configure-redis-persistence.sh
./redis-infrastructure/configure-redis-persistence.sh
```

This script will:
- Configure RDB snapshots for durability
- Enable AOF (Append Only File) logging
- Set up automated backup procedures
- Create monitoring scripts
- Configure systemd timers

### 4. Deploy Application Changes

#### 4.1 Update Maven Dependencies

The Redis dependencies have been added to `code/server/TipQAWeb/pom.xml`:

```xml
<!-- Redis dependencies for Pub/Sub and caching -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
    <version>3.3.1</version>
</dependency>
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-data-redis</artifactId>
    <version>3.3.1</version>
</dependency>
<dependency>
    <groupId>io.lettuce</groupId>
    <artifactId>lettuce-core</artifactId>
    <version>6.3.2.RELEASE</version>
</dependency>
<dependency>
    <groupId>org.apache.commons</groupId>
    <artifactId>commons-pool2</artifactId>
    <version>2.12.0</version>
</dependency>
```

#### 4.2 Application Configuration

Copy the Redis properties to your application resources:

```bash
# Copy Redis configuration
cp code/server/TipQAWeb/src/main/resources/redis.properties src/main/resources/
```

Update your `application.properties` or `application.yml` to include Redis settings with the generated password.

#### 4.3 Build and Deploy

```bash
# Build the application
cd code/server
mvn clean compile package

# Deploy the updated WAR file to your application server
```

## Configuration Files

### Redis Configuration (`/etc/redis/redis-tip.conf`)
- Custom Redis configuration optimized for TIP
- Pub/Sub settings for record locking
- Persistence and security settings
- Performance optimizations

### Connection Properties (`redis-connection.properties`)
- Spring Redis connection settings
- Connection pool configuration
- Pub/Sub channel definitions
- Health check settings

### Security Configuration (`/etc/redis/redis-secrets.conf`)
- Encrypted password storage
- Access control settings
- Restricted file permissions

## Service Management

### Redis Service Commands

```bash
# Start Redis
sudo /etc/init.d/redis-tip start

# Stop Redis
sudo /etc/init.d/redis-tip stop

# Restart Redis
sudo /etc/init.d/redis-tip restart

# Check status
sudo /etc/init.d/redis-tip status
```

### Windows Management

```cmd
# Use the provided batch file
redis-management.bat start
redis-management.bat stop
redis-management.bat status
redis-management.bat connect
```

### Auto-start Configuration

Add to your WSL shell profile for automatic startup:

```bash
echo 'sudo /etc/init.d/redis-tip start' >> ~/.bashrc
```

## Monitoring and Health Checks

### 1. Redis Monitoring Dashboard

```bash
# Run the monitoring dashboard
chmod +x redis-infrastructure/redis-monitoring-dashboard.sh
./redis-infrastructure/redis-monitoring-dashboard.sh
```

Features:
- Real-time Redis performance metrics
- Memory usage and client connections
- Pub/Sub activity monitoring
- TIP-specific record locking status
- Persistence and backup status

### 2. Application Health Checks

The application provides several health check endpoints:

```bash
# Basic Redis health check
curl http://localhost:8080/api/redis/health

# Detailed health check (requires admin access)
curl http://localhost:8080/api/redis/health/detailed

# Connection test
curl http://localhost:8080/api/redis/test-connection
```

### 3. Persistence Monitoring

```bash
# Check persistence status
./redis-persistence-monitor.sh

# Perform manual backup
./redis-persistence-monitor.sh backup
```

## Backup and Recovery

### Automated Backups

The system creates automatic daily backups:

```bash
# Check backup status
sudo systemctl status redis-backup.timer

# View backup logs
sudo tail -f /var/log/redis/backup.log

# Manual backup
./redis-automated-backup.sh
```

### Backup Locations

- **Automated backups**: `/var/backups/redis/auto_backup_*`
- **Manual backups**: `/var/backups/redis/manual_backup_*`
- **Retention**: 7 days (configurable)

### Recovery Procedure

1. Stop Redis service:
   ```bash
   sudo /etc/init.d/redis-tip stop
   ```

2. Restore data files:
   ```bash
   sudo cp /var/backups/redis/backup_YYYYMMDD_HHMMSS/redis-tip.* /var/lib/redis/
   sudo chown redis:redis /var/lib/redis/redis-tip.*
   ```

3. Start Redis service:
   ```bash
   sudo /etc/init.d/redis-tip start
   ```

## Testing the Implementation

### 1. Redis Connectivity Test

```bash
# Test Redis connection
redis-cli -p 6379 -a "YOUR_PASSWORD" ping
# Expected response: PONG
```

### 2. Pub/Sub Functionality Test

```bash
# Terminal 1 - Subscribe to lock channel
redis-cli -a "YOUR_PASSWORD" SUBSCRIBE lock_record

# Terminal 2 - Publish test message
redis-cli -a "YOUR_PASSWORD" PUBLISH lock_record "test_lock_message"
```

### 3. Application Integration Test

1. Open the TIP application in two browser sessions
2. Navigate to the same NC record in both sessions
3. Modify the record in one session and save
4. The other session should receive real-time lock notifications
5. Verify that the system prevents data overwrites

## Troubleshooting

### Common Issues

#### 1. Redis Won't Start

Check the log file:
```bash
sudo tail -f /var/log/redis/redis-server.log
```

Common causes:
- Port 6379 already in use
- Insufficient permissions on data directory
- Configuration file syntax errors

#### 2. Connection Refused

Verify Redis is running:
```bash
sudo /etc/init.d/redis-tip status
```

Check network binding:
```bash
netstat -tlnp | grep 6379
```

#### 3. Authentication Errors

Verify password in configuration:
```bash
cat /etc/redis/redis-secrets.conf
```

Update application properties with correct password.

#### 4. Pub/Sub Not Working

Check channel subscriptions:
```bash
redis-cli -a "YOUR_PASSWORD" PUBSUB CHANNELS
redis-cli -a "YOUR_PASSWORD" PUBSUB NUMSUB lock_record
```

Verify application logs for Redis connection errors.

### Performance Issues

#### High Memory Usage

- Check for memory leaks with `redis-cli INFO memory`
- Review key expiration policies
- Consider increasing `maxmemory` limit

#### Slow Response Times

- Monitor with the dashboard script
- Check network latency between servers
- Review connection pool settings

### Log Files

- **Redis Server**: `/var/log/redis/redis-server.log`
- **Backup Operations**: `/var/log/redis/backup.log`
- **Monitoring**: `/var/log/redis/monitoring.log`
- **Persistence**: `/var/log/redis/persistence-monitor.log`

## Security Considerations

### 1. Network Security

- Redis is bound to localhost only (`127.0.0.1`)
- Firewall rules restrict external access
- Consider VPN for multi-server deployments

### 2. Authentication

- Strong password authentication enabled
- Dangerous commands disabled or renamed
- Regular password rotation recommended

### 3. Data Encryption

- Consider enabling TLS for production deployments
- Encrypt backup files
- Secure configuration file permissions

### 4. Access Control

- Redis user runs with minimal privileges
- Configuration files have restricted permissions
- Regular security audits recommended

## Performance Optimization

### 1. Memory Optimization

```redis
# Current settings in redis-tip.conf
maxmemory 512mb
maxmemory-policy allkeys-lru
```

### 2. Connection Pooling

```properties
# Connection pool settings
spring.redis.lettuce.pool.max-active=20
spring.redis.lettuce.pool.max-idle=10
spring.redis.lettuce.pool.min-idle=5
```

### 3. Persistence Tuning

```redis
# Balanced settings for performance and durability
save 900 1
save 300 10
save 60 10000
appendfsync everysec
```

## Multi-Server Deployment

For multi-server environments:

1. **Redis Clustering**: Consider Redis Cluster for high availability
2. **Load Balancer Configuration**: Update MOD_JK to MOD_PROXY_WSTUNNEL for WebSocket support
3. **Network Configuration**: Ensure Redis communication between servers
4. **Monitoring**: Deploy monitoring on all servers

## Maintenance Procedures

### Daily Tasks

- Monitor backup completion
- Check Redis memory usage
- Review application logs for errors

### Weekly Tasks

- Test backup and recovery procedures
- Review monitoring dashboards
- Update Redis configuration if needed

### Monthly Tasks

- Rotate Redis authentication passwords
- Review and cleanup old backup files
- Performance optimization review

## Support and Documentation

### Additional Resources

- [Redis Documentation](https://redis.io/documentation)
- [Spring Data Redis](https://spring.io/projects/spring-data-redis)
- [Lettuce Redis Client](https://lettuce.io/)

### Getting Help

1. Check the troubleshooting section above
2. Review Redis and application logs
3. Use the monitoring dashboard to identify issues
4. Contact the development team with specific error messages

## Conclusion

This Redis infrastructure deployment provides a robust solution for the TIP application's record locking synchronization issues. The implementation includes:

- ✅ Redis Pub/Sub for real-time communication
- ✅ Secure authentication and configuration
- ✅ Automated backup and recovery procedures
- ✅ Comprehensive monitoring and health checks
- ✅ Performance optimization
- ✅ Detailed documentation and troubleshooting guides

The solution maintains backward compatibility with the existing database-based approach while providing enhanced performance and reliability through Redis Pub/Sub.