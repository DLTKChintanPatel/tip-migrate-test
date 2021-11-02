// LINT_TAG 77F98A2EB137D95737CEE452B18D861F76A4E2B8FDD0D61775AC2F96951A714F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnTransTmp;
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
import java.util.Date;
import java.util.List;

@Repository(value = "StgSnTransTmpDAO")
@Transactional
public class StgSnTransTmpDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentLog agentLog;

    private void validateStgSnTransTmp(StgSnTransTmp stgSnTransTmp, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgSnTransTmp, logId, agentInfo, currentTime, logs);
        stgSnTransTmp.validateAllStringColumns(validationDto);
    }

    public boolean saveOrUpdateStgSnTransTmp(StgSnTransTmp stgSnTransTmp, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        List<StgSnTransTmp> stgSnTransTmpList = new ArrayList<>();
        stgSnTransTmpList.add(stgSnTransTmp);
        return saveOrUpdateStgSnTransTmp(stgSnTransTmpList, logId, agentInfo, logs);
    }

    public boolean saveOrUpdateStgSnTransTmp(List<StgSnTransTmp> stgSnTransTmpList, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (StgSnTransTmp stgSnTransTmp: stgSnTransTmpList) {
                validateStgSnTransTmp(stgSnTransTmp, logId, agentInfo, logs);
                if (stgSnTransTmp.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                    session.saveOrUpdate(stgSnTransTmp);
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
    
    public boolean saveOrUpdateStgSnTransTmpAsLotCodeSubagent(StgSnTransTmp stgSnTransTmp, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;
        try {
            saveOrUpdateStgSnTransTmp(stgSnTransTmp, logId, agentInfo, logs);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Work Order as LotCode subagent : " + stgSnTransTmp.getWorkOrder());
            isSuccess = true;
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Work as LotCode subagent: " + stgSnTransTmp.getWorkOrder()+ "; Exception: " + e.getMessage(), stackTrace);
            throw e;
        }
        
        return isSuccess;
    }
}
