// LINT_TAG BC1ADE81D8D199D487A090E6426387AE9D5FBB78B1824C77EEF2D360E2F3714C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.metamodel.spi.MetamodelImplementor;
import org.hibernate.persister.entity.AbstractEntityPersister;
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
    
    public <T> List<String> getColumnsForEntity(Class<T> domain) {
        MetamodelImplementor metamodel = (MetamodelImplementor) sessionFactory.getMetamodel();
        AbstractEntityPersister aep = ((AbstractEntityPersister) metamodel.entityPersister(domain));
        String[] properties = aep.getPropertyNames();
        List<String> columnList = new ArrayList<>();
        for (int nameIndex = 0; nameIndex != properties.length; nameIndex++) {
            String[] columns = aep.getPropertyColumnNames(nameIndex);
            if (columns != null && columns.length > 0) {
                columnList.add(columns[0]);
            }
        }
        return columnList;
    }
   
}
