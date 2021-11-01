// LINT_TAG 40CFABACAF95ED5B342C397BEAD5125B2AB70A76C3D32AAEB5A495E4F47884C7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.domain.SnEventHist;
import com.tiptech.tipqadatamodel.domain.SnEventPartNumberRel;
import com.tiptech.tipqadatamodel.domain.SnEventSegmentRel;
import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.domain.SnLogEventHist;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummary;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryDTO;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryExtraDTO;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryHist;
import com.tiptech.tipqadatamodel.dto.EventPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.EventSegmentRelDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;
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

import java.math.BigDecimal;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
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

    public void updateSaveLogEventSummary(SnLogEventSummary logEventSummary, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                logEventSummary.setRStatus("A");
                session.save(logEventSummary);
            }
            else{
                session.update(logEventSummary);
            }

            SnLogEventSummaryHist hist = new SnLogEventSummaryHist();
            copyProperties(logEventSummary, hist);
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


    public void updateSaveLogEvent(SnLogEvent logEvent, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                logEvent.setRStatus("A");
                session.save(logEvent);
            }
            else{
                session.update(logEvent);
            }

            SnLogEventHist hist = new SnLogEventHist();
            copyProperties(logEvent, hist);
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
    public List<SnEventPartNumberRel> getActualEventPartNumberRelList(String businessUnit, String eventType, String rStatus, long revision) {
        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEventPartNumberRel.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.le("businessUnit", businessUnit));
        maxRevisionQuery.add(Restrictions.le("revision", revision));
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

    public List<SnEventSegmentRel> getActualEventSegmentRelList(String businessUnit, String eventType, String rStatus) {
        return getActualEventSegmentRelList(businessUnit, eventType, rStatus, null);
    }

    @Transactional
    public List<SnEventSegmentRel> getActualEventSegmentRelList(String businessUnit, String eventType, String rStatus, Long revision) {
        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnEventSegmentRel.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("eventType", eventType));
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        if (!isNull(revision)) {
            maxRevisionQuery.add(Restrictions.le("revision", revision));
        }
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

        if(!isNull(revision)) {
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

    @Transactional
    public List<SnLogEventSummaryExtraDTO> getLogEventSummaryFull(String partNumber, String serialNumber, String businessUnit, List<String> businessUnits, String rStatus) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT \n");
        sql.append("S.SN_LOG_EVENT_SUMMARY_PK, \n");
        sql.append("S.PART_NUMBER, \n");
        sql.append("S.SERIAL_NUMBER, \n");
        sql.append("S.CURRENT_INTERVAL_HOURS, \n");
        sql.append("S.TOTAL_INTERVAL_HOURS, \n");
        sql.append("S.CURRENT_INTERVAL_USE, \n");
        sql.append("S.TOTAL_INTERVAL_USE, \n");
        sql.append("S.BUSINESS_UNIT, \n");
        sql.append("S.R_STATUS, \n");
        sql.append("S.WHO_MODIFIED, \n");
        sql.append("S.DATE_MODIFIED, \n");
        sql.append("S.REVISION, \n");
        sql.append("I.PART_DESC, \n");
        sql.append("I.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("I.PART_PLANNER, \n");
        sql.append("I.COMM_REF_NUM, \n");
        sql.append("I.PROD_GROUP, \n");
        sql.append("X.INTERVAL_CONTROLLED_ITEM, \n");
        sql.append("H.INTERVAL AS HOURS_INTERVAL, \n");
        sql.append("H.WARN_AT AS HOURS_WARN_AT, \n");
        sql.append("H.LIFE_LIMITED AS HOURS_LIFE_LIMITED, \n");
        sql.append("H.LIFE_LIMIT AS HOURS_LIFE_LIMIT, \n");
        sql.append("H.LIFE_LIMIT_WARN_AT AS HOURS_LIFE_LIMIT_WARN_AT, \n");
        sql.append("U.INTERVAL AS USE_INTERVAL, \n");
        sql.append("U.WARN_AT AS USE_WARN_AT, \n");
        sql.append("U.LIFE_LIMITED AS USE_LIFE_LIMITED, \n");
        sql.append("U.LIFE_LIMIT AS USE_LIFE_LIMIT, \n");
        sql.append("U.LIFE_LIMIT_WARN_AT AS USE_LIFE_LIMIT_WARN_AT \n");
        sql.append("FROM SN_LOG_EVENT_SUMMARY S \n");
        sql.append("INNER JOIN SN_LOG_EVENT L \n");
        sql.append("ON L.PART_NUMBER = S.PART_NUMBER \n");
        sql.append("AND L.SERIAL_NUMBER = S.SERIAL_NUMBER \n");
        sql.append("AND L.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
        sql.append("INNER JOIN G_ITEM_MASTER I \n");
        sql.append("ON I.PART_NUMBER = S.PART_NUMBER \n");
        sql.append("AND I.BUSINESS_UNIT IN :businessUnits \n");
        sql.append("INNER JOIN G_ITEM_MASTER_EXT X \n");
        sql.append("ON X.PART_NUMBER = I.PART_NUMBER \n");
        sql.append("AND X.BUSINESS_UNIT = I.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL H \n");
        sql.append("ON H.PART_NUMBER = I.PART_NUMBER \n");
        sql.append("AND H.BUSINESS_UNIT = I.BUSINESS_UNIT \n");
        sql.append("AND H.CONTROL_TYPE = 'Hours' \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL U \n");
        sql.append("ON U.PART_NUMBER = I.PART_NUMBER \n");
        sql.append("AND U.BUSINESS_UNIT = I.BUSINESS_UNIT \n");
        sql.append("AND U.CONTROL_TYPE = 'Use' \n");

        sql.append("WHERE \n");
        sql.append("S.BUSINESS_UNIT = :businessUnit \n");

        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                sql.append("AND S.PART_NUMBER LIKE :partNumber \n");
            } else {
                sql.append("AND S.PART_NUMBER = :partNumber \n");
            }
        }

        if (!isNullorEmpty(serialNumber)) {
            if (serialNumber.contains("%") || serialNumber.contains("_")) {
                sql.append("AND S.SERIAL_NUMBER LIKE :serialNumber \n");
            } else {
                sql.append("AND S.SERIAL_NUMBER = :serialNumber \n");
            }
        }

        if (!isNullorEmpty(rStatus)) {
            sql.append("AND L.R_STATUS = :rStatus \n");
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnits", businessUnits);

        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("serialNumber", serialNumber);
        }

        if (!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> data = query.list();
        return data.stream().map(item -> new SnLogEventSummaryExtraDTO(item)).collect(Collectors.toList());
    }

    @Transactional
    public List<SnLogEventSummaryDTO> getLogEventSummaries(String partNumber, String serialNumber, String workOrder, String eventType, String segment, String segmentResult, String businessUnit, List<String> businessUnits, String rStatus) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT \n");
        sql.append("S.SN_LOG_EVENT_SUMMARY_PK, \n");
        sql.append("S.PART_NUMBER, \n");
        sql.append("S.SERIAL_NUMBER, \n");
        sql.append("S.CURRENT_INTERVAL_HOURS, \n");
        sql.append("S.TOTAL_INTERVAL_HOURS, \n");
        sql.append("S.CURRENT_INTERVAL_USE, \n");
        sql.append("S.TOTAL_INTERVAL_USE, \n");
        sql.append("S.BUSINESS_UNIT, \n");
        sql.append("S.R_STATUS, \n");
        sql.append("S.WHO_MODIFIED, \n");
        sql.append("S.DATE_MODIFIED, \n");
        sql.append("S.REVISION, \n");
        sql.append("I.PART_DESC, \n");
        sql.append("I.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("I.PART_PLANNER, \n");
        sql.append("I.COMM_REF_NUM, \n");
        sql.append("I.PROD_GROUP, \n");
        sql.append("X.INTERVAL_CONTROLLED_ITEM \n");
        sql.append("FROM SN_LOG_EVENT_SUMMARY S \n");
        sql.append("INNER JOIN SN_LOG_EVENT L \n");
        sql.append("ON L.PART_NUMBER = S.PART_NUMBER \n");
        sql.append("AND L.SERIAL_NUMBER = S.SERIAL_NUMBER \n");
        sql.append("AND L.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
        sql.append("INNER JOIN G_ITEM_MASTER I \n");
        sql.append("ON I.PART_NUMBER = S.PART_NUMBER \n");
        sql.append("AND I.BUSINESS_UNIT IN :businessUnits \n");
        sql.append("INNER JOIN G_ITEM_MASTER_EXT X \n");
        sql.append("ON X.PART_NUMBER = I.PART_NUMBER \n");
        sql.append("AND X.BUSINESS_UNIT = I.BUSINESS_UNIT \n");

        if (!isNullorEmpty(segment) || !isNullorEmpty(segmentResult)) {
            sql.append("INNER JOIN SN_EVENT E \n");
            sql.append("ON E.EVENT_TYPE = L.EVENT_TYPE \n");
            sql.append("AND E.REVISION = L.EVENT_REVISION \n");
            sql.append("AND E.BUSINESS_UNIT IN :businessUnits \n");
            sql.append("INNER JOIN SN_EVENT_SEGMENT_REL R \n");
            sql.append("ON R.EVENT_TYPE = E.EVENT_TYPE \n");
            sql.append("AND R.BUSINESS_UNIT = E.BUSINESS_UNIT \n");
            sql.append("AND R.R_STATUS = 'A' \n");
            sql.append("AND R.REVISION = \n");
            sql.append("(SELECT MAX(RM.REVISION) FROM SN_EVENT_SEGMENT_REL RM \n");
            sql.append("WHERE RM.EVENT_TYPE = E.EVENT_TYPE \n");
            sql.append("AND RM.BUSINESS_UNIT = E.BUSINESS_UNIT \n");
            sql.append("AND RM.REVISION <= E.REVISION) \n");
        }

        if (!isNullorEmpty(segment)) {
            sql.append("INNER JOIN G_UI_ELEMENTS UE \n");
            sql.append("ON R.ELEMENT_ID = UE.ELEMENT_ID AND R.ORIG_BUSINESS_UNIT = UE.BUSINESS_UNIT \n");
            sql.append("AND UE.REVISION = \n");
            sql.append("(SELECT MAX(UF.REVISION) FROM G_UI_ELEMENTS UF \n");
            sql.append("WHERE UF.ELEMENT_ID = R.ELEMENT_ID \n");
            sql.append("AND UF.BUSINESS_UNIT = R.ORIG_BUSINESS_UNIT) \n");
        }

        if (!isNullorEmpty(segmentResult)) {
            sql.append("INNER JOIN SN_CUSTOM_DATA D \n");
            sql.append("ON R.ELEMENT_ID = D.ELEMENT_ID AND D.BUSINESS_UNIT = L.BUSINESS_UNIT \n");
            sql.append("AND D.SNSN = L.SN_LOG_EVENT_PK \n");
        }

        sql.append("WHERE \n");
        sql.append("S.BUSINESS_UNIT = :businessUnit \n");

        if(!isNullorEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                sql.append("AND S.PART_NUMBER LIKE :partNumber \n");
            } else {
                sql.append("AND S.PART_NUMBER = :partNumber \n");
            }
        }

        if(!isNullorEmpty(serialNumber)) {
            if(serialNumber.contains("%") || serialNumber.contains("_")) {
                sql.append("AND S.SERIAL_NUMBER LIKE :serialNumber \n");
            } else {
                sql.append("AND S.SERIAL_NUMBER = :serialNumber \n");
            }
        }

        if(!isNullorEmpty(workOrder)) {
            if(workOrder.contains("%") || workOrder.contains("_")) {
                sql.append("AND L.WORK_ORDER LIKE :workOrder \n");
            } else {
                sql.append("AND L.WORK_ORDER = :workOrder \n");
            }
        }

        if(!isNullorEmpty(eventType)) {
            if(eventType.contains("%") || eventType.contains("_")) {
                sql.append("AND L.EVENT_TYPE LIKE :eventType \n");
            } else {
                sql.append("AND L.EVENT_TYPE = :eventType \n");
            }
        }

        if(!isNullorEmpty(segment)) {
            if(segment.contains("%") || segment.contains("_")) {
                sql.append("AND UE.LABEL LIKE :segment \n");
            } else {
                sql.append("AND UE.LABEL = :segment \n");
            }
        }

        BigDecimal numberValue = null;
        Date dateValue = null;

        if(!isNullorEmpty(segmentResult)) {
            try {
                numberValue = new BigDecimal(segmentResult);
            } catch (NumberFormatException e) {
                // Do nothing
            }

            try {
                SimpleDateFormat formatter = new SimpleDateFormat("yyyy-M-dd hh:mm:ss", Locale.ENGLISH);
                dateValue = formatter.parse(segmentResult);
            } catch (ParseException e) {
                // Do nothing
            }

            if (segmentResult.contains("%") || segmentResult.contains("_")) {
                sql.append("AND D.TEXT_VALUE LIKE :textValue \n");
            } else {
                sql.append("AND (D.TEXT_VALUE = :textValue \n");
                if (!isNull(numberValue)) {
                    sql.append("OR D.NUMBER_VALUE = :numberValue \n");
                }
                if (!isNull(dateValue)) {
                    sql.append("OR D.DATE_VALUE = :dateValue \n");
                }
                sql.append(") \n");
            }
        }

        if(!isNullorEmpty(rStatus)) {
            sql.append("AND L.R_STATUS = :rStatus \n");
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnits", businessUnits);

        if(!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if(!isNullorEmpty(serialNumber)) {
            query.setParameter("serialNumber", serialNumber);
        }

        if(!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }

        if(!isNullorEmpty(eventType)) {
            query.setParameter("eventType", eventType);
        }

        if(!isNullorEmpty(segment)) {
            query.setParameter("segment", segment);
        }

        if(!isNullorEmpty(segmentResult)) {
            query.setParameter("textValue", segmentResult);
            if (!segmentResult.contains("%") && !segmentResult.contains("_")) {
                if (!isNull(numberValue)) {
                    query.setParameter("numberValue", numberValue);
                }
                if (!isNull(dateValue)) {
                    query.setParameter("dateValue", dateValue);
                }
            }
        }

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> data = query.list();
        return data.stream().map(item -> new SnLogEventSummaryDTO(item)).collect(Collectors.toList());
    }

    @Transactional
    public List<SnLogEventDTO> getLogEvents(String partNumber, String serialNumber, String workOrder, String eventType, String segment, String segmentResult, String businessUnit, List<String> businessUnits, String rStatus) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT \n");
        sql.append("L.SN_LOG_EVENT_PK, \n");
        sql.append("L.UUID, \n");
        sql.append("L.PART_NUMBER, \n");
        sql.append("L.SERIAL_NUMBER, \n");
        sql.append("L.WORK_ORDER, \n");
        sql.append("L.EVENT_TYPE, \n");
        sql.append("L.EVENT_REVISION, \n");
        sql.append("L.EVENT_DATE, \n");
        sql.append("L.INTERVAL_ITEM_HOURS, \n");
        sql.append("L.INCR_INTERVAL_ITEM_USE, \n");
        sql.append("L.BUSINESS_UNIT, \n");
        sql.append("L.R_STATUS, \n");
        sql.append("L.WHO_MODIFIED, \n");
        sql.append("L.DATE_MODIFIED, \n");
        sql.append("L.REVISION, \n");
        sql.append("E.SN_EVENT_PK, \n");
        sql.append("E.BUSINESS_UNIT AS EVENT_BUSINESS_UNIT, ");
        sql.append("E.DESCRIPTION AS EVENT_DESCRIPTION, \n");
        sql.append("E.CASCADE_EVENT, \n");
        sql.append("E.INCR_INTERVAL_ITEMS, \n");
        sql.append("E.INCR_INT_ITEM_HOURS, \n");
        sql.append("E.INCR_INT_ITEM_USE, \n");
        sql.append("E.RESET_INTERVAL_ITEMS, \n");
        sql.append("E.RESET_INT_ITEM_HOURS, \n");
        sql.append("E.RESET_INT_ITEM_USE, \n");
        sql.append("E.INCR_USE_SEG_ADV_INTERVAL, \n");
        sql.append("E.INCR_USE_SEG_RESET_INTERVAL, \n");
        sql.append("E.INCR_HOURS_SEG_ADV_INTERVAL, \n");
        sql.append("E.INCR_HOURS_SEG_RESET_INTERVAL, \n");
        sql.append("S.CURRENT_INTERVAL_HOURS, \n");
        sql.append("S.TOTAL_INTERVAL_HOURS, \n");
        sql.append("S.CURRENT_INTERVAL_USE, \n");
        sql.append("S.TOTAL_INTERVAL_USE, \n");
        sql.append("L.COMMENTS_MTSN, \n");
        sql.append("L.ATTACHMENT_GRP \n");
        sql.append("FROM SN_LOG_EVENT L \n");
        sql.append("INNER JOIN SN_EVENT E \n");
        sql.append("ON L.EVENT_TYPE = E.EVENT_TYPE \n");
        sql.append("AND L.EVENT_REVISION = E.REVISION \n");
        sql.append("AND E.BUSINESS_UNIT IN :businessUnits \n");
        sql.append("INNER JOIN SN_LOG_EVENT_SUMMARY S \n");
        sql.append("ON S.PART_NUMBER = L.PART_NUMBER \n");
        sql.append("AND S.SERIAL_NUMBER = L.SERIAL_NUMBER \n");
        sql.append("AND S.BUSINESS_UNIT = L.BUSINESS_UNIT \n");

        if (!isNullorEmpty(segment) || !isNullorEmpty(segmentResult)) {
            sql.append("INNER JOIN SN_EVENT_SEGMENT_REL R \n");
            sql.append("ON R.EVENT_TYPE = E.EVENT_TYPE \n");
            sql.append("AND R.BUSINESS_UNIT = E.BUSINESS_UNIT \n");
            sql.append("AND R.R_STATUS = 'A' \n");
            sql.append("AND R.REVISION = \n");
            sql.append("(SELECT MAX(RM.REVISION) FROM SN_EVENT_SEGMENT_REL RM \n");
            sql.append("WHERE RM.EVENT_TYPE = E.EVENT_TYPE \n");
            sql.append("AND RM.BUSINESS_UNIT = E.BUSINESS_UNIT \n");
            sql.append("AND RM.REVISION <= E.REVISION) \n");
        }

        if (!isNullorEmpty(segment)) {
            sql.append("INNER JOIN G_UI_ELEMENTS UE \n");
            sql.append("ON R.ELEMENT_ID = UE.ELEMENT_ID AND R.ORIG_BUSINESS_UNIT = UE.BUSINESS_UNIT \n");
            sql.append("AND UE.REVISION = \n");
            sql.append("(SELECT MAX(UF.REVISION) FROM G_UI_ELEMENTS UF \n");
            sql.append("WHERE UF.ELEMENT_ID = R.ELEMENT_ID \n");
            sql.append("AND UF.BUSINESS_UNIT = R.ORIG_BUSINESS_UNIT) \n");
        }

        if (!isNullorEmpty(segmentResult)) {
            sql.append("INNER JOIN SN_CUSTOM_DATA D \n");
            sql.append("ON R.ELEMENT_ID = D.ELEMENT_ID AND D.BUSINESS_UNIT = L.BUSINESS_UNIT \n");
            sql.append("AND D.SNSN = L.SN_LOG_EVENT_PK \n");
        }

        sql.append("WHERE \n");
        sql.append("L.BUSINESS_UNIT = :businessUnit \n");

        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                sql.append("AND L.PART_NUMBER LIKE :partNumber \n");
            } else {
                sql.append("AND L.PART_NUMBER = :partNumber \n");
            }
        }

        if (!isNullorEmpty(serialNumber)) {
            if (serialNumber.contains("%") || serialNumber.contains("_")) {
                sql.append("AND L.SERIAL_NUMBER LIKE :serialNumber \n");
            } else {
                sql.append("AND L.SERIAL_NUMBER = :serialNumber \n");
            }
        }

        if (!isNullorEmpty(workOrder)) {
            if (workOrder.contains("%") || workOrder.contains("_")) {
                sql.append("AND L.WORK_ORDER LIKE :workOrder \n");
            } else {
                sql.append("AND L.WORK_ORDER = :workOrder \n");
            }
        }

        if (!isNullorEmpty(eventType)) {
            if (eventType.contains("%") || eventType.contains("_")) {
                sql.append("AND L.EVENT_TYPE LIKE :eventType \n");
            } else {
                sql.append("AND L.EVENT_TYPE = :eventType \n");
            }
        }

        if(!isNullorEmpty(segment)) {
            if(segment.contains("%") || segment.contains("_")) {
                sql.append("AND UE.LABEL LIKE :segment \n");
            } else {
                sql.append("AND UE.LABEL = :segment \n");
            }
        }

        BigDecimal numberValue = null;
        Date dateValue = null;

        if(!isNullorEmpty(segmentResult)) {
            try {
                numberValue = new BigDecimal(segmentResult);
            } catch (NumberFormatException e) {
                // Do nothing
            }

            try {
                SimpleDateFormat formatter = new SimpleDateFormat("yyyy-M-dd hh:mm:ss", Locale.ENGLISH);
                dateValue = formatter.parse(segmentResult);
            } catch (ParseException e) {
                // Do nothing
            }

            if (segmentResult.contains("%") || segmentResult.contains("_")) {
                sql.append("AND D.TEXT_VALUE LIKE :textValue \n");
            } else {
                sql.append("AND (D.TEXT_VALUE = :textValue \n");
                if (!isNull(numberValue)) {
                    sql.append("OR D.NUMBER_VALUE = :numberValue \n");
                }
                if (!isNull(dateValue)) {
                    sql.append("OR D.DATE_VALUE = :dateValue \n");
                }
                sql.append(") \n");
            }
        }

        if (!isNullorEmpty(rStatus)) {
            sql.append("AND L.R_STATUS = :rStatus \n");
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnits", businessUnits);

        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("serialNumber", serialNumber);
        }

        if (!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }

        if (!isNullorEmpty(eventType)) {
            query.setParameter("eventType", eventType);
        }

        if(!isNullorEmpty(segment)) {
            query.setParameter("segment", segment);
        }

        if(!isNullorEmpty(segmentResult)) {
            query.setParameter("textValue", segmentResult);
            if (!segmentResult.contains("%") && !segmentResult.contains("_")) {
                if (!isNull(numberValue)) {
                    query.setParameter("numberValue", numberValue);
                }
                if (!isNull(dateValue)) {
                    query.setParameter("dateValue", dateValue);
                }
            }
        }

        if (!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> data = query.list();
        return data.stream().map(item -> new SnLogEventDTO(item)).collect(Collectors.toList());
    }
}
