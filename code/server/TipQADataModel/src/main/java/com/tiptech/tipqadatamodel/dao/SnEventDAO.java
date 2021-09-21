// LINT_TAG 3F8A0D0822F193172E5E9FB0F1BE11CE95304E9B54047451456149063D51FF10
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.domain.SnEventHist;
import com.tiptech.tipqadatamodel.domain.SnEventPartNumberRel;
import com.tiptech.tipqadatamodel.dto.EventPartNumberRelDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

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
        Criteria cr = session.createCriteria(SnEvent.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        if (!isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }

        SnEvent event = (SnEvent) cr.uniqueResult();
        return event;
    }

    public List<SnEvent> getEventList(String eventType, String description, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnEvent.class);

        cr.add(Restrictions.in("businessUnit", businessUnitList));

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

    public List<SnEventHist> getEventAudit(String eventType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnEventHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("eventType", eventType));
        cr.addOrder(Order.desc("revision"));
        List<SnEventHist> events = cr.list();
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

            SnEventHist hist = new SnEventHist();
            copyProperties(event, hist);
            session.save(hist);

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

    @Transactional
    public List<SnEventPartNumberRel> getActualEventPartNumberRelList(String businessUnit, String eventType, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "eventType", eventType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(SnEventPartNumberRel.class, conditions);
    }

    @Transactional
    public List<EventPartNumberRelDTO> getEventPartNumberRelList(String businessUnit, String eventType, String rStatus) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT \n");
        sql.append("R.SN_EVENT_PART_NUMBER_REL_PK, \n");
        sql.append("R.EVENT_TYPE, \n");
        sql.append("R.BUSINESS_UNIT, \n");
        sql.append("R.PART_NUMBER, \n");
        sql.append("R.ORIG_BUSINESS_UNIT, \n");
        sql.append("R.R_STATUS, \n");
        sql.append("R.WHO_MODIFIED, \n");
        sql.append("R.DATE_MODIFIED, \n");
        sql.append("IM.PART_DESC, \n");
        sql.append("(SELECT CASE WHEN IH.CONTROL_TYPE = 'Hours' THEN 'T' ELSE 'F' END) AS CONTROL_TYPE_HOURS, \n");
        sql.append("(SELECT CASE WHEN IU.CONTROL_TYPE = 'Use' THEN 'T' ELSE 'F' END) AS CONTROL_TYPE_USE, \n");
        sql.append("(SELECT CASE WHEN IH.LIFE_LIMITED = 'T' THEN 'T' ELSE 'F' END) AS LIFE_LIMIT_HOURS, \n");
        sql.append("(SELECT CASE WHEN IU.LIFE_LIMITED = 'T' THEN 'T' ELSE 'F' END) AS LIFE_LIMIT_USE \n");

        sql.append("FROM SN_EVENT_PART_NUMBER_REL R \n");
        sql.append("INNER JOIN G_ITEM_MASTER IM \n");
        sql.append("    ON R.PART_NUMBER = IM.PART_NUMBER AND R.ORIG_BUSINESS_UNIT = IM.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL IH \n");
        sql.append("    ON R.PART_NUMBER = IH.PART_NUMBER AND R.ORIG_BUSINESS_UNIT = IH.BUSINESS_UNIT \n");
        sql.append("    AND IH.CONTROL_TYPE = 'Hours' \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL IU \n");
        sql.append("    ON R.PART_NUMBER = IU.PART_NUMBER AND R.ORIG_BUSINESS_UNIT = IU.BUSINESS_UNIT \n");
        sql.append("    AND IU.CONTROL_TYPE = 'Use' \n");

        sql.append("WHERE R.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND R.EVENT_TYPE = :eventType \n");

        if(!isNullorEmpty(rStatus)) {
            sql.append("AND R.R_STATUS = :rStatus \n");
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("eventType", eventType);

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> objList = query.list();

        if (!isNull(objList)) {
            return objList.stream().map(item -> new EventPartNumberRelDTO(item)).collect(Collectors.toList());
        } else {
            return new ArrayList<>();
        }
    }

}
