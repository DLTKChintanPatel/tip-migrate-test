// Optimized RiCriteriaDAO with proper transaction handling
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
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
import java.util.List;
import java.util.concurrent.locks.ReentrantReadWriteLock;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "RiCriteriaDAO")
public class RiCriteriaDAO_Optimized extends BaseDAO {
    
    private static final Logger logger = LogManager.getLogger(RiCriteriaDAO_Optimized.class);
    private static final int MAX_RETRY_ATTEMPTS = 3;
    private static final long RETRY_DELAY_MS = 1000;
    
    // Read-write lock for criteria operations to prevent conflicts
    private final ReentrantReadWriteLock criteriaLock = new ReentrantReadWriteLock();
    
    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Optimized saveUpdateRiSpecCriteria method with proper transaction handling
     * - Uses Spring's declarative transaction management
     * - Implements retry logic for deadlocks
     * - Proper isolation level and timeout configuration
     * - Enhanced error handling and logging
     * - Thread-safe operations for concurrent criteria updates
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 45, // 45 seconds timeout for criteria operations
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class, SQLException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void saveUpdateRiSpecCriteriaOptimized(RiCriteria riSpecCriteria, boolean isNew, 
                                                 List<RiCritRequiredTools> requiredToolsList) throws Exception {
        
        logger.info("Starting optimized criteria save/update for code: {}, new: {}", 
                   riSpecCriteria.getCritCode(), isNew);
        
        long startTime = System.currentTimeMillis();
        
        // Use write lock for thread safety during criteria modifications
        criteriaLock.writeLock().lock();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Generate next ID if new criteria
            if (isNew && (riSpecCriteria.getCritSn() == null || riSpecCriteria.getCritSn().equals(0L))) {
                ZNextId zNextIdRiCrit = getNext("RI_CRITERIA", riSpecCriteria.getBusinessUnit(), "CRIT_SN");
                riSpecCriteria.setCritSn(zNextIdRiCrit.getNextId());
                logger.debug("Generated new CRIT_SN: {}", riSpecCriteria.getCritSn());
            }
            
            // Save or update criteria with proper locking
            saveOrUpdateCriteriaWithTools(session, riSpecCriteria, isNew, requiredToolsList);
            
            long executionTime = System.currentTimeMillis() - startTime;
            logger.info("Successfully saved/updated criteria {} in {}ms", 
                       riSpecCriteria.getCritCode(), executionTime);
            
        } catch (LockAcquisitionException | PessimisticLockException e) {
            logger.warn("Lock acquisition failed for criteria {}, attempt will be retried", 
                       riSpecCriteria.getCritCode(), e);
            throw e; // Let Spring Retry handle this
            
        } catch (Exception e) {
            logger.error("Failed to save/update criteria {}", riSpecCriteria.getCritCode(), e);
            throw e;
            
        } finally {
            criteriaLock.writeLock().unlock();
        }
    }

    /**
     * Internal method to save or update criteria with required tools
     * Uses pessimistic locking to prevent concurrent modifications
     */
    private void saveOrUpdateCriteriaWithTools(Session session, RiCriteria riSpecCriteria, 
                                              boolean isNew, List<RiCritRequiredTools> requiredToolsList) 
                                              throws Exception {
        
        if (!isNew) {
            // For updates, acquire pessimistic lock to prevent concurrent modifications
            RiCriteria existingCriteria = session.get(RiCriteria.class, 
                                                     riSpecCriteria.getRiCriteriaPk(), 
                                                     org.hibernate.LockMode.PESSIMISTIC_WRITE);
            
            if (existingCriteria == null) {
                throw new IllegalArgumentException("Criteria not found for update: " + 
                                                 riSpecCriteria.getCritCode());
            }
        }
        
        // Save or update the criteria
        if (isNew) {
            session.save(riSpecCriteria);
        } else {
            session.update(riSpecCriteria);
        }
        
        // Handle required tools if provided
        if (!isNull(requiredToolsList) && !requiredToolsList.isEmpty()) {
            saveRequiredToolListOptimized(session, riSpecCriteria, requiredToolsList);
        }
        
        // Force flush to detect constraint violations early
        session.flush();
    }

    /**
     * Optimized method to save required tools list
     * Handles batch operations efficiently
     */
    private void saveRequiredToolListOptimized(Session session, RiCriteria riSpecCriteria, 
                                              List<RiCritRequiredTools> requiredToolsList) {
        
        logger.debug("Saving {} required tools for criteria {}", 
                    requiredToolsList.size(), riSpecCriteria.getCritCode());
        
        // Batch process tools for better performance
        int batchSize = 20;
        for (int i = 0; i < requiredToolsList.size(); i++) {
            RiCritRequiredTools item = requiredToolsList.get(i);
            
            // Set criteria relationship fields
            item.setCritCode(riSpecCriteria.getCritCode());
            item.setCritSn(riSpecCriteria.getCritSn());
            item.setCritRev(riSpecCriteria.getCritRev());
            item.setBusinessUnit(riSpecCriteria.getBusinessUnit());
            
            session.save(item);
            
            // Flush periodically to avoid memory issues
            if (i % batchSize == 0) {
                session.flush();
            }
        }
    }

    /**
     * Batch processing method for multiple criteria updates
     * Optimized for high-throughput scenarios with proper deadlock prevention
     */
    @Transactional(
        isolation = Isolation.READ_COMMITTED,
        propagation = Propagation.REQUIRED,
        timeout = 120, // 2 minutes for batch operations
        rollbackFor = Exception.class
    )
    @Retryable(
        value = {LockAcquisitionException.class, PessimisticLockException.class},
        maxAttempts = MAX_RETRY_ATTEMPTS,
        backoff = @Backoff(delay = RETRY_DELAY_MS, multiplier = 2.0)
    )
    public void batchSaveUpdateCriteria(List<CriteriaUpdateRequest> criteriaRequests) throws Exception {
        logger.info("Starting batch criteria update for {} items", criteriaRequests.size());
        
        criteriaLock.writeLock().lock();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Sort by criteria code to ensure consistent lock ordering and prevent deadlocks
            criteriaRequests.sort((r1, r2) -> r1.criteria.getCritCode().compareTo(r2.criteria.getCritCode()));
            
            int batchSize = 25; // Smaller batch size for criteria due to complexity
            for (int i = 0; i < criteriaRequests.size(); i++) {
                CriteriaUpdateRequest request = criteriaRequests.get(i);
                
                saveOrUpdateCriteriaWithTools(session, request.criteria, request.isNew, 
                                            request.requiredToolsList);
                
                // Flush and clear session periodically
                if (i % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            
            logger.info("Successfully completed batch criteria update for {} items", 
                       criteriaRequests.size());
            
        } catch (Exception e) {
            logger.error("Batch criteria update failed", e);
            throw e;
            
        } finally {
            criteriaLock.writeLock().unlock();
        }
    }

    /**
     * Thread-safe method for reading criteria
     * Uses read lock to allow concurrent reads while preventing writes
     */
    @Transactional(
        readOnly = true,
        isolation = Isolation.READ_COMMITTED,
        timeout = 15
    )
    public RiCriteria getRiSpecCriteriaThreadSafe(String critCode, String busUnit, long riCriteriaPk) {
        criteriaLock.readLock().lock();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            return session.createQuery(
                "FROM RiCriteria WHERE businessUnit = :busUnit AND critCode = :critCode " +
                "AND RStatus = 'A' AND riCriteriaPk = :riCriteriaPk", RiCriteria.class)
                .setParameter("busUnit", busUnit)
                .setParameter("critCode", critCode)
                .setParameter("riCriteriaPk", riCriteriaPk)
                .uniqueResult();
                
        } finally {
            criteriaLock.readLock().unlock();
        }
    }

    /**
     * Concurrent-safe method for criteria deletion
     * Implements soft delete with proper audit trail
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
    public void softDeleteCriteriaOptimized(String critCode, String businessUnit, 
                                           long riCriteriaPk, String deletedBy) throws Exception {
        
        logger.info("Starting soft delete for criteria: {}", critCode);
        
        criteriaLock.writeLock().lock();
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Acquire pessimistic lock for deletion
            RiCriteria criteria = session.get(RiCriteria.class, riCriteriaPk, 
                                             org.hibernate.LockMode.PESSIMISTIC_WRITE);
            
            if (criteria == null) {
                throw new IllegalArgumentException("Criteria not found for deletion: " + critCode);
            }
            
            // Soft delete - mark as inactive
            criteria.setRStatus("I");
            criteria.setWhoModified(deletedBy);
            criteria.setCritDate(new java.util.Date());
            
            session.update(criteria);
            session.flush();
            
            logger.info("Successfully soft deleted criteria: {}", critCode);
            
        } catch (Exception e) {
            logger.error("Failed to soft delete criteria: {}", critCode, e);
            throw e;
            
        } finally {
            criteriaLock.writeLock().unlock();
        }
    }

    /**
     * Original method preserved for backward compatibility
     */
    @Deprecated
    public void saveUpdateRiSpecCriteria(RiCriteria riSpecCriteria, boolean isNew, 
                                        List<RiCritRequiredTools> requiredToolsList) throws Exception {
        saveUpdateRiSpecCriteriaOptimized(riSpecCriteria, isNew, requiredToolsList);
    }

    /**
     * Transaction health monitoring method
     */
    @Transactional(readOnly = true, timeout = 5)
    public CriteriaTransactionHealth getTransactionHealth() {
        try {
            Session session = sessionFactory.getCurrentSession();
            
            // Test query to verify database connectivity
            long criteriaCount = (Long) session.createQuery(
                "SELECT COUNT(*) FROM RiCriteria WHERE RStatus = 'A'")
                .uniqueResult();
            
            return new CriteriaTransactionHealth(true, criteriaCount, 
                                               criteriaLock.getReadLockCount(),
                                               criteriaLock.isWriteLocked());
                                               
        } catch (Exception e) {
            logger.warn("Criteria transaction health check failed", e);
            return new CriteriaTransactionHealth(false, 0, 0, false);
        }
    }

    // Helper class for batch operations
    public static class CriteriaUpdateRequest {
        public final RiCriteria criteria;
        public final boolean isNew;
        public final List<RiCritRequiredTools> requiredToolsList;
        
        public CriteriaUpdateRequest(RiCriteria criteria, boolean isNew, 
                                   List<RiCritRequiredTools> requiredToolsList) {
            this.criteria = criteria;
            this.isNew = isNew;
            this.requiredToolsList = requiredToolsList;
        }
    }

    // Health monitoring class
    public static class CriteriaTransactionHealth {
        private final boolean healthy;
        private final long activeCriteriaCount;
        private final int activeReadLocks;
        private final boolean writeLocksActive;
        
        public CriteriaTransactionHealth(boolean healthy, long activeCriteriaCount, 
                                       int activeReadLocks, boolean writeLocksActive) {
            this.healthy = healthy;
            this.activeCriteriaCount = activeCriteriaCount;
            this.activeReadLocks = activeReadLocks;
            this.writeLocksActive = writeLocksActive;
        }
        
        // Getters
        public boolean isHealthy() { return healthy; }
        public long getActiveCriteriaCount() { return activeCriteriaCount; }
        public int getActiveReadLocks() { return activeReadLocks; }
        public boolean isWriteLocksActive() { return writeLocksActive; }
    }
}