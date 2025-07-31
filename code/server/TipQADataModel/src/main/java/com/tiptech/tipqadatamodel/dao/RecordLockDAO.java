package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RecordLock;
import com.tiptech.tipqadatamodel.domain.LockConflict;
import com.tiptech.tipqadatamodel.dto.LockRequestDTO;
import com.tiptech.tipqadatamodel.dto.LockResponseDTO;
import com.tiptech.tipqadatamodel.dto.LockStatusDTO;
import com.tiptech.tipqadatamodel.dto.LockHolderInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.denull;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "RecordLockDAO")
@Transactional
public class RecordLockDAO extends BaseDAO {

    private static final Logger logger = LogManager.getLogger(RecordLockDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    private static final int DEFAULT_LOCK_TIMEOUT_MINUTES = 30;
    private static final int CLEANUP_BATCH_SIZE = 100;
    private static final String LOCK_STATUS_ACTIVE = "ACTIVE";
    private static final String LOCK_STATUS_EXPIRED = "EXPIRED";
    private static final String LOCK_STATUS_RELEASED = "RELEASED";

    public RecordLock acquireLock(LockRequestDTO request, String userId) {
        if (request == null || isNullorEmpty(request.getRecordType()) || 
            isNullorEmpty(request.getRecordId()) || isNullorEmpty(userId)) {
            throw new IllegalArgumentException("Required lock parameters are missing");
        }

        Session session = sessionFactory.getCurrentSession();
        Transaction transaction = session.beginTransaction();
        
        try {
            // Check for existing active locks
            List<RecordLock> existingLocks = getActiveLocks(request.getRecordType(), request.getRecordId());
            
            // Validate lock compatibility
            if (!canAcquireLock(existingLocks, request, userId)) {
                // Create conflict record
                createLockConflict(request, userId, existingLocks);
                transaction.rollback();
                return null;
            }

            // Create new lock
            RecordLock newLock = new RecordLock(
                request.getRecordType(),
                request.getRecordId(),
                userId,
                request.getSessionId(),
                denull(request.getLockType(), "WRITE")
            );

            // Set additional properties
            newLock.setClientIp(request.getClientIp());
            newLock.setUserAgent(request.getUserAgent());
            newLock.setRecordVersion(request.getRecordVersion());
            newLock.setBusinessUnit(request.getBusinessUnit());
            
            // Calculate expiry time
            int timeoutMinutes = request.getLockTimeoutMinutes() != null ? 
                request.getLockTimeoutMinutes() : DEFAULT_LOCK_TIMEOUT_MINUTES;
            Date expiryTime = new Date(System.currentTimeMillis() + TimeUnit.MINUTES.toMillis(timeoutMinutes));
            newLock.setExpiryTime(expiryTime);

            // Save the lock
            session.persist(newLock);
            transaction.commit();
            
            return newLock;
            
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw new RuntimeException("Failed to acquire lock: " + e.getMessage(), e);
        }
    }

    public boolean releaseLock(String recordType, String recordId, String userId, String sessionId) {
        if (isNullorEmpty(recordType) || isNullorEmpty(recordId) || isNullorEmpty(userId)) {
            return false;
        }

        Session session = sessionFactory.getCurrentSession();
        
        try {
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaQuery<RecordLock> cq = cb.createQuery(RecordLock.class);
            Root<RecordLock> root = cq.from(RecordLock.class);
            
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("recordType"), recordType));
            predicates.add(cb.equal(root.get("recordId"), recordId));
            predicates.add(cb.equal(root.get("userId"), userId));
            predicates.add(cb.equal(root.get("lockStatus"), LOCK_STATUS_ACTIVE));
            
            if (!isNullorEmpty(sessionId)) {
                predicates.add(cb.equal(root.get("sessionId"), sessionId));
            }
            
            cq.where(predicates.toArray(new Predicate[0]));
            
            List<RecordLock> locks = session.createQuery(cq).getResultList();
            
            for (RecordLock lock : locks) {
                lock.setLockStatus(LOCK_STATUS_RELEASED);
                lock.setUpdatedBy(userId);
                lock.setUpdatedDate(new Date());
                session.merge(lock);
            }
            
            return !locks.isEmpty();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to release lock: " + e.getMessage(), e);
        }
    }

    public boolean releaseLockById(Long lockId, String userId) {
        if (lockId == null || isNullorEmpty(userId)) {
            return false;
        }

        Session session = sessionFactory.getCurrentSession();
        
        try {
            RecordLock lock = session.get(RecordLock.class, lockId);
            if (lock != null && LOCK_STATUS_ACTIVE.equals(lock.getLockStatus())) {
                lock.setLockStatus(LOCK_STATUS_RELEASED);
                lock.setUpdatedBy(userId);
                lock.setUpdatedDate(new Date());
                session.merge(lock);
                return true;
            }
            return false;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to release lock by ID: " + e.getMessage(), e);
        }
    }

    public boolean updateLockActivity(String recordType, String recordId, String userId, String sessionId) {
        if (isNullorEmpty(recordType) || isNullorEmpty(recordId) || isNullorEmpty(userId)) {
            return false;
        }

        Session session = sessionFactory.getCurrentSession();
        
        try {
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaQuery<RecordLock> cq = cb.createQuery(RecordLock.class);
            Root<RecordLock> root = cq.from(RecordLock.class);
            
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("recordType"), recordType));
            predicates.add(cb.equal(root.get("recordId"), recordId));
            predicates.add(cb.equal(root.get("userId"), userId));
            predicates.add(cb.equal(root.get("lockStatus"), LOCK_STATUS_ACTIVE));
            
            if (!isNullorEmpty(sessionId)) {
                predicates.add(cb.equal(root.get("sessionId"), sessionId));
            }
            
            cq.where(predicates.toArray(new Predicate[0]));
            
            List<RecordLock> locks = session.createQuery(cq).getResultList();
            
            for (RecordLock lock : locks) {
                lock.updateLastActivity();
                lock.setUpdatedBy(userId);
                session.merge(lock);
            }
            
            return !locks.isEmpty();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to update lock activity: " + e.getMessage(), e);
        }
    }

    public List<RecordLock> getActiveLocks(String recordType, String recordId) {
        Session session = sessionFactory.getCurrentSession();
        
        try {
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaQuery<RecordLock> cq = cb.createQuery(RecordLock.class);
            Root<RecordLock> root = cq.from(RecordLock.class);
            
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("recordType"), recordType));
            predicates.add(cb.equal(root.get("recordId"), recordId));
            predicates.add(cb.equal(root.get("lockStatus"), LOCK_STATUS_ACTIVE));
            predicates.add(cb.greaterThan(root.get("expiryTime"), new Date()));
            
            cq.where(predicates.toArray(new Predicate[0]));
            cq.orderBy(cb.asc(root.get("acquiredTime")));
            
            return session.createQuery(cq).getResultList();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to get active locks: " + e.getMessage(), e);
        }
    }

    public List<RecordLock> getLocksForUser(String userId, String sessionId) {
        Session session = sessionFactory.getCurrentSession();
        
        try {
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaQuery<RecordLock> cq = cb.createQuery(RecordLock.class);
            Root<RecordLock> root = cq.from(RecordLock.class);
            
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("userId"), userId));
            predicates.add(cb.equal(root.get("lockStatus"), LOCK_STATUS_ACTIVE));
            
            if (!isNullorEmpty(sessionId)) {
                predicates.add(cb.equal(root.get("sessionId"), sessionId));
            }
            
            cq.where(predicates.toArray(new Predicate[0]));
            cq.orderBy(cb.desc(root.get("lastActivityTime")));
            
            return session.createQuery(cq).getResultList();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to get locks for user: " + e.getMessage(), e);
        }
    }

    public int cleanupExpiredLocks() {
        Session session = sessionFactory.getCurrentSession();
        int cleanedCount = 0;
        
        try {
            // Find expired locks
            String hql = "FROM RecordLock WHERE lockStatus = :activeStatus AND expiryTime < :currentTime";
            Query<RecordLock> query = session.createQuery(hql, RecordLock.class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("currentTime", new Date());
            query.setMaxResults(CLEANUP_BATCH_SIZE);
            
            List<RecordLock> expiredLocks = query.list();
            
            for (RecordLock lock : expiredLocks) {
                lock.setLockStatus(LOCK_STATUS_EXPIRED);
                lock.setUpdatedDate(new Date());
                session.merge(lock);
                cleanedCount++;
            }
            
            return cleanedCount;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to cleanup expired locks: " + e.getMessage(), e);
        }
    }

    public boolean forceReleaseLock(Long lockId, String adminUserId, String reason) {
        if (lockId == null || isNullorEmpty(adminUserId)) {
            return false;
        }

        Session session = sessionFactory.getCurrentSession();
        
        try {
            RecordLock lock = session.get(RecordLock.class, lockId);
            if (lock != null && LOCK_STATUS_ACTIVE.equals(lock.getLockStatus())) {
                lock.setLockStatus(LOCK_STATUS_RELEASED);
                lock.setUpdatedBy(adminUserId);
                lock.setUpdatedDate(new Date());
                session.merge(lock);
                
                // Create audit record for forced release
                createForceReleaseAudit(lock, adminUserId, reason);
                
                return true;
            }
            return false;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to force release lock: " + e.getMessage(), e);
        }
    }

    private boolean canAcquireLock(List<RecordLock> existingLocks, LockRequestDTO request, String userId) {
        if (existingLocks.isEmpty()) {
            return true;
        }

        String requestedLockType = denull(request.getLockType(), "WRITE");
        
        for (RecordLock existingLock : existingLocks) {
            // Same user and session can always acquire lock
            if (userId.equals(existingLock.getUserId()) && 
                request.getSessionId().equals(existingLock.getSessionId())) {
                continue;
            }
            
            // Check lock type compatibility
            if ("EXCLUSIVE".equals(existingLock.getLockType()) || "EXCLUSIVE".equals(requestedLockType)) {
                return false; // Exclusive locks conflict with everything
            }
            
            if ("WRITE".equals(existingLock.getLockType()) || "WRITE".equals(requestedLockType)) {
                return false; // Write locks conflict with other write locks
            }
            
            // READ locks can coexist with other READ locks
        }
        
        return true;
    }

    private void createLockConflict(LockRequestDTO request, String userId, List<RecordLock> existingLocks) {
        Session session = sessionFactory.getCurrentSession();
        
        LockConflict conflict = new LockConflict(
            request.getRecordType(),
            request.getRecordId(),
            userId,
            request.getSessionId(),
            request.getLockType(),
            "CONCURRENT_EDIT"
        );
        
        if (!existingLocks.isEmpty()) {
            conflict.setExistingLockId(existingLocks.get(0).getLockId());
        }
        
        conflict.setClientIp(request.getClientIp());
        conflict.setCurrentRecordVersion(getCurrentRecordVersion(request.getRecordType(), request.getRecordId()));
        conflict.setRequestedRecordVersion(request.getRecordVersion());
        conflict.setConflictMessage("Lock acquisition failed due to existing active locks");
        
        session.persist(conflict);
    }

    private void createForceReleaseAudit(RecordLock lock, String adminUserId, String reason) {
        // Implementation would create an audit record for forced lock releases
        // This is a placeholder for audit functionality
    }

    public Long getCurrentRecordVersion(String recordType, String recordId) {
        // This would query the actual record to get its current version
        // Implementation depends on the specific record type
        return 1L; // Placeholder
    }

    public void updateLock(RecordLock lock) {
        Session session = sessionFactory.getCurrentSession();
        try {
            session.merge(lock);
        } catch (Exception e) {
            throw new RuntimeException("Failed to update lock: " + e.getMessage(), e);
        }
    }

    public int getTotalActiveLocks() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "SELECT COUNT(*) FROM RecordLock WHERE lockStatus = :activeStatus AND expiryTime > :currentTime";
            Query<Long> query = session.createQuery(hql, Long.class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("currentTime", new Date());
            return query.uniqueResult().intValue();
        } catch (Exception e) {
            logger.error("Error getting total active locks: {}", e.getMessage(), e);
            return 0;
        }
    }

    public int getTotalExpiredLocks() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "SELECT COUNT(*) FROM RecordLock WHERE lockStatus = :expiredStatus OR (lockStatus = :activeStatus AND expiryTime <= :currentTime)";
            Query<Long> query = session.createQuery(hql, Long.class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("expiredStatus", LOCK_STATUS_EXPIRED);
            query.setParameter("currentTime", new Date());
            return query.uniqueResult().intValue();
        } catch (Exception e) {
            logger.error("Error getting total expired locks: {}", e.getMessage(), e);
            return 0;
        }
    }

    public Map<String, Integer> getLocksPerUser() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "SELECT userId, COUNT(*) FROM RecordLock WHERE lockStatus = :activeStatus AND expiryTime > :currentTime GROUP BY userId";
            Query<Object[]> query = session.createQuery(hql, Object[].class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("currentTime", new Date());
            
            Map<String, Integer> result = new HashMap<>();
            List<Object[]> results = query.list();
            for (Object[] row : results) {
                result.put((String) row[0], ((Long) row[1]).intValue());
            }
            return result;
        } catch (Exception e) {
            logger.error("Error getting locks per user: {}", e.getMessage(), e);
            return new HashMap<>();
        }
    }

    public List<RecordLock> getLongestHeldLocks() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "FROM RecordLock WHERE lockStatus = :activeStatus AND expiryTime > :currentTime ORDER BY acquiredTime ASC";
            Query<RecordLock> query = session.createQuery(hql, RecordLock.class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("currentTime", new Date());
            query.setMaxResults(10); // Top 10 longest held locks
            return query.list();
        } catch (Exception e) {
            logger.error("Error getting longest held locks: {}", e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    public List<LockConflict> getRecentConflicts() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "FROM LockConflict ORDER BY createdDate DESC";
            Query<LockConflict> query = session.createQuery(hql, LockConflict.class);
            query.setMaxResults(50); // Last 50 conflicts
            return query.list();
        } catch (Exception e) {
            logger.error("Error getting recent conflicts: {}", e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    public Map<String, List<RecordLock>> getAllActiveLocksGroupedByUser() {
        Session session = sessionFactory.getCurrentSession();
        try {
            String hql = "FROM RecordLock WHERE lockStatus = :activeStatus AND expiryTime > :currentTime ORDER BY userId, acquiredTime";
            Query<RecordLock> query = session.createQuery(hql, RecordLock.class);
            query.setParameter("activeStatus", LOCK_STATUS_ACTIVE);
            query.setParameter("currentTime", new Date());
            
            List<RecordLock> allLocks = query.list();
            return allLocks.stream().collect(Collectors.groupingBy(RecordLock::getUserId));
        } catch (Exception e) {
            logger.error("Error getting active locks grouped by user: {}", e.getMessage(), e);
            return new HashMap<>();
        }
    }
}