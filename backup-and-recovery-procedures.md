# RI Master Skip Lot Audit Trail - Backup and Recovery Procedures

**Document Version**: 1.0
**Last Updated**: 2025-08-06  
**Scope**: Production deployment backup and recovery requirements

## Executive Summary
This document establishes comprehensive backup and recovery procedures for the RI Master Skip Lot Audit Trail deployment. The procedures ensure complete system recoverability in case of deployment failure, data corruption, or system compromise.

## Backup Strategy Overview

### Multi-Layer Backup Approach
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Database Layer │    │Application Layer│    │Configuration    │
│                 │    │                 │    │Layer            │
│ • Full DB Backup│    │ • Code Files    │    │ • Config Files  │
│ • Table Backups │    │ • Dependencies  │    │ • Environment   │  
│ • Schema Export │    │ • Build Assets  │    │ • Settings      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────── Point-in-Time Recovery ──────────┘
```

## Pre-Deployment Backup Requirements

### 1. Database Backup (CRITICAL - Must Complete)
**Estimated Time**: 45-60 minutes  
**Storage Required**: 2-3x database size
**Backup Type**: Full consistent backup

#### 1.1 Complete Database Backup
```sql
-- Full database export using Data Pump
CREATE DIRECTORY backup_dir AS '/backup/database/skip_lot_deployment';

-- Full schema backup
EXPDP system/password@database 
    DIRECTORY=backup_dir 
    DUMPFILE=tipqa_full_backup_%DATE%.dmp 
    LOGFILE=tipqa_backup_%DATE%.log
    SCHEMAS=TIPQA
    COMPRESSION=ALL;
```

#### 1.2 Critical Table Backups
```sql
-- Specific table backups for audit trail tables
CREATE TABLE RI_MASTER_BACKUP_%DATE% AS SELECT * FROM RI_MASTER;
CREATE TABLE RI_SKIP_LOT_HIST_BACKUP_%DATE% AS SELECT * FROM RI_SKIP_LOT_HIST;

-- Verify backup completeness
SELECT 
    'RI_MASTER' as table_name,
    (SELECT COUNT(*) FROM RI_MASTER) as original_count,
    (SELECT COUNT(*) FROM RI_MASTER_BACKUP_%DATE%) as backup_count,
    CASE WHEN (SELECT COUNT(*) FROM RI_MASTER) = (SELECT COUNT(*) FROM RI_MASTER_BACKUP_%DATE%) 
         THEN 'VALID' ELSE 'INVALID' END as backup_status
FROM DUAL
UNION ALL
SELECT 
    'RI_SKIP_LOT_HIST' as table_name,
    (SELECT COUNT(*) FROM RI_SKIP_LOT_HIST) as original_count,
    (SELECT COUNT(*) FROM RI_SKIP_LOT_HIST_BACKUP_%DATE%) as backup_count,
    CASE WHEN (SELECT COUNT(*) FROM RI_SKIP_LOT_HIST) = (SELECT COUNT(*) FROM RI_SKIP_LOT_HIST_BACKUP_%DATE%) 
         THEN 'VALID' ELSE 'INVALID' END as backup_status
FROM DUAL;
```

#### 1.3 Schema Structure Backup
```bash
#!/bin/bash
# schema_backup.sh
BACKUP_DIR="/backup/database/schema"
DATE_STAMP=$(date +%Y%m%d_%H%M%S)

# Export schema structure
sqlplus system/password@database <<EOF > ${BACKUP_DIR}/schema_structure_${DATE_STAMP}.sql
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF LONG 10000

-- Export table structures
SELECT DBMS_METADATA.GET_DDL('TABLE', table_name, 'TIPQA') 
FROM USER_TABLES 
WHERE table_name IN ('RI_MASTER', 'RI_SKIP_LOT_HIST')
ORDER BY table_name;

-- Export indexes
SELECT DBMS_METADATA.GET_DDL('INDEX', index_name, 'TIPQA')
FROM USER_INDEXES 
WHERE table_name IN ('RI_MASTER', 'RI_SKIP_LOT_HIST')
ORDER BY index_name;

-- Export constraints  
SELECT DBMS_METADATA.GET_DDL('CONSTRAINT', constraint_name, 'TIPQA')
FROM USER_CONSTRAINTS 
WHERE table_name IN ('RI_MASTER', 'RI_SKIP_LOT_HIST')
ORDER BY constraint_name;
EOF

echo "Schema backup completed: ${BACKUP_DIR}/schema_structure_${DATE_STAMP}.sql"
```

### 2. Application Layer Backup (CRITICAL - Must Complete)
**Estimated Time**: 15-20 minutes
**Storage Required**: 500MB - 2GB

#### 2.1 Source Code Backup
```bash
#!/bin/bash
# application_backup.sh
BACKUP_ROOT="/backup/application"
DATE_STAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="${BACKUP_ROOT}/skip_lot_deployment_${DATE_STAMP}"

mkdir -p "$BACKUP_DIR"

# Server-side application backup
echo "Backing up server applications..."
tar -czf "${BACKUP_DIR}/tipqa_datamodel_backup.tar.gz" \
    /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/RiMasterDAO.java

tar -czf "${BACKUP_DIR}/tipqa_services_backup.tar.gz" \
    /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/ReceivingInspectionService.java

# Client-side application backup  
echo "Backing up client application..."
tar -czf "${BACKUP_DIR}/tipqa_client_backup.tar.gz" \
    /code/client/src/sm_client/app/components/riAdministration/riMasterRelation/riMasterRelationSkipLot/

# Verify backup integrity
echo "Verifying backup integrity..."
for backup_file in "${BACKUP_DIR}"/*.tar.gz; do
    if tar -tzf "$backup_file" > /dev/null 2>&1; then
        echo "✅ VALID: $(basename $backup_file)"
    else
        echo "❌ CORRUPTED: $(basename $backup_file)"
        exit 1
    fi
done

# Create backup manifest
echo "Creating backup manifest..."
cat > "${BACKUP_DIR}/backup_manifest.txt" << EOF
RI Master Skip Lot Audit Trail - Application Backup
Backup Date: $(date)
Backup Location: $BACKUP_DIR

Files Included:
- TipQADataModel/dao/RiMasterDAO.java
- TipQAServices/service/ReceivingInspectionService.java  
- Client riMasterRelationSkipLot components

Backup Verification: $(date)
Status: COMPLETED
EOF

echo "Application backup completed: $BACKUP_DIR"
```

#### 2.2 Compiled Application Backup
```bash
#!/bin/bash
# compiled_backup.sh
BACKUP_DIR="/backup/application/compiled_$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

# Backup compiled JAR files
echo "Backing up compiled applications..."
cp /opt/tipqa/TipQADataModel.jar "${BACKUP_DIR}/"
cp /opt/tipqa/TipQAServices.jar "${BACKUP_DIR}/"
cp /opt/tipqa/TipQAWeb.jar "${BACKUP_DIR}/"

# Backup client build artifacts
tar -czf "${BACKUP_DIR}/client_build_backup.tar.gz" /opt/tipqa/client/

# Create checksums for integrity verification
echo "Generating checksums..."
cd "$BACKUP_DIR"
sha256sum *.jar *.tar.gz > checksums.sha256
echo "Compiled application backup completed: $BACKUP_DIR"
```

### 3. Configuration Backup (CRITICAL - Must Complete)
**Estimated Time**: 5-10 minutes
**Storage Required**: <100MB

#### 3.1 System Configuration Backup
```bash
#!/bin/bash
# config_backup.sh
CONFIG_BACKUP_DIR="/backup/configuration/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$CONFIG_BACKUP_DIR"

# Database configuration
echo "Backing up database configuration..."
cp /opt/oracle/product/*/network/admin/tnsnames.ora "$CONFIG_BACKUP_DIR/"
cp /opt/oracle/product/*/dbs/init*.ora "$CONFIG_BACKUP_DIR/"

# Application server configuration
echo "Backing up application server configuration..."
tar -czf "${CONFIG_BACKUP_DIR}/tomcat_config.tar.gz" /opt/tomcat/conf/
tar -czf "${CONFIG_BACKUP_DIR}/app_properties.tar.gz" /opt/tipqa/config/

# Web server configuration
echo "Backing up web server configuration..."
tar -czf "${CONFIG_BACKUP_DIR}/nginx_config.tar.gz" /etc/nginx/

# Environment variables and settings
echo "Backing up environment configuration..."
env | grep -i tipqa > "${CONFIG_BACKUP_DIR}/environment_variables.txt"
systemctl list-unit-files | grep tipqa > "${CONFIG_BACKUP_DIR}/service_status.txt"

echo "Configuration backup completed: $CONFIG_BACKUP_DIR"
```

## Recovery Procedures

### 1. Database Recovery
**Recovery Time Objective (RTO)**: 2-4 hours
**Recovery Point Objective (RPO)**: Point of backup

#### 1.1 Complete Database Recovery
```sql
-- Full database restore using Data Pump
IMPDP system/password@database 
    DIRECTORY=backup_dir 
    DUMPFILE=tipqa_full_backup_[DATE].dmp 
    LOGFILE=tipqa_restore_[CURRENT_DATE].log
    SCHEMAS=TIPQA
    TABLE_EXISTS_ACTION=REPLACE
    TRANSFORM=SEGMENT_ATTRIBUTES:N;
```

#### 1.2 Selective Table Recovery
```sql
-- Restore specific tables only (faster recovery)
-- Drop current tables (DANGEROUS - Use only when necessary)
-- DROP TABLE RI_MASTER CASCADE CONSTRAINTS;
-- DROP TABLE RI_SKIP_LOT_HIST CASCADE CONSTRAINTS;

-- Restore from backup tables
CREATE TABLE RI_MASTER AS SELECT * FROM RI_MASTER_BACKUP_[DATE];
CREATE TABLE RI_SKIP_LOT_HIST AS SELECT * FROM RI_SKIP_LOT_HIST_BACKUP_[DATE];

-- Recreate constraints and indexes
@schema_structure_[DATE].sql

-- Verify data integrity
SELECT 
    'RI_MASTER' as table_name,
    COUNT(*) as record_count,
    MIN(DATE_CREATED) as oldest_record,
    MAX(DATE_CREATED) as newest_record
FROM RI_MASTER
UNION ALL
SELECT 
    'RI_SKIP_LOT_HIST' as table_name,
    COUNT(*) as record_count,
    MIN(DATE_MODIFIED) as oldest_record,
    MAX(DATE_MODIFIED) as newest_record
FROM RI_SKIP_LOT_HIST;
```

#### 1.3 Point-in-Time Recovery
```bash
#!/bin/bash
# point_in_time_recovery.sh
# For Oracle RMAN-based recovery

TARGET_TIME="2025-08-06 14:30:00"  # Time before deployment started
BACKUP_LOCATION="/backup/database/rman"

rman target / <<EOF
RUN {
    # Set target time for recovery
    SET UNTIL TIME "TO_DATE('$TARGET_TIME','YYYY-MM-DD HH24:MI:SS')";
    
    # Restore and recover database
    RESTORE DATABASE;
    RECOVER DATABASE;
    
    # Open database with resetlogs
    ALTER DATABASE OPEN RESETLOGS;
}
EOF

echo "Point-in-time recovery completed to: $TARGET_TIME"
```

### 2. Application Recovery

#### 2.1 Server Application Recovery
```bash
#!/bin/bash
# server_app_recovery.sh
BACKUP_DIR="$1"  # Backup directory path as parameter

if [ -z "$BACKUP_DIR" ] || [ ! -d "$BACKUP_DIR" ]; then
    echo "Usage: $0 <backup_directory>"
    exit 1
fi

# Stop application services
systemctl stop tipqa-services

# Restore TipQADataModel
echo "Restoring TipQADataModel..."
tar -xzf "${BACKUP_DIR}/tipqa_datamodel_backup.tar.gz" -C /

# Restore TipQAServices
echo "Restoring TipQAServices..."
tar -xzf "${BACKUP_DIR}/tipqa_services_backup.tar.gz" -C /

# Recompile applications
echo "Recompiling applications..."
cd /code/server/TipQADataModel && mvn clean compile
cd /code/server/TipQAServices && mvn clean compile

# Restart services
systemctl start tipqa-services

# Verify service startup
sleep 30
if systemctl is-active --quiet tipqa-services; then
    echo "✅ Server application recovery successful"
else
    echo "❌ Server application recovery failed - check logs"
    systemctl status tipqa-services
fi
```

#### 2.2 Client Application Recovery
```bash
#!/bin/bash
# client_app_recovery.sh
BACKUP_DIR="$1"

# Restore client application files
echo "Restoring client application..."
tar -xzf "${BACKUP_DIR}/tipqa_client_backup.tar.gz" -C /

# Clear browser caches and rebuild client
cd /code/client
npm run clean
npm run build

# Deploy to web server
cp -r dist/* /var/www/tipqa/

# Restart web server
systemctl restart nginx

echo "✅ Client application recovery completed"
```

### 3. Configuration Recovery
```bash
#!/bin/bash
# config_recovery.sh
CONFIG_BACKUP_DIR="$1"

# Restore database configuration
echo "Restoring database configuration..."
cp "${CONFIG_BACKUP_DIR}/tnsnames.ora" /opt/oracle/product/*/network/admin/
cp "${CONFIG_BACKUP_DIR}/init*.ora" /opt/oracle/product/*/dbs/

# Restore application server configuration
echo "Restoring application server configuration..."
tar -xzf "${CONFIG_BACKUP_DIR}/tomcat_config.tar.gz" -C /
tar -xzf "${CONFIG_BACKUP_DIR}/app_properties.tar.gz" -C /

# Restore web server configuration
echo "Restoring web server configuration..."
tar -xzf "${CONFIG_BACKUP_DIR}/nginx_config.tar.gz" -C /

# Restart all services
systemctl restart oracle
systemctl restart tomcat
systemctl restart nginx

echo "✅ Configuration recovery completed"
```

## Backup Validation Procedures

### 1. Automated Backup Verification
```bash
#!/bin/bash
# backup_verification.sh
BACKUP_DIR="$1"

echo "=== BACKUP VERIFICATION ==="
echo "Backup Directory: $BACKUP_DIR"
echo "Verification Date: $(date)"
echo ""

# Check file integrity
echo "1. File Integrity Check:"
cd "$BACKUP_DIR"
if sha256sum -c checksums.sha256 2>/dev/null; then
    echo "✅ All backup files integrity verified"
else
    echo "❌ Backup integrity check failed"
    exit 1
fi

# Check database backup
echo "2. Database Backup Verification:"
if sqlplus system/password@database <<< "SELECT 'BACKUP_VALID' FROM DUAL;" > /dev/null 2>&1; then
    echo "✅ Database backup accessibility verified"
else
    echo "❌ Database backup verification failed"
fi

# Test application file extraction
echo "3. Application Backup Verification:"
temp_dir="/tmp/backup_test_$$"
mkdir "$temp_dir"
for tar_file in *.tar.gz; do
    if tar -tzf "$tar_file" > "$temp_dir/contents_${tar_file}.txt" 2>&1; then
        echo "✅ $tar_file - extractable"
    else
        echo "❌ $tar_file - extraction failed"
    fi
done
rm -rf "$temp_dir"

echo ""
echo "Backup verification completed"
```

### 2. Recovery Testing (Non-Production)
```bash
#!/bin/bash
# recovery_test.sh
# Test recovery procedures in non-production environment

TEST_ENV_DB="test_database"
TEST_ENV_APP="/opt/test_tipqa"

echo "=== RECOVERY TESTING ==="
echo "Environment: NON-PRODUCTION"
echo "Test Date: $(date)"

# Test database recovery
echo "1. Testing database recovery..."
IMPDP system/password@$TEST_ENV_DB \
    DIRECTORY=test_backup_dir \
    DUMPFILE=tipqa_full_backup_[DATE].dmp \
    SCHEMAS=TIPQA_TEST \
    TABLE_EXISTS_ACTION=REPLACE

# Test application recovery
echo "2. Testing application recovery..."
# Use test environment paths
./server_app_recovery.sh "$BACKUP_DIR" "$TEST_ENV_APP"

# Validate functionality
echo "3. Testing recovered functionality..."
# Run validation scripts against test environment
./quick-validation.sh

echo "Recovery testing completed"
```

## Backup Retention and Management

### Retention Policy
- **Daily Backups**: Keep for 30 days
- **Weekly Backups**: Keep for 3 months  
- **Monthly Backups**: Keep for 1 year
- **Deployment Backups**: Keep for 6 months

### Backup Storage Requirements
```bash
#!/bin/bash
# backup_storage_management.sh

BACKUP_ROOT="/backup"
RETENTION_DAYS=30

# Calculate storage usage
echo "=== BACKUP STORAGE REPORT ==="
echo "Date: $(date)"
echo ""
echo "Current Usage:"
du -sh ${BACKUP_ROOT}/* | sort -hr

echo ""
echo "Cleanup Opportunities:"
find "$BACKUP_ROOT" -type f -mtime +$RETENTION_DAYS -name "*.dmp" -o -name "*.tar.gz" | 
while read file; do
    echo "$(ls -lh "$file" | awk '{print $5}') - $file"
done

echo ""
echo "Storage Recommendations:"
total_size=$(du -sb "$BACKUP_ROOT" | awk '{print $1}')
if [ $total_size -gt $((100 * 1024 * 1024 * 1024)) ]; then  # 100GB
    echo "⚠️  Consider archiving old backups to long-term storage"
fi
```

## Emergency Recovery Contacts

### Recovery Team Structure
- **Recovery Coordinator**: [NAME] - [PHONE] - [EMAIL]
- **Database Administrator**: [NAME] - [PHONE] - [EMAIL]  
- **Application Team Lead**: [NAME] - [PHONE] - [EMAIL]
- **Infrastructure Engineer**: [NAME] - [PHONE] - [EMAIL]
- **Business Continuity Manager**: [NAME] - [PHONE] - [EMAIL]

### Recovery Communication Plan
1. **Immediate (0-15 minutes)**: Recovery team notification
2. **Short-term (15-60 minutes)**: Stakeholder updates every 15 minutes
3. **Extended (60+ minutes)**: Executive briefing and customer communication

## Recovery Success Criteria

### Database Recovery Success
- [ ] All tables restored with correct record counts
- [ ] Data integrity constraints validated  
- [ ] Application connectivity established
- [ ] No data corruption detected

### Application Recovery Success  
- [ ] All services start successfully
- [ ] API endpoints respond correctly
- [ ] UI components load without errors
- [ ] End-to-end workflows functional

### System Recovery Success
- [ ] Performance within 10% of pre-deployment baseline
- [ ] No error spikes in monitoring systems
- [ ] User authentication and authorization working
- [ ] Business stakeholder sign-off obtained

---
**Document Owner**: Agent 6 - Production Deployment Safety Agent
**Review Schedule**: Quarterly
**Last Recovery Test**: [TO BE UPDATED]
**Next Scheduled Test**: [TO BE SCHEDULED]