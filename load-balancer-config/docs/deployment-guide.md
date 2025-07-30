# TIP WebSocket Load Balancer Deployment Guide

## Executive Summary

This document provides comprehensive deployment instructions for migrating from Apache MOD_JK to MOD_PROXY_WSTUNNEL to enable WebSocket support for the TIP application's real-time record locking mechanism.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Architecture Overview](#architecture-overview)
3. [Pre-Deployment Checklist](#pre-deployment-checklist)
4. [Installation Steps](#installation-steps)
5. [Configuration Details](#configuration-details)
6. [Testing and Validation](#testing-and-validation)
7. [Monitoring and Maintenance](#monitoring-and-maintenance)
8. [Troubleshooting](#troubleshooting)
9. [Rollback Procedures](#rollback-procedures)
10. [Security Considerations](#security-considerations)

## Prerequisites

### System Requirements
- **Operating System**: Ubuntu 20.04+ / RHEL 8+ / CentOS 8+
- **Apache Version**: 2.4.29 or higher
- **Memory**: Minimum 8GB RAM (16GB recommended)
- **CPU**: Minimum 4 cores (8 cores recommended)
- **Storage**: 100GB available space
- **Network**: Dedicated network interface for load balancer traffic

### Required Apache Modules
- `mod_proxy`
- `mod_proxy_http`
- `mod_proxy_wstunnel`
- `mod_proxy_balancer`
- `mod_headers`
- `mod_rewrite`
- `mod_ssl`
- `mod_status`

### Network Requirements
- Load balancer must have connectivity to all TIP servers
- Firewall rules configured for:
  - HTTP (port 80)
  - HTTPS (port 443)
  - TIP server communication (port 8080/8443)
  - Redis server communication (port 6379)

### Dependencies
- SSL certificates (CA-signed recommended)
- Redis Pub/Sub broker (configured by other agents)
- TIP application servers with WebSocket support
- Network Time Protocol (NTP) synchronization

## Architecture Overview

### Current State (MOD_JK)
```
Client → Apache (MOD_JK) → AJP → Tomcat Servers
                            ❌ No WebSocket Support
```

### Target State (MOD_PROXY_WSTUNNEL)
```
Client → Apache (MOD_PROXY_WSTUNNEL) → HTTP/WebSocket → Tomcat Servers
                                                       ↓
                                                 Redis Pub/Sub
                                                (Lock Synchronization)
```

### Load Balancer Components
1. **Primary Cluster**: Active TIP servers (3 nodes)
2. **Secondary Cluster**: Hot standby servers (2 nodes)
3. **DR Cluster**: Disaster recovery servers (2 nodes)
4. **WebSocket Clusters**: Specialized WebSocket handling
5. **Health Monitoring**: Continuous health checks
6. **SSL Termination**: Secure WebSocket (WSS) support

## Pre-Deployment Checklist

### Infrastructure Preparation
- [ ] Backup current Apache configuration
- [ ] Verify TIP server connectivity
- [ ] Confirm Redis Pub/Sub broker availability
- [ ] Test DNS resolution for all servers
- [ ] Validate SSL certificates
- [ ] Configure log rotation
- [ ] Set up monitoring alerts

### Security Preparation
- [ ] Review firewall rules
- [ ] Configure SSL/TLS certificates
- [ ] Set up access controls for management interfaces
- [ ] Prepare security headers configuration
- [ ] Configure IP whitelisting for admin functions

### Testing Environment
- [ ] Set up staging environment
- [ ] Prepare test scenarios
- [ ] Configure monitoring tools
- [ ] Plan rollback procedures
- [ ] Schedule maintenance window

## Installation Steps

### Step 1: Pre-Installation Backup

```bash
# Create backup directory
sudo mkdir -p /opt/tip-backups/$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/tip-backups/$(date +%Y%m%d_%H%M%S)"

# Backup Apache configuration
sudo cp -r /etc/apache2 "$BACKUP_DIR/apache2-backup"

# Backup MOD_JK configuration
sudo cp /etc/apache2/workers.properties "$BACKUP_DIR/" 2>/dev/null || true
sudo cp /etc/apache2/mods-enabled/jk.conf "$BACKUP_DIR/" 2>/dev/null || true
```

### Step 2: Run Automated Deployment

```bash
# Make deployment script executable
chmod +x ./load-balancer-config/scripts/deployment-script.sh

# Run deployment
sudo ./load-balancer-config/scripts/deployment-script.sh deploy
```

### Step 3: Manual Configuration Verification

```bash
# Test Apache configuration
sudo apache2ctl configtest

# Check enabled modules
apache2ctl -M | grep -E "(proxy|ssl|rewrite)"

# Verify site configuration
sudo apache2ctl -S
```

### Step 4: Service Restart and Validation

```bash
# Restart Apache
sudo systemctl restart apache2

# Check service status
sudo systemctl status apache2

# Verify load balancer response
curl -I http://localhost/TipQAWeb/health
```

## Configuration Details

### Core Load Balancer Configuration

The main configuration file `/etc/apache2/sites-available/tip-websocket-lb.conf` includes:

#### Basic Proxy Configuration
```apache
# Load required modules
LoadModule proxy_module modules/mod_proxy.so
LoadModule proxy_wstunnel_module modules/mod_proxy_wstunnel.so
LoadModule proxy_balancer_module modules/mod_proxy_balancer.so

# Define proxy balancer
<Proxy balancer://tip-cluster>
    BalancerMember http://tip-server-1:8080 route=server1
    BalancerMember http://tip-server-2:8080 route=server2
    BalancerMember http://tip-server-3:8080 route=server3
    ProxySet lbmethod=byrequests
</Proxy>
```

#### WebSocket Configuration
```apache
# WebSocket traffic routing
RewriteEngine On
RewriteCond %{HTTP:Upgrade} websocket [NC]
RewriteCond %{HTTP:Connection} upgrade [NC]
RewriteRule ^/(TipQAWeb)/websocket/(.*) balancer://tip-websocket-cluster/TipQAWeb/websocket/$1 [P,L]
```

#### SSL/TLS Configuration
```apache
<VirtualHost *:443>
    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/tip-server.crt
    SSLCertificateKeyFile /etc/ssl/private/tip-server.key
    SSLProtocol -all +TLSv1.2 +TLSv1.3
</VirtualHost>
```

### Health Check Configuration

Health checks are configured for:
- **Basic Health**: `/TipQAWeb/health` (30-second intervals)
- **WebSocket Health**: `/TipQAWeb/websocket/health` (15-second intervals)
- **Database Health**: `/TipQAWeb/health/database` (60-second intervals)
- **Redis Health**: `/TipQAWeb/health/redis` (30-second intervals)

### Sticky Session Configuration

For WebSocket connections requiring session affinity:
```apache
ProxySet stickysession=JSESSIONID
Header add Set-Cookie "ROUTEID=.%{BALANCER_WORKER_ROUTE}e; path=/"
```

## Testing and Validation

### Functional Testing

#### 1. Basic Connectivity Test
```bash
# Test HTTP connectivity
curl -v http://load-balancer/TipQAWeb/health

# Test HTTPS connectivity
curl -v https://load-balancer/TipQAWeb/health
```

#### 2. WebSocket Connection Test
```bash
# Test WebSocket upgrade
curl -v -H "Upgrade: websocket" -H "Connection: upgrade" \
     http://load-balancer/TipQAWeb/websocket/test
```

#### 3. Load Balancer Manager Test
```bash
# Access balancer manager (from allowed IP)
curl http://load-balancer/balancer-manager
```

### Performance Testing

#### Load Testing with Apache Bench
```bash
# HTTP load test
ab -n 1000 -c 50 http://load-balancer/TipQAWeb/health

# HTTPS load test
ab -n 1000 -c 50 https://load-balancer/TipQAWeb/health
```

#### WebSocket Connection Testing
Use tools like `wscat` or custom scripts to test WebSocket connections:
```bash
# Install wscat
npm install -g wscat

# Test WebSocket connection
wscat -c ws://load-balancer/TipQAWeb/websocket/test
```

### Record Locking Validation

#### Multi-User Test Scenario
1. Open NC record in multiple browser sessions
2. Modify record in one session
3. Verify lock notification in other sessions
4. Confirm no data overwrites occur

#### Redis Pub/Sub Verification
```bash
# Connect to Redis and monitor lock channel
redis-cli monitor | grep lock_record
```

## Monitoring and Maintenance

### Key Metrics to Monitor

#### Load Balancer Metrics
- Request rate and response times
- Active connections count
- WebSocket connection count
- SSL handshake performance
- Error rates by server

#### Health Check Metrics
- Server availability percentage
- Health check response times
- Failover frequency
- Recovery times

#### WebSocket Metrics
- Connection establishment rate
- Connection duration
- Message throughput
- Reconnection rate

### Monitoring Tools Integration

#### Apache Status Module
Access server status at: `http://load-balancer/server-status`

#### Balancer Manager
Access balancer management at: `http://load-balancer/balancer-manager`

#### Log Analysis
Key log files to monitor:
- `/var/log/apache2/tip-websocket-access.log`
- `/var/log/apache2/tip-websocket-error.log`
- `/var/log/apache2/tip-health-check.log`
- `/var/log/apache2/tip-failover.log`

### Maintenance Tasks

#### Daily
- Review error logs
- Check health status
- Monitor resource usage
- Verify SSL certificate validity

#### Weekly
- Analyze performance trends
- Review failover events
- Update security patches
- Test backup procedures

#### Monthly
- Capacity planning review
- Security audit
- Configuration review
- Disaster recovery testing

## Troubleshooting

### Common Issues and Solutions

#### WebSocket Connection Failures
**Symptoms**: WebSocket connections fail to establish or drop unexpectedly

**Diagnosis**:
```bash
# Check Apache error logs
sudo tail -f /var/log/apache2/tip-websocket-error.log

# Test WebSocket upgrade headers
curl -v -H "Upgrade: websocket" -H "Connection: upgrade" \
     http://load-balancer/TipQAWeb/websocket/test
```

**Solutions**:
1. Verify `mod_proxy_wstunnel` is enabled
2. Check WebSocket routing configuration
3. Validate backend server WebSocket support
4. Review firewall rules

#### Session Persistence Issues
**Symptoms**: Users lose sessions during failover

**Diagnosis**:
```bash
# Check session cookie configuration
curl -v -c cookies.txt http://load-balancer/TipQAWeb/login

# Verify sticky session routing
curl -v -b cookies.txt http://load-balancer/balancer-manager
```

**Solutions**:
1. Verify `JSESSIONID` cookie configuration
2. Check sticky session balancer settings
3. Validate session replication on backend servers

#### SSL/TLS Problems
**Symptoms**: SSL handshake failures or certificate errors

**Diagnosis**:
```bash
# Test SSL configuration
openssl s_client -connect load-balancer:443 -servername load-balancer

# Check certificate validity
openssl x509 -in /etc/ssl/certs/tip-server.crt -text -noout
```

**Solutions**:
1. Verify certificate chain is complete
2. Check certificate expiration dates
3. Validate SSL cipher configuration
4. Review SSL protocol settings

#### Performance Issues
**Symptoms**: High response times or connection timeouts

**Diagnosis**:
```bash
# Check server status
curl http://load-balancer/server-status

# Monitor resource usage
htop
iostat -x 1
```

**Solutions**:
1. Adjust MPM configuration
2. Optimize connection pooling
3. Review timeout settings
4. Scale backend servers

### Log Analysis

#### Error Log Patterns
Common error patterns to monitor:
```bash
# WebSocket upgrade failures
grep "websocket.*upgrade" /var/log/apache2/tip-websocket-error.log

# Backend server connectivity issues
grep "proxy.*error" /var/log/apache2/tip-websocket-error.log

# SSL handshake failures
grep "SSL.*handshake" /var/log/apache2/tip-websocket-error.log
```

#### Performance Log Analysis
```bash
# Find slow requests (>5 seconds)
awk '$NF > 5000000' /var/log/apache2/tip-websocket-access.log

# Count requests by status code
awk '{print $9}' /var/log/apache2/tip-websocket-access.log | sort | uniq -c
```

## Rollback Procedures

### Automatic Rollback
Use the generated rollback script:
```bash
sudo /opt/tip-backups/YYYYMMDD_HHMMSS/rollback.sh
```

### Manual Rollback Steps

#### 1. Stop Apache
```bash
sudo systemctl stop apache2
```

#### 2. Restore Configuration
```bash
BACKUP_DIR="/opt/tip-backups/YYYYMMDD_HHMMSS"
sudo cp -r "$BACKUP_DIR/apache2-backup/"* /etc/apache2/
```

#### 3. Re-enable MOD_JK (if needed)
```bash
sudo a2enmod jk
sudo a2dismod proxy proxy_http proxy_wstunnel proxy_balancer
```

#### 4. Test and Restart
```bash
sudo apache2ctl configtest
sudo systemctl start apache2
sudo systemctl status apache2
```

### Rollback Validation
```bash
# Verify MOD_JK is working
curl -v http://load-balancer/TipQAWeb/health

# Check that WebSocket endpoints return appropriate errors
curl -v -H "Upgrade: websocket" http://load-balancer/TipQAWeb/websocket/test
```

## Security Considerations

### SSL/TLS Security
- Use TLS 1.2 and 1.3 only
- Implement strong cipher suites
- Enable HSTS headers
- Configure OCSP stapling
- Regular certificate rotation

### Access Control
- Restrict balancer manager access
- Implement IP whitelisting
- Use strong authentication for admin functions
- Configure rate limiting

### WebSocket Security
- Validate WebSocket origins
- Implement connection limits
- Monitor for abuse patterns
- Configure appropriate timeouts

### Monitoring Security
- Log security events
- Monitor failed authentication attempts
- Alert on suspicious patterns
- Regular security audits

## Configuration Files Reference

### Main Configuration Files
1. `websocket-loadbalancer.conf` - Primary load balancer configuration
2. `ssl-tls-websocket.conf` - SSL/TLS and security settings
3. `health-check-configuration.conf` - Health monitoring setup
4. `failover-mechanisms.conf` - Failover and disaster recovery
5. `performance-tuning.conf` - Performance optimization
6. `load-balancing-algorithms.conf` - Load balancing methods

### Support Scripts
1. `deployment-script.sh` - Automated deployment script
2. `check-cluster-health.sh` - Health check monitoring
3. `check-websocket-health.sh` - WebSocket health validation

### Monitoring Endpoints
- `/server-status` - Apache server status
- `/balancer-manager` - Load balancer management
- `/lb-health` - Load balancer health check
- `/ssl-status` - SSL certificate status
- `/performance-metrics` - Performance monitoring

## Support and Escalation

### Contact Information
- **Infrastructure Team**: infrastructure@company.com
- **Security Team**: security@company.com
- **On-Call Support**: +1-XXX-XXX-XXXX

### Escalation Procedures
1. **Level 1**: Check logs and restart services
2. **Level 2**: Review configuration and test connectivity
3. **Level 3**: Engage infrastructure team for complex issues
4. **Level 4**: Executive escalation for business-critical issues

---

**Document Version**: 1.0  
**Last Updated**: 2025-07-30  
**Next Review Date**: 2025-10-30  
**Agent**: Load Balancer WebSocket Configuration Agent