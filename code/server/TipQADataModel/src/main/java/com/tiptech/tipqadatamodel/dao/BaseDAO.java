package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    public ZNextId getNext(String tableName, String businessUnit, String fieldId, Session session) {
        NextIdGenerator nextIdGenerator = nextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        ZNextId zNextId = nextIdGenerator.getNext(session);
        return zNextId;
    }
    
    public void saveNext(ZNextId zNextId, Session session) {
        session.saveOrUpdate(zNextId);
    }

}
