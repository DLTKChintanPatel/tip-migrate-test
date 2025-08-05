# Inspector Remarks Implementation - Production Deployment Checklist

## 🚀 Pre-Deployment Preparation

### Code Review & Quality Assurance
- [ ] **Code Review**: All changes peer-reviewed and approved
- [ ] **Static Code Analysis**: SonarQube or equivalent passed
- [ ] **Unit Tests**: All unit tests passing (minimum 85% coverage)
- [ ] **Integration Tests**: All integration tests passing
- [ ] **Security Scan**: No critical security vulnerabilities
- [ ] **Performance Testing**: No performance regression detected

### Database Schema Validation
- [ ] **Schema Changes Validated**: GT_MEMO_TEXT table structure confirmed
- [ ] **Foreign Key Constraints**: CAL_RECORD_MTSN relationship verified
- [ ] **Index Performance**: Query performance on GT_MEMO_TEXT.MTSN optimized
- [ ] **Data Integrity**: Existing data integrity maintained
- [ ] **Migration Scripts**: Database migration scripts tested on staging

### Environment Preparation
- [ ] **Staging Environment**: Changes deployed and tested in staging
- [ ] **Database Backup**: Full production database backup completed
- [ ] **Application Backup**: Current production application backed up
- [ ] **Configuration Files**: All configuration files backed up
- [ ] **Maintenance Window**: Scheduled and communicated to stakeholders

## 🔄 Deployment Process

### Phase 1: Database Changes (Low Risk)
**Duration**: 5 minutes
**Rollback Time**: 2 minutes

- [ ] **Step 1.1**: Connect to production database with DBA privileges
- [ ] **Step 1.2**: Verify GT_MEMO_TEXT table exists and has required structure
  ```sql
  SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE 
  FROM USER_TAB_COLUMNS 
  WHERE TABLE_NAME = 'GT_MEMO_TEXT' 
  ORDER BY COLUMN_ID;
  ```
- [ ] **Step 1.3**: Verify foreign key relationship
  ```sql
  SELECT * FROM USER_CONSTRAINTS 
  WHERE TABLE_NAME = 'GT_MEMO_TEXT' 
  AND CONSTRAINT_TYPE = 'R';
  ```
- [ ] **Step 1.4**: Test join query performance
  ```sql
  EXPLAIN PLAN FOR
  SELECT GT_CAL_RECORD.CAL_RECORD_MTSN, GT_MEMO_TEXT.MEMO_TEXT
  FROM GT_CAL_RECORD 
  LEFT JOIN GT_MEMO_TEXT ON GT_CAL_RECORD.CAL_RECORD_MTSN = GT_MEMO_TEXT.MTSN
  WHERE GT_CAL_RECORD.CAL_RECORD_MTSN = 52;
  ```

### Phase 2: Application Code Deployment (Medium Risk)
**Duration**: 15 minutes
**Rollback Time**: 10 minutes

- [ ] **Step 2.1**: Stop application services
  ```bash
  sudo systemctl stop tipqa-web
  sudo systemctl stop tipqa-services
  ```
- [ ] **Step 2.2**: Deploy new application WAR files
  - [ ] Backup current files: `cp tipqa-web.war tipqa-web.war.backup`
  - [ ] Copy new files to deployment directory
  - [ ] Verify file permissions and ownership
- [ ] **Step 2.3**: Update configuration if needed
- [ ] **Step 2.4**: Start application services
  ```bash
  sudo systemctl start tipqa-services
  sudo systemctl start tipqa-web
  ```
- [ ] **Step 2.5**: Verify services are running
  ```bash
  sudo systemctl status tipqa-web
  sudo systemctl status tipqa-services
  ```

### Phase 3: Template Updates (Low Risk)
**Duration**: 5 minutes
**Rollback Time**: 3 minutes

- [ ] **Step 3.1**: Backup current JRXML template
  ```bash
  cp gtCertificationLetter.jrxml gtCertificationLetter.jrxml.backup
  ```
- [ ] **Step 3.2**: Deploy new template with inspector remarks section
- [ ] **Step 3.3**: Verify template syntax and structure
- [ ] **Step 3.4**: Clear JasperReports cache if applicable

## ✅ Post-Deployment Validation

### Functional Testing
- [ ] **Test Case 1**: Generate certificate with inspector remarks
  - Test MTSN: 52 (known to have inspector remarks)
  - Verify inspector remarks section appears
  - Verify HTML formatting renders correctly
- [ ] **Test Case 2**: Generate certificate without inspector remarks
  - Use calibration record with no memo text
  - Verify inspector remarks section does not appear
  - Verify certificate layout remains clean
- [ ] **Test Case 3**: Test special characters in inspector remarks
  - Verify HTML entities display correctly
  - Verify no character corruption

### Performance Validation
- [ ] **Response Time**: Certificate generation within acceptable limits (<30 seconds)
- [ ] **Database Performance**: Query execution time within normal range
- [ ] **Memory Usage**: No memory leaks detected
- [ ] **CPU Usage**: No significant CPU increase

### System Health Checks
- [ ] **Application Logs**: No errors in application logs
- [ ] **Database Logs**: No errors in database logs
- [ ] **System Resources**: CPU, memory, disk usage normal
- [ ] **Network Connectivity**: All integrations working
- [ ] **User Access**: User authentication and authorization working

## 🚨 Rollback Procedures

### Emergency Rollback (if critical issues detected)
**Total Rollback Time**: 15 minutes

#### Database Rollback (if needed)
```sql
-- Only if database changes were made and need reverting
-- This implementation only adds data retrieval, no schema changes needed
-- If schema was changed, restore from backup
```

#### Application Rollback
- [ ] **Step R1**: Stop application services
  ```bash
  sudo systemctl stop tipqa-web
  sudo systemctl stop tipqa-services
  ```
- [ ] **Step R2**: Restore previous application files
  ```bash
  cp tipqa-web.war.backup tipqa-web.war
  cp tipqa-services.war.backup tipqa-services.war
  ```
- [ ] **Step R3**: Restore previous template
  ```bash
  cp gtCertificationLetter.jrxml.backup gtCertificationLetter.jrxml
  ```
- [ ] **Step R4**: Start services
  ```bash
  sudo systemctl start tipqa-services
  sudo systemctl start tipqa-web
  ```
- [ ] **Step R5**: Verify rollback successful
  - Test certificate generation
  - Check application logs
  - Verify system health

### Partial Rollback Options
- [ ] **Template Only**: Revert just the JRXML template if template issues
- [ ] **Service Only**: Revert just the service layer if DAO/DTO issues
- [ ] **Configuration Only**: Revert configuration changes if needed

## 📊 Monitoring & Alerts

### Key Metrics to Monitor
- [ ] **Certificate Generation Success Rate**: Should remain >99%
- [ ] **Response Time**: Should remain <30 seconds
- [ ] **Database Query Performance**: GT_MEMO_TEXT join performance
- [ ] **Error Rate**: Should remain <0.1%
- [ ] **System Resources**: CPU, memory, disk usage

### Alert Thresholds
- [ ] **Critical**: Certificate generation failure rate >5%
- [ ] **Warning**: Response time >45 seconds
- [ ] **Warning**: Database query time >5 seconds
- [ ] **Critical**: System errors >10 per hour

## 📞 Emergency Contacts

- **Primary DBA**: [Contact Info]
- **Application Admin**: [Contact Info]
- **System Admin**: [Contact Info]
- **Business Owner**: [Contact Info]
- **On-Call Support**: [Contact Info]

## 📝 Deployment Sign-off

- [ ] **Technical Lead**: _________________ Date: _________
- [ ] **Database Admin**: _________________ Date: _________
- [ ] **System Admin**: _________________ Date: _________
- [ ] **Business Owner**: _________________ Date: _________
- [ ] **QA Lead**: _________________ Date: _________

---

**Deployment Date**: _______________  
**Deployment Time**: _______________  
**Deployed By**: ___________________  
**Rollback Trigger**: _______________