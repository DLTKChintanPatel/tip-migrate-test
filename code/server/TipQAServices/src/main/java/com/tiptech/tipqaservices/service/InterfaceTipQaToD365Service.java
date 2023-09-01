package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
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
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;

import java.math.BigDecimal;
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

    private ObjectMapper objectMapper = new ObjectMapper();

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
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                boolean createOperation = gHostTrans.getInspId() == null ? true: false;
                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTrans.getTransId() + ", QA Order Number: " + gHostTrans.getQaOrderNumber();
                JsonNode receiverOutJson = prepareGHostTransRequestBodyForReceiverOut(gHostTrans, createOperation);
                String errorMsg = "";
                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {  //non traceable receiver
                    gHostTransDispList = generateDispositionFromGHostTrans(gHostTrans);
                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    String disposition = gHostTransDisp.getDisposition();
                    if("N".equals(disposition) && !createOperation) {
                        continue;
                    }
                    if(createOperation) {
                        receiverOutJson = prepareGHostTransDispRequestBodyForReceiverOut(gHostTransDisp, receiverOutJson);
                    }

                    updateReceiverOutQuantityInJSON((ObjectNode) receiverOutJson, gHostTrans, disposition);
                    logger.debug("Receiver Out Record :");
                    logger.debug(receiverOutJson.toString());
                    agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + receiverOutJson.toString() , logDTO.getLogs());
                    String url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RECEIVER_OUT_CREATE,  agentInfo);
                    Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, receiverOutJson, logDTO);
                    gHostTransDisp.setTranstat(responseStatus.getLeft());
                    errorMsg = responseStatus.getRight();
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

    private void updateReceiverOutQuantityInJSON(ObjectNode receiverOutJson, GHostTrans gHostTrans, String disposition) {
        switch (disposition) {
            case "A":
                receiverOutJson.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted()));
                break;
            case "R":
                receiverOutJson.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected()));
                break;
            case "S":
                receiverOutJson.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap()));
                break;
            case "N":
                receiverOutJson.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb()));
                break;
            default:
                break;
        }
    }

    private String convertToString(Object object) {
        return object == null ? "" : object.toString();
    }

    private JsonNode prepareGHostTransDispRequestBodyForReceiverOut (GHostTransDisp gHostTransDisp, JsonNode receiverFinalObj) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("Serial_Num" , convertToString(gHostTransDisp.getSerialNum()));
        gHostTransJSONObject.put("Lot_Code" , convertToString(gHostTransDisp.getLotCode()));
        gHostTransJSONObject.put("Shelf_Expiry" , gHostTransDisp.getShelfLifeExpire() == null ? null : dateFormatter.format( gHostTransDisp.getShelfLifeExpire()));
        return JsonHelper.mergeJSON(gHostTransJSONObject, receiverFinalObj);
    }

    private List<GHostTransDisp> generateDispositionFromGHostTrans (GHostTrans gHostTrans) {
        List<GHostTransDisp> gHostTransList = new ArrayList<>();
        if (gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("A");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("R");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("S");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("N");
            gHostTransList.add(gHostTransDisp);
        }
        return gHostTransList;
    }

    private String convertToKeyValuePair(String key, String value, boolean isString) {
        return "\""+key+"\"" + ":" + (isString? "\"" : "") + value + (isString? "\"" : "") + ",\n";
    }
    private JsonNode prepareGHostTransRequestBodyForReceiverOut(GHostTrans gHostTrans, boolean createOperation) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        if(createOperation) {
            gHostTransJSONObject.put("Order_Number" , convertToString(gHostTrans.getQaOrderNumber()));
            gHostTransJSONObject.put("Warehouse" , convertToString(gHostTrans.getWarehouse()));
            gHostTransJSONObject.put("DataAreaID" , convertToString(gHostTrans.getHostOrganization()));
            gHostTransJSONObject.put("Line_Number" , convertToString(gHostTrans.getLineNumber() == null ? "" : gHostTrans.getLineNumber().toString()));
            gHostTransJSONObject.put("Item_Number" , convertToString(gHostTrans.getPartNumber()));
            gHostTransJSONObject.put("Location_MRB" , convertToString(gHostTrans.getLocationMrb()));
            gHostTransJSONObject.put("QTY_Mrb", convertToString(BigDecimal.ZERO));
        } else {
            gHostTransJSONObject.put("Quality_Order", convertToString(gHostTrans.getInspId()));
        }
        gHostTransJSONObject.put("Location_Accepted" , convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("Location_Rejected" , convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("Location_Scrap" , convertToString(gHostTrans.getLocationScrap()));

        //initially setting quantity to 0. quantity will be updated later.
        gHostTransJSONObject.put("QTY_Accepted", convertToString(convertToString(BigDecimal.ZERO)));
        gHostTransJSONObject.put("QTY_Rejected", convertToString(BigDecimal.ZERO));
        gHostTransJSONObject.put("QTY_Scrap", convertToString(BigDecimal.ZERO));

        return gHostTransJSONObject;
    }

    String getFormattedRequestBody(String requestBody) {
        return "{ " +
                "\"_request\" : " +
                    requestBody +
                " }";

    }
    private Pair<String, String> sendPostRequestForOutboundAgents(D365RestService restService, String url, JsonNode jsonNode, InterfaceAgentLogDTO logDTO) throws Exception{
        String STATUS_KEY = "Status";
        String MESSAGE_KEY = "Msg";
        String responseStatus = null;
        String errorMessage = null;
        try {
            String requestBody = getFormattedRequestBody(jsonNode.toString());
            ResponseEntity<String> restResponse = restService.post(url, requestBody);
            int statusCode = restResponse.getStatusCodeValue();
            if(statusCode != 200) {
                JsonNode message = objectMapper.readTree(restResponse.getBody()).get("Message");
                errorMessage = message != null ? message.asText(): "";
            } else {
                responseStatus = "C";
            }
        } catch (HttpStatusCodeException ex) {
            errorMessage = objectMapper.readTree(ex.getResponseBodyAsString()).get("error").get("message").get("value").asText();
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : "
                    + errorMessage, logDTO);
        } catch (Exception ex) {
            errorMessage = ex.getMessage();
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : ", logDTO);
        }
        if(!isNullorEmpty(errorMessage)) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Agent Error :" + errorMessage);
        }
        return new Pair<>(responseStatus, errorMessage);
    }
}