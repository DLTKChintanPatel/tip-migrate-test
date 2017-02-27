//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "RecordLockingDAO")
@Transactional
public class RecordLockingDAO extends BaseDAO{
    
    public Object[] determineRecordLock(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G.LOCK_BY, G.LOCK_DATE, (\n");
        
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("    SELECT FIRSTNAME || ' ' || LASTNAME \n");
        }else{
            sql.append("    SELECT ISNULL(FIRSTNAME, '') + ' ' + ISNULL(LASTNAME, '') \n");
        }
    
        sql.append("    FROM AC_IDS \n");
        sql.append("    WHERE LOGINID = G.LOCK_BY) \n");
        sql.append("    AS NAME \n");
        sql.append("FROM G_LOCK_FILE G \n");
        sql.append("WHERE LOCK_SN = :LOCKSN \n");
        sql.append("AND MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T'");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("LOCKSN", lockSN);
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object lockRecord = query.uniqueResult();
        return (Object[])lockRecord;
    }
    
    public int lockRecord(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("INSERT INTO G_LOCK_FILE (LOCK_SN, LOCK_BY, LOCK_DATE, MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED, LOCKED_FOR_OFFLINE) \n");
        sql.append("VALUES (").append(lockSN).append(", '").append(loginId).append("', CURRENT_TIMESTAMP, '").append(moduleCode).append("', '").append(businessUnit).append("', 'T', 'T')");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        int updated = query.executeUpdate();
        return updated;
    }
    
    public boolean deleteLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM G_LOCK_FILE \n");
        sql.append("WHERE LOCK_SN = :LOCK_SN \n");
        sql.append("AND MODULE_CODE = :MODULE_CODE \n");
        sql.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND RECORD_LOCKED = 'T' \n");
        sql.append("AND LOCK_BY = :LOGINID \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters to query:
        query.setParameter("LOCK_SN", lockSN);
        query.setParameter("MODULE_CODE", moduleCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOGINID", loginId);
        //int updated = 
        query.executeUpdate();
        return true;  
        //if (updated == 1) return true;
        //else return false;
    }
}
