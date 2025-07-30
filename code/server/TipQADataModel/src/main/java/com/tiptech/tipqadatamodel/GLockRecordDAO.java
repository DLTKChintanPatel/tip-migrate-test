package com.tiptech.tipqadatamodel;

import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

/**
 * Data Access Object for G_LOCK_RECORD table operations.
 * Provides CRUD operations and lock-specific queries for server-side lock management.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Repository
public class GLockRecordDAO extends BaseDAO<GLockRecord> {
    
    public GLockRecordDAO() {
        super(GLockRecord.class);
    }
    
    /**
     * Find an active lock for a specific record
     */
    public GLockRecord findActiveLockByRecord(String moduleCode, Long recordSn, String businessUnit) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecord.class);
        criteria.add(Restrictions.eq("moduleCode", moduleCode));
        criteria.add(Restrictions.eq("recordSn", recordSn));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.add(Restrictions.eq("lockStatus", GLockRecord.LOCK_STATUS_LOCKED));
        
        return (GLockRecord) criteria.uniqueResult();
    }
    
    /**
     * Find all active locks for a user
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findActiveLocksByUser(String loginId, String businessUnit) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecord.class);
        criteria.add(Restrictions.eq("loginId", loginId));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.add(Restrictions.eq("lockStatus", GLockRecord.LOCK_STATUS_LOCKED));
        criteria.addOrder(Order.desc("lockTimestamp"));
        
        return criteria.list();
    }
    
    /**
     * Find all active locks for a session
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findActiveLocksBySession(String sessionId, String businessUnit) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecord.class);
        criteria.add(Restrictions.eq("sessionId", sessionId));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.add(Restrictions.eq("lockStatus", GLockRecord.LOCK_STATUS_LOCKED));
        criteria.addOrder(Order.desc("lockTimestamp"));
        
        return criteria.list();
    }
    
    /**
     * Find all expired locks based on timeout
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findExpiredLocks() {
        String hql = "FROM GLockRecord l WHERE l.lockStatus = :status " +
                    "AND l.lockTimestamp < :expiredBefore";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("status", GLockRecord.LOCK_STATUS_LOCKED);
        
        // Calculate cutoff time - locks older than their timeout period
        // Using a conservative approach of checking locks older than 1 hour
        Date expiredBefore = new Date(System.currentTimeMillis() - (60 * 60 * 1000));
        query.setParameter("expiredBefore", expiredBefore);
        
        return query.list();
    }
    
    /**
     * Find locks that need heartbeat updates
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findLocksNeedingHeartbeat() {
        String hql = "FROM GLockRecord l WHERE l.lockStatus = :status " +
                    "AND (l.lastHeartbeat IS NULL OR l.lastHeartbeat < :heartbeatBefore)";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("status", GLockRecord.LOCK_STATUS_LOCKED);
        
        // Find locks that haven't been updated in 80% of timeout period
        Date heartbeatBefore = new Date(System.currentTimeMillis() - (24 * 60 * 1000)); // 24 minutes for 30 min default timeout
        query.setParameter("heartbeatBefore", heartbeatBefore);
        
        return query.list();
    }
    
    /**
     * Find all active locks for a server node
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findActiveLocksByNode(String nodeId) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecord.class);
        criteria.add(Restrictions.eq("nodeId", nodeId));
        criteria.add(Restrictions.eq("lockStatus", GLockRecord.LOCK_STATUS_LOCKED));
        criteria.addOrder(Order.desc("lockTimestamp"));
        
        return criteria.list();
    }
    
    /**
     * Find all locks for a specific module
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecord> findLocksByModule(String moduleCode, String businessUnit) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecord.class);
        criteria.add(Restrictions.eq("moduleCode", moduleCode));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.addOrder(Order.desc("lockTimestamp"));
        
        return criteria.list();
    }
    
    /**
     * Count active locks for a user
     */
    public Long countActiveLocksByUser(String loginId, String businessUnit) {
        String hql = "SELECT COUNT(*) FROM GLockRecord l WHERE l.loginId = :loginId " +
                    "AND l.businessUnit = :businessUnit AND l.lockStatus = :status";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("status", GLockRecord.LOCK_STATUS_LOCKED);
        
        return (Long) query.uniqueResult();
    }
    
    /**
     * Release all locks for a user session (used when session expires)
     */
    public int releaseAllLocksBySession(String sessionId, String businessUnit, String whoModified) {
        String hql = "UPDATE GLockRecord SET lockStatus = :newStatus, " +
                    "dateModified = :dateModified, whoModified = :whoModified " +
                    "WHERE sessionId = :sessionId AND businessUnit = :businessUnit " +
                    "AND lockStatus = :currentStatus";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("newStatus", GLockRecord.LOCK_STATUS_UNLOCKED);
        query.setParameter("dateModified", new Date());
        query.setParameter("whoModified", whoModified);
        query.setParameter("sessionId", sessionId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("currentStatus", GLockRecord.LOCK_STATUS_LOCKED);
        
        return query.executeUpdate();
    }
    
    /**
     * Force release expired locks
     */
    public int forceReleaseExpiredLocks(String whoModified) {
        String hql = "UPDATE GLockRecord SET lockStatus = :expiredStatus, " +
                    "dateModified = :dateModified, whoModified = :whoModified " +
                    "WHERE lockStatus = :currentStatus " +
                    "AND lockTimestamp < :expiredBefore";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("expiredStatus", GLockRecord.LOCK_STATUS_EXPIRED);
        query.setParameter("dateModified", new Date());
        query.setParameter("whoModified", whoModified);
        query.setParameter("currentStatus", GLockRecord.LOCK_STATUS_LOCKED);
        
        // Force release locks older than 2 hours (emergency cleanup)
        Date expiredBefore = new Date(System.currentTimeMillis() - (2 * 60 * 60 * 1000));
        query.setParameter("expiredBefore", expiredBefore);
        
        return query.executeUpdate();
    }
    
    /**
     * Update heartbeat for a lock
     */
    public int updateLockHeartbeat(Long lockPk, String whoModified) {
        String hql = "UPDATE GLockRecord SET lastHeartbeat = :heartbeat, " +
                    "dateModified = :dateModified, whoModified = :whoModified " +
                    "WHERE lockPk = :lockPk AND lockStatus = :status";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("heartbeat", new Date());
        query.setParameter("dateModified", new Date());
        query.setParameter("whoModified", whoModified);
        query.setParameter("lockPk", lockPk);
        query.setParameter("status", GLockRecord.LOCK_STATUS_LOCKED);
        
        return query.executeUpdate();
    }
    
    /**
     * Get lock statistics for monitoring
     */
    public Object[] getLockStatistics(String businessUnit) {
        String hql = "SELECT COUNT(*), " +
                    "SUM(CASE WHEN lockStatus = :locked THEN 1 ELSE 0 END), " +
                    "SUM(CASE WHEN lockStatus = :expired THEN 1 ELSE 0 END), " +
                    "COUNT(DISTINCT loginId), " +
                    "COUNT(DISTINCT moduleCode) " +
                    "FROM GLockRecord WHERE businessUnit = :businessUnit";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("locked", GLockRecord.LOCK_STATUS_LOCKED);
        query.setParameter("expired", GLockRecord.LOCK_STATUS_EXPIRED);
        query.setParameter("businessUnit", businessUnit);
        
        return (Object[]) query.uniqueResult();
    }
}