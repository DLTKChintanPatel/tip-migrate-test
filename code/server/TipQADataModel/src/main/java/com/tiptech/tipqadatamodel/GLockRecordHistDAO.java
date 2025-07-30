package com.tiptech.tipqadatamodel;

import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

/**
 * Data Access Object for G_LOCK_RECORD_HIST table operations.
 * Provides access to lock history for auditing and debugging purposes.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Repository
public class GLockRecordHistDAO extends BaseDAO<GLockRecordHist> {
    
    public GLockRecordHistDAO() {
        super(GLockRecordHist.class);
    }
    
    /**
     * Get lock history for a specific record
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecordHist> findHistoryByRecord(String moduleCode, Long recordSn, String businessUnit) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecordHist.class);
        criteria.add(Restrictions.eq("moduleCode", moduleCode));
        criteria.add(Restrictions.eq("recordSn", recordSn));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.addOrder(Order.desc("dateModified"));
        
        return criteria.list();
    }
    
    /**
     * Get lock history for a specific lock
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecordHist> findHistoryByLock(Long lockPk) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecordHist.class);
        criteria.add(Restrictions.eq("lockPk", lockPk));
        criteria.addOrder(Order.desc("dateModified"));
        
        return criteria.list();
    }
    
    /**
     * Get lock history for a user
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecordHist> findHistoryByUser(String loginId, String businessUnit, int maxResults) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecordHist.class);
        criteria.add(Restrictions.eq("loginId", loginId));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.addOrder(Order.desc("dateModified"));
        criteria.setMaxResults(maxResults);
        
        return criteria.list();
    }
    
    /**
     * Get recent lock history for monitoring
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecordHist> findRecentHistory(String businessUnit, int maxResults) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecordHist.class);
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        criteria.addOrder(Order.desc("dateModified"));
        criteria.setMaxResults(maxResults);
        
        return criteria.list();
    }
    
    /**
     * Get lock history by action type
     */
    @SuppressWarnings("unchecked")
    public List<GLockRecordHist> findHistoryByAction(String actionType, String businessUnit, Date fromDate, Date toDate) {
        Criteria criteria = getCurrentSession().createCriteria(GLockRecordHist.class);
        criteria.add(Restrictions.eq("actionType", actionType));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));
        
        if (fromDate != null) {
            criteria.add(Restrictions.ge("dateModified", fromDate));
        }
        if (toDate != null) {
            criteria.add(Restrictions.le("dateModified", toDate));
        }
        
        criteria.addOrder(Order.desc("dateModified"));
        
        return criteria.list();
    }
    
    /**
     * Get lock activity statistics for a time period
     */
    public Object[] getLockActivityStats(String businessUnit, Date fromDate, Date toDate) {
        String hql = "SELECT COUNT(*), " +
                    "SUM(CASE WHEN actionType = :acquire THEN 1 ELSE 0 END), " +
                    "SUM(CASE WHEN actionType = :release THEN 1 ELSE 0 END), " +
                    "SUM(CASE WHEN actionType = :timeout THEN 1 ELSE 0 END), " +
                    "SUM(CASE WHEN actionType = :forceRelease THEN 1 ELSE 0 END), " +
                    "COUNT(DISTINCT loginId), " +
                    "COUNT(DISTINCT moduleCode) " +
                    "FROM GLockRecordHist WHERE businessUnit = :businessUnit " +
                    "AND dateModified BETWEEN :fromDate AND :toDate";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("acquire", GLockRecord.ACTION_TYPE_ACQUIRE);
        query.setParameter("release", GLockRecord.ACTION_TYPE_RELEASE);
        query.setParameter("timeout", GLockRecord.ACTION_TYPE_TIMEOUT);
        query.setParameter("forceRelease", GLockRecord.ACTION_TYPE_FORCE_RELEASE);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("fromDate", fromDate);
        query.setParameter("toDate", toDate);
        
        return (Object[]) query.uniqueResult();
    }
    
    /**
     * Find problematic patterns - users with frequent force releases
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> findProblematicUsers(String businessUnit, Date sinceDate, int minForceReleases) {
        String hql = "SELECT loginId, COUNT(*) as forceReleaseCount " +
                    "FROM GLockRecordHist WHERE businessUnit = :businessUnit " +
                    "AND actionType = :forceRelease AND dateModified >= :sinceDate " +
                    "GROUP BY loginId HAVING COUNT(*) >= :minCount " +
                    "ORDER BY COUNT(*) DESC";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("forceRelease", GLockRecord.ACTION_TYPE_FORCE_RELEASE);
        query.setParameter("sinceDate", sinceDate);
        query.setParameter("minCount", (long) minForceReleases);
        
        return query.list();
    }
    
    /**
     * Find most locked records - records with high lock activity
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> findMostLockedRecords(String businessUnit, Date sinceDate, int minLockCount) {
        String hql = "SELECT moduleCode, recordSn, COUNT(*) as lockCount " +
                    "FROM GLockRecordHist WHERE businessUnit = :businessUnit " +
                    "AND actionType = :acquire AND dateModified >= :sinceDate " +
                    "GROUP BY moduleCode, recordSn HAVING COUNT(*) >= :minCount " +
                    "ORDER BY COUNT(*) DESC";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("acquire", GLockRecord.ACTION_TYPE_ACQUIRE);
        query.setParameter("sinceDate", sinceDate);
        query.setParameter("minCount", (long) minLockCount);
        
        return query.list();
    }
    
    /**
     * Clean up old history records (for maintenance)
     */
    public int deleteOldHistory(Date beforeDate) {
        String hql = "DELETE FROM GLockRecordHist WHERE dateModified < :beforeDate";
        
        Query query = getCurrentSession().createQuery(hql);
        query.setParameter("beforeDate", beforeDate);
        
        return query.executeUpdate();
    }
    
    /**
     * Create history entry for lock operation
     */
    public GLockRecordHist createHistoryEntry(GLockRecord lockRecord, String actionType, String whoModified) {
        GLockRecordHist historyEntry = new GLockRecordHist(lockRecord, actionType);
        historyEntry.setWhoModified(whoModified);
        historyEntry.setDateModified(new Date());
        
        return save(historyEntry);
    }
}