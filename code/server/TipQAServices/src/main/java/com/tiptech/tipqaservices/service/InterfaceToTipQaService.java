// LINT_TAG B57DDB9474983E135447921FA385A201B26A50BD24B1FA214241FF0EE48B7635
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
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.BACKGROUND_AGENT_LOG_LEVEL;
import java.io.IOException;
import java.sql.SQLException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 * @author mob
 * From INT_* to TIPQA base tables
 */
@Service(value = "InterfaceToTipQaService")
@Scope("singleton")
public class InterfaceToTipQaService extends BaseBackgroundService {

    final static Logger logger = LogManager.getLogger(InterfaceToTipQaService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    private AgentLog agentLog;
    @Autowired
    private InterfaceToTipQaDAO interfaceToTipQaDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {

        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType(), request.getInterfaceType());


        if (!(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(agentInfo.getAgentStatus()))) {
            response = processAgent(request, agentInfo);
        }

        return response;
    }

    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;

        switch (EnumTypes.BACKGROUND_AGENT.getType(agentProcessRequest.getAgentType())) {
            case BOM:
                response = processAgentBom(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case COMMODITY:
                response = processAgentCommodity(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case CONTRACT:
                response = processAgentProject(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case CUSTOMER:
                response = processAgentCustomer(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case ITEM_MASTER:
                response = processAgentItemMaster(agentProcessRequest.getBusinessUnit(), agentInfo);
		        break;
            case ROUTING:
                response = processAgentRouting(agentProcessRequest.getBusinessUnit(), agentInfo);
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
            case REPAIR_ORDER:
                response = processAgentRepairOrder(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case RECEIVER:
                response = processAgentReceiver(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case DEPARTMENT:
                response = processAgentDepartment(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case OPERATION:
                response = processAgentOperations(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case WORK_CENTER:
                response = processAgentWorkCenter(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            case PERSONNEL:
                response = processAgentPersonnel(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            //and so on...add the rest....
            case INVENTORY:
                response = processAgentInventory(agentProcessRequest.getBusinessUnit(), agentInfo);
                break;
            default:
                logger.error(agentProcessRequest.getAgentType() + ": Invalid Agent Type!");
                break;
        }

        return response;
    }

    private Boolean processAgentBom(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Bom interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentBom(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Bom interface staging to TipQa");
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentBom Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentCommodity(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface staging to TipQa",true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentCommodity Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started ItemMaster interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentItemMaster(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ItemMaster interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentItemMaster Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;
    }


    private Boolean processAgentWorkOrder(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        try {
            /** @TODO put the messages in language file */
            long logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Work Order interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentWorkOrder(businessUnit, agentInfo, logId);
            logId = agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Work Order interface staging to TipQa",true);
        }    
        catch (Exception e) {
            logger.error(e.getMessage());
        }

        return response;
    }

    private boolean processAgentASL(
            String businessUnit,
            AgentInfoDTO agentInfo
    ) throws SQLException, IOException {
        long logId = 0L;
        try {
            // @TODO put the messages in language file
            logId = agentLog.pushAgentLogHeader(
                    agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Started ASL interface staging to TipQA",true
            );
            interfaceToTipQaDAO.processAgentASL(businessUnit, agentInfo, logId);

            agentLog.pushAgentLogDetail(
                    logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Completed ASL interface staging to TipQA",true);

            return true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    String.format("InterfaceToTipQaService.processAgentASL Exception: %s", e.getMessage()), stackTrace);
            logger.error(e.getMessage());
            return false;
        }
    }

    private Boolean processAgentVendor(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Vendor staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentVendor(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Vendor staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentVendor Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;

    }

    private Boolean processAgentProject(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Project interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentProject(businessUnit, agentInfo, logId);
            logId = agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Project interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentProject Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;
    }
    
    private Boolean processAgentRepairOrder(String businessUnit, AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started RepairOrder interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentRepairOrder(businessUnit, agentInfo, logId);
            logId = agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed RepairOrder interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentRepairOrder Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }

        return response;
    }
    
    private Boolean processAgentCustomer(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Customer staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentCustomer(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Customer staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentCustomer Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentPoLine(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Po Line staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentPoLine(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Po Line staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPoLine Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }
    
    private Boolean processAgentRouting(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Routing staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentRouting(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Routing staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentRouting Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentOperations(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Operation staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentOperations(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Operation staging to TipQa",true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentOperation Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentReceiver(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Receiver staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentReceiver(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Receiver staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;

    }

    private Boolean processAgentDepartment(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Department staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentDepartment(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Department staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentDepartment Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;

    }

    private Boolean processAgentWorkCenter(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started WorkCenter staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentWorkCenter(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed WorkCenter staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentWorkCenter Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentPersonnel(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Personnel staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentPersonnel(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Personnel staging to TipQa",true);
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPersonnel Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentInventory(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Inventory staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentInventory(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Inventory staging to TipQa",true);
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentInventory Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        return response;
    }

}
