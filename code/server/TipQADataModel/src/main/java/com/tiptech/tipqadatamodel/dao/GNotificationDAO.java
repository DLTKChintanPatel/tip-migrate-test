// LINT_TAG C035C3B11F9E337551C79DDA5C7CD7A3E4E2469C4DEEBB45683B19A98BAB1982
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GNotification;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GNotificationDAO")
@Transactional
public class GNotificationDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GNotification> getSavedNotificationRecord(long moduleSn, String moduleName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GNotification.class);
        cr.add(Restrictions.eq("moduleSn", moduleSn));
        cr.add(Restrictions.eq("moduleName", moduleName));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GNotification> result = cr.list();
        return result;
    }
    
    public GNotification getSavedNotificationRecord(long GNotificationPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GNotification.class);
        cr.add(Restrictions.eq("GNotificationPk", GNotificationPk));
        GNotification result = (GNotification) cr.uniqueResult();
        return result;
    }
    
    public List<GNotification> getSavedNotificationRecord(Date serverTimeNow) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GNotification.class);
        cr.add(Restrictions.gt("scheduledDatetime", serverTimeNow));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GNotification> result = cr.list();
        return result;
    }
    
    public List<GNotification> getScheduleFailedNotificationRecord(Date serverTimeNow) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GNotification.class);
        cr.add(Restrictions.lt("scheduledDatetime", serverTimeNow));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GNotification> result = cr.list();
        return result;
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
            session.close();
            isSuccess = true;
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
}
