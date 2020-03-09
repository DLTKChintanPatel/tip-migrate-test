// LINT_TAG ED5D27E9251C16FF858D8A02BA2183E170A83D8554795A5B70842105637193A4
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
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        sb.append("SELECT * FROM STG_NC_SERIAL INS \n");
        sb.append("INNER JOIN STG_NC_DETAIL IND  \n");
        sb.append("ON IND.DETAIL_ID = INS.DETAIL_ID  \n");
        sb.append("AND IND.HEADER_ID = :headerId ");
        
        NativeQuery<StgNcSerial> query = session.createNativeQuery(sb.toString(), StgNcSerial.class);
        query.setParameter("headerId", headerId);
        List<StgNcSerial> result = query.list();
        return result;
    }
    
    public List<StgNcDetail> getStgDetails(long headerId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcDetail> criteria = builder.createQuery(StgNcDetail.class);
        Root<StgNcDetail> root = criteria.from(StgNcDetail.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("headerId"), headerId));
        List<Order> orders = new ArrayList<>();
        orders.add(builder.asc(root.get("detailType")));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()])).orderBy(orders);
        List<StgNcDetail> result = session.createQuery(criteria).getResultList();
        return result;
    }
    
    public String setStatusAndSaveStgNcHeader(StgNcHeader stgNcHeader, String status, long logId, 
            List<AgentLogDTO> logs, AgentInfoDTO agentInfo, String errorMsg, String logExtraMessage) 
            throws SQLException {
        String errorMessage = null;
        stgNcHeader.setrStatus(status);
        if("E".equals(status)) {
            stgNcHeader.setErrorMsg(errorMsg);
            stgNcHeader.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
        } else if("C".equals(status)) {
            stgNcHeader.setErrorMsg(null);
            stgNcHeader.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
        }
        try {
            saveOrUpdate(stgNcHeader);
        } catch (Exception ex) {
            errorMessage = ex.getMessage();
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    logExtraMessage + ex.getMessage(), logs, stackTrace);
            logger.error(ex);
        }
        return errorMessage;
    }

    public List<StgNcDetail> getStgDetails(List<Long> headerIds) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgNcDetail> criteria = builder.createQuery(StgNcDetail.class);
        Root<StgNcDetail> root = criteria.from(StgNcDetail.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("headerId")).value(headerIds));
        List<Order> orders = new ArrayList<>();
        orders.add(builder.asc(root.get("detailType")));
        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()])).orderBy(orders);
        List<StgNcDetail> result = session.createQuery(criteria).getResultList();
        return result;
    }

    public List<StgNcSerial> getStgSerials(List<Long> headerIds) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT * FROM STG_NC_SERIAL INS \n");
        sb.append("INNER JOIN STG_NC_DETAIL IND  \n");
        sb.append("ON IND.DETAIL_ID = INS.DETAIL_ID  \n");
        sb.append("AND IND.HEADER_ID in (:headerIds) ");

        NativeQuery<StgNcSerial> query = session.createNativeQuery(sb.toString(), StgNcSerial.class);
        query.setParameterList("headerIds", headerIds);
        List<StgNcSerial> result = query.list();
        return result;
    }
}
