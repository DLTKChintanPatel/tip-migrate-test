package com.tiptech.tipqadatamodel.dao;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.Date;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "UtilDAO")
@Transactional
public class UtilDAO extends BaseDAO {

    /**
     public Date getDBCurrentDate() throws SQLException {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select max(ac_ids_pk), current_date from ac_ids  ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        Object[] o  = (Object[])query.uniqueResult();
        Timestamp ts = (Timestamp)o[1];
        Date currentDate = new Date(ts.getTime());
        return currentDate; 
    */
    
    /**
     * @return 
     * @throws java.sql.SQLException
     */
    
    public Date getDBCurrentDate() throws SQLException {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
	
        String tsString  = (String)query.uniqueResult();
        //String tsString = ((String)resultArr[0]);
        Timestamp ts = Timestamp.valueOf(tsString);
        Date currentDate = new Date(ts.getTime());
        return currentDate;
    }
}
