package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    @Autowired
    ConnectionStats connectionStats;
    
    public ZNextId getNext(String tableName, String businessUnit, String fieldId) {
        return getNext(tableName, businessUnit, fieldId, 1);
    }
    
    public synchronized ZNextId getNext(String tableName, String businessUnit, String fieldId, long anIncrement) {
        NextIdGenerator nextIdGenerator = nextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        StatelessSession mySession = sessionFactory.openStatelessSession();
        ZNextId zNextId = nextIdGenerator.getNext(mySession, anIncrement);
        return zNextId;
    }
    
    public Boolean saveOrUpdate(Object object){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(object); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
/*    
    public void saveNext(ZNextId zNextId, Session session) {
        //session.saveOrUpdate(zNextId);
    }
*/
}
