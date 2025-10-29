// LINT_TAG 8F6D521BD5B0F2402282A09A48EBCCF7344426E3737CF2560F473170CFB4C415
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.CriteriaUpdate;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Arrays;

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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Receiver: " + stgReceiver.getReceiverNum() ,logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgReceiver ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"hostOrderNumber"));
        return queryList(StgReceiver.class, conditions, session);
    }

    public List<GHostTrans> getGHostTransList(String hostOrderNumber, String businessUnit, String hostOrganization, String moduleType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrderNumber", hostOrderNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleCode",moduleType));
        return queryList(GHostTrans.class, conditions, session);
    }

    public List<GHostTransDisp> getGHostTransDispList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrderNumber", hostOrderNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return (List<GHostTransDisp>) querySingle(session, GHostTransDisp.class, conditions);
    }

    public List<GHostTransDeliver> getHostTransDeliverList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrderNumber", hostOrderNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GHostTransDeliver.class, conditions, session);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.LIKE, "receiverNum", receiptNumQueryParam));
        if(StringHelper.isNullorEmpty(stgReceiver.getPoNumber())) {
            conditions.add(new QueryCondition(ConditionType.NULL, "poNumber", stgReceiver.getPoNumber()));
        } else{
            conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", stgReceiver.getPoNumber()));
        }
        if(stgReceiver.getLineNumber() == null) {
            conditions.add(new QueryCondition(ConditionType.NULL, "lineNumber", stgReceiver.getPoNumber()));
        } else{
            conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", stgReceiver.getLineNumber()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "inspOrigin","R"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", stgReceiver.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspStatus","W"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", stgReceiver.getHostOrganization()));
        if(StringHelper.isNullorEmpty(stgReceiver.getPartNumber()) && defaultReceiverData.get("dfltKeyValue") == null) {
            conditions.add(new QueryCondition(ConditionType.NULL, "partNumber", null));
        } else{
            String partNumber = StringHelper.isNullorEmpty(stgReceiver.getPartNumber()) ?
                    defaultReceiverData.get("dfltKeyValue") : stgReceiver.getPartNumber();
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getPartRevision()) && defaultReceiverData.get("partRev") == null) {
            conditions.add(new QueryCondition(ConditionType.NULL, "partRevision", null));
        } else{
            String partRevision = StringHelper.isNullorEmpty(stgReceiver.getPartRevision()) ?
                    defaultReceiverData.get("partRev") : stgReceiver.getPartRevision();
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLocation())) {
            conditions.add(new QueryCondition(ConditionType.NULL, "location", null));
        } else{
            conditions.add(new QueryCondition(ConditionType.EQ, "location", stgReceiver.getLocation()));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLotNumber())) {
            conditions.add(new QueryCondition(ConditionType.NULL, "lotNumber", null));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotNumber", stgReceiver.getLotNumber()));
        }
        List<RiRecord> queryResult = queryList(RiRecord.class, conditions, session);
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
        return getStgReceiverDates(receiverNum, businessUnit, Boolean.TRUE);
    }

    public List<StgReceiverDates> getStgReceiverDates(String receiverNum, String businessUnit, Boolean includeRStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(Boolean.TRUE.equals(includeRStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"stgReceiverDatesId"));
        return queryList(StgReceiverDates.class, conditions, session);
    }

    public void deleteExistingReceiverDatesRecord(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM SR_RECEIVER ");
        sql.append(" WHERE RECEIVER_NUM = :receiverNum ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit");
        NativeQuery query = session.createNativeQuery(sql.toString());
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved ReceiverDates: " + stgReceiverDates.getReceiverNum() ,logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgReceiverDates ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiverDates.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<StgReceiver> response = queryList(StgReceiver.class, conditions, session);
        if (response.size() > 0) {
            return response.get(0);
        } else {
            return null;
        }
    }
}
