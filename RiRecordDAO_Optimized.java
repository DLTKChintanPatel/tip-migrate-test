// Optimized RiRecordDAO with proper transaction handling
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.exception.LockAcquisitionException;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import javax.persistence.PessimisticLockException;
import java.sql.SQLException;

@Repository(value = "RiRecordDAO")
public class RiRecordDAO_Optimized extends BaseDAO {
    
    private static final Logger logger = LogManager.getLogger(RiRecordDAO_Optimized.class);
    private static final int MAX_RETRY_ATTEMPTS = 3;
    private static final long RETRY_DELAY_MS = 1000;
    
    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Optimized UpdateSIRecord method with proper transaction handling
     * - Uses Spring's declarative transaction management
     * - Implements retry logic for deadlocks
     * - Proper isolation level and timeout configuration
     * - Enhanced error handling and logging
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 30, // 30 seconds timeout
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class, SQLException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void updateSIRecordOptimized(RiRecord siRecord) throws Exception {
        logger.info("Starting optimized SI record update for RISN: {}", siRecord.getRisn());
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Use Spring-managed session with proper transaction handling
            updateSIRecordWithAudit(session, siRecord);
            
            logger.info("Successfully updated SI record for RISN: {}", siRecord.getRisn());
            
        } catch (LockAcquisitionException | PessimisticLockException e) {
            logger.warn("Lock acquisition failed for RISN: {}, attempt will be retried", 
                       siRecord.getRisn(), e);
            throw e; // Let Spring Retry handle this
            
        } catch (Exception e) {
            logger.error("Failed to update SI record for RISN: {}", siRecord.getRisn(), e);
            throw e;
        }
    }

    /**
     * Internal method to update SI record with audit trail
     * Uses consistent locking order to prevent deadlocks
     */
    private void updateSIRecordWithAudit(Session session, RiRecord siRecord) throws Exception {
        // Acquire locks in consistent order: RISN ascending to prevent deadlocks
        RiRecord existingRecord = session.get(RiRecord.class, siRecord.getRisn(), 
                                            org.hibernate.LockMode.PESSIMISTIC_WRITE);
        
        if (existingRecord == null) {
            throw new IllegalArgumentException("SI Record not found for RISN: " + siRecord.getRisn());
        }
        
        // Create audit record before update
        RiRecordAudit riRecordAudit = new RiRecordAudit();
        BeanUtils.copyProperties(riRecordAudit, siRecord);
        
        // Update record
        session.merge(siRecord);
        
        // Save audit record
        session.save(riRecordAudit);
        
        // Force flush to detect constraint violations early
        session.flush();
    }

    /**
     * Batch update method for multiple SI records
     * Optimized for high-throughput scenarios
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 60, // 60 seconds for batch operations
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void batchUpdateSIRecords(java.util.List<RiRecord> siRecords) throws Exception {
        logger.info("Starting batch update for {} SI records", siRecords.size());
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Sort by RISN to ensure consistent lock ordering
            siRecords.sort((r1, r2) -> Long.compare(r1.getRisn(), r2.getRisn()));
            
            int batchSize = 50; // Process in batches to avoid memory issues
            for (int i = 0; i < siRecords.size(); i++) {
                updateSIRecordWithAudit(session, siRecords.get(i));
                
                // Flush and clear session periodically
                if (i % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            
            logger.info("Successfully completed batch update for {} SI records", siRecords.size());
            
        } catch (Exception e) {
            logger.error("Batch update failed for SI records", e);
            throw e;
        }
    }

    /**
     * Original method preserved for backward compatibility
     * Delegates to optimized version
     */
    @Deprecated
    public void UpdateSIRecord(RiRecord siRecord) throws Exception {
        updateSIRecordOptimized(siRecord);
    }

    /**
     * Transaction health check method
     * Used for monitoring and diagnostics
     */
    @Transactional(readOnly = true, timeout = 5)
    public boolean isTransactionHealthy() {
        try {
            Session session = sessionFactory.getCurrentSession();
            // Simple query to test connection
            session.createNativeQuery("SELECT 1").uniqueResult();
            return true;
        } catch (Exception e) {
            logger.warn("Transaction health check failed", e);
            return false;
        }
    }

    /**
     * Get transaction statistics for monitoring
     */
    public TransactionStats getTransactionStats() {
        // Implementation would include metrics collection
        return new TransactionStats();
    }
    
    // Inner class for transaction statistics
    public static class TransactionStats {
        private long totalTransactions = 0;
        private long successfulTransactions = 0;
        private long failedTransactions = 0;
        private long retryAttempts = 0;
        private double averageExecutionTime = 0.0;
        
        // Getters and setters...
        public long getTotalTransactions() { return totalTransactions; }
        public long getSuccessfulTransactions() { return successfulTransactions; }
        public long getFailedTransactions() { return failedTransactions; }
        public long getRetryAttempts() { return retryAttempts; }
        public double getAverageExecutionTime() { return averageExecutionTime; }
    }
}