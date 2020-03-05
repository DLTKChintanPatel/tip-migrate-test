// LINT_TAG 4C48C119478E4542416BFA141B1F1D26F991F31233F383B3AC2C52AAF1A018B8

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgSpecificCriteriaDAO")
@Transactional
public class StgSpecificCriteriaDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(StgSpecificCriteriaDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public List<StgSpecificCriteria> getStgSpecificCriteriaList(String businessUnit, String rStatus) {
        List<String> transType = new ArrayList();
        transType.add("A");
        transType.add("U");
        transType.add("D");
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "transType", transType));
        List<StgSpecificCriteria> recordList = queryList(StgSpecificCriteria.class, conditions);
        return recordList;
    }
    
    public Boolean saveStgSpecificCriteria(StgSpecificCriteria stgSpecificCriteria, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateStgSpecificCriteria(stgSpecificCriteria, logId, agentInfo);
            if(stgSpecificCriteria.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                
                if(isNewRecord) {
                    session.save(stgSpecificCriteria);
                } else {
                    session.update(stgSpecificCriteria);
                }
                
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Specific Criteria: " +  stgSpecificCriteria.getCritCode(), logs);
            }
            
            response = true;           
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,"Saved Specific Criteria: " + stgSpecificCriteria.getCritCode() + "; Exception: " + e.getMessage());
            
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
    
    private void validateStgSpecificCriteria(StgSpecificCriteria stgSpecificCriteria, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgSpecificCriteria.setBusinessUnit(stgSpecificCriteria.validate("BUSINESS_UNIT", stgSpecificCriteria.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setCritCode(stgSpecificCriteria.validate("CRIT_CODE", stgSpecificCriteria.getCritCode(), 20, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setTransType(stgSpecificCriteria.validate("TRANS_TYPE", stgSpecificCriteria.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setAccountability(stgSpecificCriteria.validate("ACCOUNTABILITY", stgSpecificCriteria.getAccountability(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setAllowAttributeSpecs(stgSpecificCriteria.validate("ALLOW_ATTRIBUTE_SPECS", stgSpecificCriteria.getAllowAttributeSpecs(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setAppliesToCertify(stgSpecificCriteria.validate("APPLIES_TO_CERTIFY", stgSpecificCriteria.getAppliesToCertify(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setEngineering(stgSpecificCriteria.validate("ENGINEERING", stgSpecificCriteria.getEngineering() , 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setFirstarticle(stgSpecificCriteria.validate("FIRSTARTICLE", stgSpecificCriteria.getFirstarticle(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setLotByLot(stgSpecificCriteria.validate("LOT_BY_LOT", stgSpecificCriteria.getLotByLot(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setMeasurementReq(stgSpecificCriteria.validate("MEASUREMENT_REQ", stgSpecificCriteria.getMeasurementReq(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setMeasurementType(stgSpecificCriteria.validate("MEASUREMENT_TYPE", stgSpecificCriteria.getMeasurementType(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setPeriodType(stgSpecificCriteria.validate("PERIOD_TYPE", stgSpecificCriteria.getPeriodType(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setPeriodicInsp(stgSpecificCriteria.validate("PERIODIC_INSP", stgSpecificCriteria.getPeriodicInsp(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setRework(stgSpecificCriteria.validate("REWORK", stgSpecificCriteria.getRework(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setSourceInsp(stgSpecificCriteria.validate("SOURCE_INSP", stgSpecificCriteria.getSourceInsp(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setToleranceType(stgSpecificCriteria.validate("TOLERANCE_TYPE", stgSpecificCriteria.getToleranceType(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setToolNumbersRequired(stgSpecificCriteria.validate("TOOL_NUMBERS_REQUIRED", stgSpecificCriteria.getToolNumbersRequired(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setPrvntIfPriorCritIncmp(stgSpecificCriteria.validate("PRVNT_IF_PRIOR_CRIT_INCMP", stgSpecificCriteria.getPrvntIfPriorCritIncmp(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setRequireRevision(stgSpecificCriteria.validate("REQUIRE_REVISION", stgSpecificCriteria.getRequireRevision(), 1, true, logId, agentInfo, agentLog));
        stgSpecificCriteria.setHostMrpType(stgSpecificCriteria.validate("HOST_MRP_TYPE", stgSpecificCriteria.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
    }
}
