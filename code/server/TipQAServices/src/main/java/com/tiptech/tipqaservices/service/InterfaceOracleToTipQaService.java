// LINT_TAG B42808B349CD78EA7B36E45C458E1B885DAB782C3271C2FE57BD9C01497927C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceOracleToTipQaDAO;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Date;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import com.tiptech.tipqaservices.util.AgentUtil;



/**
 * @author mob
 * From Oracle Views to STG_* tables
 */
@Service(value = "InterfaceOracleToTipQaService")
@Scope("singleton")
public class InterfaceOracleToTipQaService extends InterfaceOracleService {

    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;
    @Autowired
    ProcessAgentService processAgentService;
    @Autowired
    AgentStatusDAO agentStatusDAO;
    @Autowired
    private AgentLog agentLog;
    @Autowired
    private InterfaceOracleToTipQaDAO interfaceOracleToTipQaDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        interfaceOracleToTipQaDAO.getOracleEBSConnection();
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType());

        // 3 time while loop, how to determine connection is not available, and how to reconnect
        int reConnectTry = 0;
        boolean canOpen = false;
        while (reConnectTry < 3) {
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            canOpen = canConnectionOpen(sessionFactoryORA);
            if(canOpen) {
                break;
            }
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Cant not Connect to ORACLE host database. Trying To Reconnect");
            Thread.sleep(5000);
            reConnectTry++;
        }
        if(!canOpen) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Cant not Connect to ORACLE host database. Tried 3 times");
            return  false;
        }

        // TODO check if this condition is still valid
        if ((EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agentInfo.getAgentStatus()))) {
            //processAgentService.processAgentSchedule(request, agentInfo);
            //response = true;

//            response = processAgentService.processAgentRunOnce(request, agentInfo);
            GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
            agentStatusDAO.update(status);
            response = processAgent(request, agentInfo);

            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
            agentStatusDAO.update(status);
        }

        return response;
    }

    private Boolean canConnectionOpen(SessionFactory sessionFactoryORA) {
        Session session = sessionFactoryORA.openSession();
        SQLQuery query = session.createSQLQuery("SELECT 1 FROM dual");
        boolean response = true;
        try {
            query.uniqueResult();
        } catch (Exception e) {
            String errorMessage = e.getMessage();
            if (errorMessage.contains("org.hibernate.exception.JDBCConnectionException")) {
                response = false;
            }
        }
        session.close();
        return response;
    }

    @Override
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
        InterfaceAgentOptions agentOptions;
        agentOptions = agentInfo.getAgentOptions().interfaceAgentOptions;

        if (EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus()) || EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(status.getAgentStatus())) {
            return false;
        }

        if (EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(status.getAgentStatus())) {
            status.setLastRunTime(new Date());
            status.setNextStartTime(AgentUtil.calculateNextRunTime(null, agentOptions.scheduleType, agentOptions.scheduleInterval));
            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue());
            agentStatusDAO.update(status);
        }

        Boolean response = false;

        try {

            switch (EnumTypes.BACKGROUND_AGENT.getType(agentProcessRequest.getAgentType())) {
                case BOM:
                    response = processAgentBom(agentInfo);
                    break;
                case COMMODITY:
                    response = processAgentCommodity(agentInfo);
                    break;
                case PROJECT:
                    response = processAgentProject(agentInfo);
                    break;
                case CUSTOMER:
                    response = processAgentCustomer(agentInfo);
                    break;
                case ITEM_MASTER:
                    response = processAgentItemMaster(agentInfo);
                    break;
                case ROUTING:
                    response = processAgentRouting(agentInfo);
                    break;
                case VENDOR:
                    response = processAgentVendor(agentInfo);
                    break;
                case WORK_ORDER:
                    response = processAgentWorkOrder(agentInfo);
                    break;
                case ASL:
                    response = processAgentASL(agentInfo);
                    break;
                case PO_LINE:
                    response = processAgentPoLine(agentInfo);
                    break;
                case REPAIR_ORDER:
                    response = processAgentRepairOrder(agentInfo);
                    break;
                case RECEIVER:
                    response = processAgentReceiver(agentInfo);
                    break;
                default:
                    logger.error(agentProcessRequest.getAgentType() + ": Invalid Agent Type!");
                    break;
        }

            response = interfaceToTipQaService.processAgent(agentProcessRequest, agentInfo) && response;

        } finally {
            if (EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus())) {
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
                agentStatusDAO.update(status);
            }
        }


        return response;
    }

    private Boolean processAgentBom(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Bom interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentBom(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Bom interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentBom Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }
    
    private Boolean processAgentCommodity(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCommodity(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCommodity Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentItemMaster(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started ItemMaster interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentItemMaster(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ItemMaster interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaService.processAgentItemMaster Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentWorkOrder(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Work Order interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentWorkOrder(agentInfo, logId, null);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Work Order interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentWorkOrder Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentASL(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started " +
                    "ASL interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentASL(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed ASL interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentASL Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentVendor(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Vendor interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentVendor(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Vendor interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentVendor Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentProject(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Project interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentProject(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Project interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentProject Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentRepairOrder(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started RepairOrder interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentRepairOrder(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed RepairOrder interface to staging");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentRepairOrder Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }


    private Boolean processAgentCustomer(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Customer interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentCustomer(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Customer interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentCustomer Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentPoLine(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Po line to staging");
            response = interfaceOracleToTipQaDAO.processAgentPoLine(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Po line interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentPoLine Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentRouting(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /* @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Routing interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentRouting(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Routing interface to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentRouting Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }

        return response;
    }

    private Boolean processAgentReceiver(AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        long logId = 0L;
        try {
            /* @TODO put the messages in language file */
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Receiver interface to staging");
            response = interfaceOracleToTipQaDAO.processAgentReceiver(agentInfo, logId);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Receiver to staging");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceOracleToTipQaService.processAgentReceiver Exception: " + e.getMessage());
            logger.error(e.getMessage());
        }
        return response;
    }
}
