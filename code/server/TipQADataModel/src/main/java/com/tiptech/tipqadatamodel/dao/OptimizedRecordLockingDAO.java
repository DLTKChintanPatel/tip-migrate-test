// LINT_TAG D8E4F7A1B3C9E2F6A8D1C5B9E3F7A2D6C8A1F5B9D3E7A2C6F8B1D5A9E3C7F2A6
//Agent 9: Database Performance Optimization Agent - 2025-07-31
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaUpdate;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "OptimizedRecordLockingDAO")
@Transactional
public class OptimizedRecordLockingDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(OptimizedRecordLockingDAO.class);

    public Object[] determineRecordLockOptimized(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT /*+ INDEX(G G_LOCK_FILE_PERF_001) */ G.LOCK_BY, G.LOCK_DATE, (\n");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("    SELECT FIRSTNAME || ' ' || LASTNAME \n");
        }else{
            sql.append("    SELECT ISNULL(FIRSTNAME, '') + ' ' + ISNULL(LASTNAME, '') \n");
        }

        sql.append("    FROM AC_IDS \n");
        sql.append("    WHERE LOGINID = G.LOCK_BY) \n");
        sql.append("    AS NAME, ");
        sql.append("    G.SESSION_ID, \n");
        sql.append("    G.LOCK_SN, \n");
        sql.append("    G.MODULE_CODE, \n");
        sql.append("    G.BUSINESS_UNIT \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE G.MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND G.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND G.RECORD_LOCKED = 'T' \n");
        sql.append("AND G.LOCK_SN = :LOCKSN");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOCKSN", lockSN);
        query.setMaxResults(1);
        Object lockRecord = query.uniqueResult();
        return (Object[])lockRecord;
    }

    public Object[] determineRecordLockWithValueOptimized(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT /*+ INDEX(G G_LOCK_FILE_PERF_004) */ G.LOCK_BY, G.LOCK_DATE, (\n");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("    SELECT FIRSTNAME || ' ' || LASTNAME \n");
        }else{
            sql.append("    SELECT ISNULL(FIRSTNAME, '') + ' ' + ISNULL(LASTNAME, '') \n");
        }

        sql.append("    FROM AC_IDS \n");
        sql.append("    WHERE LOGINID = G.LOCK_BY) \n");
        sql.append("    AS NAME, \n");
        sql.append("    G.SESSION_ID \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE G.MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND G.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND G.LOCK_VALUE = :LOCK_VALUE \n");
        sql.append("AND G.RECORD_LOCKED = 'T' \n");
        sql.append("AND G.LOCK_SN = :LOCKSN");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOCK_VALUE", lockValue);
        query.setParameter("LOCKSN", lockSN);
        Object lockRecord = query.uniqueResult();
        return (Object[])lockRecord;
    }

    public int batchLockCleanup(String sessionID, Date expiredBefore) throws Exception{
        logger.info("Batch lock cleanup starting for session " + sessionID + " expired before " + expiredBefore);
        StringBuilder sql = new StringBuilder(512);
        
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("DELETE /*+ INDEX(G_LOCK_FILE G_LOCK_FILE_PERF_002) */ FROM G_LOCK_FILE \n");
        } else {
            sql.append("DELETE FROM G_LOCK_FILE \n");
        }
        
        sql.append("WHERE SESSION_ID = :SESSION_ID \n");
        sql.append("AND LOCK_DATE < :EXPIRED_BEFORE \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SESSION_ID", sessionID);
        query.setParameter("EXPIRED_BEFORE", expiredBefore);
        int deletedCount = query.executeUpdate();
        logger.info("Batch lock cleanup completed. Removed " + deletedCount + " expired locks");
        return deletedCount;
    }

    public List<Object[]> getUserActiveLocks(String loginId, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT /*+ INDEX(G G_LOCK_FILE_PERF_003) */ G.LOCK_SN, G.MODULE_CODE, G.LOCK_DATE, G.SESSION_ID, G.LOCK_VALUE \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE G.LOCK_BY = :LOCK_BY \n");
        sql.append("AND G.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND G.RECORD_LOCKED = 'T' \n");
        sql.append("ORDER BY G.LOCK_DATE DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("LOCK_BY", loginId);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        return query.getResultList();
    }

    public boolean bulkUnlockBySession(String sessionID, String businessUnit) throws Exception{
        logger.info("Bulk unlock by session starting for session " + sessionID);
        StringBuilder sql = new StringBuilder(512);
        
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("UPDATE /*+ INDEX(G_LOCK_FILE G_LOCK_FILE_PERF_002) */ G_LOCK_FILE \n");
        } else {
            sql.append("UPDATE G_LOCK_FILE \n");
        }
        
        sql.append("SET RECORD_LOCKED = 'F', LOCKED_FOR_OFFLINE = 'F' \n");
        sql.append("WHERE SESSION_ID = :SESSION_ID \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SESSION_ID", sessionID);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        int updateCount = query.executeUpdate();
        logger.info("Bulk unlock completed. Updated " + updateCount + " locks for session " + sessionID);
        return updateCount > 0;
    }

    public int getActiveLockCountByModule(String moduleCode, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT /*+ INDEX(G G_LOCK_FILE_PERF_001) */ COUNT(*) \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE G.MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND G.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND G.RECORD_LOCKED = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Number result = (Number) query.uniqueResult();
        return result != null ? result.intValue() : 0;
    }

    public List<Object[]> getOfflineLocksForCleanup(String businessUnit, Date olderThan) throws Exception{
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT /*+ INDEX(G G_LOCK_FILE_PERF_005) */ G.LOCK_SN, G.LOCK_BY, G.MODULE_CODE, G.LOCK_DATE \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE G.LOCKED_FOR_OFFLINE = 'T' \n");
        sql.append("AND G.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND G.LOCK_DATE < :OLDER_THAN \n");
        sql.append("ORDER BY G.LOCK_DATE ASC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("OLDER_THAN", olderThan);
        return query.getResultList();
    }

    public boolean optimizedDeleteLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit, String currentSessionID) throws Exception{
        logger.info("Optimized record lock deletion start for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        
        StringBuilder sql = new StringBuilder(1024);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("DELETE /*+ INDEX(G_LOCK_FILE G_LOCK_FILE_PERF_001) */ FROM G_LOCK_FILE \n");
        } else {
            sql.append("DELETE FROM G_LOCK_FILE \n");
        }
        
        sql.append("WHERE MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T' \n");
        sql.append("AND LOCK_BY = :LOGINID \n");
        
        if (lockSN > 0L) {
            sql.append("AND LOCK_SN = :LOCK_SN \n");
        }
        
        if (!StringHelper.isNullorEmpty(currentSessionID)) {
            sql.append("AND SESSION_ID = :SESSIONID \n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOGINID", loginId);
        
        if (lockSN > 0L) {
            query.setParameter("LOCK_SN", lockSN);
        }
        
        if (!StringHelper.isNullorEmpty(currentSessionID)) {
            query.setParameter("SESSIONID", currentSessionID);
        }
        
        int count = query.executeUpdate();
        logger.info("Optimized record lock deletion completed for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        logger.info("Number of deleted locks "+ count);
        return count > 0;
    }
}