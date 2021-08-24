// LINT_TAG 29ACFCD9FAE061C50AF59BD34771E31FDB2C6A10ACE758E8001793E8472BFF14
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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

    @Override
    public Boolean processSpecificAgent(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;

        switch (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType())) {
            case BOM:
                response = processAgentBom(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case COMMODITY:
                response = processAgentCommodity(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case CONTRACT:
                response = processAgentProject(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case CUSTOMER:
                response = processAgentCustomer(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case ITEM_MASTER:
                response = processAgentItemMaster(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case ROUTING:
                response = processAgentRouting(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case VENDOR:
                response = processAgentVendor(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case WORK_ORDER:
                response = processAgentWorkOrder(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case ASL:
                response = processAgentASL(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case PO_LINE:
                response = processAgentPoLine(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case REPAIR_ORDER:
                response = processAgentRepairOrder(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case RECEIVER:
                response = processAgentReceiver(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case DEPARTMENT:
                response = processAgentDepartment(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case OPERATION:
                response = processAgentOperations(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case WORK_CENTER:
                response = processAgentWorkCenter(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case PERSONNEL:
                response = processAgentPersonnel(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case SN_ASSIGN:
                response = processAgentSnAssign(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case NONCONFORMANCE:
                response = processAgentNonconformance(agentInfo.getBusinessUnit(), agentInfo);
                break;
            //and so on...add the rest....
            case INVENTORY:
                response = processAgentInventory(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case RECEIVER_STOCK:
                response = processAgentReceiverStock(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case SPECIFIC_CRITERIA:
                response = processAgentSpecificCriteria(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case GT_CALIBRATION:
                response = processAgentGTCalibration(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case SN_CONFIG:
                response = processAgentSnConfig(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case GT_MASTER:
                response = processAgentGage(agentInfo.getBusinessUnit(), agentInfo);
                break;
            case PO_CLAUSE:
                response = processAgentPoClause(agentInfo.getBusinessUnit(), agentInfo);
                break;
            default:
                logger.error(agentInfo.getAgentType() + ": Invalid Agent Type!");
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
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
            logger.error(e);
        }
        return response;
    }

    private Boolean needToIntegrateActiveDirectory (AgentInfoDTO agentInfo) {
        return EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType())
                    && "Personnel".equals(agentInfo.getAgentType())
                        && "T".equals(agentInfo.getInterfaceOptions().hostToQAOptions.intWithActiveDirectory);
    }

    private Boolean processAgentPersonnel(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Personnel staging to TipQa",true);
            if(needToIntegrateActiveDirectory(agentInfo)) {
                response = interfaceActiveDirectoryToTipQaService.integrateActiveDirectoryIntoPersonnelAgent(agentInfo, logId);
            }
            response = interfaceToTipQaDAO.processAgentPersonnel(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Personnel staging to TipQa",true);
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPersonnel Exception: " + e.getMessage());
            logger.error(e);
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
            logger.error(e);
        }
        return response;
    }
    
    private Boolean processAgentReceiverStock(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Receiver Stock staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentReceiverStock(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Receiver Stock staging to TipQa",true);
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e);
        }
        return response;
    }
    
    private Boolean processAgentSpecificCriteria(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Specific Criteria staging to TipQa", true);
            response = interfaceToTipQaDAO.processAgentSpecificCriteria(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Specific Criteria staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentReceiver Exception: " + e.getMessage(), stackTrace);
            logger.error(e.getMessage());
        } 
        return response;
    }

    private Boolean processAgentGTCalibration(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started GT Calibration interface staging to TipQa", true);
            response = interfaceToTipQaDAO.processAgentGTCalibration(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed GT Calibration interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentGTCalibration Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentGTCalibration Exception ", e);
        }
        return response;
    }
    
    private Boolean processAgentSnConfig(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started SN Config staging to TipQa", true);
            response = interfaceToTipQaDAO.processAgentSnConfig(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed SN Config staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                "InterfaceToTipQaService.processAgentSnConfig Exception: " + e.getMessage(),stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentSnAssign(String businessUnit, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started SNAssign to TipQa", true);
            response = interfaceToTipQaDAO.processAgentSnAssign(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed SNAssign to TipQa", true);
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentSnAssign  Exception: " + e.getMessage(),stackTrace);
            logger.error(e);
        }
        return response;
    }

    private Boolean processAgentNonconformance(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Nonconformance staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentNonconformance(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Nonconformance staging to TipQa",true);
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentNonconformance Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        return response;
    }

    private Boolean processAgentGage(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Gage interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentGage(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Gage interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                  "InterfaceToTipQaService.processAgentGage Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentGage Exception ", e);
        }
        return response;
    }

    private Boolean processAgentPoClause(String businessUnit, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started PO Clause interface staging to TipQa",true);
            response = interfaceToTipQaDAO.processAgentPoClause(businessUnit, agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed PO Clause interface staging to TipQa", true);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaService.processAgentPoClause Exception: " + e.getMessage(), stackTrace);
            logger.error("InterfaceToTipQaService.processAgentPoClause Exception ", e);
        }
        return response;
    }
}
