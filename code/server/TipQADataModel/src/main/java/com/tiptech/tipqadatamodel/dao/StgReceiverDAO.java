// LINT_TAG 57D3092FFFECB7EDBB1B556C11C50268620718394606A04969B1AB9FE1383F56
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.CriteriaUpdate;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository(value = "StgReceiverDAO")
@Transactional
public class StgReceiverDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgReceiver.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;


    public Boolean saveReceiver(StgReceiver stgReceiver, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        logger.info("Before Session");
        Session session = sessionFactory.openSession();
        logger.info("After Session");
        try {
            logger.info("Before Validate Reciever");
            validateReceiver(stgReceiver, logId, agentInfo, logs);
             logger.info("After Validate Reciever");
            if(stgReceiver.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    logger.info("Before save: NewRecord" + stgReceiver.toString());
                    session.save(stgReceiver);
                    logger.info("After save: NewRecord" + stgReceiver.toString());
                }
                else{
                    logger.info("Before update" + stgReceiver.toString());
                    session.update(stgReceiver);
                    logger.info("After update" + stgReceiver.toString());
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Receiver: " + stgReceiver.getReceiverNum() ,logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgReceiver ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Stg Receiver: " + stgReceiver.getReceiverNum() + "; Exception: " + e.getMessage(),logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return  response;
    }

    public List<StgReceiver> getReceiverList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiver.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        cr.addOrder(Order.asc("hostOrderNumber"));
        List<StgReceiver> response = (List<StgReceiver>) cr.list();
        return response;
    }

    public List<GHostTrans> getGHostTransList(String hostOrderNumber, String businessUnit, String hostOrganization, String moduleType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("moduleCode",moduleType));
        return (List<GHostTrans>) cr.list();
    }

    public List<GHostTransDisp> getGHostTransDispList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDisp.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDisp>) cr.uniqueResult();
    }

    public List<GHostTransDeliver> getHostTransDeliverList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDeliver.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDeliver>) cr.uniqueResult();
    }

    private void validateReceiver(StgReceiver receiver, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO>logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(receiver, logId, agentInfo, currentTime, logs);
        receiver.validateAllStringColumns(validationDto);
    }

    public RiRecord getCombineRecord(StgReceiver stgReceiver, boolean prefixReceiver, Map<String, String> defaultReceiverData) {
        String receiptNumQueryParam = stgReceiver.getReceiptNum() + "-%";
        if(prefixReceiver) {
            receiptNumQueryParam = stgReceiver.getHostOrganization()+"-"+receiptNumQueryParam;
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);
        cr.add(Restrictions.like("receiverNum", receiptNumQueryParam));
        if(StringHelper.isNullorEmpty(stgReceiver.getPoNumber())) {
            cr.add(Restrictions.isNull("poNumber"));
        } else{
            cr.add(Restrictions.eq("poNumber", stgReceiver.getPoNumber()));
        }
        if(stgReceiver.getLineNumber() == null) {
            cr.add(Restrictions.isNull("lineNumber"));
        } else{
            cr.add(Restrictions.eq("lineNumber", stgReceiver.getLineNumber()));
        }
        cr.add(Restrictions.eq("inspOrigin","R"));
        cr.add(Restrictions.eq("businessUnit", stgReceiver.getBusinessUnit()));
        cr.add(Restrictions.eq("inspStatus","W"));
        cr.add(Restrictions.eq("RStatus","A"));
        cr.add(Restrictions.eq("hostOrganization", stgReceiver.getHostOrganization()));
        if(StringHelper.isNullorEmpty(stgReceiver.getPartNumber()) && defaultReceiverData.get("dfltKeyValue") == null) {
            cr.add(Restrictions.isNull("partNumber"));
        } else{
            String partNumber = StringHelper.isNullorEmpty(stgReceiver.getPartNumber()) ?
                    defaultReceiverData.get("dfltKeyValue") : stgReceiver.getPartNumber();
            cr.add(Restrictions.eq("partNumber", partNumber));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getPartRevision()) && defaultReceiverData.get("partRev") == null) {
            cr.add(Restrictions.isNull("partRevision"));
        } else{
            String partRevision = StringHelper.isNullorEmpty(stgReceiver.getPartRevision()) ?
                    defaultReceiverData.get("partRev") : stgReceiver.getPartRevision();
            cr.add(Restrictions.eq("partRevision", partRevision));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLocation())) {
            cr.add(Restrictions.isNull("location"));
        } else{
            cr.add(Restrictions.eq("location", stgReceiver.getLocation()));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLotNumber())) {
            cr.add(Restrictions.isNull("lotNumber"));
        } else {
            cr.add(Restrictions.eq("lotNumber", stgReceiver.getLotNumber()));
        }
        List<RiRecord> queryResult = cr.list();
        if(queryResult == null || queryResult.isEmpty()) {
            return null;
        }
        return  queryResult.get(0);
    }

    public BigDecimal getTotalLotFromReceiverDates(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<BigDecimal> criteria = builder.createQuery(BigDecimal.class);
        Root<StgReceiverDates> root = criteria.from(StgReceiverDates.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        criteria.select(builder.sum(root.<BigDecimal> get("lotQty"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        BigDecimal totalLot = session.createQuery(criteria).getSingleResult();
        if(totalLot == null) {
            totalLot = BigDecimal.ZERO;
        }
        return totalLot;
    }

    public void updateReceiverDateError(String receiverNum, String errorMessage, String businessUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        StgBase base = new StgBase();
        CriteriaBuilder criteriaBuilder = session.getCriteriaBuilder();
        CriteriaUpdate criteria = criteriaBuilder.createCriteriaUpdate(StgReceiverDates.class);
        Root root = criteria.from(StgReceiverDates.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(criteriaBuilder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(criteriaBuilder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(criteriaBuilder.equal(root.get("rStatus"), "A"));
        criteria.set(root.get("rStatus"), "E").set(root.get("errorMsgClob"), base.stringToClob(errorMessage))
                .set(root.get("errorCode"), 2)
                .where(criteriaBuilder.and(predicates.toArray(new Predicate[predicates.size()])));
        session.createQuery(criteria).executeUpdate();
    }

    public List<StgReceiverDates> getStgReceiverDates(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiverDates.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.addOrder(Order.asc("stgReceiverDatesId"));
        List<StgReceiverDates> response = (List<StgReceiverDates>) cr.list();
        return response;
    }

    public void deleteExistingReceiverDatesRecord(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM SR_RECEIVER ");
        sql.append(" WHERE RECEIVER_NUM = :receiverNum ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("receiverNum", receiverNum);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public Boolean saveReceiverDates(StgReceiverDates stgReceiverDates, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo,
                                     List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            validateReceiverDates(stgReceiverDates, logId, agentInfo, logs);
            if(stgReceiverDates.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgReceiverDates);
                }
                else{
                    session.update(stgReceiverDates);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved ReceiverDates: " + stgReceiverDates.getReceiverNum() ,logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgReceiverDates ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiverDates.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Receiver: " + stgReceiverDates.getReceiverNum() + "; Exception: " + e.getMessage(),logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  response;
    }

    public void validateReceiverDates(StgReceiverDates receiverDates, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO>logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(receiverDates, logId, agentInfo, currentTime, logs);
        receiverDates.validateAllStringColumns(validationDto);
    }

    public Map<String, Integer> receiverDatesRecordCount(List<String> receiverNumbers, String businessUnit, String rStatus) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT RECEIVER_NUM, COUNT(STG_RECEIVER_DATES_ID) ");
        sql.append(" FROM STG_RECEIVER_DATES ");
        sql.append(" WHERE RECEIVER_NUM in :receiverNum ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND R_STATUS = :rStatus ");
        sql.append(" GROUP BY RECEIVER_NUM");
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("businessUnit", businessUnit);
        parameters.put("rStatus", rStatus);
        List<Object[]> queryResponse = rawQueryList(sql.toString(), parameters, "receiverNum", receiverNumbers);

        Map<String, Integer> receiverDatesCount = new HashMap<>();
        for(Object[] response : queryResponse) {
            String receiverNum = (String) response[0];
            Number count = (Number) response[1];
            receiverDatesCount.put(receiverNum, count == null ? 0 : count.intValue());
        }
        return receiverDatesCount;
    }

    public StgReceiver getStgReceiverRecordforDeltek(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiver.class);
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        List<StgReceiver> response = (List<StgReceiver>) cr.list();
        if (response.size() > 0) {
            return response.get(0);
        } else {
            return null;
        }
    }
}
