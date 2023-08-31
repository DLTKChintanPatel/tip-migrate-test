package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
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
import java.util.Arrays;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


@Service(value = "InterfaceTipQaToD365Service")
@Scope("singleton")
public class InterfaceTipQaToD365Service extends InterfaceD365Service {

    @Autowired
    AgentLog agentLog;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    @Autowired
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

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
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;

            D365RestService restService = getD365RestService(agentInfo);
            //String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT, sapOptions.sapAgentServiceNames, agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTrans.getTransId() + ", QA Order Number: " + gHostTrans.getQaOrderNumber();
                String gHostTransRequestBodyObject = prepareGHostTransRequestBodyForReceiverOut(gHostTrans);
                String errorMsg = "";
                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {  //non traceable receiver
                    gHostTransDispList = null;//generateDispositionFromGHostTrans(gHostTrans);
                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    JsonNode receiverOutJson = null;//prepareGHostTransDispJSONForReceiverOut(gHostTransRequestBodyObject, gHostTransDisp, interfaceTimeZoneId);
                    //updateReceiverOutQuantityInJSON((ObjectNode) receiverOutJson, gHostTrans, gHostTransDisp.getDisposition());
                    logger.debug("Receiver Out Record :");
                    logger.debug(gHostTransRequestBodyObject);
                    agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + receiverOutJson.toString() , logDTO.getLogs());

                    //Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, receiverOutJson, logDTO);
                    //gHostTransDisp.setTranstat(responseStatus.getLeft());
                    //errorMsg = responseStatus.getRight();
                    if(gHostTransDisp.getGHostTransDispPk() > 0) {
                        gHostTransDAO.saveOrUpdate(gHostTransDisp);
                    }
                }

                gHostTrans.setTranstat(isNullorEmpty(errorMsg) ?  "C" : "E" );
                if (!isNullorEmpty(errorMsg)) {
                    interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                }
                gHostTrans.setErrorMsg(errorMsg);
                gHostTransDAO.saveOrUpdate(gHostTrans);

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToD365Service.processAgentReceiverOut", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Receiver Out", logDTO);
        }

        return response;
    }

    private String convertToKeyValuePair(String key, String value, boolean isString) {
        return "\""+key+"\"" + ":" + (isString? "\"" : "") + value + (isString? "\"" : "") + ",\n";
    }
    private String prepareGHostTransRequestBodyForReceiverOut(GHostTrans gHostTrans) {
        StringBuilder jsonObjectStr = new StringBuilder();
        jsonObjectStr.append(convertToKeyValuePair("Order_Number" , gHostTrans.getHostOrderNumber(), true));
//        jsonObjectStr.append(convertToKeyValuePair("Qty_Accepted" , gHostTrans.getQtyAccepted() == null ? "0" : gHostTrans.getQtyAccepted().toString(), false));
//        jsonObjectStr.append(convertToKeyValuePair("Qty_Rejected" , gHostTrans.getQtyRejected() == null ? "0" : gHostTrans.getQtyRejected().toString(), false));
//        jsonObjectStr.append(convertToKeyValuePair("Qty_Scrap" , gHostTrans.getQtyScrap() == null ? "0" : gHostTrans.getQtyScrap().toString(), false));
//        jsonObjectStr.append(convertToKeyValuePair("Qty_Mrb" , gHostTrans.getQtyMrb() == null ? "0" : gHostTrans.getQtyMrb().toString(), false));
        jsonObjectStr.append(convertToKeyValuePair("Warehouse" , gHostTrans.getWarehouse(), true));
        jsonObjectStr.append(convertToKeyValuePair("DataAreaID" , gHostTrans.getHostOrganization(), true));
        jsonObjectStr.append(convertToKeyValuePair("Line_Number" , gHostTrans.getLineNumber() == null ? "" : gHostTrans.getLineNumber().toString(), false));
        jsonObjectStr.append(convertToKeyValuePair("Location_Accepted" , gHostTrans.getLocationAccept(), true));
        jsonObjectStr.append(convertToKeyValuePair("Location_MRB" , gHostTrans.getLocationMrb(), true));
        jsonObjectStr.append(convertToKeyValuePair("Location_Rejected" , gHostTrans.getLocationAccept(), true));
        jsonObjectStr.append(convertToKeyValuePair("Item_Number" , gHostTrans.getPartNumber(), true));
        jsonObjectStr.append(convertToKeyValuePair("Location_Scrap" , gHostTrans.getLocationScrap(), true));


        //initially setting quantity to 0. quantity will be updated later.
        jsonObjectStr.append(convertToKeyValuePair("Qty_Accepted" ,  "0", false));
        jsonObjectStr.append(convertToKeyValuePair("Qty_Rejected" ,  "0", false));
        jsonObjectStr.append(convertToKeyValuePair("Qty_Scrap" , "0", false));
        jsonObjectStr.append(convertToKeyValuePair("Qty_Mrb" , "0", false));


        return jsonObjectStr.toString();
    }
}