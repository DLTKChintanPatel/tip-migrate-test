// LINT_TAG A0647F89CDE0ECED9DD97BC4246517B52E5BC88BA75E9015992D1A9E8FD307D0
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
        interfaceOracleToTipQaDAO.getOracleEBSConnection();
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(), 
                request.getMrpType(), request.getAgentType());
        
        
        if (!("Active".equals(agentInfo.getAgentStatus()))) {
            //processAgentService.processAgentSchedule(request, agentInfo);
            //response = true;

//            response = processAgentService.processAgentRunOnce(request, agentInfo);

            response = processAgent(request, agentInfo);
        }

        return response;
    }
    
    @Override
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        interfaceOracleToTipQaDAO.getOracleEBSConnection();
        switch (EnumTypes.BACKGROUND_AGENT.getType(agentProcessRequest.getAgentType())) {
            case COMMODITY:
                response = processAgentCommodity(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case 
                PROJECT:
                response = processAgentProject(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case CUSTOMER:
                response = processAgentCustomer(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case ITEM_MASTER:
                response = processAgentItemMaster(agentProcessRequest.getBusinessUnit(), agentInfo);
            	break;
            case VENDOR:
                response = processAgentVendor(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;

            case WORK_ORDER:
                response = processAgentWorkOrder(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case ASL:
                response = processAgentASL(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case PO_LINE:
                response = processAgentPoLine(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;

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

    private Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started ItemMaster interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentItemMaster(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ItemMaster interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentItemMaster Exception: " + e.getMessage());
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

    private Boolean processAgentASL(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started " +
                    "ASL interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentASL(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ASL interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentASL Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentVendor(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Vendor interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentVendor(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Vendor interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentVendor Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
    
    private Boolean processAgentProject(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Project interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentProject(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Project interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentContract Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }


    private Boolean processAgentCustomer(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Customer interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCustomer(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Customer interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCustomer Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
private Boolean processAgentPoLine(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Po line to staging");
            response = interfaceOracleToTipQaDAO.processAgentPoLine(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Po line interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgent Po line Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
}
