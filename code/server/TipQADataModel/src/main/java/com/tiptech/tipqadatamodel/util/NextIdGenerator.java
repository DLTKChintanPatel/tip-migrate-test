package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.math.BigDecimal;
import org.hibernate.Criteria;
import org.hibernate.LockMode;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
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

    public synchronized ZNextId getNext(Session session, long anIncrement) {
        Criteria cr = session.createCriteria(ZNextId.class);
        cr.add(Restrictions.eq("tableName", tableName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("fieldName", fieldName));
//        cr.setLockMode(LockMode.PESSIMISTIC_WRITE);
        ZNextId zNextId = (ZNextId)cr.uniqueResult();
        if (zNextId == null) {
            SQLQuery query = session.createSQLQuery("Select max(z_next_id_pk) from z_next_id");
            BigDecimal maxId = (BigDecimal) query.uniqueResult();
            zNextId = new ZNextId(maxId.longValue(),tableName, fieldName, 0, businessUnit);
        }
        Long nextId = zNextId.getNextId();
        zNextId.setNextId(nextId + anIncrement);
        return zNextId;
    }
}
