// LINT_TAG 64DDAFCE570EE3E44FFA40ED6A1B136C79ACB30BD0FA90E581B13E93D0659638
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "StgSnConfigDAO")
@Transactional
public class StgSnConfigDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgSnConfigDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    public List<StgSnConfig> getStgSnConfigList(String businessUnit, String rStatus) {
        List<String> transType = new ArrayList();
        transType.add("A");
        transType.add("U");
        transType.add("D");

        List<QueryCondition> queryConditions = new ArrayList();
        queryConditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        queryConditions.add(new QueryCondition(ConditionType.IN, "transType", transType));
        List<StgSnConfig> recordList = queryList(StgSnConfig.class, queryConditions);
        return recordList;
    }
    
    public Boolean saveStgSnConfig(StgSnConfig snConfig, Boolean isNewRecord, Long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateStgSnConfig(snConfig, logId, agentInfo, logs);
            if (snConfig.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(snConfig);
                } else {
                    session.update(snConfig);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved SN Config Record  : " + snConfig.getStgSnConfigId(), logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            snConfig.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved SN Config Record : " + snConfig.getStgSnConfigId() + "; Exception: " + e.getMessage(), logs);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    void validateStgSnConfig(StgSnConfig snConfig, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        snConfig.setHostOrganization(snConfig.validate("HOST_ORGANIZATION", snConfig.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setBusinessUnit(snConfig.validate("BUSINESS_UNIT", snConfig.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setrStatus(snConfig.validate("R_STATUS", snConfig.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setUlWorkOrder(snConfig.validate("UL_WORK_ORDER", snConfig.getUlWorkOrder(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setUlSerialNumber(snConfig.validate("UL_SERIAL_NUMBER", snConfig.getUlSerialNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setUlTraceCode(snConfig.validate("UL_TRACE_CODE", snConfig.getUlTraceCode(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setUlPartNumber(snConfig.validate("UL_PART_NUMBER", snConfig.getUlPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        snConfig.setUlLineReplaceableUnit(snConfig.validate("UL_LINE_REPLACEABLE_UNIT", snConfig.getUlLineReplaceableUnit(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
    }
}
