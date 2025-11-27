// LINT_TAG 51690F95800DC318BD141B393BA43345B1928ACF40248305832F4CB45D6F691
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgPoLineDAO")
@Transactional
public class StgPoLineDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgPoLineItem.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    DateUtils dateUtils;

    public List<StgPoLineItem> getPoLines(String businessUnit) {
        List<StgPoLineItem> response = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
            String transType[] = {"A", "U", "D"};
            conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
            response = queryList(StgPoLineItem.class, conditions, session);
        } catch (Exception e) {
            logger.error("StgPoLineDAO.getPoLines Exception : ", e);
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return response;
    }

    public Boolean savePoLine(StgPoLineItem poLine, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try{
           validatePoLine(poLine,logId, agentInfo, logs);
            if(poLine.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(poLine);
                }
                else{
                    session.update(poLine);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Po Line: "
                + poLine.getPoLine() + " Po Number" + poLine.getPoNumber(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: "
                        + poLine, logs);

            }
            response = true;
        }
        catch (Exception e) {
            poLine.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Po Line: "
                    + poLine.getPoLine() + " Po Number" + poLine.getPoNumber(), logs);
            if (tx != null) {
                tx.rollback();
            }

            throw e;

        } finally {
            session.close();
        }
        return response;
    }

    public RiPoLineItem getPoLine(String businessUnit, String poNumber, long releaseNum, long poLine) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum",releaseNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber",poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine",poLine));

        RiPoLineItem poLineItem = querySingle(session, RiPoLineItem.class, conditions);
        if(Objects.isNull(poLineItem)) {
            poLineItem = new RiPoLineItem();
            poLineItem.setBusinessUnit(businessUnit);
            poLineItem.setRStatus("A");
            poLineItem.setReleaseNum(releaseNum);
            poLineItem.setPoLine(poLine);
            poLineItem.setPoNumber(poNumber);

        }
        return poLineItem;
    }


    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber,long poLine,long releaseNum, long shipmentNum ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum, "riPoLineShipmentId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "shipmentNum", shipmentNum, "riPoLineShipmentId"));
        return querySingle(session, RiPoLineShipment.class, conditions);
    }


    public Boolean saveClauseCode(StgClauseCode stgClauseCode, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo,
                                  List<AgentLogDTO> logs)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validationClauseCode(stgClauseCode,logId, agentInfo, logs);
            if (stgClauseCode.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgClauseCode);
                } else {
                    session.update(stgClauseCode);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved StgClauseCode" + stgClauseCode.getClauseCode(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail" + stgClauseCode, logs);
            }
            response = true;
        }
        catch (Exception e) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved StgClauseCode"
                    + stgClauseCode.getClauseCode() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }

    public Boolean savePoLineItemClasue(StgPoLineItemClause stgPoLineItemClause, Boolean isNewRecord,long logId,
                                        AgentInfoDTO agentInfo, List<AgentLogDTO> logs)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            validatePoLineItemClause(stgPoLineItemClause,logId, agentInfo, logs);
            if (stgPoLineItemClause.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgPoLineItemClause);
                } else {
                    session.update(stgPoLineItemClause);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Po Line Item Clause Code: " + stgPoLineItemClause.getPoLineItemClauseId(),logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgPoLineItemClause,logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgPoLineItemClause.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Stg Po Line Item Clause Code: "
                    + stgPoLineItemClause.getPoLineItemClauseId() + "; Exception: " + e.getMessage(),logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }

    public List<StgClauseCode> getClauseCodes(String businessUnit) {
        Session session = null;
        List<StgClauseCode> response = new ArrayList<>();
        try {
            session = sessionFactory.openSession();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
            String transType[] = {"A", "U", "D"};
            conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
            response = queryList(StgClauseCode.class, conditions, session);
        } catch (Exception e) {
            logger.error("StgPoLineDAO.getClauseCodes Exception", e);
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return response;
    }

    public GClauseCode getClauseCode(String businessUnit, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode",clauseCode));

        GClauseCode gClauseCode = querySingle(session, GClauseCode.class, conditions);
        if(Objects.isNull(gClauseCode)) {
            gClauseCode = new GClauseCode();
            gClauseCode.setRStatus("A");
            gClauseCode.setClauseCode(clauseCode);
            gClauseCode.setBusinessUnit(businessUnit);
        }
        return gClauseCode;
    }

    public GClauseCode getClauseCode(String businessUnit, String clauseCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit",businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode",clauseCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GClauseCode> gClauseCodeList = queryList(GClauseCode.class, conditions, session);
        GClauseCode gClauseCode = null;
        if (gClauseCodeList.size() > 0) {
            gClauseCode = gClauseCodeList.get(0);
        }
        if(Objects.isNull(gClauseCode)) {
            gClauseCode = new GClauseCode();
            gClauseCode.setRStatus("A");
            gClauseCode.setClauseCode(clauseCode);
            gClauseCode.setBusinessUnit(businessUnit);
        }
        return gClauseCode;
    }


    public List<StgPoLineItemClause> getPolineItemClauses(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "poLineItemClauseId"));
        return queryList(StgPoLineItemClause.class, conditions, orderConditions, session);
    }
    public void deletePoLineItemClause(long pk){
        if(pk == 0) {
            return;
        }
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            StringBuilder sb = new StringBuilder(200);
            sb.append("DELETE FROM RI_PO_LINE_ITEM_CLAUSE WHERE RI_PO_LINE_ITEM_CLAUSE_PK = :PK");
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("PK", pk);
            query.executeUpdate();
            tx.commit();
        } catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return;
    }

    public RiPoLineItemClause getPolineItemClause(String businessUnit, String poNumber, long poLine, String clauseCode, long releaseNum, long shipmentNum ) {
        Session session = null;
        try {
            session = sessionFactory.getCurrentSession();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode", clauseCode));
            conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
            conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
            conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));
            conditions.add(new QueryCondition(ConditionType.EQ, "shipmentNum", shipmentNum));

            List<RiPoLineItemClause> riPoLineItemClauseList = queryList(RiPoLineItemClause.class, conditions, session);
            RiPoLineItemClause riPoLineItemClause = null;
            if (riPoLineItemClauseList.size() > 0) {
                riPoLineItemClause = riPoLineItemClauseList.get(0);
            }
            if(Objects.isNull(riPoLineItemClause)) {
                riPoLineItemClause = new RiPoLineItemClause();
                // riPoLineItemClause.setR("A");
                riPoLineItemClause.setClauseCode(clauseCode);
                riPoLineItemClause.setBusinessUnit(businessUnit);
                riPoLineItemClause.setPoNumber(poNumber);
                riPoLineItemClause.setPoLine(poLine);
            }
            return riPoLineItemClause;
        } catch (Exception e) {
            throw e;
        }
    }

    private List<String> addNotNullColumn(AgentInfoDTO agentInfo) {
        List<String> notNullColumn = null;
        if(!"TIPQA".equals(agentInfo.getMrpType())) {
            notNullColumn = new ArrayList<>();
            notNullColumn.add("hostOrganization");
        }
        return notNullColumn;
    }

    private void validatePoLine(StgPoLineItem poLine, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
            Date currentTime = dateUtils.getCurrentUTCDate();
            ClassValidationDTO validationDto = new ClassValidationDTO(poLine, logId, agentInfo, currentTime, logs, null, addNotNullColumn(agentInfo));
            poLine.validateAllStringColumns(validationDto);
    }

    private void validationClauseCode(StgClauseCode clauseCode,long logId, AgentInfoDTO agentInfo,
                                      List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(clauseCode, logId, agentInfo, currentTime, logs);
        clauseCode.validateAllStringColumns(validationDto);
    }

    private void validatePoLineItemClause(StgPoLineItemClause poLineItemClause, long logId, AgentInfoDTO agentInfo,
                                          List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(poLineItemClause, logId, agentInfo, currentTime, logs);
        poLineItemClause.validateAllStringColumns(validationDto);
    }

    public List<StgPoLineItemClause> getStgPolineItemClauses(String businessUnit, String poNumber, long poLine) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgPoLineItemClause.class, conditions, orderConditions, session);
    }

//
//

}
