# Redis Infrastructure for TIP Application

This directory contains scripts and configuration files for setting up Redis Pub/Sub infrastructure to solve record locking synchronization issues in the TIP application.

## Quick Start

1. **Install Redis on WSL:**
   ```bash
   chmod +x install-redis-wsl.sh
   ./install-redis-wsl.sh
   ```

2. **Configure Security:**
   ```bash
   chmod +x setup-redis-security.sh
   ./setup-redis-security.sh
   ```

3. **Configure Persistence:**
   ```bash
   chmod +x configure-redis-persistence.sh
   ./configure-redis-persistence.sh
   ```

4. **Test the Setup:**
   ```bash
   chmod +x test-redis-pubsub.sh
   ./test-redis-pubsub.sh
   ```

5. **Monitor Redis:**
   ```bash
   chmod +x redis-monitoring-dashboard.sh
   ./redis-monitoring-dashboard.sh
   ```

## File Descriptions

### Installation and Configuration Scripts

- **`install-redis-wsl.sh`**
  - Installs Redis server on WSL (Windows Subsystem for Linux)
  - Creates custom Redis configuration optimized for TIP
  - Sets up service management scripts
  - Configures directories with proper permissions
  - Tests initial connectivity

- **`setup-redis-security.sh`**
  - Generates strong authentication passwords
  - Configures Redis security settings
  - Disables dangerous commands
  - Creates connection properties files for the application
  - Sets up secure file permissions

- **`configure-redis-persistence.sh`**
  - Configures RDB (Redis Database) snapshots for data durability
  - Enables AOF (Append Only File) logging
  - Sets up automated backup procedures
  - Creates monitoring and backup scripts
  - Configures systemd timers for scheduled tasks

### Monitoring and Testing Scripts

- **`redis-monitoring-dashboard.sh`**
  - Real-time Redis performance monitoring dashboard
  - Memory usage and client connection tracking
  - Pub/Sub activity monitoring
  - TIP-specific record locking status
  - Persistence and backup status monitoring

- **`test-redis-pubsub.sh`**
  - Comprehensive test suite for Redis Pub/Sub functionality
  - Tests basic messaging, record locking scenarios
  - Performance testing under load
  - Multi-channel testing
  - TIP application scenario simulation

### Generated Files (Created by Scripts)

After running the setup scripts, these files will be created:

- **`redis-connection.properties`** - Java/Spring configuration properties
- **`redis-management.bat`** - Windows batch file for Redis management
- **`redis-password.txt`** - Securely stored Redis password
- **Log files** in `/var/log/redis/`
- **Backup scripts** in your home directory

## Configuration Files Created

### System Configuration Files

- `/etc/redis/redis-tip.conf` - Main Redis configuration
- `/etc/redis/redis-secrets.conf` - Secure password storage
- `/etc/redis/redis-tip-connection.properties` - Connection settings
- `/etc/init.d/redis-tip` - Service management script

### Application Configuration Files

- `redis-connection.properties` - Spring Boot Redis configuration
- Generated in current directory for copying to application resources

## Service Management

### Linux/WSL Commands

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

### Windows Commands

```cmd
# Use the generated batch file
redis-management.bat start
redis-management.bat stop
redis-management.bat status
redis-management.bat connect
```

## Monitoring and Health Checks

### Real-time Dashboard

```bash
# Run interactive monitoring dashboard
./redis-monitoring-dashboard.sh

# Single snapshot (non-interactive)
./redis-monitoring-dashboard.sh --static

# Custom refresh interval
./redis-monitoring-dashboard.sh --interval 10
```

### Health Check Commands

```bash
# Basic connectivity test
redis-cli -a "YOUR_PASSWORD" ping

# Check Redis info
redis-cli -a "YOUR_PASSWORD" INFO

# Monitor Pub/Sub activity
redis-cli -a "YOUR_PASSWORD" MONITOR
```

## Backup and Recovery

### Automated Backups

```bash
# Check backup status
sudo systemctl status redis-backup.timer

# Manual backup
./redis-automated-backup.sh

# View backup logs
sudo tail -f /var/log/redis/backup.log
```

### Manual Backup

```bash
# Create manual backup
./redis-persistence-monitor.sh backup

# List backups
ls -la /var/backups/redis/
```

### Recovery

1. Stop Redis: `sudo /etc/init.d/redis-tip stop`
2. Restore files: `sudo cp backup/redis-tip.* /var/lib/redis/`
3. Fix permissions: `sudo chown redis:redis /var/lib/redis/redis-tip.*`
4. Start Redis: `sudo /etc/init.d/redis-tip start`

## Testing the Setup

### Run All Tests

```bash
./test-redis-pubsub.sh
```

### Individual Test Components

1. **Basic Pub/Sub** - Tests message publishing and subscription
2. **Record Locking Messages** - Tests TIP-specific message formats
3. **Health Check Channel** - Tests health monitoring functionality
4. **Performance Testing** - Tests throughput and latency
5. **Multi-Channel** - Tests multiple channel scenarios
6. **TIP Simulation** - Simulates real-world usage scenarios

### Expected Test Results

- All 7 tests should pass for a successful setup
- Performance should show >1000 messages/second throughput
- Health checks should return "HEALTHY" status

## Troubleshooting

### Common Issues

1. **Redis won't start:**
   - Check logs: `sudo tail -f /var/log/redis/redis-server.log`
   - Verify port availability: `netstat -tlnp | grep 6379`
   - Check permissions: `ls -la /var/lib/redis/`

2. **Authentication errors:**
   - Verify password: `cat /etc/redis/redis-secrets.conf`
   - Test connection: `redis-cli -a "PASSWORD" ping`

3. **Pub/Sub not working:**
   - Check subscribers: `redis-cli -a "PASSWORD" PUBSUB CHANNELS`
   - Monitor activity: `redis-cli -a "PASSWORD" MONITOR`

### Log Files

- **Redis Server**: `/var/log/redis/redis-server.log`
- **Backup Operations**: `/var/log/redis/backup.log`
- **Monitoring**: `/var/log/redis/monitoring.log`
- **Persistence**: `/var/log/redis/persistence-monitor.log`

## Integration with TIP Application

### Maven Dependencies

Add these dependencies to your `pom.xml`:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
    <version>3.3.1</version>
</dependency>
<dependency>
    <groupId>io.lettuce</groupId>
    <artifactId>lettuce-core</artifactId>
    <version>6.3.2.RELEASE</version>
</dependency>
```

### Application Configuration

Copy the generated `redis-connection.properties` to your application's `src/main/resources/` directory and update with the correct password.

### Spring Bean Configuration

The application includes:
- `RedisConfig.java` - Redis connection and template beans
- `RedisRecordLockingService.java` - Pub/Sub service for record locking
- `RedisHealthController.java` - Health check endpoints

## Security Considerations

- Redis is bound to localhost only (`127.0.0.1`)
- Strong password authentication is required
- Dangerous commands are disabled or renamed
- Configuration files have restricted permissions (600)
- Regular password rotation is recommended

## Performance Tuning

### Memory Settings

```redis
maxmemory 512mb
maxmemory-policy allkeys-lru
```

### Connection Pool

```properties
spring.redis.lettuce.pool.max-active=20
spring.redis.lettuce.pool.max-idle=10
spring.redis.lettuce.pool.min-idle=5
```

### Persistence

```redis
# Balanced performance and durability
save 900 1
save 300 10  
save 60 10000
appendfsync everysec
```

## Directory Structure

```
redis-infrastructure/
├── README.md                           # This file
├── install-redis-wsl.sh               # Redis installation script
├── setup-redis-security.sh            # Security configuration script
├── configure-redis-persistence.sh     # Persistence configuration script
├── redis-monitoring-dashboard.sh      # Real-time monitoring dashboard
├── test-redis-pubsub.sh              # Comprehensive test suite
├── redis-connection.properties        # Generated: Spring configuration
├── redis-management.bat               # Generated: Windows management script
└── redis-password.txt                 # Generated: Secure password storage
```

## Next Steps

After completing the Redis infrastructure setup:

1. **Deploy Application Changes**
   - Build and deploy the updated TIP application
   - Update application configuration with Redis settings

2. **Test Integration**
   - Test record locking functionality with multiple users
   - Verify real-time notifications work correctly

3. **Monitor Performance**
   - Use the monitoring dashboard regularly
   - Review backup procedures and logs

4. **Documentation**
   - Update internal documentation with Redis procedures
   - Train team members on monitoring and troubleshooting

## Support

For issues or questions:

1. Check the troubleshooting section above
2. Review log files for error messages
3. Run the test suite to identify specific problems
4. Consult the main deployment guide: `../REDIS_DEPLOYMENT_GUIDE.md`