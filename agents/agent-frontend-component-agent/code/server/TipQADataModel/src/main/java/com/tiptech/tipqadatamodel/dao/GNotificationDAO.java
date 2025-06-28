// LINT_TAG 3BDE3794C77910F5A9C9B441B3B4E5284CE0B5D3EBD13BBA3281263B15F5D887
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GNotification;
import java.util.Date;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;

@Repository(value = "GNotificationDAO")
@Transactional
public class GNotificationDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GNotification> getSavedNotificationRecord(long moduleSn, String moduleName, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "moduleSn", moduleSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleName", moduleName));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return queryList(GNotification.class, conditions);
    }
    
    public GNotification getSavedNotificationRecord(long GNotificationPk) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "GNotificationPk", GNotificationPk));

        return querySingle(GNotification.class, conditions);
    }
    
    public List<GNotification> getSavedNotificationRecord(Date serverTimeNow) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.GT, "scheduledDatetime", serverTimeNow));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return queryList(GNotification.class, conditions);
    }
    
    public List<GNotification> getScheduleFailedNotificationRecord(Date serverTimeNow) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.LT, "scheduledDatetime", serverTimeNow));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return queryList(GNotification.class, conditions);
    }
    
    public boolean createOrUpdateGNotification(GNotification gNotification) throws Exception {
        Transaction tx = null;
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate(gNotification );
            tx.commit();
            isSuccess = true;
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            Exception exception = new Exception( e );
            throw exception;
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
}
