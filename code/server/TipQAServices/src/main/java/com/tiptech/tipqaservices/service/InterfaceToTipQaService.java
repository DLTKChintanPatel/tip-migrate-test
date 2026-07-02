// LINT_TAG 73DEE455AAC3362E5E91B6342F1AA808BA3514B1090C81C3B31DCB365FCDFD59
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.AgentAdministrationDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.BACKGROUND_AGENT_LOG_LEVEL;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

/**
 * @author mob
 * From INT_* to TIPQA base tables
 */
@Service(value = "InterfaceToTipQaService")
@Scope("singleton")
public class InterfaceToTipQaService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceToTipQaService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    private AgentLog agentLog;
    @Autowired
    private InterfaceToTipQaDataService interfaceToTipQaDAO;

    @Autowired
    private InterfaceActiveDirectoryToTipQaService interfaceActiveDirectoryToTipQaService;

    @Autowired
    private FeatureFlagService featureFlagService;

    @Override
    public Boolean processSpecificAgent(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;

        switch (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType())) {
            case BOM:
                response = processAgentBom(agentInfo, agentNotifications);
                break;
            case COMMODITY:
                response = processAgentCommodity(agentInfo, agentNotifications);
                break;
            case CONTRACT:
                response = processAgentProject(agentInfo, agentNotifications);
                break;
            case CUSTOMER:
                response = processAgentCustomer(agentInfo, agentNotifications);
                break;
            case ITEM_MASTER:
                response = processAgentItemMaster(agentInfo, agentNotifications);
                break;
            case ROUTING:
                response = processAgentRouting(agentInfo, agentNotifications);
                break;
            case VENDOR:
                response = processAgentVendor(agentInfo, agentNotifications);
                break;
            case WORK_ORDER:
                response = EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType()) ?
                        processAgentWorkOrderPriorToSnAssign(agentInfo, agentNotifications, true) : processAgentWorkOrder(agentInfo, agentNotifications);
                break;
            case ASL:
                response = processAgentASL(agentInfo, agentNotifications);
                break;
            case PO_LINE:
                response = processAgentPoLine(agentInfo, agentNotifications);
                break;
            case REPAIR_ORDER:
                response = processAgentRepairOrder(agentInfo, agentNotifications);
                break;
            case RECEIVER:
                response = processAgentReceiver(agentInfo, agentNotifications);
                break;
            case DEPARTMENT:
                response = processAgentDepartment(agentInfo, agentNotifications);
                break;
            case OPERATION:
                response = processAgentOperations(agentInfo, agentNotifications);
                break;
            case WORK_CENTER:
                response = processAgentWorkCenter(agentInfo, agentNotifications);
                break;
            case PERSONNEL:
                response = processAgentPersonnel(agentInfo, agentNotifications);
                break;
            case SN_ASSIGN:
                if (featureFlagService.isEnabled(FeatureFlagKeys.INTERFACE_DUPLICATE_KEY_ISSUE)) {
                    if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())) {
                        // For DELTEK MRP, WorkOrder agent already runs WO + SN_ASSIGN internally via
                        // processAgentWorkOrderPriorToSnAssign. If both agents are enabled simultaneously,
                        // SN_ASSIGN must skip WO processing to avoid duplicate key violations on
                        // G_WORK_ORDER_OPERATION_STEPS and SN_BOM_UPPER.
                        List<AgentAdministrationDTO> buAgents = interfaceDAO.getAgentsAdministrationInfo(
                                agentInfo.getBusinessUnit(), agentInfo.getMrpType());
                        boolean workOrderAlsoEnabled = buAgents.stream()
                                .anyMatch(a -> EnumTypes.BACKGROUND_AGENT.WORK_ORDER.getValue().equals(a.getAgentType())
                                        && "T".equals(a.getEnableAgent()));
                        if (workOrderAlsoEnabled) {
                            agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                    "WARNING: WorkOrder and SNAssign both enabled for DELTEK MRP in BU ["
                                            + agentInfo.getBusinessUnit() + "]. SNAssign skips WO processing (WorkOrder handles it)."
                                            + " Running both causes duplicate key violations. Disable one.");
                            response = processAgentSnAssign(agentInfo, agentNotifications);
                        } else {
                            response = processAgentWorkOrderPriorToSnAssign(agentInfo, agentNotifications, false);
                        }
                    } else {
                        response = processAgentSnAssign(agentInfo, agentNotifications);
                    }
                }
                break;
            case NONCONFORMANCE:
                response = processAgentNonconformance(agentInfo, agentNotifications);
                break;
            //and so on...add the rest....
            case INVENTORY:
                response = processAgentInventory(agentInfo, agentNotifications);
                break;
            case RECEIVER_STOCK:
                response = processAgentReceiverStock(agentInfo, agentNotifications);
                break;
            case SPECIFIC_CRITERIA:
                response = processAgentSpecificCriteria(agentInfo, agentNotifications);
                break;
            case GT_CALIBRATION:
                response = processAgentGTCalibration(agentInfo, agentNotifications);
                break;
            case SN_CONFIG:
                response = processAgentSnConfig(agentInfo, agentNotifications);
                break;
            case GT_MASTER:
                response = processAgentGage(agentInfo, agentNotifications);
                break;
            case PO_CLAUSE:
                response = processAgentPoClause(agentInfo, agentNotifications);
                break;
            default:
                logger.error(agentInfo.getAgentType() + ": Invalid Agent Type!");
                break;
        }

        return response;
    }

    private Boolean processAgentBom(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Bom interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentBom(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Bom interface staging to TipQa");
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentBom Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;
    }

    private Boolean processAgentCommodity(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentCommodity(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface staging to TipQa",true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentCommodity Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;
    }

    private Boolean processAgentItemMaster(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started ItemMaster interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentItemMaster(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ItemMaster interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentItemMaster Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;
    }


    private Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        try {
            /** @TODO put the messages in language file */
            long logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Work Order interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentWorkOrder(interfaceAgentLogDTO);
            logId = agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Work Order interface staging to TipQa",true);
        }
        catch (Exception e) {
            logger.error(e);
        }

        return response;
    }

    private boolean processAgentASL(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws SQLException, IOException {
        long logId = 0L;
        try {
            // @TODO put the messages in language file
            logId = agentLog.pushFirstAgentLog(
                    agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Started ASL interface staging to TipQA",true
            );
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            interfaceToTipQaDAO.processAgentASL(interfaceAgentLogDTO);

            agentLog.pushNextAgentLog(
                    logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Completed ASL interface staging to TipQA",true);

            return true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    String.format("InterfaceToTipQaService.processAgentASL Exception: %s", e.getMessage()), stackTrace);
            logger.error(e);
            return false;
        }
    }

    private Boolean processAgentVendor(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Vendor staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentVendor(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Vendor staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentVendor Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;

    }

    private Boolean processAgentProject(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Project interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentProject(interfaceAgentLogDTO);
            logId = agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Project interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentProject Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;
    }

    private Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started RepairOrder interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentRepairOrder(interfaceAgentLogDTO);
            logId = agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed RepairOrder interface staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentRepairOrder Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }

        return response;
    }

    private Boolean processAgentCustomer(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Customer staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentCustomer(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Customer staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentCustomer Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentPoLine(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Po Line staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentPoLine(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Po Line staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPoLine Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentRouting(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /** @TODO put the messages in language file */
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Routing staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentRouting(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Routing staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentRouting Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentOperations(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Operation staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentOperations(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Operation staging to TipQa",true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentOperation Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentReceiver(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Receiver staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentReceiver(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Receiver staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;

    }

    private Boolean processAgentDepartment(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Department staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentDepartment(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Department staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentDepartment Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;

    }

    private Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started WorkCenter staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentWorkCenter(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed WorkCenter staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentWorkCenter Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentPersonnel(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Personnel staging to TipQa",true);
            if(interfaceToTipQaDAO.isIntegratingActiveDirectory(agentInfo)) {
                interfaceActiveDirectoryToTipQaService.integrateActiveDirectoryIntoPersonnelAgent(agentInfo, logId);
            }
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentPersonnel(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Personnel staging to TipQa",true);
        } catch (Exception e) {
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPersonnel Exception: " + e.getMessage());
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentInventory(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Inventory staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentInventory(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Inventory staging to TipQa",true);
        }
        catch (Exception e) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentInventory Exception: " + e.getMessage());
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentReceiverStock(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Receiver Stock staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentReceiverStock(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Receiver Stock staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentSpecificCriteria(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Specific Criteria staging to TipQa", true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentSpecificCriteria(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Specific Criteria staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentGTCalibration(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started GT Calibration interface staging to TipQa", true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentGTCalibration(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed GT Calibration interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentGTCalibration Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentGTCalibration Exception ", e);
        }
        return response;
    }

    private Boolean processAgentSnConfig(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started SN Config staging to TipQa", true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentSnConfig(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed SN Config staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                "InterfaceToTipQaService.processAgentSnConfig Exception: " + e.getMessage(),stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentWorkOrderPriorToSnAssign(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications, Boolean isFromWOrkOrder) throws Exception{
        Boolean response;

        if (!isFromWOrkOrder) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "SNAssign Agent is running Work Order STG to TIPQA, prior to processing records");
        }
        response = processAgentWorkOrder(agentInfo, agentNotifications);

        if (isFromWOrkOrder) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Work Order Agent is now running the SNAssign STG to TIPQA");
        }
        response &= processAgentSnAssign(agentInfo, agentNotifications);

        return  response;
    }

    private Boolean processAgentSnAssign(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception{
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started SNAssign to TipQa", true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentSnAssign(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed SNAssign to TipQa", true);
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentSnAssign  Exception: " + e.getMessage(),stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentNonconformance(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Nonconformance staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentNonconformance(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Nonconformance staging to TipQa",true);
        } catch (Exception e) {
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentNonconformance Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentGage(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Gage interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentGage(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Gage interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                  "InterfaceToTipQaService.processAgentGage Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentGage Exception ", e);
        }
        return response;
    }

    private Boolean processAgentPoClause(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started PO Clause interface staging to TipQa",true);
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            response = interfaceToTipQaDAO.processAgentPoClause(interfaceAgentLogDTO);
            agentLog.pushNextAgentLog(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed PO Clause interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPoClause Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentPoClause Exception ", e);
        }
        return response;
    }
}
