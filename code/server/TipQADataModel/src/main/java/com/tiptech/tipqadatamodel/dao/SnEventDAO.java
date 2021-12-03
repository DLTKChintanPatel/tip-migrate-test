// LINT_TAG 5B8D5E0B4C4563289C64779DB0F8CA4699F66752C9D5833FC195E199C7A263D4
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
import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryHist;
import com.tiptech.tipqadatamodel.dto.EventPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.EventSegmentRelDTO;
import com.tiptech.tipqadatamodel.dto.MtbfReportingRequestDTO;
import com.tiptech.tipqadatamodel.dto.MtbfReportingResultDTO;
import com.tiptech.tipqadatamodel.dto.SnAllLogEventInfoDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventSummaryExtraDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.maven.shared.utils.StringUtils;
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
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnEventPartNumberRel.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            cr.add(Restrictions.eq("RStatus", rStatus));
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
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.add(Restrictions.le("revision", revision));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnEventPartNumberRel.class);
        cr.add(Restrictions.eq("eventType", eventType));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            cr.add(Restrictions.eq("RStatus", rStatus));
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
        sql.append("(CASE WHEN IH.CONTROL_TYPE = 'Hours' THEN 'T' ELSE 'F' END) AS CONTROL_TYPE_HOURS, \n");
        sql.append("(CASE WHEN IU.CONTROL_TYPE = 'Use' THEN 'T' ELSE 'F' END) AS CONTROL_TYPE_USE, \n");
        sql.append("(CASE WHEN IH.LIFE_LIMITED = 'T' THEN 'T' ELSE 'F' END) AS LIFE_LIMIT_HOURS, \n");
        sql.append("(CASE WHEN IU.LIFE_LIMITED = 'T' THEN 'T' ELSE 'F' END) AS LIFE_LIMIT_USE, \n");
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
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            cr.add(Restrictions.eq("RStatus", rStatus));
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
    public List<SnAllLogEventInfoDTO> getAllLogEventInfo(String sqlCondition, List<String> businessUnitList,
                                                         List<Long> logEventSummaryHistory, List<Long> intControlHistory,
                                                         List<Long> relSegmentHistory, List<Long> segmentHistory,
                                                         QueryOptionsDTO qOptions) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT \n");
        sql.append("SN_LOG_EVENT_SUMMARY.SN_LOG_EVENT_SUMMARY_PK, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.PART_NUMBER, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.SERIAL_NUMBER, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.CURRENT_INTERVAL_HOURS, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.TOTAL_INTERVAL_HOURS, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.CURRENT_INTERVAL_USE, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.TOTAL_INTERVAL_USE, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.BUSINESS_UNIT, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.R_STATUS, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.WHO_MODIFIED, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.DATE_MODIFIED, \n");
        sql.append("SN_LOG_EVENT_SUMMARY.REVISION, \n");
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        sql.append("G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("G_ITEM_MASTER_EXT.INTERVAL_CONTROLLED_ITEM, \n");
        sql.append("H.G_ITEM_MASTER_INT_CONTROL_PK AS H_ITEM_MASTER_INT_CONTROL_PK, \n");
        sql.append("H.INTERVAL AS HOURS_INTERVAL, \n");
        sql.append("H.WARN_AT AS HOURS_WARN_AT, \n");
        sql.append("H.LIFE_LIMITED AS HOURS_LIFE_LIMITED, \n");
        sql.append("H.LIFE_LIMIT AS HOURS_LIFE_LIMIT, \n");
        sql.append("H.LIFE_LIMIT_WARN_AT AS HOURS_LIFE_LIMIT_WARN_AT, \n");
        sql.append("U.G_ITEM_MASTER_INT_CONTROL_PK AS U_ITEM_MASTER_INT_CONTROL_PK, \n");
        sql.append("U.INTERVAL AS USE_INTERVAL, \n");
        sql.append("U.WARN_AT AS USE_WARN_AT, \n");
        sql.append("U.LIFE_LIMITED AS USE_LIFE_LIMITED, \n");
        sql.append("U.LIFE_LIMIT AS USE_LIFE_LIMIT, \n");
        sql.append("U.LIFE_LIMIT_WARN_AT AS USE_LIFE_LIMIT_WARN_AT, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.G_ITEM_MASTER_REL_SEGMENT_PK, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS AS SEG_INTERVAL_HOURS, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN AS SEG_INTERVAL_HOURS_WARN, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS AS SEG_LIFE_LIMIT_HOURS, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN AS SEG_LIFE_HOURS_WARN, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE AS SEG_INTERVAL_USE, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN AS SEG_INTERVAL_USE_WARN, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE AS SEG_LIFE_LIMIT_USE, \n");
        sql.append("G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN AS SEG_LIFE_USE_WARN, \n");

        sql.append("(SELECT MAX(D_HOURS.NUMBER_VALUE) \n");
        sql.append("FROM SN_CUSTOM_DATA D_HOURS \n");
        sql.append("WHERE D_HOURS.SN_CUSTOM_DATA_PK =  \n");
        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT)) AS SEG_CURRENT_HOURS, \n");

        sql.append("(SELECT MAX(D_USE.NUMBER_VALUE) \n");
        sql.append("FROM SN_CUSTOM_DATA D_USE \n");
        sql.append("WHERE D_USE.SN_CUSTOM_DATA_PK =  \n");
        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT)) AS SEG_CURRENT_USE, \n");

        sql.append("(SELECT MAX(D_HOURS.NUMBER_VALUE) \n");
        sql.append("FROM SN_CUSTOM_DATA D_HOURS \n");
        sql.append("WHERE D_HOURS.SN_CUSTOM_DATA_PK =  \n");
        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT)) AS SEG_TOTAL_HOURS, \n");

        sql.append("(SELECT MAX(D_USE.NUMBER_VALUE) \n");
        sql.append("FROM SN_CUSTOM_DATA D_USE \n");
        sql.append("WHERE D_USE.SN_CUSTOM_DATA_PK =  \n");
        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT)) AS SEG_TOTAL_USE, \n");

        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT) AS HOURS_CUSTOM_DATA_PK, \n");

        sql.append("(SELECT MAX(D_SNSN.SN_CUSTOM_DATA_PK) \n");
        sql.append("FROM SN_CUSTOM_DATA D_SNSN  \n");
        sql.append("WHERE (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN <> 0) \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = D_SNSN.ELEMENT_ID AND D_SNSN.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT) AS USE_CUSTOM_DATA_PK, \n");

        sql.append("SN_CUSTOM_DATA_Z.SN_CUSTOM_DATA_PK, \n");

        sql.append("G_UI_ELEMENTS.LABEL AS SEGMENT_NAME, \n");
        sql.append("G_UI_ELEMENTS.ELEMENT_TYPE AS SEGMENT_TYPE, \n");
        sql.append("G_UI_ELEMENTS.SEGMENT_STYLE AS SEGMENT_STYLE \n");

        sql.append("FROM SN_LOG_EVENT_SUMMARY SN_LOG_EVENT_SUMMARY \n");
        sql.append("INNER JOIN SN_LOG_EVENT SN_LOG_EVENT \n");
        sql.append("ON SN_LOG_EVENT.PART_NUMBER = SN_LOG_EVENT_SUMMARY.PART_NUMBER \n");
        sql.append("AND SN_LOG_EVENT.SERIAL_NUMBER = SN_LOG_EVENT_SUMMARY.SERIAL_NUMBER \n");
        sql.append("AND SN_LOG_EVENT.BUSINESS_UNIT = SN_LOG_EVENT_SUMMARY.BUSINESS_UNIT \n");

        sql.append("AND SN_LOG_EVENT.SN_LOG_EVENT_PK = \n");
        sql.append("(SELECT MAX(SN_LOG_EVENT_X.SN_LOG_EVENT_PK) FROM SN_LOG_EVENT SN_LOG_EVENT_X \n");
        sql.append("WHERE SN_LOG_EVENT_X.PART_NUMBER = SN_LOG_EVENT_SUMMARY.PART_NUMBER \n");
        sql.append("AND SN_LOG_EVENT_X.SERIAL_NUMBER = SN_LOG_EVENT_SUMMARY.SERIAL_NUMBER \n");
        sql.append("AND SN_LOG_EVENT_X.BUSINESS_UNIT = SN_LOG_EVENT_SUMMARY.BUSINESS_UNIT \n");
        sql.append("AND SN_LOG_EVENT_X.EVENT_TYPE = SN_LOG_EVENT.EVENT_TYPE \n");
        sql.append("AND SN_LOG_EVENT_X.EVENT_REVISION = SN_LOG_EVENT.EVENT_REVISION) \n");

        sql.append("INNER JOIN SN_EVENT_HIST SN_EVENT_HIST \n");
        sql.append("ON SN_EVENT_HIST.EVENT_TYPE = SN_LOG_EVENT.EVENT_TYPE \n");
        sql.append("AND SN_EVENT_HIST.REVISION = SN_LOG_EVENT.EVENT_REVISION \n");
        sql.append("AND SN_EVENT_HIST.BUSINESS_UNIT IN :businessUnits \n");
        sql.append("INNER JOIN SN_EVENT_SEGMENT_REL SN_EVENT_SEGMENT_REL \n");
        sql.append("ON SN_EVENT_SEGMENT_REL.EVENT_TYPE = SN_EVENT_HIST.EVENT_TYPE \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.BUSINESS_UNIT = SN_EVENT_HIST.BUSINESS_UNIT \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.R_STATUS = 'A' \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.APPLIES_TO_EVENT = 'T' \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.REVISION = \n");
        sql.append("(SELECT MAX(SN_EVENT_SEGMENT_REL_X.REVISION) FROM SN_EVENT_SEGMENT_REL SN_EVENT_SEGMENT_REL_X \n");
        sql.append("WHERE SN_EVENT_SEGMENT_REL_X.EVENT_TYPE = SN_EVENT_HIST.EVENT_TYPE \n");
        sql.append("AND SN_EVENT_SEGMENT_REL_X.BUSINESS_UNIT = SN_EVENT_HIST.BUSINESS_UNIT \n");
        sql.append("AND SN_EVENT_SEGMENT_REL_X.REVISION <= SN_EVENT_HIST.REVISION) \n");

        sql.append("INNER JOIN G_ITEM_MASTER G_ITEM_MASTER \n");
        sql.append("ON G_ITEM_MASTER.PART_NUMBER = SN_LOG_EVENT_SUMMARY.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN :businessUnits \n");
        sql.append("INNER JOIN G_ITEM_MASTER_EXT G_ITEM_MASTER_EXT \n");
        sql.append("ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");

//        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL \n");
//        sql.append("ON G_ITEM_MASTER_INT_CONTROL.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
//        sql.append("AND G_ITEM_MASTER_INT_CONTROL.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL H \n");
        sql.append("ON H.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND H.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("AND H.CONTROL_TYPE = 'Hours' \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_INT_CONTROL U \n");
        sql.append("ON U.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND U.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("AND U.CONTROL_TYPE = 'Use' \n");

        sql.append("LEFT JOIN G_UI_ELEMENTS G_UI_ELEMENTS \n");
        sql.append("ON SN_EVENT_SEGMENT_REL.ELEMENT_ID = G_UI_ELEMENTS.ELEMENT_ID AND SN_EVENT_SEGMENT_REL.ORIG_BUSINESS_UNIT = G_UI_ELEMENTS.BUSINESS_UNIT \n");
//        sql.append("AND G_UI_ELEMENTS.ELEMENT_ID IN \n");
//        sql.append("(SELECT SN_CUSTOM_DATA_X.ELEMENT_ID  \n");
//        sql.append("FROM SN_CUSTOM_DATA SN_CUSTOM_DATA_X \n");
//        sql.append("WHERE ((G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0) \n");
//        sql.append("OR (G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE <> 0 OR G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN <> 0)) \n");
//        sql.append("AND SN_EVENT_SEGMENT_REL.ELEMENT_ID = SN_CUSTOM_DATA_X.ELEMENT_ID AND SN_CUSTOM_DATA_X.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT) \n");
        sql.append("AND G_UI_ELEMENTS.REVISION = \n");
        sql.append("(SELECT MAX(G_UI_ELEMENTS_X.REVISION) FROM G_UI_ELEMENTS G_UI_ELEMENTS_X \n");
        sql.append("WHERE G_UI_ELEMENTS_X.ELEMENT_ID = SN_EVENT_SEGMENT_REL.ELEMENT_ID \n");
        sql.append("AND G_UI_ELEMENTS_X.BUSINESS_UNIT = SN_EVENT_SEGMENT_REL.ORIG_BUSINESS_UNIT) \n");

        sql.append("LEFT JOIN G_ITEM_MASTER_REL_SEGMENT G_ITEM_MASTER_REL_SEGMENT \n");
        sql.append("ON G_ITEM_MASTER_REL_SEGMENT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER_REL_SEGMENT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("AND G_ITEM_MASTER_REL_SEGMENT.R_STATUS = 'A' \n");
        sql.append("AND G_ITEM_MASTER_REL_SEGMENT.ELEMENT_ID = SN_EVENT_SEGMENT_REL.ELEMENT_ID \n");

        sql.append("LEFT JOIN SN_CUSTOM_DATA SN_CUSTOM_DATA_Z \n");
        sql.append("ON SN_EVENT_SEGMENT_REL.ELEMENT_ID = SN_CUSTOM_DATA_Z.ELEMENT_ID AND SN_CUSTOM_DATA_Z.SNSN = SN_LOG_EVENT.SN_LOG_EVENT_PK AND SN_CUSTOM_DATA_Z.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

//        sql.append("LEFT JOIN G_UI_ELEMENTS G_UI_ELEMENTS \n");
//        sql.append("ON SN_EVENT_SEGMENT_REL.ELEMENT_ID = G_UI_ELEMENTS.ELEMENT_ID AND SN_EVENT_SEGMENT_REL.ORIG_BUSINESS_UNIT = G_UI_ELEMENTS.BUSINESS_UNIT \n");
//        sql.append("AND G_UI_ELEMENTS.REVISION = \n");
//        sql.append("(SELECT MAX(G_UI_ELEMENTS_X.REVISION) FROM G_UI_ELEMENTS G_UI_ELEMENTS_X \n");
//        sql.append("WHERE G_UI_ELEMENTS_X.ELEMENT_ID = SN_EVENT_SEGMENT_REL.ELEMENT_ID \n");
//        sql.append("AND G_UI_ELEMENTS_X.BUSINESS_UNIT = SN_EVENT_SEGMENT_REL.ORIG_BUSINESS_UNIT) \n");

        sql.append("WHERE \n");
        sql.append("SN_LOG_EVENT_SUMMARY.BUSINESS_UNIT IN :businessUnits \n");

        if (!logEventSummaryHistory.isEmpty() || !intControlHistory.isEmpty() || !relSegmentHistory.isEmpty() || !segmentHistory.isEmpty()) {
            sql.append(" AND (\n");
            List<String> parts = new ArrayList<>();
            if (!logEventSummaryHistory.isEmpty()) {
                StringBuilder sql1 = new StringBuilder(1024 + (logEventSummaryHistory.size() * 10));
                sql1.append("SN_LOG_EVENT_SUMMARY.SN_LOG_EVENT_SUMMARY_PK NOT IN ( ");
                for(int i = 0; i < logEventSummaryHistory.size(); i++) {
                    if (i > 0) {
                        sql1.append(", ");
                    }
                    sql1.append(logEventSummaryHistory.get(i));
                }
                sql1.append(" ) \n");
                parts.add(sql1.toString());
            }
            if (!intControlHistory.isEmpty()) {
                StringBuilder sql1 = new StringBuilder(1024 + (intControlHistory.size() * 10));
                sql1.append("H.G_ITEM_MASTER_INT_CONTROL_PK NOT IN ( ");
                for(int i = 0; i < intControlHistory.size(); i++) {
                    if (i > 0) {
                        sql1.append(", ");
                    }
                    sql1.append(intControlHistory.get(i));
                }
                sql1.append(" ) \n");
                parts.add(sql1.toString());
                sql1 = new StringBuilder(1024 + (intControlHistory.size() * 10));
                sql1.append("U.G_ITEM_MASTER_INT_CONTROL_PK NOT IN ( ");
                for(int i = 0; i < intControlHistory.size(); i++) {
                    if (i > 0) {
                        sql1.append(", ");
                    }
                    sql1.append(intControlHistory.get(i));
                }
                sql1.append(" ) \n");
                parts.add(sql1.toString());
            }
            if (!relSegmentHistory.isEmpty()) {
                StringBuilder sql1 = new StringBuilder(1024 + (relSegmentHistory.size() * 10));
                sql1.append("G_ITEM_MASTER_REL_SEGMENT.G_ITEM_MASTER_REL_SEGMENT_PK NOT IN ( ");
                for(int i = 0; i < relSegmentHistory.size(); i++) {
                    if (i > 0) {
                        sql1.append(", ");
                    }
                    sql1.append(relSegmentHistory.get(i));
                }
                sql1.append(" ) \n");
                parts.add(sql1.toString());
            }
            if (!segmentHistory.isEmpty()) {
                StringBuilder sql1 = new StringBuilder(1024 + (segmentHistory.size() * 10));
                sql1.append("SN_CUSTOM_DATA_Z.SN_CUSTOM_DATA_PK NOT IN ( ");
                for(int i = 0; i < segmentHistory.size(); i++) {
                    if (i > 0) {
                        sql1.append(", ");
                    }
                    sql1.append(segmentHistory.get(i));
                }
                sql1.append(" ) \n");
                parts.add(sql1.toString());
            }
            sql.append(String.join("OR ", parts));
            sql.append(") \n");
        }

        if (!isNullorEmpty(sqlCondition)) {
            sql.append("AND " + sqlCondition);
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnits", businessUnitList);
        qOptions.setQueryParameter(query, sql.toString());

//        if (!logEventSummaryHistory.isEmpty()) {
//            query.setParameter("logEventSummaryHistory", logEventSummaryHistory);
//        }
//        if (!intControlHistory.isEmpty()) {
//            query.setParameter("intControlHistory", intControlHistory);
//        }
//        if (!relSegmentHistory.isEmpty()) {
//            query.setParameter("relSegmentHistory", relSegmentHistory);
//        }
//        if (!segmentHistory.isEmpty()) {
//            query.setParameter("segmentHistory", segmentHistory);
//        }

        List<Object[]> data = query.list();
        return data.stream().map(item -> new SnAllLogEventInfoDTO(item)).collect(Collectors.toList());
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
            sql.append("INNER JOIN SN_EVENT_HIST E \n");
            sql.append("ON E.EVENT_TYPE = L.EVENT_TYPE \n");
            sql.append("AND E.REVISION = L.EVENT_REVISION \n");
            sql.append("AND E.BUSINESS_UNIT IN :businessUnits \n");
            sql.append("INNER JOIN SN_EVENT_SEGMENT_REL R \n");
            sql.append("ON R.EVENT_TYPE = E.EVENT_TYPE \n");
            sql.append("AND R.BUSINESS_UNIT = E.BUSINESS_UNIT \n");
            sql.append("AND R.R_STATUS = 'A' \n");
            sql.append("AND R.APPLIES_TO_EVENT = 'T' \n");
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
            sql.append("AND S.R_STATUS = :rStatus \n");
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
        sql.append("INNER JOIN SN_EVENT_HIST E \n");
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
            sql.append("AND R.APPLIES_TO_EVENT = 'T' \n");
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

    public List<MtbfReportingResultDTO> getRecordsForMtbfReporting(List<String> buList, MtbfReportingRequestDTO req) {
        StringBuilder sql = new StringBuilder(1024);

        queryForMtbfReporting(sql, req, buList);

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        populateSqlConditionalValuesForTrackingReport(query, req, buList);

        List<Object[]> queryResponse = query.list();

        List<MtbfReportingResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            MtbfReportingResultDTO dto = new MtbfReportingResultDTO(item);
            response.add(dto);
        }

        return response;
    }

    void queryForMtbfReporting(StringBuilder sql, MtbfReportingRequestDTO req, List<String> buList) {
        buList = buList.stream().map(bu -> "'" + bu.replaceAll("'", "''") + "'").collect(Collectors.toList());
        String buListString = String.join(", ", buList);
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd", Locale.ENGLISH);

        String dateEvaluateFrom = null;
        if (!isNull(req.getDateEvaluateFrom())) {
            dateEvaluateFrom = "'" + simpleDateFormat.format(req.getDateEvaluateFrom()) + "'";
        }

        String dateEvaluateTo = null;
        if (!isNull(req.getDateEvaluateTo())) {
            dateEvaluateTo = "'" + simpleDateFormat.format(req.getDateEvaluateTo()) + "'";
        }

        sql.append("SELECT DISTINCT SN_LOG_EVENT.PART_NUMBER, \n");
        sql.append("SN_LOG_EVENT.SERIAL_NUMBER, \n");
        sql.append("SN_LOG_EVENT.EVENT_TYPE, \n");

        if ("dataSegment".equals(req.getDataSource()) || "segmentName".equals(req.getOrderBy())) {
            sql.append("G_UI_ELEMENTS.LABEL, \n");
        } else {
            sql.append("NULL AS LABEL, \n");
        }

        if ("defectCode".equals(req.getOrderBy())) {
            sql.append("NCLINE_A.DEFECT_CODE, \n");
        } else {
            sql.append("NULL AS DEFECT_CODE, \n");
        }

        if ("dataSegment".equals(req.getDataSource())) {
            if(req.getDateEvaluateFrom() != null) {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append("(SELECT ISNULL(MAX(SN_CUSTOM_DATA_B.NUMBER_VALUE), 0) \n");
                } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("(SELECT COALESCE(MAX(SN_CUSTOM_DATA_B.NUMBER_VALUE), 0) \n");
                }
                sql.append("FROM SN_CUSTOM_DATA SN_CUSTOM_DATA_B \n");
                sql.append("WHERE SN_CUSTOM_DATA_A.ELEMENT_ID = SN_CUSTOM_DATA_B.ELEMENT_ID \n");
                sql.append("AND SN_CUSTOM_DATA_A.BUSINESS_UNIT = SN_CUSTOM_DATA_B.BUSINESS_UNIT \n");
                sql.append("AND SN_CUSTOM_DATA_B.SN_CUSTOM_DATA_PK = \n");
                sql.append("(SELECT MAX(SN_CUSTOM_DATA_D.SN_CUSTOM_DATA_PK) \n");
                sql.append("FROM SN_CUSTOM_DATA SN_CUSTOM_DATA_D \n");
                sql.append("WHERE SN_CUSTOM_DATA_A.ELEMENT_ID = SN_CUSTOM_DATA_D.ELEMENT_ID \n");
                sql.append("AND SN_CUSTOM_DATA_A.BUSINESS_UNIT = SN_CUSTOM_DATA_D.BUSINESS_UNIT \n");
                sql.append("AND SN_CUSTOM_DATA_D.DATE_MODIFIED < " + dateEvaluateFrom + " \n");
                sql.append(")) AS DATA_BEFORE, \n");
            } else {
                sql.append(" 0 AS DATA_BEFORE,");
            }

            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append("(SELECT ISNULL(MAX(SN_CUSTOM_DATA_C.NUMBER_VALUE), 0) \n");
            } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("(SELECT COALESCE(MAX(SN_CUSTOM_DATA_C.NUMBER_VALUE), 0) \n");
            }
            sql.append("FROM SN_CUSTOM_DATA SN_CUSTOM_DATA_C \n");
            sql.append("WHERE SN_CUSTOM_DATA_A.ELEMENT_ID = SN_CUSTOM_DATA_C.ELEMENT_ID \n");
            sql.append("AND SN_CUSTOM_DATA_A.BUSINESS_UNIT = SN_CUSTOM_DATA_C.BUSINESS_UNIT \n");
            sql.append("AND SN_CUSTOM_DATA_C.SN_CUSTOM_DATA_PK = \n");
            sql.append("(SELECT MAX(SN_CUSTOM_DATA_E.SN_CUSTOM_DATA_PK) \n");
            sql.append("FROM SN_CUSTOM_DATA SN_CUSTOM_DATA_E \n");
            sql.append("WHERE SN_CUSTOM_DATA_A.ELEMENT_ID = SN_CUSTOM_DATA_E.ELEMENT_ID \n");
            sql.append("AND SN_CUSTOM_DATA_A.BUSINESS_UNIT = SN_CUSTOM_DATA_E.BUSINESS_UNIT \n");

            if (req.getDateEvaluateFrom() != null) {
                sql.append("AND SN_CUSTOM_DATA_E.DATE_MODIFIED >= " + dateEvaluateFrom + " \n");
            }

            if (req.getDateEvaluateTo() != null) {
                sql.append("AND SN_CUSTOM_DATA_E.DATE_MODIFIED <= " + dateEvaluateTo + " \n");
            }

            sql.append(")) AS DATA_AFTER, \n");
        } else {
            if("Hours".equals(req.getReportType())) {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append("(SELECT ISNULL(MAX(SN_LOG_EVENT_SUMMARY_HIST_A.CURRENT_INTERVAL_HOURS), 0) \n");
                } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("(SELECT COALESCE(MAX(SN_LOG_EVENT_SUMMARY_HIST_A.CURRENT_INTERVAL_HOURS), 0) \n");
                }
            } else {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append("(SELECT ISNULL(MAX(SN_LOG_EVENT_SUMMARY_HIST_A.CURRENT_INTERVAL_USE), 0) \n");
                } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("(SELECT COALESCE(MAX(SN_LOG_EVENT_SUMMARY_HIST_A.CURRENT_INTERVAL_USE), 0) \n");
                }
            }

            sql.append("FROM SN_LOG_EVENT_SUMMARY_HIST SN_LOG_EVENT_SUMMARY_HIST_A \n");
            sql.append("WHERE SN_LOG_EVENT_SUMMARY_HIST_A.PART_NUMBER = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_A.SERIAL_NUMBER = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_A.SN_LOG_EVENT_SUMMARY_HIST_PK = \n");
            sql.append("(SELECT MAX(SN_LOG_EVENT_SUMMARY_HIST_C.SN_LOG_EVENT_SUMMARY_HIST_PK) \n");
            sql.append("FROM SN_LOG_EVENT_SUMMARY_HIST SN_LOG_EVENT_SUMMARY_HIST_C \n");
            sql.append("WHERE SN_LOG_EVENT_SUMMARY_HIST_C.PART_NUMBER = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_C.SERIAL_NUMBER = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_C.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            if (req.getDateEvaluateFrom() != null) {
                sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_C.DATE_MODIFIED < " + dateEvaluateFrom + " \n");
            } else {
                sql.append("AND 1 = 0 \n");
            }

            sql.append(") \n");


            sql.append(") AS DATA_BEFORE, \n");

            if("Hours".equals(req.getReportType())) {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append("(SELECT ISNULL(MAX(SN_LOG_EVENT_SUMMARY_HIST_B.CURRENT_INTERVAL_HOURS), 0) \n");
                } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("(SELECT COALESCE(MAX(SN_LOG_EVENT_SUMMARY_HIST_B.CURRENT_INTERVAL_HOURS), 0) \n");
                }
            } else {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append("(SELECT ISNULL(MAX(SN_LOG_EVENT_SUMMARY_HIST_B.CURRENT_INTERVAL_USE), 0) \n");
                } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("(SELECT COALESCE(MAX(SN_LOG_EVENT_SUMMARY_HIST_B.CURRENT_INTERVAL_USE), 0) \n");
                }
            }

            sql.append("FROM SN_LOG_EVENT_SUMMARY_HIST SN_LOG_EVENT_SUMMARY_HIST_B \n");
            sql.append("WHERE SN_LOG_EVENT_SUMMARY_HIST_B.PART_NUMBER = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_B.SERIAL_NUMBER = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_B.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_B.SN_LOG_EVENT_SUMMARY_HIST_PK = \n");
            sql.append("(SELECT MAX(SN_LOG_EVENT_SUMMARY_HIST_D.SN_LOG_EVENT_SUMMARY_HIST_PK) \n");
            sql.append("FROM SN_LOG_EVENT_SUMMARY_HIST SN_LOG_EVENT_SUMMARY_HIST_D \n");
            sql.append("WHERE SN_LOG_EVENT_SUMMARY_HIST_D.PART_NUMBER = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_D.SERIAL_NUMBER = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_D.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            if (req.getDateEvaluateFrom() != null) {
                sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_D.DATE_MODIFIED >= " + dateEvaluateFrom + " \n");
            }

            if (req.getDateEvaluateTo() != null) {
                sql.append("AND SN_LOG_EVENT_SUMMARY_HIST_D.DATE_MODIFIED <= " + dateEvaluateTo + " \n");
            }
            sql.append(") \n");

            sql.append(") AS DATA_AFTER, \n");
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("(SELECT ISNULL(COUNT(NONCONFORM.NCSN), 0) \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("(SELECT COALESCE(COUNT(NONCONFORM.NCSN), 0) \n");
        }

        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_SERIAL_MASTER \n");
        sql.append("ON NC_SERIAL_MASTER.NCSN = NONCONFORM.NCSN \n");
        sql.append("AND NC_SERIAL_MASTER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        sql.append("AND NC_SERIAL_MASTER.SN = SN_LOG_EVENT.SERIAL_NUMBER \n");
        sql.append("INNER JOIN NCLINE \n");
        sql.append("ON NCLINE.NCSN = NONCONFORM.NCSN \n");
        sql.append("AND NCLINE.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        sql.append("INNER JOIN G_DEFECT_CODES \n");
        sql.append("ON NCLINE.DEFECT_CODE = G_DEFECT_CODES.DEFECT_CODE \n");
        sql.append("AND G_DEFECT_CODES.BUSINESS_UNIT IN (" + buListString + ") \n");
        sql.append("AND G_DEFECT_CODES.APPLIES_TO_MTBF_REPORTING = 'T' \n");
        sql.append("WHERE NONCONFORM.NC_PN = SN_LOG_EVENT.PART_NUMBER \n");
        sql.append("AND NONCONFORM.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_PROGRAMCODE LIKE :programCode \n");
            } else {
                sql.append("AND NONCONFORM.NC_PROGRAMCODE = :programCode \n");
            }
        }

        if (req.getDateEvaluateFrom() != null) {
            sql.append("AND NONCONFORM.NC_DATE_CREAT >= " + dateEvaluateFrom + " \n");
        }

        if (req.getDateEvaluateTo() != null) {
            sql.append("AND NONCONFORM.NC_DATE_CREAT <= " + dateEvaluateTo + " \n");
        }

        sql.append(") AS DEFECTS_COUNT \n");

        sql.append("FROM SN_LOG_EVENT \n");
        sql.append("INNER JOIN G_ITEM_MASTER \n");
        sql.append("ON SN_LOG_EVENT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN (" + buListString + ") \n");
        sql.append("INNER JOIN G_ITEM_MASTER_EXT \n");
        sql.append("ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("AND G_ITEM_MASTER_EXT.BUSINESS_UNIT =  G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("AND G_ITEM_MASTER_EXT.AVAILABLE_FOR_MTBF_REPORTING = 'T' \n");
        sql.append("INNER JOIN SN_EVENT_HIST \n");
        sql.append("ON SN_LOG_EVENT.EVENT_TYPE = SN_EVENT_HIST.EVENT_TYPE \n");
        sql.append("AND SN_LOG_EVENT.EVENT_REVISION = SN_EVENT_HIST.REVISION \n");
        sql.append("AND SN_EVENT_HIST.BUSINESS_UNIT IN (" + buListString + ") \n");

        if (!isNullorEmpty(req.getProgramCode())) {

            sql.append("INNER JOIN NCLINE NCLINE_A \n");
            sql.append("ON NCLINE_A.NCSN IN \n");
            sql.append("(SELECT NONCONFORM_A.NCSN \n");
            sql.append("FROM NONCONFORM NONCONFORM_A \n");
            sql.append("INNER JOIN NC_SERIAL_MASTER NC_SERIAL_MASTER_A \n");
            sql.append("ON NC_SERIAL_MASTER_A.NCSN = NONCONFORM_A.NCSN \n");
            sql.append("AND NC_SERIAL_MASTER_A.BUSINESS_UNIT = NONCONFORM_A.BUSINESS_UNIT \n");
            sql.append("AND NC_SERIAL_MASTER_A.SN = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("WHERE NONCONFORM_A.NC_PN = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND NONCONFORM_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            if (req.getDateEvaluateFrom() != null) {
                sql.append("AND NONCONFORM_A.NC_DATE_CREAT >= " + dateEvaluateFrom + " \n");
            }

            if (req.getDateEvaluateTo() != null) {
                sql.append("AND NONCONFORM_A.NC_DATE_CREAT <= " + dateEvaluateTo + " \n");
            }

            if (StringUtils.isNotEmpty(req.getProgramCode())) {
                if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                    sql.append("AND NONCONFORM_A.NC_PROGRAMCODE LIKE :programCode \n");
                } else {
                    sql.append("AND NONCONFORM_A.NC_PROGRAMCODE = :programCode \n");
                }
            }

            sql.append(")\n");
            sql.append("AND NCLINE_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

        } else if ("defectCode".equals(req.getOrderBy())) {

            sql.append("LEFT JOIN NCLINE NCLINE_A \n");
            sql.append("ON NCLINE_A.NCSN IN \n");
            sql.append("(SELECT NONCONFORM_A.NCSN \n");
            sql.append("FROM NONCONFORM NONCONFORM_A \n");
            sql.append("INNER JOIN NC_SERIAL_MASTER NC_SERIAL_MASTER_A \n");
            sql.append("ON NC_SERIAL_MASTER_A.NCSN = NONCONFORM_A.NCSN \n");
            sql.append("AND NC_SERIAL_MASTER_A.BUSINESS_UNIT = NONCONFORM_A.BUSINESS_UNIT \n");
            sql.append("AND NC_SERIAL_MASTER_A.SN = SN_LOG_EVENT.SERIAL_NUMBER \n");
            sql.append("WHERE NONCONFORM_A.NC_PN = SN_LOG_EVENT.PART_NUMBER \n");
            sql.append("AND NONCONFORM_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

            if (req.getDateEvaluateFrom() != null) {
                sql.append("AND NONCONFORM_A.NC_DATE_CREAT >= " + dateEvaluateFrom + " \n");
            }

            if (req.getDateEvaluateTo() != null) {
                sql.append("AND NONCONFORM_A.NC_DATE_CREAT <= " + dateEvaluateTo + " \n");
            }

            if (StringUtils.isNotEmpty(req.getProgramCode())) {
                if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                    sql.append("AND NONCONFORM_A.NC_PROGRAMCODE LIKE :programCode \n");
                } else {
                    sql.append("AND NONCONFORM_A.NC_PROGRAMCODE = :programCode \n");
                }
            }

            sql.append(")\n");
            sql.append("AND NCLINE_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");


        }

        sql.append("LEFT JOIN SN_EVENT_SEGMENT_REL \n");
        sql.append("ON SN_EVENT_SEGMENT_REL.EVENT_TYPE = SN_EVENT_HIST.EVENT_TYPE \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.BUSINESS_UNIT = SN_EVENT_HIST.BUSINESS_UNIT \n");
        sql.append("AND SN_EVENT_SEGMENT_REL.APPLIES_TO_EVENT = 'T' \n");
        sql.append("LEFT JOIN G_UI_ELEMENTS \n");
        sql.append("ON G_UI_ELEMENTS.ELEMENT_ID = SN_EVENT_SEGMENT_REL.ELEMENT_ID \n");
        sql.append("AND G_UI_ELEMENTS.BUSINESS_UNIT = SN_EVENT_SEGMENT_REL.ORIG_BUSINESS_UNIT \n");
        sql.append("AND G_UI_ELEMENTS.ELEMENT_TYPE = 'number' \n");
        sql.append("LEFT JOIN SN_CUSTOM_DATA SN_CUSTOM_DATA_A \n");
        sql.append("ON SN_CUSTOM_DATA_A.ELEMENT_ID = G_UI_ELEMENTS.ELEMENT_ID \n");
        sql.append("AND SN_CUSTOM_DATA_A.BUSINESS_UNIT = SN_LOG_EVENT.BUSINESS_UNIT \n");

        sql.append("WHERE SN_LOG_EVENT.BUSINESS_UNIT IN (" + buListString + ") \n");

        if ("dataSource".equals(req.getDataSource())) {
            sql.append("AND G_UI_ELEMENTS.G_UI_ELEMENTS_PK IS NOT NULL \n");
        }

        addQueryConditions(sql, req);
        addOrderByConditionForTrackingReport(sql, req.getOrderBy());
    }

    private void addQueryConditions(StringBuilder sql, MtbfReportingRequestDTO req) {

//        if (req.getDateEvaluateFrom() != null) {
//            sql.append("AND SN_LOG_EVENT.EVENT_DATE >= :dateEvaluateFrom \n");
//        }
//
//        if (req.getDateEvaluateTo() != null) {
//            sql.append("AND SN_LOG_EVENT.EVENT_DATE <= :dateEvaluateTo \n");
//        }

        if (StringUtils.isNotEmpty(req.getEventType())) {
            if (req.getEventType().contains("%") || req.getEventType().contains("_")) {
                sql.append("AND SN_LOG_EVENT.EVENT_TYPE LIKE :eventType \n");
            } else {
                sql.append("AND SN_LOG_EVENT.EVENT_TYPE = :eventType \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSegmentType())) {
            if (req.getSegmentType().contains("%") || req.getSegmentType().contains("_")) {
                sql.append("AND G_UI_ELEMENTS.ELEMENT_TYPE LIKE :segmentType \n");
            } else {
                sql.append("AND G_UI_ELEMENTS.ELEMENT_TYPE = :segmentType \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSegmentName())) {
            if (req.getSegmentName().contains("%") || req.getSegmentName().contains("_")) {
                sql.append("AND G_UI_ELEMENTS.LABEL LIKE :segmentName \n");
            } else {
                sql.append("AND G_UI_ELEMENTS.LABEL = :segmentName \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND SN_LOG_EVENT.PART_NUMBER LIKE :partNumber \n");
            } else {
                sql.append("AND SN_LOG_EVENT.PART_NUMBER = :partNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSerialNumber())) {
            if (req.getSerialNumber().contains("%") || req.getSerialNumber().contains("_")) {
                sql.append("AND SN_LOG_EVENT.SERIAL_NUMBER LIKE :serialNumber \n");
            } else {
                sql.append("AND SN_LOG_EVENT.SERIAL_NUMBER = :serialNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            if (req.getModelNumber().contains("%") || req.getModelNumber().contains("_")) {
                sql.append("AND G_ITEM_MASTER.MODEL_NUMBER LIKE :modelNumber \n");
            } else {
                sql.append("AND G_ITEM_MASTER.MODEL_NUMBER = :modelNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            if (req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND G_ITEM_MASTER.PART_CRITICALITY_CODE LIKE :partCriticalityCode \n");
            } else {
                sql.append("AND G_ITEM_MASTER.PART_CRITICALITY_CODE = :partCriticalityCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                sql.append("AND G_ITEM_MASTER.COMM_REF_NUM LIKE :commRefNum \n");
            } else {
                sql.append("AND G_ITEM_MASTER.COMM_REF_NUM = :commRefNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            if (req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND G_ITEM_MASTER.PROD_GROUP LIKE :productGroup \n");
            } else {
                sql.append("AND G_ITEM_MASTER.PROD_GROUP = :productGroup \n");
            }
        }
    }

    private void addOrderByConditionForTrackingReport(StringBuilder sql, String orderBy) {
        switch (orderBy) {
            case "eventType":
                sql.append("ORDER BY SN_LOG_EVENT.EVENT_TYPE ");
                break;
            case "segmentName":
                sql.append("ORDER BY G_UI_ELEMENTS.LABEL ");
                break;
            case "defectCode":
                sql.append("ORDER BY NCLINE_A.DEFECT_CODE ");
                break;
            case "partNumber":
                sql.append("ORDER BY SN_LOG_EVENT.PART_NUMBER ");
                break;
            case "serialNumber":
                sql.append("ORDER BY SN_LOG_EVENT.SERIAL_NUMBER ");
                break;
            default:
                sql.append("ORDER BY SN_LOG_EVENT.EVENT_TYPE ");
                break;
        }

    }

    private void populateSqlConditionalValuesForTrackingReport(NativeQuery query, MtbfReportingRequestDTO req, List<String> buList) { //NOPMD
//        query.setParameterList("buList", buList);

//        if (req.getDateEvaluateFrom() != null) {
//            query.setParameter("dateEvaluateFrom", req.getDateEvaluateFrom());
//        }
//
//        if (req.getDateEvaluateTo() != null) {
//            query.setParameter("dateEvaluateTo", req.getDateEvaluateTo());
//        }

        if (StringUtils.isNotEmpty(req.getEventType())) {
            query.setParameter("eventType", req.getEventType());
        }

        if (StringUtils.isNotEmpty(req.getSegmentName())) {
            query.setParameter("segmentName", req.getSegmentName());
        }

        if (StringUtils.isNotEmpty(req.getSegmentType())) {
            query.setParameter("segmentType", req.getSegmentType());
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }

        if (StringUtils.isNotEmpty(req.getSerialNumber())) {
            query.setParameter("serialNumber", req.getSerialNumber());
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            query.setParameter("modelNumber", req.getModelNumber());
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            query.setParameter("partCriticalityCode", req.getPartCriticalityCode());
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            query.setParameter("commRefNum", req.getCommRefNum());
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            query.setParameter("productGroup", req.getProductGroup());
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            query.setParameter("programCode", req.getProgramCode());
        }

    }
}
