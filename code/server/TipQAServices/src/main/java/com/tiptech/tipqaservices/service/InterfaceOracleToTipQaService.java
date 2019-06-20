// LINT_TAG FE91D7CDBE617CFC1684FEFF1C6C8BF7C5E3C0DB32E38B66AC7DF0CD4D79DB6E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceOracleToTipQaDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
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

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private InterfaceOracleToTipQaDAO interfaceOracleToTipQaDAO;

    @Autowired
    InterfaceDAO interfaceDAO;
    
    @Autowired
    ProcessAgentService processAgentService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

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

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentProcessRequest.getBusinessUnit());

        //interfaceOracleToTipQaDAO.getOracleEBSConnection();
        switch (EnumTypes.BACKGROUND_AGENT.getType(agentProcessRequest.getAgentType())) {
            case COMMODITY:
                response = processAgentCommodity(gBusinessUnit, agentInfo);
                break;
            case 
                PROJECT:
                response = processAgentProject(gBusinessUnit, agentInfo);
                break;
            case CUSTOMER:
                response = processAgentCustomer(gBusinessUnit, agentInfo);
                break;
            case ITEM_MASTER:
                response = processAgentItemMaster(gBusinessUnit, agentInfo);
            	break;
            case ROUTING:
                response = processAgentRouting(gBusinessUnit, agentInfo);
            	break;
            case VENDOR:
                response = processAgentVendor(gBusinessUnit, agentInfo);
                break;

            case WORK_ORDER:
                response = processAgentWorkOrder(gBusinessUnit, agentInfo);
                break;
            case ASL:
                response = processAgentASL(gBusinessUnit, agentInfo);
                break;
            case PO_LINE:
                response = processAgentPoLine(gBusinessUnit, agentInfo);
                break;

            default:
                logger.error(agentProcessRequest.getAgentType() + ": Invalid Agent Type!");
                break;
        }
        
        return response;
    }
    
    private Boolean processAgentCommodity(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCommodity(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCommodity Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }

    private Boolean processAgentItemMaster(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started ItemMaster interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentItemMaster(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ItemMaster interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentItemMaster Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentWorkOrder(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Work Order interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentWorkOrder(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Work Order interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentWorkOrder Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }

    private Boolean processAgentASL(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started " +
                    "ASL interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentASL(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ASL interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentASL Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentVendor(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Vendor interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentVendor(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Vendor interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentVendor Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
    
    private Boolean processAgentProject(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Project interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentProject(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Project interface to staging");
        }    
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentContract Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        
        return response;
    }


    private Boolean processAgentCustomer(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Customer interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCustomer(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Customer interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCustomer Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
private Boolean processAgentPoLine(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Po line to staging");
            response = interfaceOracleToTipQaDAO.processAgentPoLine(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Po line interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgent Po line Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentRouting(GBusinessUnit gBusinessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Routing interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentRouting(gBusinessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Routing interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentRouting Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
}
