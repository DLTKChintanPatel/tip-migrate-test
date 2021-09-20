// LINT_TAG 21017E2E55DADE8AD31EC9D9DB3B3DBDDA44AA1283769E297F9AEC579ACD6C6B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnEvent;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author tab
 */
@Repository(value = "SnEventDAO")
@Transactional
public class SnEventDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    public SnEvent getEvent (String eventType, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEvent.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.in("businessUnit", businessUnitList));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnEvent.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));

        if (!isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }

        SnEvent event = (SnEvent) cr.uniqueResult();
        return event;
    }

    public List<SnEvent> getEventList(String eventType, String description, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnEvent.class);
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEvent.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.in("businessUnit", businessUnitList));
        maxRevisionQuery.setProjection(proj);

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));

        if (!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }

        if (!isNullorEmpty(eventType)){
            if (eventType.contains("%") || eventType.contains("_")) {
                cr.add(Restrictions.like("eventType", eventType));
            } else {
                cr.add(Restrictions.eq("eventType", eventType));
            }
        }

        if (!isNullorEmpty(description)){
            if (description.contains("%") || description.contains("_")) {
                cr.add(Restrictions.like("description", description));
            } else {
                cr.add(Restrictions.eq("description", description));
            }
        }

        List<SnEvent> events = cr.list();

        return events;
    }

    public List<SnEvent> getEventAudit(String eventType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnEvent.class);

        cr.add(Restrictions.eq("businessUnit", businessUnit));

        if(!isNullorEmpty(eventType)){
            if(eventType.contains("%") || eventType.contains("_")){
                cr.add(Restrictions.like("eventType", eventType));
            }else{
                cr.add(Restrictions.eq("eventType", eventType));
            }
        }

        cr.addOrder(Order.desc("revision"));

        List<SnEvent> events = cr.list();

        return events;
    }

    public void updateSaveEvent(SnEvent event, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                event.setRStatus("A");
                session.save(event);
            }
            else{
                session.update(event);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

}
