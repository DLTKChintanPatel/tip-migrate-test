package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

public class BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    ZNextId getNext(String tableName, String businessUnit, String fieldId) {
        NextIdGenerator nextIdGenerator = NextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        ZNextId zNextId = nextIdGenerator.getNext();
        return zNextId;
    }
    
    void saveNext(ZNextId zNextId) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(zNextId);
    }
}
