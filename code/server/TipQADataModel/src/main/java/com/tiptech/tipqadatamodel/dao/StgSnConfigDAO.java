// LINT_TAG 17E78D8170FCBA1C06306F05EF63D70755067ADB54DBE316BEB3D863B1401E12
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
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
    private List<String> addNotNullColumn() {
        List<String> notNullColumn =  new ArrayList<>();
        notNullColumn.add("ulWorkOrder");
        return notNullColumn;
    }
    void validateStgSnConfig(StgSnConfig snConfig, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(snConfig, logId, agentInfo, currentTime, logs, null, addNotNullColumn());
        snConfig.validateAllStringColumns(validationDto);
    }
}
