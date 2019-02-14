// LINT_TAG C8E588DC133B3332D5445E947FF154E2315255D82D71F725658A9CB88D9774AB
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.sql.Timestamp;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "UtilDAO")
@Transactional
public class UtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
    
    /**
     * @return 
     * @throws java.sql.SQLException
     */
    public Date getDBCurrentDate() {
        Session session = sessionFactory.getCurrentSession();
        return getDBCurrentDate(session);
    }
    
    public Date getDBCurrentDate(Session session) {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());
            logger.debug("SQL query is : " + sql.toString());

            tsString = (String) query.uniqueResult();
            logger.debug("SQL query result is : " + tsString);

        } catch (Throwable th) {
            th.printStackTrace();
            logger.error("Error encountered while trying to get the DB date", th);
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
    
    public Date getDBCurrentDateForCountdown() {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            
            sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            logger.debug("SQL query is : " + sql.toString());

            tsString = (String) query.uniqueResult();
            logger.debug("SQL query result is : " + tsString);

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
   
}
