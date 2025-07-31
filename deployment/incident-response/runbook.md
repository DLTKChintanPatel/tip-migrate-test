# Production Incident Response Runbook
**Agent 12: Production Deployment Orchestration Agent**

## Overview
This runbook provides step-by-step procedures for responding to production incidents in the TipQA distributed lock system.

## Emergency Contacts
- **On-Call Engineer**: [Contact Information]
- **Database Administrator**: [Contact Information] 
- **Security Team**: [Contact Information]
- **Infrastructure Team**: [Contact Information]

## Incident Classification

### Severity Levels
- **Critical (P0)**: Complete service outage, data corruption, security breach
- **High (P1)**: Significant service degradation, partial outage
- **Medium (P2)**: Minor service issues, performance degradation
- **Low (P3)**: Non-urgent issues, maintenance items

### Incident Types
1. **Deployment Failure** - Failed or problematic deployments
2. **Service Outage** - Application services unavailable
3. **Database Failure** - Database connectivity or integrity issues
4. **Redis Failure** - Distributed lock system failure
5. **High Load** - System performance degradation
6. **Security Breach** - Unauthorized access or security compromise
7. **Data Corruption** - Data integrity issues
8. **Network Failure** - Network connectivity issues

## General Incident Response Process

### Step 1: Initial Response (0-5 minutes)
1. **Acknowledge the incident**
   ```bash
   # Log into the production system
   ssh production-server
   cd /path/to/deployment/orchestration
   ```

2. **Assess the situation**
   ```bash
   # Quick health check
   ./deployment/validation/health_check.sh quick
   
   # Check service status
   systemctl status tipqa-blue
   systemctl status tipqa-green
   systemctl status nginx
   ```

3. **Determine severity and impact**
   - Check monitoring dashboards
   - Review recent deployments
   - Assess user impact

### Step 2: Containment (5-15 minutes)
1. **Stop further damage**
   ```bash
   # If deployment is in progress and causing issues
   pkill -f "deploy.sh"
   
   # Enable maintenance mode if necessary
   ./deployment/incident-response/incident_handler.sh service_outage "Emergency maintenance"
   ```

2. **Preserve evidence**
   ```bash
   # Create incident directory
   INCIDENT_ID="INC-$(date +%Y%m%d%H%M%S)"
   mkdir -p /opt/tipqa/backups/incidents/$INCIDENT_ID
   
   # Copy relevant logs
   cp /var/log/tipqa/deployment/*.log /opt/tipqa/backups/incidents/$INCIDENT_ID/
   ```

### Step 3: Investigation (15-30 minutes)
1. **Analyze logs and metrics**
   ```bash
   # Check deployment logs
   tail -100 /var/log/tipqa/deployment/deployment-*.log
   
   # Check application logs
   journalctl -u tipqa-blue -n 100
   journalctl -u tipqa-green -n 100
   
   # Check system metrics
   top
   free -m
   df -h
   ```

2. **Run diagnostics**
   ```bash
   # Comprehensive health check
   ./deployment/validation/health_check.sh comprehensive
   
   # Database connectivity
   ./deployment/validation/db_connectivity_check.sh
   
   # Environment validation
   ./deployment/validation/environment_validation.sh blue
   ./deployment/validation/environment_validation.sh green
   ```

### Step 4: Resolution
Follow the specific incident procedures below based on incident type.

### Step 5: Recovery Verification
1. **Test system functionality**
   ```bash
   # Post-deployment validation
   ./deployment/validation/post_deployment_validation.sh current
   
   # Load test (if appropriate)
   # curl -w "@curl-format.txt" -s "http://localhost/health"
   ```

2. **Monitor for stability**
   - Watch metrics for 15-30 minutes
   - Verify no new alerts
   - Confirm user access restored

### Step 6: Post-Incident
1. **Document the incident**
2. **Update runbook if needed**
3. **Schedule post-mortem**
4. **Implement preventive measures**

## Specific Incident Procedures

### Deployment Failure
**Symptoms**: Deployment stuck, errors during deployment, application not starting

**Response**:
1. **Stop deployment**
   ```bash
   # Kill deployment processes
   pkill -f "deploy.sh\|rolling_deploy.sh"
   
   # Check if rollback is needed
   ./deployment/rollback/rollback_safety_check.sh [previous_version]
   ```

2. **Assess damage**
   ```bash
   # Check both environments
   ./deployment/validation/environment_validation.sh blue
   ./deployment/validation/environment_validation.sh green
   
   # Check which environment is active
   grep -E ":(8080|8081)" /etc/nginx/sites-enabled/tipqa
   ```

3. **Recover**
   ```bash
   # Option 1: Rollback if current deployment is broken
   ./deployment/rollback/execute_rollback.sh "Deployment failure incident"
   
   # Option 2: Fix current deployment if issue is minor
   # (Fix configuration, restart services, etc.)
   
   # Option 3: Switch to standby environment if available
   ./deployment/blue-green/deploy.sh [current_version]
   ```

### Service Outage
**Symptoms**: HTTP 502/503 errors, services not responding, health check failures

**Response**:
1. **Check load balancer**
   ```bash
   systemctl status nginx
   nginx -t
   curl -I http://localhost
   ```

2. **Check application services**
   ```bash
   systemctl status tipqa-blue
   systemctl status tipqa-green
   
   # Check ports
   netstat -tuln | grep -E ":(8080|8081)"
   
   # Check logs
   journalctl -u tipqa-blue -n 50
   journalctl -u tipqa-green -n 50
   ```

3. **Restart services if needed**
   ```bash
   # Determine which environment should be active
   cat /opt/tipqa/VERSION
   
   # Restart the appropriate environment
   systemctl restart tipqa-blue  # or tipqa-green
   
   # Wait for service to be ready
   sleep 30
   curl http://localhost:8080/health  # or 8081
   
   # Update load balancer if needed
   systemctl reload nginx
   ```

### Database Failure
**Symptoms**: Database connection errors, query timeouts, data inconsistencies

**Response**:
1. **Check database connectivity**
   ```bash
   ./deployment/validation/db_connectivity_check.sh
   
   # Test direct connection
   # For Oracle:
   sqlplus username/password@host:port/database
   
   # For SQL Server:
   sqlcmd -S host,port -d database -U username -P password
   ```

2. **Check database service**
   ```bash
   # Check if database service is running
   systemctl status oracle  # or mssql-server
   
   # Check database logs
   tail -100 /path/to/database/logs/alert.log
   ```

3. **Enable maintenance mode**
   ```bash
   # Put application in maintenance mode
   ./deployment/incident-response/incident_handler.sh database_failure "Database connectivity lost"
   ```

4. **Contact DBA**
   - Database issues often require specialist intervention
   - Provide incident ID and initial assessment

### Redis Failure
**Symptoms**: Distributed lock errors, Redis connection timeouts, lock conflicts

**Response**:
1. **Check Redis connectivity**
   ```bash
   redis-cli -h redis-host -p 6379 ping
   
   # Check Redis info
   redis-cli -h redis-host -p 6379 info server
   redis-cli -h redis-host -p 6379 info memory
   ```

2. **Check Redis service**
   ```bash
   systemctl status redis
   
   # Check Redis logs
   tail -100 /var/log/redis/redis-server.log
   ```

3. **Restart Redis if needed**
   ```bash
   systemctl restart redis
   
   # Verify connectivity
   redis-cli -h redis-host -p 6379 ping
   ```

4. **Check for stuck locks**
   ```bash
   # List all lock keys
   redis-cli -h redis-host -p 6379 keys "*lock*"
   
   # Clean up expired locks if necessary
   ./deployment/monitoring/lock_monitor.sh cleanup
   ```

### High Load
**Symptoms**: Slow response times, high CPU/memory usage, load average spikes

**Response**:
1. **Check system resources**
   ```bash
   top -bn1
   free -m
   df -h
   iostat -x 1 5
   ```

2. **Identify resource hogs**
   ```bash
   # Top CPU processes
   ps aux --sort=-%cpu | head -10
   
   # Top memory processes  
   ps aux --sort=-%mem | head -10
   
   # Check for zombie processes
   ps aux | grep -E " Z | <defunct>"
   ```

3. **Scale down if possible**
   ```bash
   # Check if both environments are running unnecessarily
   systemctl status tipqa-blue
   systemctl status tipqa-green
   
   # Stop standby environment if both are running
   systemctl stop tipqa-green  # or tipqa-blue
   ```

4. **Implement emergency measures**
   ```bash
   # Enable rate limiting (nginx)
   # Add to nginx config:
   # limit_req_zone $binary_remote_addr zone=emergency:10m rate=10r/s;
   # limit_req zone=emergency burst=20 nodelay;
   
   systemctl reload nginx
   ```

### Security Breach
**Symptoms**: Unauthorized access, suspicious activities, security alerts

**Response**:
1. **Immediate containment**
   ```bash
   # Enable maintenance mode immediately
   ./deployment/incident-response/incident_handler.sh security_breach "Potential security incident"
   ```

2. **Preserve evidence**
   ```bash
   INCIDENT_ID="SEC-$(date +%Y%m%d%H%M%S)"
   mkdir -p /opt/tipqa/backups/security_evidence/$INCIDENT_ID
   
   # Copy access logs
   cp /var/log/nginx/access.log* /opt/tipqa/backups/security_evidence/$INCIDENT_ID/
   cp /var/log/nginx/error.log* /opt/tipqa/backups/security_evidence/$INCIDENT_ID/
   
   # Copy application logs
   cp /var/log/tipqa/*.log /opt/tipqa/backups/security_evidence/$INCIDENT_ID/
   ```

3. **Block suspicious IPs**
   ```bash
   # Add to nginx config or use iptables
   # iptables -A INPUT -s suspicious.ip.address -j DROP
   ```

4. **Contact security team immediately**
   - Provide incident ID and initial assessment
   - Do not attempt to investigate further without security team guidance

### Data Corruption
**Symptoms**: Data inconsistencies, checksum failures, database integrity errors

**Response**:
1. **Stop all write operations**
   ```bash
   # Put system in read-only mode
   ./deployment/incident-response/incident_handler.sh data_corruption "Data integrity issue detected"
   ```

2. **Create emergency backup**
   ```bash
   # Create immediate backup before any changes
   ./deployment/validation/db_migration_check.sh backup "emergency_$(date +%Y%m%d_%H%M%S)"
   ```

3. **Assess corruption extent**
   ```bash
   # Run database consistency checks
   # For Oracle:
   # sqlplus / as sysdba
   # startup mount;
   # alter database open;
   # exec dbms_hm.run_check('DB_STRUCTURE');
   
   # For SQL Server:
   # sqlcmd -E -Q "DBCC CHECKDB('database_name')"
   ```

4. **Contact DBA immediately**
   - Data corruption requires immediate expert intervention
   - Do not attempt to fix corruption without DBA guidance

## Communication Templates

### Initial Incident Notification
```
INCIDENT ALERT - [SEVERITY]
Incident ID: INC-YYYYMMDDHHMMSS
Type: [Incident Type]
Impact: [Description of impact]
Status: INVESTIGATING
ETA for update: [Time]
```

### Status Update
```
INCIDENT UPDATE - [SEVERITY]
Incident ID: INC-YYYYMMDDHHMMSS
Status: [INVESTIGATING/IN PROGRESS/RESOLVED]
Actions taken: [Brief description]
Next steps: [What's happening next]
ETA for next update: [Time]
```

### Resolution Notification
```
INCIDENT RESOLVED
Incident ID: INC-YYYYMMDDHHMMSS
Resolution time: [Duration]
Root cause: [Brief description]
Actions taken: [Summary of resolution steps]
Post-mortem: [Date/time if scheduled]
```

## Useful Commands Reference

### System Status
```bash
# Service status
systemctl status tipqa-blue tipqa-green nginx redis

# System resources
top -bn1 | head -20
free -m
df -h
uptime

# Network connections
netstat -tuln | grep -E ":(80|8080|8081|6379|1521|1433)"

# Process list
ps aux | grep -E "(tipqa|nginx|redis)"
```

### Log Analysis
```bash
# Application logs
tail -f /var/log/tipqa/deployment/deployment-*.log
journalctl -u tipqa-blue -f
journalctl -u tipqa-green -f

# System logs
journalctl -n 100 --since "10 minutes ago"
dmesg | tail -50

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Database Operations
```bash
# Oracle
sqlplus username/password@host:port/database
# SQL: SELECT 1 FROM DUAL;

# SQL Server
sqlcmd -S host,port -d database -U username -P password
# SQL: SELECT 1;

# Connection test
./deployment/validation/db_connectivity_check.sh
```

### Redis Operations
```bash
# Basic connectivity
redis-cli -h host -p 6379 ping

# Info
redis-cli -h host -p 6379 info server
redis-cli -h host -p 6379 info memory

# List keys
redis-cli -h host -p 6379 keys "*"
redis-cli -h host -p 6379 keys "*lock*"
```

## Escalation Procedures

### When to Escalate
- Critical incidents (P0) - Escalate immediately
- High severity incidents (P1) not resolved in 30 minutes
- Any security-related incidents
- Data corruption incidents
- Issues requiring database administrator
- Infrastructure failures outside application scope

### Escalation Contacts
1. **Level 1**: On-call Engineer
2. **Level 2**: Senior Engineer / Team Lead  
3. **Level 3**: Engineering Manager
4. **Specialist**: DBA, Security Team, Infrastructure Team

### Escalation Information to Provide
- Incident ID
- Incident type and severity
- Timeline of events
- Actions taken so far
- Current system status
- Estimated impact

## Post-Incident Procedures

### Immediate Actions (Within 1 hour)
1. Document incident in tracking system
2. Update monitoring/alerting if gaps identified
3. Create follow-up tasks for any temporary fixes

### Short-term Actions (Within 24 hours)
1. Schedule post-mortem meeting
2. Update runbook if procedures changed
3. Notify stakeholders of resolution

### Long-term Actions (Within 1 week)
1. Conduct post-mortem meeting
2. Identify and implement preventive measures
3. Update documentation and procedures
4. Review and update monitoring

## Prevention and Monitoring

### Key Metrics to Monitor
- Application response time
- Error rates
- Database connection health
- Redis connectivity
- System resource usage
- Deployment success rate

### Automated Checks
- Health checks every 30 seconds
- Database connectivity every minute
- Redis connectivity every minute
- System resource monitoring every 30 seconds
- Log analysis for error patterns

### Preventive Measures
- Regular deployment testing
- Database maintenance windows
- System resource monitoring
- Security scanning
- Backup verification
- Disaster recovery testing

---

**Last Updated**: [Date]
**Document Owner**: Agent 12 - Production Deployment Orchestration Agent
**Review Schedule**: Monthly