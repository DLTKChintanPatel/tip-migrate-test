// LINT_TAG B86F5B448C90BF67D1BCDF6004482D7205F9040DE46E3360AD7BA729EB9CDB99
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.StgGtTstStation;
import java.util.Arrays;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "StgGtTstStationDAO")
public class StgGtTstStationDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<StgGtTstStation> getStgGtTstStationList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgGtTstStation> response = queryList(StgGtTstStation.class, conditions, session);
        return response;
    }

    public Boolean saveOrUpdate(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
}
