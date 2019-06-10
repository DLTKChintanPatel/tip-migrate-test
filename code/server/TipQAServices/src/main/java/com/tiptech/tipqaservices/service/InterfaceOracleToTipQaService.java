// LINT_TAG 96A113C0C8BC0B852E658858BAFD6A6005F72F0BDC70B9D9B6D37E8A0DDDCF5F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceOracleToTipQaDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 * From Oracle Views to STG_* tables
 */
@Service(value = "InterfaceOracleToTipQaService")
@Scope("singleton")
public class InterfaceOracleToTipQaService extends InterfaceOracleService {
    
    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaService.class);
    
    //@Autowired
    //HostConnectionUtils hostConnectionUtils;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private InterfaceOracleToTipQaDAO interfaceOracleToTipQaDAO;

    @Autowired
    InterfaceDAO interfaceDAO;
    
    @Autowired
    ProcessAgentService processAgentService;
    
    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(), 
                request.getMrpType(), request.getAgentType());
        
        
        if (!("Active".equals(agentInfo.getAgentStatus()))) {
            //processAgentService.processAgentSchedule(request, agentInfo);
            //response = true;

            response = processAgentService.processAgentRunOnce(request, agentInfo);

            //response = processAgent(request, agentInfo);
        }

        return response;
    }
    
    @Override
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
            case WORK_ORDER:
                response = processAgentWorkOrder(agentProcessRequest.getBusinessUnit(), agentInfo);
            
            //and so on...add the rest....
                
            default:
                logger.error("Invalid Agent Type!");
                break;
        }
        
        return response;
    }
    
    private Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCommodity(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCommodity Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }
    
    private Boolean processAgentWorkOrder(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Work Order interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentWorkOrder(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Work Order interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentWorkOrder Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }
}
