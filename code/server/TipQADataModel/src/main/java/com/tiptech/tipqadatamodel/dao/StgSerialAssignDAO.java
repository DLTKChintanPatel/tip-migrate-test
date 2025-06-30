// LINT_TAG 80460E57ECCAA5F6FDECDFDBE15C403673124D913C2280B3DAFA90360269A74F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

@Repository(value = "StgSerialAssignDAO")
@Transactional
public class StgSerialAssignDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentLog agentLog;

    private void validateStgSerialAssign(StgSerialAssign stgSerialAssign, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgSerialAssign, logId, agentInfo, currentTime, logs);
        stgSerialAssign.validateAllStringColumns(validationDto);
    }

    public boolean saveOrUpdateStgSerialAssign(StgSerialAssign stgSerialAssign, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        List<StgSerialAssign> stgSerialAssignList = new ArrayList<>();
        stgSerialAssignList.add(stgSerialAssign);
        return saveOrUpdateStgSerialAssign(stgSerialAssignList, logId, agentInfo, logs);
    }

    public boolean saveOrUpdateStgSerialAssign(List<StgSerialAssign> stgSerialAssignList, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (StgSerialAssign stgSerialAssign : stgSerialAssignList) {
                validateStgSerialAssign(stgSerialAssign, logId, agentInfo, logs);
                if (stgSerialAssign.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                    session.saveOrUpdate(stgSerialAssign);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Saved Record Detail: " + stgSerialAssign, logs);
                }
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return isSuccess;
    }

    public boolean saveOrUpdateStgSerialAssignAsLotCodeSubagent(StgSerialAssign stgSerialAssign, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;
        try {
            saveOrUpdateStgSerialAssign(stgSerialAssign, logId, agentInfo, logs);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Work Order as LotCode subagent : " + stgSerialAssign.getWorkOrder());
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail : " + stgSerialAssign);
            isSuccess = true;
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Work as LotCode subagent: " + stgSerialAssign.getWorkOrder()+ "; Exception: " + e.getMessage(), stackTrace);
            throw e;
        }

        return isSuccess;
    }

    public List<StgSerialAssign> getStgSerialAssign(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgSerialAssign.class, conditions, session);
    }
}
