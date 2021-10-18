// LINT_TAG 4A4930AF98DDB5344E894D0E837D7A7FC4D787DF9B9C871ADF7E24F5B26053B5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.domain.SnEventHist;
import com.tiptech.tipqadatamodel.domain.SnEventPartNumberRel;
import com.tiptech.tipqadatamodel.domain.SnEventSegmentRel;
import com.tiptech.tipqadatamodel.dto.EventPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.EventSegmentRelDTO;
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

    public SnEventHist getEventAuditAtRevision(String eventType, String businessUnit, long revision) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnEventHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.eq("revision", revision));
        cr.addOrder(Order.desc("revision"));
        SnEventHist event = (SnEventHist) cr.uniqueResult();
        return event;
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
        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEventPartNumberRel.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.le("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnEventPartNumberRel.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.le("businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            cr.add(Restrictions.le("RStatus", rStatus));
        }
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        return cr.list();
    }

    @Transactional
    public List<EventPartNumberRelDTO> getEventPartNumberRelList(String businessUnit, String eventType, String rStatus, Long revision) {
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
        sql.append("(SELECT CASE WHEN IU.LIFE_LIMITED = 'T' THEN 'T' ELSE 'F' END) AS LIFE_LIMIT_USE, \n");
        sql.append("R.REVISION \n");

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

        sql.append("AND (SELECT MAX(RM.REVISION) FROM SN_EVENT_PART_NUMBER_REL RM \n");
        sql.append("     WHERE RM.EVENT_TYPE = :eventType \n");
        sql.append("     AND RM.BUSINESS_UNIT = :businessUnit \n");

        if (!isNull(revision)) {
            sql.append("     AND RM.REVISION <= :revision \n");
        }

        sql.append("    ) = R.REVISION \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("eventType", eventType);

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        if(!isNull(revision)) {
            query.setParameter("revision", revision);
        }

        List<Object[]> objList = query.list();

        if (!isNull(objList)) {
            return objList.stream().map(item -> new EventPartNumberRelDTO(item)).collect(Collectors.toList());
        } else {
            return new ArrayList<>();
        }
    }

    @Transactional
    public List<SnEventSegmentRel> getActualEventSegmentRelList(String businessUnit, String eventType, String rStatus) {
        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEventSegmentRel.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.le("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnEventSegmentRel.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.le("businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            cr.add(Restrictions.le("RStatus", rStatus));
        }
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        return cr.list();
    }

    @Transactional
    public List<EventSegmentRelDTO> getEventSegmentRelList(String businessUnit, String eventType, String rStatus, Long revision) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT \n");
        sql.append("R.SN_EVENT_SEGMENT_REL_PK, \n");
        sql.append("R.EVENT_TYPE, \n");
        sql.append("R.BUSINESS_UNIT, \n");
        sql.append("R.ELEMENT_ID, \n");
        sql.append("R.ORIG_BUSINESS_UNIT, \n");
        sql.append("R.R_STATUS, \n");
        sql.append("R.WHO_MODIFIED, \n");
        sql.append("R.DATE_MODIFIED, \n");
        sql.append("R.APPLIES_TO_EVENT, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.SEGMENT_STYLE, \n");
        sql.append("UE.SEGMENT_STYLE_FORM_DATA, \n");
        sql.append("UE.SEGMENT_STYLE_HOURS, \n");
        sql.append("UE.SEGMENT_STYLE_USE, \n");
        sql.append("R.REVISION \n");
        sql.append("FROM SN_EVENT_SEGMENT_REL R \n");
        sql.append("INNER JOIN G_UI_ELEMENTS UE \n");
        sql.append("    ON R.ELEMENT_ID = UE.ELEMENT_ID AND R.ORIG_BUSINESS_UNIT = UE.BUSINESS_UNIT \n");
        sql.append("WHERE R.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND UE.REVISION = \n");
        sql.append("    (SELECT MAX(UF.REVISION) FROM G_UI_ELEMENTS UF \n");
        sql.append("     WHERE UF.ELEMENT_ID = R.ELEMENT_ID AND UF.BUSINESS_UNIT = R.ORIG_BUSINESS_UNIT) \n");
        sql.append("AND R.EVENT_TYPE = :eventType \n");

        if(!isNullorEmpty(rStatus)) {
            sql.append("AND R.R_STATUS = :rStatus \n");
        }

        sql.append("AND (SELECT MAX(RM.REVISION) FROM SN_EVENT_SEGMENT_REL RM \n");
        sql.append("     WHERE RM.EVENT_TYPE = :eventType \n");
        sql.append("     AND RM.BUSINESS_UNIT = :businessUnit \n");

        if (!isNull(revision)) {
            sql.append("     AND RM.REVISION <= :revision \n");
        }

        sql.append("    ) = R.REVISION \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("eventType", eventType);

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        if(!isNull(rStatus)) {
            query.setParameter("revision", revision);
        }

        List<Object[]> objList = query.list();

        if (!isNull(objList)) {
            return objList.stream().map(item -> new EventSegmentRelDTO(item)).collect(Collectors.toList());
        } else {
            return new ArrayList<>();
        }
    }

    @Transactional
    public List<GItemMaster> getEventSegmentRelParts(String businessUnit, long elementId) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT IM.* \n");
        sql.append("FROM G_ITEM_MASTER IM \n");
        sql.append("INNER JOIN G_ITEM_MASTER_REL_SEGMENT RS \n");
        sql.append("ON IM.PART_NUMBER = RS.PART_NUMBER AND IM.BUSINESS_UNIT = RS.BUSINESS_UNIT \n");
        sql.append("AND IM.R_STATUS = 'A' AND RS.R_STATUS = 'A' \n");
        sql.append("WHERE RS.ELEMENT_ID = :elementId AND RS.ORIG_BUSINESS_UNIT = :businessUnit \n");
        sql.append("ORDER BY IM.PART_NUMBER ASC");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString(), GItemMaster.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("elementId", elementId);
        return query.list();
    }

}
