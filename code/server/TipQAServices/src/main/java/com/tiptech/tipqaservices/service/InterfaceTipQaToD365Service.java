package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


@Service(value = "InterfaceTipQaToD365Service")
@Scope("singleton")
public class InterfaceTipQaToD365Service extends InterfaceD365Service {

    @Autowired
    AgentLog agentLog;
    final static Logger logger = LogManager.getLogger(InterfaceTipQaToD365Service.class);
    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started OperationOut Agent");

            List<GHostTrans> gHostTransList = new ArrayList<>();
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                logger.debug("Operation Out Record :");
//                agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                        "Operation Out Record \n" + gHostTransJSONObject.toString(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToD365Service.processAgentOperation", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Operation Out", logDTO);
        }
        return true;
    }

    @Override
    Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";
        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent");

            List<GHostTrans> gHostTransList = new ArrayList<>();//gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTrans.getTransId() + ", QA Order Number: " + gHostTrans.getQaOrderNumber();
                String errorMsg = "";
                List<GHostTransDisp> gHostTransDispList = new ArrayList<>();//gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
//                if(gHostTransDispList.isEmpty()) {  //non traceable receiver
//                    gHostTransDispList = generateDispositionFromGHostTrans(gHostTrans);
//                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    logger.debug("Receiver Out Record :");
                    agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n", logDTO.getLogs());
                }

                gHostTrans.setTranstat(isNullorEmpty(errorMsg) ?  "C" : "E" );
                if (!isNullorEmpty(errorMsg)) {
                    //interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                }
                gHostTrans.setErrorMsg(errorMsg);
                //gHostTransDAO.saveOrUpdate(gHostTrans);

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToD365Service.processAgentReceiverOut", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Receiver Out", logDTO);
        }

        return response;
    }
}