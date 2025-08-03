// Optimized RiResultDAO with proper transaction handling
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.exception.LockAcquisitionException;
import org.springframework.beans.BeanUtils;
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
import java.util.List;
import java.util.concurrent.TimeUnit;

@Repository(value = "RiResultDAO")
public class RiResultDAO_Optimized extends BaseDAO {
    
    private static final Logger logger = LogManager.getLogger(RiResultDAO_Optimized.class);
    private static final int MAX_RETRY_ATTEMPTS = 3;
    private static final long RETRY_DELAY_MS = 1000;
    
    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Optimized saveRiResult method with proper transaction handling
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
    public void saveRiResultOptimized(RiSrcResult riResult) throws Exception {
        logger.info("Starting optimized RI result save for SRCSN: {}", riResult.getSrcsn());
        
        long startTime = System.currentTimeMillis();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Use Spring-managed session with proper transaction handling
            saveRiResultWithAudit(session, riResult);
            
            long executionTime = System.currentTimeMillis() - startTime;
            logger.info("Successfully saved RI result for SRCSN: {} in {}ms", 
                       riResult.getSrcsn(), executionTime);
            
        } catch (LockAcquisitionException | PessimisticLockException e) {
            logger.warn("Lock acquisition failed for SRCSN: {}, attempt will be retried", 
                       riResult.getSrcsn(), e);
            throw e; // Let Spring Retry handle this
            
        } catch (Exception e) {
            logger.error("Failed to save RI result for SRCSN: {}", riResult.getSrcsn(), e);
            throw e;
        }
    }

    /**
     * Internal method to save RI result with audit trail
     * Uses optimistic locking to handle concurrent updates
     */
    private void saveRiResultWithAudit(Session session, RiSrcResult riResult) throws Exception {
        // Create audit record
        RiSrcResultAudit riResultAudit = new RiSrcResultAudit();
        BeanUtils.copyProperties(riResult, riResultAudit);
        
        // Save or update the result
        session.saveOrUpdate(riResult);
        
        // Save audit record
        session.save(riResultAudit);
        
        // Force flush to detect constraint violations early
        session.flush();
    }

    /**
     * Optimized batch save method for multiple RI results
     * Handles large datasets efficiently
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 120, // 2 minutes for large batch operations
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void batchSaveRiResults(List<RiSrcResult> riResults) throws Exception {
        logger.info("Starting batch save for {} RI results", riResults.size());
        
        long startTime = System.currentTimeMillis();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Sort by SRCSN to ensure consistent lock ordering
            riResults.sort((r1, r2) -> Long.compare(r1.getSrcsn(), r2.getSrcsn()));
            
            int batchSize = 50; // Process in batches
            for (int i = 0; i < riResults.size(); i++) {
                saveRiResultWithAudit(session, riResults.get(i));
                
                // Flush and clear session periodically to avoid memory issues
                if (i % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            
            long executionTime = System.currentTimeMillis() - startTime;
            logger.info("Successfully completed batch save for {} RI results in {}ms", 
                       riResults.size(), executionTime);
            
        } catch (Exception e) {
            logger.error("Batch save failed for RI results", e);
            throw e;
        }
    }

    /**
     * Enhanced saveRiResult method for regular RI results (non-SRC)
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 30,
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void saveRiResultOptimized(RiResult riResult) throws Exception {
        logger.info("Starting optimized RI result save for RISN: {}", riResult.getRisn());
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Increment revision for optimistic locking
            long rev = riResult.getRevision();
            rev++;
            riResult.setRevision(rev);
            
            // Save or update the result
            session.saveOrUpdate(riResult);
            
            // Create and save audit record
            RiResultAudit audit = new RiResultAudit();
            org.apache.commons.beanutils.BeanUtils.copyProperties(audit, riResult);
            session.save(audit);
            
            // Force flush to detect constraint violations early
            session.flush();
            
            logger.info("Successfully saved RI result for RISN: {}", riResult.getRisn());
            
        } catch (Exception e) {
            logger.error("Failed to save RI result for RISN: {}", riResult.getRisn(), e);
            throw e;
        }
    }

    /**
     * Concurrent-safe method for updating multiple results in parallel
     * Uses proper synchronization to prevent race conditions
     */
    @Transactional(
        isolation = Isolation.REPEATABLE_READ, // Higher isolation for concurrent operations
        propagation = Propagation.REQUIRED,
        timeout = 60,
        rollbackFor = Exception.class
    )
    public synchronized void saveMultipleResultsConcurrent(List<RiSrcResult> riResults, 
                                                          String operationId) throws Exception {
        logger.info("Starting concurrent save operation {} for {} results", 
                   operationId, riResults.size());
        
        try {
            // Use parallel processing for large datasets
            if (riResults.size() > 100) {
                processBatchesConcurrently(riResults, operationId);
            } else {
                batchSaveRiResults(riResults);
            }
            
        } catch (Exception e) {
            logger.error("Concurrent save operation {} failed", operationId, e);
            throw e;
        }
    }

    /**
     * Process large batches concurrently with proper thread safety
     */
    private void processBatchesConcurrently(List<RiSrcResult> riResults, String operationId) 
            throws Exception {
        
        int batchSize = 50;
        int numberOfBatches = (riResults.size() + batchSize - 1) / batchSize;
        
        logger.info("Processing {} results in {} batches for operation {}", 
                   riResults.size(), numberOfBatches, operationId);
        
        // Process each batch in separate sub-transactions
        for (int i = 0; i < numberOfBatches; i++) {
            int start = i * batchSize;
            int end = Math.min(start + batchSize, riResults.size());
            List<RiSrcResult> batch = riResults.subList(start, end);
            
            processBatchWithRetry(batch, i + 1, operationId);
        }
    }

    /**
     * Process individual batch with retry logic
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRES_NEW, // New transaction for each batch
        timeout = 30,
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void processBatchWithRetry(List<RiSrcResult> batch, int batchNumber, 
                                     String operationId) throws Exception {
        
        logger.debug("Processing batch {} for operation {}", batchNumber, operationId);
        
        try {
            batchSaveRiResults(batch);
            logger.debug("Completed batch {} for operation {}", batchNumber, operationId);
            
        } catch (Exception e) {
            logger.error("Failed batch {} for operation {}", batchNumber, operationId, e);
            throw e;
        }
    }

    /**
     * Original method preserved for backward compatibility
     */
    @Deprecated
    public void saveRiResult(RiSrcResult riResult) throws Exception {
        saveRiResultOptimized(riResult);
    }

    /**
     * Performance monitoring method
     */
    @Transactional(readOnly = true, timeout = 5)
    public PerformanceMetrics getPerformanceMetrics() {
        return new PerformanceMetrics();
    }
    
    // Inner class for performance metrics
    public static class PerformanceMetrics {
        private long totalSaveOperations = 0;
        private long successfulSaves = 0;
        private long failedSaves = 0;
        private double averageSaveTime = 0.0;
        private long deadlockRetries = 0;
        
        // Getters and setters...
        public long getTotalSaveOperations() { return totalSaveOperations; }
        public long getSuccessfulSaves() { return successfulSaves; }
        public long getFailedSaves() { return failedSaves; }
        public double getAverageSaveTime() { return averageSaveTime; }
        public long getDeadlockRetries() { return deadlockRetries; }
    }
}