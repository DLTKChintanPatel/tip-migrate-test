package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

@Scope("prototype")
@Repository
public class NextIdGenerator {

    @Autowired
    private SessionFactory sessionFactory;

    private final String tableName;
    private final String businessUnit;
    private final String fieldId;

    public NextIdGenerator(String tableName, String businessUnit, String fieldId) {
        this.tableName = tableName;
        this.businessUnit = businessUnit;
        this.fieldId = fieldId;
    }

    public synchronized Long getNext() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ZNextId.class);
        cr.add(Restrictions.eq("tableName", tableName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("fieldId", fieldId));
        ZNextId zNextId = (ZNextId)cr.uniqueResult();
        Long nextId = new Long(zNextId.getNextId());
        zNextId.setNextId(nextId++);
        session.saveOrUpdate(zNextId);
        return nextId;
    }
}
