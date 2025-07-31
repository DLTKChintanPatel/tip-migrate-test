package com.tiptech.integrationtest.utils;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.Map;
import java.util.HashMap;
import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Test scenario runner for complex integration test scenarios
 * Provides utilities for running specific test scenarios and validating results
 */
@Component
public class TestScenarioRunner {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private TestDataHelper testDataHelper;

    /**
     * Verify that orphaned locks are properly cleaned up
     */
    public boolean verifyOrphanLockCleanup(String ncId, String userId) {
        try {
            // Wait a moment for cleanup processes
            Thread.sleep(3000);
            
            // Check if the orphaned lock was cleaned up
            String sql = """
                SELECT COUNT(*) FROM lock_registry 
                WHERE nc_id = ? AND user_id = ? AND is_active = TRUE
                """;
            
            Integer activeLocks = jdbcTemplate.queryForObject(sql, Integer.class, ncId, userId);
            
            // Should be 0 after cleanup
            return activeLocks != null && activeLocks == 0;
            
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Verify general lock cleanup for any NC
     */
    public boolean verifyLockCleanup(String ncId) {
        try {
            // Check for any expired but still active locks
            String sql = """
                SELECT COUNT(*) FROM lock_registry 
                WHERE nc_id = ? AND is_active = TRUE AND lock_expires < CURRENT_TIMESTAMP
                """;
            
            Integer expiredLocks = jdbcTemplate.queryForObject(sql, Integer.class, ncId);
            
            // Should be 0 - all expired locks should be cleaned up
            return expiredLocks != null && expiredLocks == 0;
            
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Run the original NC overwrite scenario step by step
     */
    public ScenarioResult runOriginalOverwriteScenario(String ncId) {
        ScenarioResult result = new ScenarioResult("Original NC Overwrite Scenario");
        
        try {
            // Step 1: Initialize NC record
            testDataHelper.createNCRecord(ncId, "IDENTIFICATION", "Initial identification data");
            result.addStep("Initialize NC", true, "NC record created successfully");
            
            // Step 2: User 1 enters identification info and advances to discrepancy
            boolean step2Success = testDataHelper.updateNCRecord(ncId, "IDENTIFICATION", "User 1 identification data", "user_1");
            result.addStep("User 1 identification", step2Success, step2Success ? "Identification data saved" : "Failed to save identification");
            
            if (step2Success) {
                // Advance to discrepancy phase
                Map<String, Object> ncRecord = testDataHelper.getNCRecord(ncId);
                if (!ncRecord.isEmpty()) {
                    testDataHelper.updateNCRecord(ncId, "DISCREPANCY", (String) ncRecord.get("data"), "user_1");
                    result.addStep("Advance to discrepancy", true, "Phase advanced to discrepancy");
                }
            }
            
            // Step 3: Simulate User 1 keeping NC open while User 2 works
            result.addStep("User 1 keeps NC open", true, "Simulated - User 1 has NC open");
            
            // Step 4: User 2 enters discrepancy data
            boolean step4Success = testDataHelper.updateNCRecord(ncId, "DISCREPANCY", "User 2 discrepancy data - important changes", "user_2");
            result.addStep("User 2 discrepancy update", step4Success, step4Success ? "User 2 data saved" : "User 2 save failed");
            
            // Step 5: User 1 attempts to save (this should detect conflict)
            if (step4Success) {
                // Get current version to simulate optimistic locking
                int currentVersion = testDataHelper.getCurrentNCVersion(ncId);
                
                // User 1 tries to save with old version (should fail)
                boolean step5Success = testDataHelper.updateNCRecord(ncId, "DISCREPANCY", "User 1 final save - should detect conflict", "user_1", currentVersion - 1);
                
                if (step5Success) {
                    result.addStep("User 1 final save", false, "ERROR: User 1 overwrote User 2's data - conflict not detected!");
                    result.setOverallSuccess(false);
                } else {
                    result.addStep("User 1 final save", true, "SUCCESS: Conflict detected - User 1 save rejected");
                    result.setOverallSuccess(true);
                }
            } else {
                result.setOverallSuccess(false);
            }
            
            // Step 6: Verify final data state
            String finalData = testDataHelper.getCurrentNCData(ncId);
            boolean dataIntegrityPreserved = finalData != null && finalData.contains("User 2 discrepancy data");
            result.addStep("Data integrity check", dataIntegrityPreserved, 
                          dataIntegrityPreserved ? "User 2's data preserved" : "Data integrity compromised");
            
        } catch (Exception e) {
            result.addStep("Scenario execution", false, "Exception: " + e.getMessage());
            result.setOverallSuccess(false);
        }
        
        return result;
    }

    /**
     * Run Redis Pub/Sub synchronization test scenario
     */
    public ScenarioResult runRedisSyncScenario(String ncId, int serverCount) {
        ScenarioResult result = new ScenarioResult("Redis Pub/Sub Synchronization Scenario");
        
        try {
            // Initialize test NC
            testDataHelper.createNCRecord(ncId, "PROCESSING", "Redis sync test data");
            result.addStep("Initialize test NC", true, "NC record created for Redis sync test");
            
            // Simulate lock acquisition on server 0
            boolean lockCreated = testDataHelper.createLockEntry(ncId, "server_0_user_0", 0, "session_123");
            result.addStep("Create lock on server 0", lockCreated, lockCreated ? "Lock created successfully" : "Failed to create lock");
            
            if (lockCreated) {
                // Simulate Redis pub/sub notification delay
                Thread.sleep(100);
                
                // Check if lock is visible across system
                boolean lockVisible = testDataHelper.isNCLocked(ncId);
                result.addStep("Lock visibility check", lockVisible, lockVisible ? "Lock visible system-wide" : "Lock not visible");
                
                // Simulate update operation
                boolean updateSuccess = testDataHelper.updateNCRecord(ncId, "PROCESSING", "Updated via server 0", "server_0_user_0");
                result.addStep("Update via lock holder", updateSuccess, updateSuccess ? "Update successful" : "Update failed");
                
                // Release lock
                boolean lockReleased = testDataHelper.removeLockEntry(ncId, "server_0_user_0");
                result.addStep("Release lock", lockReleased, lockReleased ? "Lock released successfully" : "Failed to release lock");
                
                // Verify lock cleanup
                Thread.sleep(100);
                boolean lockCleaned = !testDataHelper.isNCLocked(ncId);
                result.addStep("Lock cleanup verification", lockCleaned, lockCleaned ? "Lock cleaned up properly" : "Lock not cleaned up");
                
                result.setOverallSuccess(lockCreated && lockVisible && updateSuccess && lockReleased && lockCleaned);
            } else {
                result.setOverallSuccess(false);
            }
            
        } catch (Exception e) {
            result.addStep("Redis sync scenario", false, "Exception: " + e.getMessage());
            result.setOverallSuccess(false);
        }
        
        return result;
    }

    /**
     * Run lock timeout scenario
     */
    public ScenarioResult runLockTimeoutScenario(String ncId, int timeoutSeconds) {
        ScenarioResult result = new ScenarioResult("Lock Timeout Scenario");
        
        try {
            // Initialize test NC
            testDataHelper.createNCRecord(ncId, "TIMEOUT_TEST", "Lock timeout test data");
            result.addStep("Initialize test NC", true, "NC record created for timeout test");
            
            // Create lock with specific expiration
            boolean lockCreated = testDataHelper.createLockEntry(ncId, "timeout_user", 0, "timeout_session");
            result.addStep("Create lock", lockCreated, lockCreated ? "Lock created" : "Failed to create lock");
            
            if (lockCreated) {
                // Verify lock is active initially
                boolean lockActive = testDataHelper.isNCLocked(ncId);
                result.addStep("Initial lock check", lockActive, lockActive ? "Lock is active" : "Lock not active");
                
                // Wait for timeout period plus buffer
                Thread.sleep((timeoutSeconds + 2) * 1000);
                
                // Cleanup expired locks (simulate background process)
                int cleanedLocks = testDataHelper.cleanupExpiredLocks();
                result.addStep("Cleanup expired locks", cleanedLocks > 0, "Cleaned " + cleanedLocks + " expired locks");
                
                // Verify lock is no longer active
                boolean lockExpired = !testDataHelper.isNCLocked(ncId);
                result.addStep("Lock expiration check", lockExpired, lockExpired ? "Lock properly expired" : "Lock still active after timeout");
                
                // Verify another user can now acquire lock
                boolean newLockCreated = testDataHelper.createLockEntry(ncId, "new_user", 0, "new_session");
                result.addStep("New lock acquisition", newLockCreated, newLockCreated ? "New user acquired lock" : "New user cannot acquire lock");
                
                if (newLockCreated) {
                    testDataHelper.removeLockEntry(ncId, "new_user");
                }
                
                result.setOverallSuccess(lockCreated && lockActive && lockExpired && newLockCreated);
            } else {
                result.setOverallSuccess(false);
            }
            
        } catch (Exception e) {
            result.addStep("Lock timeout scenario", false, "Exception: " + e.getMessage());
            result.setOverallSuccess(false);
        }
        
        return result;
    }

    /**
     * Run data consistency validation scenario
     */
    public ScenarioResult runDataConsistencyScenario(String ncId) {
        ScenarioResult result = new ScenarioResult("Data Consistency Scenario");
        
        try {
            // Initialize test data
            testDataHelper.createNCRecord(ncId, "CONSISTENCY_TEST", "Initial consistency data");
            result.addStep("Initialize test data", true, "Initial NC record created");
            
            // Perform multiple sequential updates
            String[] updates = {
                "First update - step 1",
                "Second update - step 2", 
                "Third update - step 3"
            };
            
            boolean allUpdatesSuccessful = true;
            for (int i = 0; i < updates.length; i++) {
                boolean updateSuccess = testDataHelper.updateNCRecord(ncId, "CONSISTENCY_TEST", updates[i], "consistency_user_" + i);
                result.addStep("Update " + (i + 1), updateSuccess, updateSuccess ? "Update successful" : "Update failed");
                allUpdatesSuccessful &= updateSuccess;
            }
            
            // Verify final data state
            String finalData = testDataHelper.getCurrentNCData(ncId);
            boolean finalDataCorrect = finalData != null && finalData.equals(updates[updates.length - 1]);
            result.addStep("Final data verification", finalDataCorrect, 
                          finalDataCorrect ? "Final data matches last update" : "Final data inconsistent");
            
            // Verify audit trail
            List<Map<String, Object>> auditTrail = testDataHelper.getAuditTrail(ncId);
            boolean auditTrailComplete = auditTrail.size() >= updates.length;
            result.addStep("Audit trail verification", auditTrailComplete, 
                          "Audit trail contains " + auditTrail.size() + " entries");
            
            // Verify data integrity
            boolean dataIntegrityOk = testDataHelper.validateDataIntegrity(ncId);
            result.addStep("Data integrity check", dataIntegrityOk, 
                          dataIntegrityOk ? "Checksums match" : "Checksum mismatch detected");
            
            result.setOverallSuccess(allUpdatesSuccessful && finalDataCorrect && auditTrailComplete && dataIntegrityOk);
            
        } catch (Exception e) {
            result.addStep("Data consistency scenario", false, "Exception: " + e.getMessage());
            result.setOverallSuccess(false);
        }
        
        return result;
    }

    /**
     * Get system health status for testing
     */
    public Map<String, Object> getSystemHealthStatus() {
        Map<String, Object> health = new HashMap<>();
        
        try {
            // Database connectivity
            jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            health.put("database_connectivity", "OK");
            
            // Active locks count
            Integer activeLocks = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM lock_registry WHERE is_active = TRUE AND lock_expires > CURRENT_TIMESTAMP", 
                Integer.class);
            health.put("active_locks_count", activeLocks);
            
            // Test records count
            Integer testRecords = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM nc_records WHERE nc_id LIKE 'NC-%TEST%' OR nc_id LIKE 'NC-REGRESSION%'", 
                Integer.class);
            health.put("test_records_count", testRecords);
            
            // Expired locks count (should be 0 if cleanup is working)
            Integer expiredLocks = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM lock_registry WHERE is_active = TRUE AND lock_expires < CURRENT_TIMESTAMP", 
                Integer.class);
            health.put("expired_locks_count", expiredLocks);
            
            health.put("status", "HEALTHY");
            
        } catch (Exception e) {
            health.put("status", "UNHEALTHY");
            health.put("error", e.getMessage());
        }
        
        return health;
    }

    // Result classes
    public static class ScenarioResult {
        private final String scenarioName;
        private final List<ScenarioStep> steps;
        private boolean overallSuccess;
        private long executionTimeMs;
        
        public ScenarioResult(String scenarioName) {
            this.scenarioName = scenarioName;
            this.steps = new java.util.ArrayList<>();
            this.overallSuccess = true;
            this.executionTimeMs = System.currentTimeMillis();
        }
        
        public void addStep(String stepName, boolean success, String message) {
            steps.add(new ScenarioStep(stepName, success, message));
        }
        
        public void setOverallSuccess(boolean success) {
            this.overallSuccess = success;
            this.executionTimeMs = System.currentTimeMillis() - this.executionTimeMs;
        }
        
        public String getScenarioName() { return scenarioName; }
        public List<ScenarioStep> getSteps() { return steps; }
        public boolean isOverallSuccess() { return overallSuccess; }
        public long getExecutionTimeMs() { return executionTimeMs; }
        
        @Override
        public String toString() {
            StringBuilder sb = new StringBuilder();
            sb.append("Scenario: ").append(scenarioName).append("\n");
            sb.append("Overall Result: ").append(overallSuccess ? "SUCCESS" : "FAILURE").append("\n");
            sb.append("Execution Time: ").append(executionTimeMs).append(" ms\n");
            sb.append("Steps:\n");
            
            for (ScenarioStep step : steps) {
                sb.append("  ").append(step.getStepName()).append(": ")
                  .append(step.isSuccess() ? "PASS" : "FAIL")
                  .append(" - ").append(step.getMessage()).append("\n");
            }
            
            return sb.toString();
        }
    }

    public static class ScenarioStep {
        private final String stepName;
        private final boolean success;
        private final String message;
        
        public ScenarioStep(String stepName, boolean success, String message) {
            this.stepName = stepName;
            this.success = success;
            this.message = message;
        }
        
        public String getStepName() { return stepName; }
        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
    }
}