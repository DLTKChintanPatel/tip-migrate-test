package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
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
        String tsString = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            logger.debug("SQL query is : " + sql.toString());

            tsString = (String) query.uniqueResult();
            logger.debug("SQL query result is : " + tsString);

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            Date currentDate = new Date(ts.getTime());
            return currentDate;

        }
    }
    
    public Date getDBCurrentDateForCountdown() {
        String tsString = null;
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
            Date currentDate = new Date(ts.getTime());
            return currentDate;

        }
    }
    
    public String loginOrGroup(String name, String bu) {
        if ( name == null ) {
            return "";
        }
        StringBuilder fName = new StringBuilder(256);
        Session session = sessionFactory.getCurrentSession();
        Criteria cr;
        if ( name.toUpperCase().equals(name) ) {
            // group name
            cr = session.createCriteria(GApprGroups.class);
            cr.add(Restrictions.eq("approvalGroup", name));
            cr.add(Restrictions.eq("businessUnit", bu));
            GApprGroups gApprGroups = (GApprGroups)cr.uniqueResult();
            if ( gApprGroups != null ) {
                fName.append(gApprGroups.getGroupName());
            }
        } else if ( name.toLowerCase().equals(name) ) {
            // login name
            cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("loginid", name));
            AcIds acIds = (AcIds)cr.uniqueResult();
            fName.append(acIds.getFirstname());
            if ( fName.length() > 0 ) {
                fName.append(" ");
            }
            fName.append(acIds.getLastname());
        }
        if ( fName.length() < 1 ) {
            fName.append(name);
        }
        return fName.toString();
    }
}
