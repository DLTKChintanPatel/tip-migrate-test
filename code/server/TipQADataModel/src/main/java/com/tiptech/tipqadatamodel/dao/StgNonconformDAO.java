// LINT_TAG D5BDD36EAA3BE0F62ED7525E54B961ED5E841169709950B0EF88837D752BDE4F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgNcDetail;
import com.tiptech.tipqadatamodel.domain.StgNcHeader;
import com.tiptech.tipqadatamodel.domain.StgNcSerial;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "StgNonconformDAO")
@Transactional
public class StgNonconformDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgNonconformDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public List<StgNcHeader> getStgNcHeaderList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcHeader> criteria = builder.createQuery(StgNcHeader.class);
        Root<StgNcHeader> root = criteria.from(StgNcHeader.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
//        String transTypes[] = {"A", "U", "D"};
        List<String> transTypes = new ArrayList<>();
        transTypes.add("A");
        transTypes.add("U");
        transTypes.add("D");
        predicates.add(builder.in(root.get("transType")).value(transTypes));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()]));
        List<StgNcHeader> result = session.createQuery(criteria).getResultList();
        return result;
    }

    public List<StgNcSerial> getStgSerialsForHeader(long headerId) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT IND.DETAIL_ID, INS.SERIAL_NUMBER, INS.HEAT_CODE, INS.DATE_CODE, INS.DETAIL_SN_ID, INS.BUSINESS_UNIT, IND.R_STATUS, IND.TRANS_TYPE," +
                "INS.TRACE_CODE,INS.LOT_CODE, INS.MOD_LINK_TRANSACT_SN, INS.HOST_LAST_IMPORT_DATE, INS.QUANTITY, INS.ERROR_MSG, INS.ERROR_CODE" +
                " FROM STG_NC_SERIAL INS \n");
        sb.append("INNER JOIN STG_NC_DETAIL IND  \n");
        sb.append("ON IND.DETAIL_ID = INS.DETAIL_ID  \n");
        sb.append("AND IND.HEADER_ID = :headerId ");

        NativeQuery<StgNcSerial> query = session.createNativeQuery(sb.toString(), StgNcSerial.class);
        query.setParameter("headerId", headerId);
        List<StgNcSerial> result = query.list();
        return result;
    }

    public List<StgNcDetail> getStgDetails(long headerId) {
        return getStgDetails(headerId, null);
    }

    public List<StgNcDetail> getStgDetails(long headerId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcDetail> criteria = builder.createQuery(StgNcDetail.class);
        Root<StgNcDetail> root = criteria.from(StgNcDetail.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("headerId"), headerId));
        if(!isNullorEmpty(businessUnit)) {
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        }
        List<Order> orders = new ArrayList<>();
        orders.add(builder.asc(root.get("detailType")));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()])).orderBy(orders);
        List<StgNcDetail> result = session.createQuery(criteria).getResultList();
        return result;
    }

    public void setStatusAndSaveStgNc(StgNcHeader stgNcHeader, String status, long logId,
                                      List<AgentLogDTO> logs, AgentInfoDTO agentInfo, String errorMsg, String logExtraMessage)
            throws SQLException {
        setStatusAndSaveStgNc(stgNcHeader, status,logId,  logs, agentInfo, errorMsg, logExtraMessage, null, null);
    }

    public void setStatusAndSaveStgNc(StgNcHeader stgNcHeader, String status, long logId,
                                      List<AgentLogDTO> logs, AgentInfoDTO agentInfo, String errorMsg, String logExtraMessage,
                                      List<StgNcDetail> ncDetails, List<StgNcSerial> ncSerials)
            throws SQLException {
        stgNcHeader.setrStatus(status);
        if("E".equals(status)) {
            stgNcHeader.setErrorMsg(errorMsg);
            stgNcHeader.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
        } else if("C".equals(status)) {
            stgNcHeader.setErrorMsg(null);
            stgNcHeader.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(stgNcHeader);
            if(ncDetails != null) {
                for( StgNcDetail detail : ncDetails)  {
                    detail.setrStatus(status);
                    if("E".equals(status)) {
                        detail.setErrorMsg(errorMsg);
                        detail.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                    } else if("C".equals(status)) {
                        detail.setErrorMsg(null);
                        detail.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
                    }
                    session.saveOrUpdate(detail);
                }
            }
            if(ncSerials != null) {
                for( StgNcSerial serial : ncSerials)  {
                    serial.setrStatus(status);
                    if("E".equals(status)) {
                        serial.setErrorMsg(errorMsg);
                        serial.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                    } else if("C".equals(status)) {
                        serial.setErrorMsg(null);
                        serial.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
                    }
                    session.saveOrUpdate(serial);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            tx.rollback();
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    logExtraMessage + ex.getMessage(), logs, stackTrace);
            logger.error(ex);
            throw ex;
        } finally {
            session.close();
        }
    }

    public List<StgNcDetail> getStgDetails(List<Long> headerIds, boolean shouldShowAllRecords) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcDetail> criteria = builder.createQuery(StgNcDetail.class);
        Root<StgNcDetail> root = criteria.from(StgNcDetail.class);
        List<Predicate> predicates = new ArrayList<>();
        if(!shouldShowAllRecords) {
            predicates.add(builder.in(root.get("headerId")).value(headerIds));
        }
        List<Order> orders = new ArrayList<>();
        orders.add(builder.asc(root.get("detailType")));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()])).orderBy(orders);
        List<StgNcDetail> result = session.createQuery(criteria).getResultList();
        return result;
    }

    public List<StgNcSerial> getStgSerials(List<Long> headerIds, boolean shouldShowAllRecords) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT INS.* FROM STG_NC_SERIAL INS \n");
        if(!shouldShowAllRecords) {
            sb.append("INNER JOIN STG_NC_DETAIL IND  \n");
            sb.append("ON IND.DETAIL_ID = INS.DETAIL_ID  \n");
            sb.append("AND IND.HEADER_ID in (:headerIds) ");
        }

        NativeQuery<StgNcSerial> query = session.createNativeQuery(sb.toString(), StgNcSerial.class);
        if(!shouldShowAllRecords) {
            query.setParameterList("headerIds", headerIds);
        }
        List<StgNcSerial> result = query.list();
        return result;
    }

    public List<StgNcSerial> getStgSerials(long detailId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcSerial> criteria = builder.createQuery(StgNcSerial.class);
        Root<StgNcSerial> root = criteria.from(StgNcSerial.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("detailId"), detailId));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()]));
        List<StgNcSerial> result = session.createQuery(criteria).getResultList();
        return result;
    }
}
