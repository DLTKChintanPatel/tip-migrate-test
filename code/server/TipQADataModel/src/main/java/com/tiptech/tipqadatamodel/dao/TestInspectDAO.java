//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import static java.util.Objects.isNull;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TestInspectDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public String getWOPartRev(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT G_WORK_ORDERS.PART_REVISION ");
        sql.append("FROM G_SERIAL_ASSIGN, G_WORK_ORDERS ");
        sql.append("WHERE (G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT) ");
        sql.append("AND (G_SERIAL_ASSIGN.SERIALNUM = :serialnum) ");
        sql.append("AND (G_SERIAL_ASSIGN.PART_NUMBER = :partNumber) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        
        String response = (String) query.uniqueResult();
        if (isNull(response)){
            response = "";
        }
        return response;
    }
}
