// LINT_TAG 49EEE75B3570A595BBAA61EEB2C9F10CE8E754707419A63E2026E28E1831053E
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
    private InterfaceService interfaceService;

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
                logger.error("Invalid Agent Type!");
                break;
        }
        
        return response;
    }
    
    private Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        try {
            /** @TODO put the messages in language file */
            long logId = interfaceService.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface staging to TipQa");
            response = interfaceToTipQaDAO.processAgentCommodity(businessUnit, agentInfo);
            logId = interfaceService.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface staging to TipQa");
        }    
        catch (Exception e) {
            logger.error(e.getMessage());
        }
        
        return response;
    }
    
    
}
