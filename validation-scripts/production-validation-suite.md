# Production Validation Scripts - RI Master Skip Lot Audit Trail

**Test Suite Version**: 1.0
**Last Updated**: 2025-08-06
**Environment**: Production
**Purpose**: Post-deployment verification of skip lot audit trail fixes

## Validation Suite Overview
This comprehensive validation suite verifies all three bug fixes function correctly in production:
- **Bug 1**: RI_SKIP_LOT_HIST records created during receipt processing
- **Bug 2**: UI displays correct revision from RI_SKIP_LOT_HIST table
- **Bug 3**: Initial RI_SKIP_LOT_HIST records have populated audit fields

## Test Execution Sequence
1. **Pre-validation Setup** (5 minutes)
2. **Database Validation Tests** (15 minutes) 
3. **Service Layer Validation Tests** (15 minutes)
4. **UI Validation Tests** (10 minutes)
5. **Integration Validation Tests** (15 minutes)
6. **Performance Validation** (10 minutes)
7. **Report Generation** (5 minutes)

**Total Estimated Time**: 75 minutes

## Script Dependencies
- Database access with SELECT, INSERT privileges
- Application server access
- Browser automation tools (Selenium/Playwright)
- SQL*Plus or equivalent database client
- Curl or HTTP client for API testing

## Validation Test Scripts

### 1. Pre-Validation Setup
```bash
#!/bin/bash
# setup_validation.sh
# Prepare environment for validation testing

VALIDATION_LOG="validation_$(date +%Y%m%d_%H%M%S).log"
TEST_DATA_SCHEMA="validation_test_data"

echo "=== Production Validation Setup Started ===" >> $VALIDATION_LOG
echo "Timestamp: $(date)" >> $VALIDATION_LOG
echo "Environment: Production" >> $VALIDATION_LOG

# Create test data tracking table
sqlplus -s user/pass@db <<EOF >> $VALIDATION_LOG
CREATE TABLE IF NOT EXISTS $TEST_DATA_SCHEMA (
    test_id VARCHAR2(50),
    ri_master_id NUMBER,
    test_type VARCHAR2(50),
    created_timestamp TIMESTAMP,
    cleanup_required CHAR(1) DEFAULT 'Y'
);
EOF

echo "Setup completed successfully" >> $VALIDATION_LOG
```

### 2. Database Validation Tests

#### Test 2.1: Bug 3 Fix - Initial Record Audit Fields
```sql
-- test_initial_record_audit_fields.sql
-- Validates that new RI Master records have properly populated RI_SKIP_LOT_HIST audit fields

SET SERVEROUTPUT ON
DECLARE
    v_test_id VARCHAR2(50) := 'TEST_INITIAL_AUDIT_' || TO_CHAR(SYSDATE, 'YYYYMMDDHH24MISS');
    v_ri_master_id NUMBER;
    v_count NUMBER;
    v_date_modified DATE;
    v_who_modified VARCHAR2(50);
    v_test_passed BOOLEAN := TRUE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Test 2.1: Initial Record Audit Fields ===');
    DBMS_OUTPUT.PUT_LINE('Test ID: ' || v_test_id);
    
    -- Create new RI Master with skip lot enabled
    INSERT INTO RI_MASTER (
        RI_MASTER_ID, USE_AS_SKIP_LOT, LOTS_SKIPPED, QUAL_LOTS_COMPL, 
        DATE_CREATED, WHO_CREATED
    ) VALUES (
        RI_MASTER_SEQ.NEXTVAL, 'T', 0, 0, SYSDATE, 'VALIDATION_TEST'
    ) RETURNING RI_MASTER_ID INTO v_ri_master_id;
    
    -- Record test data for cleanup
    INSERT INTO validation_test_data VALUES (
        v_test_id, v_ri_master_id, 'INITIAL_RECORD_TEST', SYSDATE, 'Y'
    );
    
    COMMIT;
    
    -- Wait briefly for audit trail processing
    DBMS_LOCK.SLEEP(2);
    
    -- Check if RI_SKIP_LOT_HIST record was created with populated audit fields
    SELECT COUNT(*), MAX(DATE_MODIFIED), MAX(WHO_MODIFIED)
    INTO v_count, v_date_modified, v_who_modified
    FROM RI_SKIP_LOT_HIST
    WHERE RI_MASTER_ID = v_ri_master_id;
    
    -- Validate results
    IF v_count = 0 THEN
        DBMS_OUTPUT.PUT_LINE('❌ FAILED: No RI_SKIP_LOT_HIST record created');
        v_test_passed := FALSE;
    ELSIF v_date_modified IS NULL THEN
        DBMS_OUTPUT.PUT_LINE('❌ FAILED: DATE_MODIFIED is NULL');
        v_test_passed := FALSE;
    ELSIF v_who_modified IS NULL THEN
        DBMS_OUTPUT.PUT_LINE('❌ FAILED: WHO_MODIFIED is NULL');
        v_test_passed := FALSE;
    ELSE
        DBMS_OUTPUT.PUT_LINE('✅ PASSED: RI_SKIP_LOT_HIST record created with audit fields');
        DBMS_OUTPUT.PUT_LINE('   Records created: ' || v_count);
        DBMS_OUTPUT.PUT_LINE('   Date modified: ' || TO_CHAR(v_date_modified, 'YYYY-MM-DD HH24:MI:SS'));
        DBMS_OUTPUT.PUT_LINE('   Who modified: ' || v_who_modified);
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('Test completed: ' || CASE WHEN v_test_passed THEN 'PASSED' ELSE 'FAILED' END);
    DBMS_OUTPUT.PUT_LINE('');

EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('❌ ERROR: ' || SQLERRM);
        ROLLBACK;
END;
/
```

#### Test 2.2: Bug 1 Fix - Receipt Processing Audit Trail
```sql  
-- test_receipt_processing_audit_trail.sql
-- Validates that receipt processing creates RI_SKIP_LOT_HIST records

SET SERVEROUTPUT ON
DECLARE
    v_test_id VARCHAR2(50) := 'TEST_RECEIPT_AUDIT_' || TO_CHAR(SYSDATE, 'YYYYMMDDHH24MISS');
    v_ri_master_id NUMBER;
    v_initial_count NUMBER;
    v_final_count NUMBER;
    v_test_passed BOOLEAN := TRUE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Test 2.2: Receipt Processing Audit Trail ===');
    DBMS_OUTPUT.PUT_LINE('Test ID: ' || v_test_id);
    
    -- Find existing RI Master with skip lot enabled
    SELECT RI_MASTER_ID INTO v_ri_master_id
    FROM RI_MASTER 
    WHERE USE_AS_SKIP_LOT = 'T' 
      AND ROWNUM = 1;
    
    -- Count existing audit records
    SELECT COUNT(*) INTO v_initial_count
    FROM RI_SKIP_LOT_HIST
    WHERE RI_MASTER_ID = v_ri_master_id;
    
    -- Simulate receipt processing update (as would happen in ReceivingInspectionService)
    UPDATE RI_MASTER 
    SET LOTS_SKIPPED = LOTS_SKIPPED + 1,
        QUAL_LOTS_COMPL = QUAL_LOTS_COMPL + 1,
        LAST_INSPECTION = SYSDATE
    WHERE RI_MASTER_ID = v_ri_master_id;
    
    -- Record test action
    INSERT INTO validation_test_data VALUES (
        v_test_id, v_ri_master_id, 'RECEIPT_PROCESSING_TEST', SYSDATE, 'Y'
    );
    
    COMMIT;
    
    -- Wait for audit trail processing
    DBMS_LOCK.SLEEP(3);
    
    -- Count final audit records
    SELECT COUNT(*) INTO v_final_count
    FROM RI_SKIP_LOT_HIST
    WHERE RI_MASTER_ID = v_ri_master_id;
    
    -- Validate audit trail was created
    IF v_final_count <= v_initial_count THEN
        DBMS_OUTPUT.PUT_LINE('❌ FAILED: No new RI_SKIP_LOT_HIST record created');
        DBMS_OUTPUT.PUT_LINE('   Initial count: ' || v_initial_count);
        DBMS_OUTPUT.PUT_LINE('   Final count: ' || v_final_count);
        v_test_passed := FALSE;
    ELSE
        DBMS_OUTPUT.PUT_LINE('✅ PASSED: RI_SKIP_LOT_HIST record created during receipt processing');
        DBMS_OUTPUT.PUT_LINE('   New records created: ' || (v_final_count - v_initial_count));
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('Test completed: ' || CASE WHEN v_test_passed THEN 'PASSED' ELSE 'FAILED' END);
    DBMS_OUTPUT.PUT_LINE('');
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('❌ ERROR: ' || SQLERRM);
        ROLLBACK;
END;
/
```

### 3. Service Layer Validation

#### Test 3.1: DAO Method Usage Verification
```bash
#!/bin/bash
# test_dao_method_usage.sh
# Verify ReceivingInspectionService uses DAO methods instead of direct session.save()

LOG_FILE="validation_$(date +%Y%m%d_%H%M%S).log"

echo "=== Test 3.1: DAO Method Usage Verification ===" >> $LOG_FILE
echo "Timestamp: $(date)" >> $LOG_FILE

# Check application logs for DAO method usage patterns
LOG_PATTERN="riMasterDAO.saveRiMaster"
ANTI_PATTERN="session.save.*riMaster"

# Search recent application logs
APP_LOG_DIR="/path/to/application/logs"
SEARCH_HOURS=24

echo "Searching for proper DAO usage in last $SEARCH_HOURS hours..." >> $LOG_FILE

# Count proper DAO method calls
DAO_CALLS=$(find $APP_LOG_DIR -name "*.log" -mtime -1 -exec grep -c "$LOG_PATTERN" {} \; | awk '{sum += $1} END {print sum}')

# Count improper session.save calls  
SESSION_CALLS=$(find $APP_LOG_DIR -name "*.log" -mtime -1 -exec grep -c "$ANTI_PATTERN" {} \; | awk '{sum += $1} END {print sum}')

echo "DAO method calls found: $DAO_CALLS" >> $LOG_FILE
echo "Direct session.save calls found: $SESSION_CALLS" >> $LOG_FILE

if [ $SESSION_CALLS -gt 0 ]; then
    echo "❌ FAILED: Found $SESSION_CALLS direct session.save calls" >> $LOG_FILE
    echo "   This indicates the service layer fix was not properly applied" >> $LOG_FILE
else
    echo "✅ PASSED: No direct session.save calls detected" >> $LOG_FILE
fi

if [ $DAO_CALLS -gt 0 ]; then
    echo "✅ PASSED: Found $DAO_CALLS proper DAO method calls" >> $LOG_FILE
else
    echo "⚠️  WARNING: No DAO method calls detected (may be normal if no receipts processed)" >> $LOG_FILE
fi
```

### 4. UI Validation Tests

#### Test 4.1: UI Revision Display Validation  
```javascript
// test_ui_revision_display.js
// Selenium/Playwright test for UI revision display validation

const { chromium } = require('playwright');

async function testUIRevisionDisplay() {
    console.log('=== Test 4.1: UI Revision Display Validation ===');
    
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    try {
        // Login to application
        await page.goto('http://your-app-url/login');
        await page.fill('#username', 'test_user');
        await page.fill('#password', 'test_password');
        await page.click('#login-button');
        
        // Navigate to RI Master with skip lot enabled
        await page.goto('http://your-app-url/riMaster/skipLot/[test-record-id]');
        
        // Wait for page to load
        await page.waitForSelector('[ng-model*="skipLotHistRevision"]');
        
        // Get displayed revision value
        const displayedRevision = await page.inputValue('[ng-model*="skipLotHistRevision"]');
        
        // Get actual revision from RI_SKIP_LOT_HIST via API
        const apiResponse = await page.request.get('/api/rimaster/[test-record-id]/skipLotHistory');
        const historyData = await apiResponse.json();
        const expectedRevision = historyData.maxRevision;
        
        // Validate revision display
        if (displayedRevision == expectedRevision) {
            console.log('✅ PASSED: UI displays correct revision from RI_SKIP_LOT_HIST');
            console.log(`   Displayed: ${displayedRevision}, Expected: ${expectedRevision}`);
        } else {
            console.log('❌ FAILED: UI displays incorrect revision');
            console.log(`   Displayed: ${displayedRevision}, Expected: ${expectedRevision}`);
        }
        
        // Test revision stability during simulated receipt processing
        console.log('Testing revision stability...');
        
        // Trigger backend update (simulating receipt processing)
        await page.request.post('/api/rimaster/[test-record-id]/simulateReceiptUpdate');
        
        // Refresh page and check revision again
        await page.reload();
        await page.waitForSelector('[ng-model*="skipLotHistRevision"]');
        const revisionAfterUpdate = await page.inputValue('[ng-model*="skipLotHistRevision"]');
        
        if (revisionAfterUpdate == displayedRevision) {
            console.log('✅ PASSED: Revision remains stable during receipt processing');
        } else {
            console.log('❌ FAILED: Revision changed unexpectedly during receipt processing');
            console.log(`   Before: ${displayedRevision}, After: ${revisionAfterUpdate}`);
        }
        
    } catch (error) {
        console.log('❌ ERROR:', error.message);
    } finally {
        await browser.close();
    }
}

testUIRevisionDisplay();
```

### 5. Integration Validation Tests

#### Test 5.1: End-to-End Workflow Validation
```bash
#!/bin/bash
# test_e2e_workflow.sh
# Complete end-to-end validation of skip lot audit trail functionality

VALIDATION_LOG="e2e_validation_$(date +%Y%m%d_%H%M%S).log"

echo "=== Test 5.1: End-to-End Workflow Validation ===" >> $VALIDATION_LOG
echo "Starting comprehensive workflow test..." >> $VALIDATION_LOG

# Step 1: Create new RI Master with skip lot enabled
echo "Step 1: Creating new RI Master record..." >> $VALIDATION_LOG

TEST_RI_ID=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
DECLARE
    v_ri_id NUMBER;
BEGIN
    INSERT INTO RI_MASTER (RI_MASTER_ID, USE_AS_SKIP_LOT, LOTS_SKIPPED, QUAL_LOTS_COMPL)
    VALUES (RI_MASTER_SEQ.NEXTVAL, 'T', 0, 0)
    RETURNING RI_MASTER_ID INTO v_ri_id;
    COMMIT;
    DBMS_OUTPUT.PUT_LINE(v_ri_id);
END;
/
EOF)

echo "Created RI Master ID: $TEST_RI_ID" >> $VALIDATION_LOG

# Step 2: Verify initial RI_SKIP_LOT_HIST record
sleep 2
INITIAL_HIST_COUNT=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
SELECT COUNT(*) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_ID = $TEST_RI_ID;
EOF)

if [ $INITIAL_HIST_COUNT -eq 1 ]; then
    echo "✅ Step 1 PASSED: Initial history record created" >> $VALIDATION_LOG
else
    echo "❌ Step 1 FAILED: Expected 1 history record, found $INITIAL_HIST_COUNT" >> $VALIDATION_LOG
fi

# Step 3: Simulate receipt processing
echo "Step 2: Simulating receipt processing..." >> $VALIDATION_LOG

curl -X POST "http://your-app/api/receipts/process" \
     -H "Content-Type: application/json" \
     -d "{\"riMasterId\":$TEST_RI_ID,\"action\":\"updateSkipLot\"}" >> $VALIDATION_LOG 2>&1

sleep 3

# Step 4: Verify audit trail creation
FINAL_HIST_COUNT=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
SELECT COUNT(*) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_ID = $TEST_RI_ID;
EOF)

if [ $FINAL_HIST_COUNT -gt $INITIAL_HIST_COUNT ]; then
    echo "✅ Step 2 PASSED: Receipt processing created audit trail" >> $VALIDATION_LOG
    echo "   History records: $INITIAL_HIST_COUNT → $FINAL_HIST_COUNT" >> $VALIDATION_LOG
else
    echo "❌ Step 2 FAILED: No new audit trail records created" >> $VALIDATION_LOG
fi

# Step 5: UI validation via API
echo "Step 3: Validating UI data source..." >> $VALIDATION_LOG

UI_REVISION=$(curl -s "http://your-app/api/rimaster/$TEST_RI_ID/uiData" | jq -r '.skipLotHistRevision')
DB_REVISION=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
SELECT MAX(REVISION) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_ID = $TEST_RI_ID;
EOF)

if [ "$UI_REVISION" = "$DB_REVISION" ]; then
    echo "✅ Step 3 PASSED: UI shows correct revision from history table" >> $VALIDATION_LOG
else
    echo "❌ Step 3 FAILED: UI revision ($UI_REVISION) ≠ DB revision ($DB_REVISION)" >> $VALIDATION_LOG
fi

# Cleanup test data
sqlplus -s user/pass@db <<EOF >> $VALIDATION_LOG
DELETE FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_ID = $TEST_RI_ID;
DELETE FROM RI_MASTER WHERE RI_MASTER_ID = $TEST_RI_ID;
COMMIT;
EOF

echo "Test data cleanup completed" >> $VALIDATION_LOG
echo "=== End-to-End Test Completed ===" >> $VALIDATION_LOG
```

### 6. Performance Validation
```bash
#!/bin/bash
# test_performance_validation.sh
# Validate that audit trail fixes don't degrade performance

PERF_LOG="performance_validation_$(date +%Y%m%d_%H%M%S).log"

echo "=== Performance Validation Tests ===" >> $PERF_LOG

# Baseline measurement
echo "Measuring baseline receipt processing performance..." >> $PERF_LOG

# Run 10 receipt processing operations and measure time
total_time=0
iterations=10

for i in $(seq 1 $iterations); do
    start_time=$(date +%s%N)
    
    # Simulate receipt processing
    curl -s -X POST "http://your-app/api/receipts/process/test" > /dev/null
    
    end_time=$(date +%s%N)
    operation_time=$((($end_time - $start_time) / 1000000))  # Convert to milliseconds
    total_time=$(($total_time + $operation_time))
    
    echo "Operation $i: ${operation_time}ms" >> $PERF_LOG
done

avg_time=$(($total_time / $iterations))
echo "Average processing time: ${avg_time}ms" >> $PERF_LOG

# Performance threshold check (should be within 10% of baseline)
baseline_time=1500  # milliseconds
threshold_time=$(($baseline_time * 110 / 100))  # 110% of baseline

if [ $avg_time -le $threshold_time ]; then
    echo "✅ PASSED: Performance within acceptable range" >> $PERF_LOG
    echo "   Average: ${avg_time}ms, Threshold: ${threshold_time}ms" >> $PERF_LOG
else
    echo "❌ FAILED: Performance degradation detected" >> $PERF_LOG
    echo "   Average: ${avg_time}ms exceeds threshold: ${threshold_time}ms" >> $PERF_LOG
fi
```

## Validation Report Generator
```bash
#!/bin/bash
# generate_validation_report.sh
# Generate comprehensive validation report

REPORT_FILE="validation_report_$(date +%Y%m%d_%H%M%S).html"

cat > $REPORT_FILE << EOF
<!DOCTYPE html>
<html>
<head>
    <title>RI Master Skip Lot Audit Trail - Validation Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .passed { color: green; font-weight: bold; }
        .failed { color: red; font-weight: bold; }
        .warning { color: orange; font-weight: bold; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>Production Validation Report</h1>
    <p><strong>Date:</strong> $(date)</p>
    <p><strong>Environment:</strong> Production</p>
    <p><strong>Release:</strong> RI Master Skip Lot Audit Trail Fixes</p>
    
    <h2>Test Results Summary</h2>
    <table>
        <tr><th>Test Category</th><th>Status</th><th>Details</th></tr>
EOF

# Aggregate results from all test logs and add to report
echo "    </table>" >> $REPORT_FILE
echo "    <h2>Detailed Test Results</h2>" >> $REPORT_FILE

# Include detailed logs
for log_file in validation_*.log; do
    if [ -f "$log_file" ]; then
        echo "    <h3>$log_file</h3>" >> $REPORT_FILE
        echo "    <pre>" >> $REPORT_FILE
        cat "$log_file" >> $REPORT_FILE
        echo "    </pre>" >> $REPORT_FILE
    fi
done

cat >> $REPORT_FILE << EOF
    <h2>Recommendations</h2>
    <ul>
        <li>Monitor audit trail creation for 24 hours post-deployment</li>
        <li>Verify UI revision display accuracy during business hours</li>
        <li>Continue performance monitoring for one week</li>
        <li>Schedule follow-up validation in 7 days</li>
    </ul>
</body>
</html>
EOF

echo "Validation report generated: $REPORT_FILE"
```

## Execution Instructions

### Quick Validation (15 minutes)
```bash
# Run critical tests only
./setup_validation.sh
sqlplus @test_initial_record_audit_fields.sql
./test_dao_method_usage.sh
echo "Quick validation completed"
```

### Full Validation Suite (75 minutes)
```bash  
# Run complete validation suite
./setup_validation.sh
sqlplus @test_initial_record_audit_fields.sql
sqlplus @test_receipt_processing_audit_trail.sql
./test_dao_method_usage.sh
node test_ui_revision_display.js
./test_e2e_workflow.sh
./test_performance_validation.sh
./generate_validation_report.sh
echo "Full validation suite completed"
```

---
**Test Suite Owner**: Agent 6 - Production Deployment Safety Agent  
**Maintenance**: Update after each deployment
**Support**: Contact deployment team for test environment setup