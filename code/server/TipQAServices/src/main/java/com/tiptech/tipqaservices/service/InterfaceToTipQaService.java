// LINT_TAG 139C4FE6EC15BD58BF8A185BCF3CB22A4B12F2959F4498088E9F96E09CA9D922
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceToTipQaDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.BACKGROUND_AGENT_LOG_LEVEL;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 * From INT_* to TIPQA base tables
 */
@Service(value = "InterfaceToTipQaService")
@Scope("singleton")
public class InterfaceToTipQaService extends BaseBackgroundService {
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private InterfaceToTipQaDAO interfaceToTipQaDAO;

    @Autowired
    InterfaceDAO interfaceDAO;
    
    
    final static Logger logger = LogManager.getLogger(InterfaceToTipQaService.class);
    
    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(), 
                request.getMrpType(), request.getAgentType());
        
        
        if (!("Active".equals(agentInfo.getAgentStatus()))) {
            response = processAgent(request, agentInfo);
        }

        return response;
    }
    
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        
        switch (EnumTypes.BACKGROUND_AGENT.getType(agentProcessRequest.getAgentType())) {
            case COMMODITY:
                response = processAgentCommodity(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case 
                CONTRACT:
                //response = processAgentContract(businessUnit, agentInfo);
                break;
            
            //and so on...add the rest....
                
            default:
                logger.error(agentProcessRequest.getAgentType() + ": Invalid Agent Type!");
                break;
        }
        
        return response;
    }
    
    private Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface staging to TipQa");
            response = interfaceToTipQaDAO.processAgentCommodity(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface staging to TipQa");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceToTipQaService.processAgentCommodity Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }
    
    
}
