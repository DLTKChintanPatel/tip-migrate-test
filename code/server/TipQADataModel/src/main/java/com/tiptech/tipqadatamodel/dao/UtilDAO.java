package com.tiptech.tipqadatamodel.dao;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.Date;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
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
        sql.append("SELECT MAX(AC_IDS_PK), cast(current_timestamp as Date) C FROM AC_IDS");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        Object[] resultArr = (Object[])query.uniqueResult();
        Timestamp ts = (Timestamp)resultArr[1];
        Date currentDate = new Date(ts.getTime());
        return currentDate;
    }
    
}
