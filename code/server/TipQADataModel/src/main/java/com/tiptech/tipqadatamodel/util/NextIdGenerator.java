package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Criteria;
import org.hibernate.LockMode;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

public class NextIdGenerator {

    private SessionFactory sessionFactory;
    
    private final String tableName;
    private final String businessUnit;
    private final String fieldName;

    public NextIdGenerator(String tableName, String businessUnit, String fieldName, SessionFactory sessionFactory) {
        this.tableName = tableName;
        this.businessUnit = businessUnit;
        this.fieldName = fieldName;
        this.sessionFactory = sessionFactory;
    }

    public synchronized ZNextId getNext() {
        Session session = sessionFactory.openSession();
        Criteria cr = session.createCriteria(ZNextId.class);
        cr.add(Restrictions.eq("tableName", tableName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("fieldName", fieldName));
        cr.setLockMode(LockMode.PESSIMISTIC_WRITE);
        ZNextId zNextId = (ZNextId)cr.uniqueResult();
        Long nextId = zNextId.getNextId();
        zNextId.setNextId(nextId++);
        session.close();
        return zNextId;
    }
}
