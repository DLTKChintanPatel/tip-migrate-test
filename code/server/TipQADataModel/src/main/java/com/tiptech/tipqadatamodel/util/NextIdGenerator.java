package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.math.BigDecimal;
import org.hibernate.Criteria;
import org.hibernate.LockMode;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;


public class NextIdGenerator {
    
    private final String tableName;
    private final String businessUnit;
    private final String fieldName;

    public NextIdGenerator(String tableName, String businessUnit, String fieldName) {
        this.tableName = tableName;
        this.businessUnit = businessUnit;
        this.fieldName = fieldName;
    }

    //JPC 3/11/16 ID#32092 Next ID needs to write to z_next_id as fast as possible after reading to 
    // avoid concurency issues with other threads and the delphi client. 
    // To do this it uses a stateless session which allows a nested session and quick 
    // write to the database. 
    public synchronized ZNextId getNext(StatelessSession session, long anIncrement) {
        ZNextId zNextId = null;
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);       
        try {        
            Criteria cr = session.createCriteria(ZNextId.class);
            cr.add(Restrictions.eq("tableName", tableName));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("fieldName", fieldName));
            //cr.setLockMode(LockMode.PESSIMISTIC_WRITE);
            zNextId = (ZNextId) cr.uniqueResult();
            if (zNextId == null) {
                zNextId = new ZNextId(0, tableName, fieldName, 1, businessUnit);
                session.insert(zNextId);
            } else {
                Long nextId = zNextId.getNextId();
                zNextId.setNextId(nextId + anIncrement);
                session.update(zNextId);
            } 
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }        
        return zNextId;
    }
}
