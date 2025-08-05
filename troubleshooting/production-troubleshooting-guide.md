# Production Troubleshooting Guide - Inspector Remarks Implementation

## 🚨 Emergency Response Procedures

### Critical Issues (P1) - Immediate Response Required

#### Issue: Complete Certificate Generation Failure
**Symptoms**: All certificate generation requests failing, users cannot generate any certificates

**Immediate Actions (within 5 minutes):**
1. **Check System Status**
   ```bash
   # Check application servers
   systemctl status tipqa-web tipqa-services
   
   # Check database connectivity
   sqlplus -L username/password@database <<< "SELECT 'DB_OK' FROM DUAL;"
   
   # Check load balancer
   curl -I http://localhost/health
   ```

2. **Quick Diagnosis**
   ```bash
   # Check recent error logs
   tail -100 /var/log/tipqa/application.log | grep -i "error\|exception\|fail"
   
   # Check database locks
   sqlplus username/password@database <<< "
   SELECT object_name, oracle_username, os_user_name, process 
   FROM v\$locked_object lo, dba_objects do, v\$session s 
   WHERE lo.object_id = do.object_id AND lo.session_id = s.sid;"
   ```

3. **Emergency Rollback Decision**
   ```bash
   # If deployed within last 4 hours and issues started after deployment
   ./deployment/scripts/emergency-rollback.sh "Certificate generation completely failing"
   ```

**Escalation**: If not resolved in 15 minutes, escalate to senior DBA and architecture team.

---

#### Issue: Inspector Remarks Not Displaying
**Symptoms**: Certificates generate but inspector remarks section is missing or empty

**Immediate Actions:**
1. **Verify Data Availability**
   ```sql
   -- Check if test data exists
   SELECT cr.CAL_RECORD_MTSN, mt.MEMO_TEXT
   FROM GT_CAL_RECORD cr
   LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
   WHERE cr.CAL_RECORD_MTSN = 52;
   ```

2. **Check Template Deployment**
   ```bash
   # Verify template file exists and is correct version
   ls -la /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   grep -i "inspector.*remarks" /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   ```

3. **Application Code Validation**
   ```bash
   # Check if new code is deployed
   grep -r "inspectorRemarks" /opt/tipqa/webapps/tipqa-web/WEB-INF/classes/
   ```

---

## 🔍 Diagnostic Procedures

### Database Issues

#### Problem: GT_MEMO_TEXT Query Performance Issues
**Symptoms**: Slow certificate generation, database timeouts

**Diagnostic Steps:**
1. **Check Query Performance**
   ```sql
   -- Enable trace for GT_MEMO_TEXT queries
   ALTER SESSION SET SQL_TRACE = TRUE;
   
   -- Run problematic query
   SELECT cr.CAL_RECORD_MTSN, mt.MEMO_TEXT
   FROM GT_CAL_RECORD cr
   LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
   WHERE cr.GTSN IS NOT NULL
   AND ROWNUM <= 100;
   
   -- Check execution plan
   EXPLAIN PLAN FOR
   SELECT cr.CAL_RECORD_MTSN, mt.MEMO_TEXT
   FROM GT_CAL_RECORD cr
   LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
   WHERE cr.GTSN IS NOT NULL;
   
   SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
   ```

2. **Index Analysis**
   ```sql
   -- Check if indexes exist on join columns
   SELECT index_name, table_name, column_name, column_position
   FROM user_ind_columns
   WHERE table_name IN ('GT_MEMO_TEXT', 'GT_CAL_RECORD')
   AND column_name IN ('MTSN', 'CAL_RECORD_MTSN')
   ORDER BY table_name, index_name, column_position;
   
   -- Check index usage
   SELECT name, value 
   FROM v$sysstat 
   WHERE name LIKE '%index%';
   ```

3. **Table Statistics**
   ```sql
   -- Check table statistics
   SELECT table_name, num_rows, blocks, avg_row_len, last_analyzed
   FROM user_tables
   WHERE table_name IN ('GT_MEMO_TEXT', 'GT_CAL_RECORD');
   
   -- Update statistics if needed
   EXEC DBMS_STATS.GATHER_TABLE_STATS('SCHEMA', 'GT_MEMO_TEXT');
   EXEC DBMS_STATS.GATHER_TABLE_STATS('SCHEMA', 'GT_CAL_RECORD');
   ```

**Resolution Actions:**
- Create missing indexes: `CREATE INDEX IDX_GT_MEMO_TEXT_MTSN ON GT_MEMO_TEXT(MTSN);`
- Update table statistics: `EXEC DBMS_STATS.GATHER_SCHEMA_STATS('SCHEMA');`
- Consider partitioning for large tables

---

#### Problem: Database Connection Pool Exhaustion
**Symptoms**: Connection timeout errors, intermittent failures

**Diagnostic Steps:**
1. **Check Connection Pool Status**
   ```bash
   # Check application server connection pool
   curl -s http://localhost:8080/tipqa/admin/datasource | jq '.connectionPool'
   
   # Check database sessions
   sqlplus username/password@database <<< "
   SELECT status, count(*) 
   FROM v\$session 
   GROUP BY status;"
   ```

2. **Monitor Connection Usage**
   ```sql
   -- Check current sessions by application
   SELECT program, machine, count(*)
   FROM v$session
   WHERE program LIKE '%tipqa%'
   GROUP BY program, machine;
   
   -- Check long-running sessions
   SELECT sid, serial#, username, program, status, 
          ROUND((sysdate - logon_time) * 24 * 60, 2) as minutes_connected
   FROM v$session
   WHERE program LIKE '%tipqa%'
   AND (sysdate - logon_time) * 24 * 60 > 30
   ORDER BY minutes_connected DESC;
   ```

**Resolution Actions:**
- Increase connection pool size temporarily
- Kill long-running idle sessions
- Restart application servers to reset connection pools
- Review connection pool configuration

---

### Application Issues

#### Problem: JasperReports Memory Leaks
**Symptoms**: Increasing memory usage, OutOfMemoryError, slow performance

**Diagnostic Steps:**
1. **Memory Analysis**
   ```bash
   # Check JVM memory usage
   jstat -gc $(pgrep -f tipqa.*tomcat) 1s 5
   
   # Generate heap dump
   jcmd $(pgrep -f tipqa.*tomcat) GC.run_finalization
   jcmd $(pgrep -f tipqa.*tomcat) VM.gc
   
   # Check memory by process
   ps aux | grep tipqa | awk '{print $2, $4, $6, $11}' | sort -k3 -nr
   ```

2. **JasperReports Specific Checks**
   ```bash
   # Check JasperReports temp directory
   ls -la /tmp/jasper* 2>/dev/null | wc -l
   du -sh /tmp/jasper* 2>/dev/null
   
   # Check for memory leaks in logs
   grep -i "outofmemory\|heap\|gc" /var/log/tipqa/application.log | tail -20
   ```

3. **Template Analysis**
   ```bash
   # Check if template is properly structured
   xmllint --noout /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   
   # Look for potential memory issues in template
   grep -i "subreport\|image\|chart" /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   ```

**Resolution Actions:**
- Restart application servers
- Clean JasperReports temp directories
- Increase JVM heap size: `-Xmx2G -Xms1G`
- Review and optimize template structure

---

#### Problem: HTML Rendering Issues in Inspector Remarks
**Symptoms**: Malformed certificates, encoding issues, template errors

**Diagnostic Steps:**
1. **Data Quality Check**
   ```sql
   -- Check for problematic HTML content
   SELECT cr.CAL_RECORD_MTSN, 
          LENGTH(mt.MEMO_TEXT) as text_length,
          CASE 
            WHEN REGEXP_LIKE(mt.MEMO_TEXT, '<[^>]+>') THEN 'HTML_FOUND'
            ELSE 'PLAIN_TEXT'
          END as content_type,
          SUBSTR(mt.MEMO_TEXT, 1, 100) as sample_text
   FROM GT_CAL_RECORD cr
   JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
   WHERE mt.MEMO_TEXT IS NOT NULL
   AND ROWNUM <= 10;
   
   -- Check for encoding issues
   SELECT DUMP(SUBSTR(mt.MEMO_TEXT, 1, 20)) as hex_dump
   FROM GT_MEMO_TEXT mt
   WHERE mt.MEMO_TEXT IS NOT NULL
   AND ROWNUM = 1;
   ```

2. **Template Validation**
   ```bash
   # Validate JRXML syntax
   xmlstarlet val /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   
   # Check HTML markup handling
   grep -A5 -B5 "markup.*html" /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
   ```

**Resolution Actions:**
- Clean HTML content in database
- Update template to handle HTML entities properly
- Implement content sanitization

---

## 🛠️ Quick Fix Scripts

### Database Performance Optimization Script
```bash
#!/bin/bash
# File: troubleshooting/scripts/optimize-database.sh

echo "Optimizing database performance for inspector remarks..."

# Gather table statistics
sqlplus -s username/password@database <<EOF
EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'GT_MEMO_TEXT', cascade => TRUE);
EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'GT_CAL_RECORD', cascade => TRUE);
EOF

# Check and create missing indexes
sqlplus -s username/password@database <<EOF
DECLARE
  index_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO index_count
  FROM user_indexes
  WHERE index_name = 'IDX_GT_MEMO_TEXT_MTSN';
  
  IF index_count = 0 THEN
    EXECUTE IMMEDIATE 'CREATE INDEX IDX_GT_MEMO_TEXT_MTSN ON GT_MEMO_TEXT(MTSN)';
    DBMS_OUTPUT.PUT_LINE('Created index IDX_GT_MEMO_TEXT_MTSN');
  END IF;
END;
/
EOF

echo "Database optimization completed."
```

### Memory Cleanup Script
```bash
#!/bin/bash
# File: troubleshooting/scripts/cleanup-memory.sh

echo "Cleaning up application memory..."

# Clean JasperReports temp files
find /tmp -name "jasper*" -type f -mtime +1 -delete 2>/dev/null || true
find /tmp -name "*jrxml*" -type f -mtime +1 -delete 2>/dev/null || true

# Force garbage collection
for pid in $(pgrep -f "tipqa.*tomcat"); do
    jcmd $pid GC.run
    echo "Triggered GC for PID $pid"
done

# Clear application caches
curl -X POST http://localhost:8080/tipqa/admin/cache/clear 2>/dev/null || true

echo "Memory cleanup completed."
```

### Emergency Rollback Script
```bash
#!/bin/bash
# File: troubleshooting/scripts/emergency-rollback.sh

set -euo pipefail

REASON="${1:-Emergency rollback}"
LOG_FILE="/var/log/tipqa/emergency-rollback.log"

log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

log "EMERGENCY ROLLBACK INITIATED: $REASON"

# Step 1: Route traffic to stable version
log "Routing traffic to stable version..."
./deployment/scripts/configure-canary.sh --rollback

# Step 2: Stop canary servers
log "Stopping canary servers..."
systemctl stop tipqa-canary-1 tipqa-canary-2 || true

# Step 3: Restore backup files
log "Restoring backup files..."
if [[ -f /opt/tipqa/backup/tipqa-web.war.backup ]]; then
    cp /opt/tipqa/backup/tipqa-web.war.backup /opt/tipqa/webapps/tipqa-web.war
fi

if [[ -f /opt/tipqa/backup/gtCertificationLetter.jrxml.backup ]]; then
    cp /opt/tipqa/backup/gtCertificationLetter.jrxml.backup \
       /opt/tipqa/reports/gtCertificationLetter/gtCertificationLetter.jrxml
fi

# Step 4: Restart stable servers
log "Restarting stable servers..."
systemctl restart tipqa-stable-1 tipqa-stable-2

# Step 5: Verify rollback
log "Verifying rollback..."
sleep 30
if curl -f http://localhost/health > /dev/null 2>&1; then
    log "Rollback verification successful"
else
    log "WARNING: Rollback verification failed"
fi

log "EMERGENCY ROLLBACK COMPLETED"
```

---

## 📋 Common Issues and Solutions

### Issue: "Inspector remarks section not appearing in certificate"

**Possible Causes:**
1. No inspector remarks data for the specific calibration record
2. Template parameter not being passed correctly
3. Template conditional logic issue
4. Database join failure

**Investigation Steps:**
```sql
-- Check if data exists
SELECT mt.MEMO_TEXT 
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
WHERE cr.CAL_RECORD_MTSN = [SPECIFIC_MTSN];
```

**Solution:**
1. Verify data exists in GT_MEMO_TEXT
2. Check application logs for parameter passing issues
3. Validate template conditional logic
4. Test database join manually

---

### Issue: "Certificate generation is very slow after deployment"

**Possible Causes:**
1. Missing database indexes
2. Inefficient join query
3. Large MEMO_TEXT content causing memory issues
4. Database connection pool issues

**Investigation Steps:**
```sql
-- Check query execution plan
EXPLAIN PLAN FOR [PROBLEMATIC_QUERY];
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);

-- Check table statistics
SELECT num_rows, avg_row_len FROM user_tables WHERE table_name = 'GT_MEMO_TEXT';
```

**Solution:**
1. Create appropriate indexes
2. Optimize query structure
3. Implement MEMO_TEXT content size limits
4. Tune connection pool settings

---

### Issue: "HTML content in inspector remarks not displaying correctly"

**Possible Causes:**
1. HTML entities not properly encoded
2. JasperReports HTML markup not enabled
3. Character encoding issues
4. Invalid HTML structure in database

**Investigation Steps:**
```sql
-- Check HTML content structure
SELECT SUBSTR(MEMO_TEXT, 1, 200) 
FROM GT_MEMO_TEXT 
WHERE REGEXP_LIKE(MEMO_TEXT, '<[^>]+>');
```

**Solution:**
1. Enable HTML markup in JasperReports template
2. Implement HTML sanitization
3. Check database character encoding
4. Clean invalid HTML content

---

## 🔧 Monitoring and Maintenance

### Daily Health Checks
```bash
#!/bin/bash
# File: troubleshooting/scripts/daily-health-check.sh

echo "=== Daily Health Check for Inspector Remarks Implementation ==="

# Check application health
echo "1. Application Health:"
curl -s http://localhost/health || echo "FAILED"

# Check database connectivity
echo "2. Database Connectivity:"
sqlplus -L username/password@database <<< "SELECT 'OK' FROM DUAL;" || echo "FAILED"

# Check recent errors
echo "3. Recent Errors (last 24 hours):"
ERROR_COUNT=$(grep -c "ERROR\|FATAL" /var/log/tipqa/application.log | tail -1440 2>/dev/null || echo "0")
echo "Error count: $ERROR_COUNT"

# Check certificate generation performance
echo "4. Certificate Generation Performance:"
CERT_COUNT=$(grep -c "certificate.*generated" /var/log/tipqa/application.log | tail -1440 2>/dev/null || echo "0")
echo "Certificates generated: $CERT_COUNT"

# Check inspector remarks usage
echo "5. Inspector Remarks Usage:"
REMARKS_COUNT=$(grep -c "inspector.*remarks" /var/log/tipqa/application.log | tail -1440 2>/dev/null || echo "0")
echo "Inspector remarks processed: $REMARKS_COUNT"

echo "=== Health Check Complete ==="
```

### Weekly Maintenance Tasks
1. **Database Statistics Update**
   ```sql
   EXEC DBMS_STATS.GATHER_SCHEMA_STATS(USER, cascade => TRUE);
   ```

2. **Log Rotation and Cleanup**
   ```bash
   logrotate /etc/logrotate.d/tipqa
   find /var/log/tipqa -name "*.log.*" -mtime +30 -delete
   ```

3. **Performance Metrics Review**
   ```bash
   ./monitoring/health-check-script.sh > /tmp/weekly-health-report.txt
   ```

---

## 📞 Escalation Procedures

### Level 1 Support (Operations Team)
- **Scope**: Basic health checks, log analysis, simple configuration changes
- **Tools**: Health check scripts, basic SQL queries, log analysis
- **Escalation Trigger**: Issues not resolved within 30 minutes

### Level 2 Support (Development Team)
- **Scope**: Application code issues, template problems, complex debugging
- **Tools**: Application debugging, code analysis, advanced troubleshooting
- **Escalation Trigger**: Code changes required or architectural issues identified

### Level 3 Support (Architecture/DBA Team)
- **Scope**: Database performance issues, architectural changes, system design problems
- **Tools**: Database tuning, system architecture analysis, performance optimization
- **Escalation Trigger**: System-wide impact or architectural changes needed

### Emergency Contacts
- **Primary On-Call**: [Phone/Email]
- **Database Team Lead**: [Phone/Email]
- **Development Team Lead**: [Phone/Email]
- **Architecture Team**: [Phone/Email]
- **Business Stakeholder**: [Phone/Email]

---

## 📚 Reference Documentation

### Key Log Locations
- Application Logs: `/var/log/tipqa/application.log`
- Database Logs: `/var/log/tipqa/database.log`
- JasperReports Logs: `/var/log/tipqa/jasper-reports.log`
- Web Server Logs: `/var/log/nginx/tipqa*.log`

### Important Configuration Files
- Application Config: `/opt/tipqa/conf/application.properties`
- Database Config: `/opt/tipqa/conf/database.properties`
- JasperReports Templates: `/opt/tipqa/reports/gtCertificationLetter/`
- Load Balancer Config: `/etc/nginx/conf.d/tipqa-canary.conf`

### Useful Commands
```bash
# Check application status
systemctl status tipqa-web tipqa-services

# Check database connections
netstat -an | grep :1521

# Monitor memory usage
watch -n 5 'ps aux | grep tipqa | awk "{sum+=\$6} END {print sum/1024 \" MB\"}"'

# Check certificate generation performance
tail -f /var/log/tipqa/application.log | grep "certificate.*generated"
```

This troubleshooting guide should be regularly updated based on production experience and new issues discovered.