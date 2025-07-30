# TIP WebSocket Load Balancer Infrastructure Runbook

## Overview
This runbook provides operational procedures for the TIP WebSocket Load Balancer infrastructure team. It covers day-to-day operations, troubleshooting, and emergency procedures.

## Quick Reference

### Emergency Contacts
- **Primary On-Call**: +1-XXX-XXX-XXXX
- **Infrastructure Team**: infrastructure@company.com
- **Security Team**: security@company.com
- **TIP Application Team**: tip-support@company.com

### Critical URLs
- **Load Balancer Manager**: http://load-balancer/balancer-manager
- **Health Status**: http://load-balancer/lb-health
- **Server Status**: http://load-balancer/server-status
- **Failover Status**: http://load-balancer/failover-status

### Key Configuration Files
- Main Config: `/etc/apache2/sites-enabled/tip-websocket-lb.conf`
- SSL Config: `/etc/apache2/conf-enabled/tip-ssl-websocket.conf`
- Health Checks: `/etc/apache2/conf-enabled/tip-health-check.conf`

## Standard Operating Procedures

### Daily Health Checks

#### Morning Checklist (9:00 AM)
```bash
#!/bin/bash
# Daily health check script

echo "=== TIP Load Balancer Daily Health Check ==="
echo "Date: $(date)"
echo ""

# 1. Check Apache service status
echo "1. Apache Service Status:"
systemctl status apache2 --no-pager -l
echo ""

# 2. Check load balancer health
echo "2. Load Balancer Health:"
curl -s http://localhost/lb-health | head -10
echo ""

# 3. Check backend server status
echo "3. Backend Server Status:"
for server in tip-server-1:8080 tip-server-2:8080 tip-server-3:8080; do
    if nc -z ${server/:/ } 2>/dev/null; then
        echo "✓ $server - UP"
    else
        echo "✗ $server - DOWN"
    fi
done
echo ""

# 4. Check SSL certificate expiration
echo "4. SSL Certificate Status:"
openssl x509 -in /etc/ssl/tip/tip-server.crt -noout -dates
echo ""

# 5. Check recent error logs
echo "5. Recent Errors (last 24 hours):"
journalctl -u apache2 --since "24 hours ago" --no-pager | grep -i error | tail -5
echo ""

# 6. Check WebSocket connections
echo "6. Active WebSocket Connections:"
ss -tuln | grep :443 | wc -l
echo ""

echo "=== Health Check Complete ==="
```

#### Evening Checklist (6:00 PM)
```bash
#!/bin/bash
# Evening performance check

echo "=== TIP Load Balancer Evening Performance Check ==="

# 1. Check resource usage
echo "1. Resource Usage:"
free -h
df -h /
echo ""

# 2. Check connection counts
echo "2. Connection Statistics:"
ss -s
echo ""

# 3. Review performance logs
echo "3. Performance Summary:"
tail -100 /var/log/apache2/tip-websocket-access.log | awk '{sum+=$NF; count++} END {print "Average response time: " sum/count "μs"}'
echo ""

# 4. Check failover events
echo "4. Failover Events (today):"
grep "$(date +%Y-%m-%d)" /var/log/apache2/tip-failover.log | wc -l
echo ""
```

### Weekly Maintenance

#### Sunday Maintenance Window (2:00 AM)
1. **Log Rotation Verification**
   ```bash
   # Check log rotation
   logrotate -f /etc/logrotate.d/tip-websocket-lb
   
   # Verify log sizes
   du -sh /var/log/apache2/tip-*
   ```

2. **Performance Analysis**
   ```bash
   # Generate weekly performance report
   /usr/local/bin/weekly-performance-report.sh
   ```

3. **Security Updates**
   ```bash
   # Check for Apache security updates
   apt list --upgradable | grep apache2
   
   # Apply updates if available (during maintenance window)
   # apt update && apt upgrade apache2 -y
   ```

4. **Configuration Backup**
   ```bash
   # Backup current configuration
   tar -czf /opt/tip-backups/weekly-config-$(date +%Y%m%d).tar.gz /etc/apache2/
   ```

### Monthly Tasks

#### First Sunday of Month
1. **SSL Certificate Review**
2. **Capacity Planning Review**
3. **Security Audit**
4. **Disaster Recovery Test**

## Incident Response Procedures

### Severity Levels

#### Severity 1: Critical (Service Down)
- **Definition**: Load balancer completely unavailable
- **Response Time**: 15 minutes
- **Escalation**: Immediate

#### Severity 2: High (Degraded Performance)  
- **Definition**: Significant performance impact or partial functionality loss
- **Response Time**: 30 minutes
- **Escalation**: 1 hour if not resolved

#### Severity 3: Medium (Minor Issues)
- **Definition**: Minor functionality issues, no user impact
- **Response Time**: 2 hours
- **Escalation**: 4 hours if not resolved

#### Severity 4: Low (Maintenance)
- **Definition**: Planned maintenance or minor configuration changes
- **Response Time**: Next business day
- **Escalation**: Not required

### Emergency Response Procedures

#### Load Balancer Complete Failure
1. **Immediate Actions** (0-5 minutes)
   ```bash
   # Check Apache service
   systemctl status apache2
   
   # Attempt service restart
   systemctl restart apache2
   
   # Check configuration
   apache2ctl configtest
   ```

2. **If Service Restart Fails** (5-15 minutes)
   ```bash
   # Check error logs
   tail -50 /var/log/apache2/error.log
   
   # Check disk space
   df -h
   
   # Check memory usage
   free -h
   ```

3. **Configuration Issues** (15-30 minutes)
   ```bash
   # Rollback to last known good configuration
   LATEST_BACKUP=$(ls -t /opt/tip-backups/ | head -1)
   /opt/tip-backups/$LATEST_BACKUP/rollback.sh
   ```

4. **Hardware/OS Issues** (30+ minutes)
   - Engage infrastructure team
   - Consider failover to backup load balancer
   - Implement disaster recovery procedures

#### WebSocket Connection Issues
1. **Diagnosis Steps**
   ```bash
   # Test WebSocket upgrade
   curl -v -H "Upgrade: websocket" -H "Connection: upgrade" \
        http://localhost/TipQAWeb/websocket/test
   
   # Check WebSocket module
   apache2ctl -M | grep proxy_wstunnel
   
   # Review WebSocket-specific logs
   grep websocket /var/log/apache2/tip-websocket-error.log
   ```

2. **Common Fixes**
   ```bash
   # Reload configuration
   systemctl reload apache2
   
   # Restart specific worker processes
   apache2ctl graceful
   
   # Check backend WebSocket servers
   for server in tip-server-1 tip-server-2 tip-server-3; do
       curl -v http://$server:8080/TipQAWeb/websocket/health
   done
   ```

#### Backend Server Failures
1. **Single Server Failure**
   ```bash
   # Remove failed server from load balancer
   curl "http://localhost/balancer-manager" \
        -d "w=balancer://tip-cluster&b=balancer://tip-cluster&w_status_D=1&w_name=server1"
   
   # Monitor remaining servers
   watch -n 5 'curl -s http://localhost/balancer-manager | grep "Status"'
   ```

2. **Multiple Server Failures**
   ```bash
   # Activate backup servers
   curl "http://localhost/balancer-manager" \
        -d "w=balancer://tip-secondary-cluster&b=balancer://tip-secondary-cluster&w_status_H=0"
   
   # Engage application team for server recovery
   ```

#### SSL Certificate Issues
1. **Certificate Expiration**
   ```bash
   # Check certificate status
   openssl x509 -in /etc/ssl/tip/tip-server.crt -noout -dates
   
   # Install new certificate (if available)
   # sudo cp new-certificate.crt /etc/ssl/tip/tip-server.crt
   # sudo systemctl reload apache2
   ```

2. **Certificate Chain Issues**
   ```bash
   # Test certificate chain
   openssl verify -CAfile /etc/ssl/certs/ca-bundle.crt /etc/ssl/tip/tip-server.crt
   
   # Fix chain if needed
   # cat tip-server.crt intermediate.crt > /etc/ssl/tip/tip-server.crt
   ```

## Monitoring and Alerting

### Key Metrics to Monitor

#### Infrastructure Metrics
- **CPU Usage**: Alert if >80% for 5 minutes
- **Memory Usage**: Alert if >85% for 5 minutes  
- **Disk Usage**: Alert if >90%
- **Network Connections**: Alert if >1000 concurrent connections

#### Application Metrics
- **Response Time**: Alert if >2 seconds average
- **Error Rate**: Alert if >5% for 5 minutes
- **WebSocket Connections**: Alert if connection rate drops >50%
- **Health Check Failures**: Alert if >2 consecutive failures

#### Security Metrics
- **Failed Authentication**: Alert if >10 attempts per minute
- **Suspicious Traffic**: Alert on unusual patterns
- **SSL Handshake Failures**: Alert if >100 per minute

### Monitoring Commands

#### Real-time Monitoring
```bash
# Monitor connections
watch -n 2 'ss -tuln | grep :443 | wc -l'

# Monitor error logs
tail -f /var/log/apache2/tip-websocket-error.log

# Monitor performance
watch -n 5 'curl -s http://localhost/server-status | grep "requests currently"'
```

#### Historical Analysis
```bash
# Analyze access logs for trends
awk '{print $4}' /var/log/apache2/tip-websocket-access.log | \
cut -d: -f2 | sort | uniq -c | sort -nr

# Check error patterns
grep "$(date +%Y-%m-%d)" /var/log/apache2/tip-websocket-error.log | \
cut -d' ' -f8- | sort | uniq -c | sort -nr
```

## Performance Tuning

### Quick Performance Fixes

#### High CPU Usage
```bash
# Check Apache processes
ps aux | grep apache2 | head -10

# Adjust worker limits (in /etc/apache2/mods-enabled/mpm_event.conf)
# MaxRequestWorkers 400 → 200
# ThreadsPerChild 25 → 15

# Reload configuration
systemctl reload apache2
```

#### High Memory Usage
```bash
# Check memory per process
ps aux --sort=-%mem | head -20

# Reduce connection timeout
# KeepAliveTimeout 15 → 5
# MaxKeepAliveRequests 100 → 50

# Restart Apache
systemctl restart apache2
```

#### Connection Timeouts
```bash
# Increase connection limits temporarily
echo 'net.core.somaxconn = 65535' >> /etc/sysctl.conf
echo 'net.ipv4.tcp_max_syn_backlog = 65535' >> /etc/sysctl.conf
sysctl -p

# Adjust Apache timeouts
# Timeout 300 → 60
# ProxyTimeout 300 → 120
```

### Performance Monitoring Scripts

#### Connection Monitoring
```bash
#!/bin/bash
# Monitor connection statistics

while true; do
    echo "$(date): Active connections: $(ss -tuln | grep :443 | wc -l)"
    echo "$(date): WebSocket connections: $(ss -tuln | grep :8080 | wc -l)"
    echo "$(date): Load average: $(uptime | awk -F'load average:' '{print $2}')"
    echo "---"
    sleep 30
done
```

#### Performance Baseline
```bash
#!/bin/bash
# Establish performance baseline

echo "=== Performance Baseline Report ==="
echo "Date: $(date)"
echo ""

# System metrics
echo "CPU Usage:"
top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1

echo "Memory Usage:"
free | grep Mem | awk '{printf "%.2f%%\n", $3/$2 * 100.0}'

echo "Disk Usage:"
df -h / | tail -1 | awk '{print $5}'

# Apache metrics
echo "Apache Processes:"
ps aux | grep apache2 | wc -l

echo "Active Connections:"
ss -tuln | grep :443 | wc -l

# Response time sample
echo "Response Time Sample:"
for i in {1..5}; do
    curl -o /dev/null -s -w "%{time_total}\n" http://localhost/TipQAWeb/health
done | awk '{sum+=$1; count++} END {printf "Average: %.3f seconds\n", sum/count}'
```

## Backup and Recovery

### Configuration Backup
```bash
#!/bin/bash
# Automated configuration backup

BACKUP_DIR="/opt/tip-backups/config-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

# Backup Apache configuration
cp -r /etc/apache2 "$BACKUP_DIR/"

# Backup SSL certificates
cp -r /etc/ssl/tip "$BACKUP_DIR/"

# Create metadata
cat > "$BACKUP_DIR/backup-info.txt" << EOF
Backup Date: $(date)
Apache Version: $(apache2 -v | head -1)
Enabled Modules: $(apache2ctl -M | wc -l)
Active Sites: $(apache2ctl -S | grep port | wc -l)
EOF

echo "Configuration backed up to: $BACKUP_DIR"
```

### Recovery Procedures
```bash
#!/bin/bash
# Configuration recovery script

BACKUP_DIR="$1"

if [[ ! -d "$BACKUP_DIR" ]]; then
    echo "Error: Backup directory not found: $BACKUP_DIR"
    exit 1
fi

echo "Recovering configuration from: $BACKUP_DIR"

# Stop Apache
systemctl stop apache2

# Restore configuration
cp -r "$BACKUP_DIR/apache2/"* /etc/apache2/

# Restore SSL certificates
cp -r "$BACKUP_DIR/tip/"* /etc/ssl/tip/

# Test configuration
if apache2ctl configtest; then
    systemctl start apache2
    echo "Recovery completed successfully"
else
    echo "Configuration test failed. Manual intervention required."
    exit 1
fi
```

## Security Procedures

### Security Incident Response
1. **Isolate**: Remove affected server from load balancer
2. **Assess**: Determine scope and impact
3. **Contain**: Apply security patches or configuration changes
4. **Recover**: Restore service with security fixes
5. **Learn**: Document incident and improve procedures

### Security Monitoring
```bash
#!/bin/bash
# Security monitoring script

echo "=== Security Monitoring Report ==="

# Check for failed authentication attempts
echo "Failed Authentication Attempts (last hour):"
grep "$(date -d '1 hour ago' +%H)" /var/log/apache2/tip-websocket-error.log | \
grep -i "auth" | wc -l

# Check for suspicious IP addresses
echo "Top IP addresses (last hour):"
grep "$(date +%d/%b/%Y:%H)" /var/log/apache2/tip-websocket-access.log | \
awk '{print $1}' | sort | uniq -c | sort -nr | head -10

# Check SSL errors
echo "SSL Errors (last hour):"
grep "$(date +%d/%b/%Y:%H)" /var/log/apache2/tip-websocket-error.log | \
grep -i ssl | wc -l
```

## Change Management

### Configuration Changes
1. **Test in staging environment first**
2. **Create configuration backup**
3. **Document changes in change log**
4. **Apply during maintenance window**
5. **Validate functionality**
6. **Monitor for issues**

### Change Log Template
```
Date: YYYY-MM-DD
Change Type: [Configuration/Security/Performance/Feature]
Changed By: [Name]
Description: [Brief description of change]
Files Modified: [List of files]
Testing Performed: [Description of testing]
Rollback Plan: [How to revert if needed]
```

---

**Document Type**: Infrastructure Runbook  
**Version**: 1.0  
**Last Updated**: 2025-07-30  
**Review Frequency**: Monthly  
**Owner**: Infrastructure Team