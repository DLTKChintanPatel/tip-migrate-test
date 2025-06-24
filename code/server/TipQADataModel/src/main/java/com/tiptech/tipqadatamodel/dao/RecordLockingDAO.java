// LINT_TAG DEDA2F65A0F76D3010090E1C51965467F0BEF5463485DDA7437DE8231CD50F1F
//Matthew P Menze - Saturn Systems - 2015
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

@Repository(value = "RecordLockingDAO")
@Transactional
public class RecordLockingDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(RecordLockingDAO.class);

    public Object[] determineRecordLock(long lockSN, String moduleCode, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        recordLockSelectString(sql);
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE LOCK_SN = :LOCKSN \n");
        sql.append("AND MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("LOCKSN", lockSN);
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setMaxResults(1);
        //Workaround since our tables do not use UNIQUE Indices. // After updating to hibernate 6 we need to set max results  2.
        Object lockRecord = query.uniqueResult();
        return (Object[])lockRecord;
    }

    public Object[] determineRecordLockWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G.LOCK_BY, G.LOCK_DATE, (\n");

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
        sql.append("WHERE LOCK_SN = :LOCKSN \n");
        sql.append("AND MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND LOCK_VALUE = :LOCK_VALUE \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("LOCKSN", lockSN);
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("LOCK_VALUE", lockValue);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object lockRecord = query.uniqueResult();
        return (Object[])lockRecord;
    }

    public int lockRecord(long lockSN, String moduleCode, String loginId, String businessUnit, String sessionID) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        logger.info("Record locking start for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        sql.append("INSERT INTO G_LOCK_FILE (LOCK_SN, LOCK_BY, LOCK_DATE, MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED, LOCKED_FOR_OFFLINE, SESSION_ID) \n");
        sql.append("VALUES (").append(lockSN).append(", '").append(loginId).append("', :CURRENT_TIME_STAMP, '").append(moduleCode).append("', '").append(businessUnit).append("', 'T', 'T', '").append(sessionID).append("')");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("CURRENT_TIME_STAMP", dateUtils.getCurrentUTCDate());
        int updated = query.executeUpdate();
        logger.info("Record locking completed for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        return updated;
    }

    public int lockRecordWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit, String currentSessionID) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        logger.info("Record locking with value start for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        sql.append("INSERT INTO G_LOCK_FILE (LOCK_SN, LOCK_BY, LOCK_DATE, MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED, LOCKED_FOR_OFFLINE, LOCK_VALUE, SESSION_ID) \n");
        sql.append("VALUES (").append(lockSN).append(", '").append(loginId).append("', :CURRENT_TIME_STAMP, '").append(moduleCode).append("', '").append(businessUnit).append("', 'T', 'T', :LOCK_VALUE, :SESSIONID)");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("LOCK_VALUE", lockValue);
        query.setParameter("SESSIONID", currentSessionID);
        query.setParameter("CURRENT_TIME_STAMP", dateUtils.getCurrentUTCDate());
        int updated = query.executeUpdate();
        logger.info("Record locking with value completed for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        return updated;
    }

     public boolean deleteLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit, String currentSessionID) throws Exception{
        logger.info("Record locking deletion start for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        Session session = sessionFactory.getCurrentSession();
//        CriteriaBuilder cb = session.getCriteriaBuilder();
//        CriteriaDelete<GLockFile> cd = cb.createCriteriaDelete(GLockFile.class);
//        Root root = cd.from(GLockFile.class);
//        if (lockSN > 0L) {
//            cd.where(cb.equal(root.get("lockSn"), lockSN));
//        }
//        if (moduleCode != null && moduleCode.trim().length() > 0) {
//            cd.where(cb.equal(root.get("moduleCode"), moduleCode));
//        }
//        cd.where(cb.equal(root.get("businessUnit"), businessUnit));
//        cd.where(cb.equal(root.get("recordLocked"), "T"));
//        cd.where(cb.equal(root.get("lockBy"), loginId));
//
//        int deleteCount = session.createQuery(cd).executeUpdate();
//
//        return (deleteCount > 0);

        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM G_LOCK_FILE WHERE \n");
        if (lockSN > 0L) {
            sql.append(" LOCK_SN = :LOCK_SN \n");
            sql.append(" AND \n");
        }
        if (moduleCode != null && moduleCode.trim().length() > 0) {
            sql.append(" MODULE_CODE = :MODULE_CODE \n");
            sql.append(" AND \n");
        }
        sql.append(" BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T' \n");
        sql.append("AND LOCK_BY = :LOGINID \n");

         if (!StringHelper.isNullorEmpty(currentSessionID)) {
             sql.append("AND SESSION_ID = :SESSIONID \n");
         }

        //Get current session and create query:
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters to query:
        if (lockSN > 0L) {
            query.setParameter("LOCK_SN", lockSN);
        }
        if (moduleCode != null && moduleCode.trim().length() > 0) {
            query.setParameter("MODULE_CODE", moduleCode);
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOGINID", loginId);
         if (!StringHelper.isNullorEmpty(currentSessionID)) {
             query.setParameter("SESSIONID", currentSessionID);
         }
        //int updated =
        int count = query.executeUpdate();
        logger.info("Record locking deletion completed for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        logger.info("Number of deleted locks "+ count);
        return true;
    }

    public boolean deleteLockRecordWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit, String currentSessionID) throws Exception{
        logger.info("Record locking deletion with value start for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        Session session = sessionFactory.getCurrentSession();
//        CriteriaBuilder cb = session.getCriteriaBuilder();
//        CriteriaDelete<GLockFile> cd = cb.createCriteriaDelete(GLockFile.class);
//        Root root = cd.from(GLockFile.class);
//        if (lockSN > 0L) {
//            cd.where(cb.equal(root.get("lockSn"), lockSN));
//        }
//        if (moduleCode != null && moduleCode.trim().length() > 0) {
//            cd.where(cb.equal(root.get("moduleCode"), moduleCode));
//        }
//        cd.where(cb.equal(root.get("businessUnit"), businessUnit));
//        cd.where(cb.equal(root.get("recordLocked"), "T"));
//        cd.where(cb.equal(root.get("lockBy"), loginId));
//
//        int deleteCount = session.createQuery(cd).executeUpdate();
//
//        return (deleteCount > 0);

        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM G_LOCK_FILE WHERE \n");
        if (lockSN > 0L) {
            sql.append(" LOCK_SN = :LOCK_SN \n");
            sql.append(" AND \n");
        }
        if (moduleCode != null && moduleCode.trim().length() > 0) {
            sql.append(" MODULE_CODE = :MODULE_CODE \n");
            sql.append(" AND \n");
        }
        sql.append(" BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T' \n");
        sql.append("AND LOCK_BY = :LOGINID \n");
        if (StringHelper.isNullorEmpty(lockValue)) {
            sql.append("AND LOCK_VALUE = :LOCK_VALUE \n");
        }

        if (!StringHelper.isNullorEmpty(currentSessionID)) {
            sql.append("AND SESSION_ID = :SESSIONID \n");
        }

        //Get current session and create query:
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters to query:
        if (lockSN > 0L) {
            query.setParameter("LOCK_SN", lockSN);
        }
        if (moduleCode != null && moduleCode.trim().length() > 0) {
            query.setParameter("MODULE_CODE", moduleCode);
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOGINID", loginId);
        if (StringHelper.isNullorEmpty(lockValue)) {
            query.setParameter("LOCK_VALUE", lockValue);
        }

        if (!StringHelper.isNullorEmpty(currentSessionID)) {
            query.setParameter("SESSIONID", currentSessionID);
        }
        //int updated =
        int count = query.executeUpdate();
        logger.info("Record locking deletion with value completed for login "+ loginId + " and lock sn "+ lockSN + " and module "+ moduleCode);
        logger.info("Number of deleted locks "+ count);
        return true;
    }

    public List<GLockFile> getRecordLocks(Long lockSn, String lockBy, Date lockDateFrom, Date lockDateTo, String moduleCode, String recordLocked, String lockedForOffline, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getRecordLocks(session, lockSn, lockBy, lockDateFrom, lockDateTo, moduleCode, recordLocked, lockedForOffline, businessUnitList);
    }

    public List<GLockFile> getRecordLocks(Session session, Long lockSn, String lockBy, Date lockDateFrom, Date lockDateTo, String moduleCode, String recordLocked, String lockedForOffline, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(lockSn != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lockSn", lockSn));
        }

        if(!StringHelper.isNullorEmpty(lockBy)) {
            if(lockBy.contains("%") || lockBy.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockBy", lockBy));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockBy", lockBy));
            }
        }

        if(lockDateFrom != null) {
            conditions.add(new QueryCondition(ConditionType.GE, "lockDate", lockDateFrom));
        }

        if(lockDateTo != null) {
            conditions.add(new QueryCondition(ConditionType.LE, "lockDate", lockDateTo));
        }

        if(!StringHelper.isNullorEmpty(moduleCode)) {
            if(moduleCode.contains("%") || moduleCode.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "moduleCode", moduleCode));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "moduleCode", moduleCode));
            }
        }

        if(!StringHelper.isNullorEmpty(recordLocked)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "recordLocked", recordLocked));
        }

        if(!StringHelper.isNullorEmpty(lockedForOffline)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lockedForOffline", lockedForOffline));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "lockSn"));
        List<GLockFile> gLockFiles = queryList(GLockFile.class, conditions, orders, session);

        return gLockFiles;
    }

    public List<GLockFile> getRecordLocksWithValue(Long lockSn, String lockBy, Date lockDateFrom, Date lockDateTo, String moduleCode, String recordLocked, String lockedForOffline, String lockValue, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getRecordLocksWithValue(session, lockSn, lockBy, lockDateFrom, lockDateTo, moduleCode, recordLocked, lockedForOffline, lockValue, businessUnitList);
    }

    public List<GLockFile> getRecordLocksWithValue(Session session, Long lockSn, String lockBy, Date lockDateFrom, Date lockDateTo, String moduleCode, String recordLocked, String lockedForOffline, String lockValue, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(lockSn != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lockSn", lockSn));
        }

        if(!StringHelper.isNullorEmpty(lockBy)) {
            if(lockBy.contains("%") || lockBy.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockBy", lockBy));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockBy", lockBy));
            }
        }

        if(lockDateFrom != null) {
            conditions.add(new QueryCondition(ConditionType.GE, "lockDate", lockDateFrom));
        }

        if(lockDateTo != null) {
            conditions.add(new QueryCondition(ConditionType.LE, "lockDate", lockDateTo));
        }

        if(!StringHelper.isNullorEmpty(moduleCode)) {
            if(moduleCode.contains("%") || moduleCode.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "moduleCode", moduleCode));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "moduleCode", moduleCode));
            }
        }

        if(!StringHelper.isNullorEmpty(recordLocked)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "recordLocked", recordLocked));
        }

        if(!StringHelper.isNullorEmpty(lockedForOffline)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lockedForOffline", lockedForOffline));
        }

        if(!StringHelper.isNullorEmpty(lockValue)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lockValue", lockValue));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "lockSn"));
        List<GLockFile> gLockFiles = queryList(GLockFile.class, conditions, orders, session);

        return gLockFiles;
    }

    public boolean saveOrUpdateRecordLock(GLockFile gLockFile, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew) {
                session.save(gLockFile);
            } else {
                session.update(gLockFile);
            }

            transaction.commit();
            session.close();
            isSuccess = true;
            logger.info("GLockFile update completed for login "+ gLockFile.getLockBy() + " and lock sn "+ gLockFile.getLockSn() + " and module "+ gLockFile.getModuleCode());
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean deleteRecordLock(GLockFile gLockFile) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(gLockFile);
            transaction.commit();
            session.close();
            isSuccess = true;
            logger.info("GLockFile deletion completed for login "+ gLockFile.getLockBy() + " and lock sn "+ gLockFile.getLockSn() + " and module "+ gLockFile.getModuleCode());
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean unlockRecordLocks(List<Long> gLockFilePks) {
        Session session = sessionFactory.getCurrentSession();
        boolean isSuccess = false;
        try{
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaUpdate<GLockFile> criteria = builder.createCriteriaUpdate(GLockFile.class);
            Root<GLockFile> root = criteria.from(GLockFile.class);
            List<Predicate> predicates = new ArrayList<Predicate>();
            predicates.add(root.get("GLockFilePk").in(gLockFilePks));
            criteria.set("recordLocked", "F");
            criteria.set("lockedForOffline", "F");
            criteria.where(predicates.toArray(new Predicate[]{}));
            session.createQuery(criteria).executeUpdate();
            isSuccess = true;
            logger.info("unlockRecordLocks completed");
        } catch(Exception e) {
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public List<Object[]> getRecordLockListBySN(List<Long> lockSnList, String moduleCode, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        recordLockSelectString(sql);
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE LOCK_SN IN (:lockSnList) \n");
        sql.append("AND MODULE_CODE = :moduleCode\n");
        sql.append("AND BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("lockSnList", lockSnList);
        query.setParameter("moduleCode", moduleCode);
        query.setParameter("businessUnitList", businessUnitList);
        List<Object[]> lockRecord = query.list();
        return lockRecord;
    }

    private void recordLockSelectString(StringBuilder sql) {
        sql.append("SELECT G.LOCK_BY, G.LOCK_DATE, (\n");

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
    }

}
