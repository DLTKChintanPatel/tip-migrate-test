// LINT_TAG 54459BE3D9F19DC39961DCFA256929EA8714DBE574CE41BB924F3D9D7D14EBF5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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

@Repository(value = "StgWorkOrderOperationStepsDAO")
@Transactional
public class StgWorkOrderOperationStepsDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public Boolean saveWorkOrderOperationSteps(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            //validateWoPickList(stgWorkOrderRouteHeader, logId, agentInfo);
            if (stgWorkOrderOperationSteps.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWorkOrderOperationSteps);
                }
                else{
                    session.update(stgWorkOrderOperationSteps);
                }

                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved work order: " + stgWorkOrderOperationSteps.getWorkOrderOperationStepsId());
            }
            response = true;
        } 
        catch (Exception e) {
            stgWorkOrderOperationSteps.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved Work order: " + stgWorkOrderOperationSteps.getWorkOrderOperationStepsId()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
}
