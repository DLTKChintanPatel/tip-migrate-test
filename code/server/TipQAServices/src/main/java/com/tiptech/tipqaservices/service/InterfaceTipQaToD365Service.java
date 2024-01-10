package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.domain.D365OutboundResponseDTO;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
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
import org.springframework.web.client.ResourceAccessException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.lang.Long.parseLong;
import static java.util.Objects.isNull;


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
    
            D365RestService restService = getD365RestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String OperationOutCreateUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_CREATE, agentInfo);
            String OperationOutUpdateUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_UPDATE, agentInfo);
            String OperationOutRouteCloseStepUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_ROUTE_CLOSE_STEP, agentInfo);
            String OperationOutWoCloseUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_WO_CLOSE, agentInfo);
            String url= null;
            String interfaceTimeZoneInfo = getInterfaceTimeZoneId(agentInfo);
            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("SFE", "IP", "SN", "WO"),
                    "R", agentInfo.getBusinessUnit());
            
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                JsonNode gHostTransJSONObject ;
                if ("SFE".equals(gHostTrans.getModuleCode())) {
                    gHostTransJSONObject = prepareGHostTransRequestBodyForOperationOut(gHostTrans,
                            EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_ROUTE_CLOSE_STEP);
                    url = OperationOutRouteCloseStepUrl;
                } else if ("WO".equals(gHostTrans.getModuleCode())) {
                    gHostTransJSONObject = prepareGHostTransRequestBodyForOperationOut(gHostTrans,
                            EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_WO_CLOSE);
                    url = OperationOutWoCloseUrl;
                } else {
                    List<GHostTrans> insertedRecordList = gHostTransDAO.getExistingGHostTransRecordsForD365OperationOutbound(
                            gHostTrans.getQaOrderNumber(), gHostTrans.getBusinessUnit(), gHostTrans.getModuleCode());
                    
                    boolean alreadyCreatedHostRecord = false;
                    if (!isNull(insertedRecordList) && insertedRecordList.size() > 0
                                && !isNull(insertedRecordList.get(0).getInspId())) {
                        alreadyCreatedHostRecord = true;
                        gHostTrans.setInspId(insertedRecordList.get(0).getInspId());
                    }
                    if (alreadyCreatedHostRecord) {
                        gHostTransJSONObject = prepareGHostTransRequestBodyForOperationOut(gHostTrans,
                                EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_UPDATE);
                        url = OperationOutUpdateUrl;
                    } else {
                        gHostTransJSONObject = prepareGHostTransRequestBodyForOperationOut(gHostTrans,
                                EnumTypes.D365_AGENT_TABLE.OPERATION_OUT_CREATE);
                        url = OperationOutCreateUrl;
                    }
                }
                logger.debug("Operation Out Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Operation Out Record \n" + gHostTransJSONObject.toString(), logDTO.getLogs());
                D365OutboundResponseDTO outboundResponse = sendPostRequestForOutboundAgents(restService, url, gHostTransJSONObject, logDTO);

                if(!isNullorEmpty(outboundResponse.getHasConnectionError()) && "T".equals(outboundResponse.getHasConnectionError())) {
                    break;
                }

                gHostTrans.setTranstat(outboundResponse.getResponseStatus());
                gHostTrans.setErrorMsg(outboundResponse.getErrorMessage());
                populateOutboundResponseForUpdateRequest(outboundResponse, gHostTrans);
                gHostTransDAO.saveOrUpdate(gHostTrans);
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

            D365RestService restService = getD365RestService(agentInfo);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTrans.getTransId() + ", QA Order Number: " + gHostTrans.getQaOrderNumber();
                if(gHostTrans.getHostInspId() == null) {
                    gHostTrans.setHostInspId(gHostTransDispDAO.getHostInspIdForD365(gHostTrans, "RI"));
                }
                String errorMsg = "";
                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {  //non traceable receiver
                    gHostTransDispList = generateDispositionFromGHostTrans(gHostTrans);
                }

                boolean shouldProcessNextRecord = true;
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    String disposition = gHostTransDisp.getDisposition();
                    if("N".equals(disposition)) {
                        continue;
                    }
                    boolean createOperation = gHostTrans.getHostInspId() == null ? true: false;
                    JsonNode receiverOutJson = prepareGHostTransRequestBodyForReceiverOut(gHostTrans, createOperation);
                    if(createOperation) {
                        receiverOutJson = prepareGHostTransDispRequestBodyForReceiverOut(gHostTransDisp, receiverOutJson);
                    }

                    updateReceiverOutQuantityInJSON((ObjectNode) receiverOutJson, gHostTrans, disposition);
                    logger.debug("Receiver Out Record :");
                    logger.debug(receiverOutJson.toString());
                    agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + receiverOutJson.toString() , logDTO.getLogs());
                    String url = getUrlForD365Agent(createOperation ? EnumTypes.D365_AGENT_TABLE.RECEIVER_OUT_CREATE : EnumTypes.D365_AGENT_TABLE.RECEIVER_OUT_UPDATE,  agentInfo);
                    D365OutboundResponseDTO outboundResponse = sendPostRequestForReceiverOutAgents(restService, url, receiverOutJson, logDTO);

                    if(!isNullorEmpty(outboundResponse.getHasConnectionError()) && "T".equals(outboundResponse.getHasConnectionError())) {
                        shouldProcessNextRecord = false;
                        break;
                    }

                    gHostTransDisp.setTranstat(outboundResponse.getResponseStatus());
                    errorMsg = outboundResponse.getErrorMessage();
                    if(gHostTransDisp.getGHostTransDispPk() > 0) {
                        gHostTransDAO.saveOrUpdate(gHostTransDisp);
                    }
                    gHostTrans.setHostInspId(!isNullorEmpty(outboundResponse.getQualityOrder()) ? Long.parseLong(outboundResponse.getQualityOrder()) : null);
                }

                if(!shouldProcessNextRecord) {
                    break;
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
        gHostTransJSONObject.put("Shelf_Expiry" , gHostTransDisp.getShelfLifeExpire() == null ? "" : dateFormatter.format( gHostTransDisp.getShelfLifeExpire()));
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
        return gHostTransList;
    }

    String convertInspIdToString(Long inspId) {
        return inspId == null? "" : String.format("%6s", inspId.toString()).replace(' ', '0');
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
        } else {
            gHostTransJSONObject.put("Quality_Order", convertInspIdToString(gHostTrans.getHostInspId()));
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
    
    private JsonNode prepareGHostTransRequestBodyForOperationOut(GHostTrans gHostTrans, EnumTypes.D365_AGENT_TABLE agentTable) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        switch (agentTable) {
            case OPERATION_OUT_CREATE:
                gHostTransJSONObject.put("Production Order Number" , convertToString(gHostTrans.getQaOrderNumber()));
                gHostTransJSONObject.put("Operation number" , convertToString(gHostTrans.getStepOrder()));
                gHostTransJSONObject.put("QTY_Accepted", convertToString(convertToString(gHostTrans.getQtyAccepted())));
                gHostTransJSONObject.put("QTY_Rejected", convertToString(gHostTrans.getQtyRejected()));
                gHostTransJSONObject.put("QTY_Scrap", convertToString(gHostTrans.getQtyScrap()));
                gHostTransJSONObject.put("QTY_Mrb", convertToString(gHostTrans.getQtyMrb()));
                gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
                gHostTransJSONObject.put("Location_Accepted" , convertToString(gHostTrans.getLocationAccept()));
                gHostTransJSONObject.put("Location_Rejected" , convertToString(gHostTrans.getLocationAccept()));
                gHostTransJSONObject.put("Location_Scrap" , convertToString(gHostTrans.getLocationScrap()));
                break;
            case OPERATION_OUT_UPDATE:
                gHostTransJSONObject.put("Quality_Order", convertToString(getFormattedQualityOrder(gHostTrans.getInspId())));
                gHostTransJSONObject.put("QTY_Accepted", convertToString(convertToString(gHostTrans.getQtyAccepted())));
                gHostTransJSONObject.put("QTY_Rejected", convertToString(gHostTrans.getQtyRejected()));
                gHostTransJSONObject.put("QTY_Scrap", convertToString(gHostTrans.getQtyScrap()));
                gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
                gHostTransJSONObject.put("Location_Accepted" , convertToString(gHostTrans.getLocationAccept()));
                gHostTransJSONObject.put("Location_Rejected" , convertToString(gHostTrans.getLocationAccept()));
                gHostTransJSONObject.put("Location_Scrap" , convertToString(gHostTrans.getLocationScrap()));
                break;
            case OPERATION_OUT_ROUTE_CLOSE_STEP:
                gHostTransJSONObject.put("Production Order Number" , convertToString(gHostTrans.getQaOrderNumber()));
                gHostTransJSONObject.put("Operation Number" , convertToString(gHostTrans.getStepOrder()));
                break;
            case OPERATION_OUT_WO_CLOSE:
                gHostTransJSONObject.put("Production Order Number" , convertToString(gHostTrans.getQaOrderNumber()));
                break;
                
        }
        
        return gHostTransJSONObject;
    }
    
    String getFormattedQualityOrder(Long inspId) {
        String formattedInsp =  String.format("%06d", inspId);
        return formattedInsp;
    }

    String getFormattedRequestBody(String requestBody) {
        return "{ " +
                "\"_request\" : " +
                    requestBody +
                " }";

    }

    private D365OutboundResponseDTO sendPostRequestForReceiverOutAgents(D365RestService restService, String url, JsonNode jsonNode, InterfaceAgentLogDTO logDTO) throws Exception{
        String STATUS_KEY = "Status";
        String MESSAGE_KEY = "Msg";
        String responseStatus = null;
        String errorMessage = null;
        D365OutboundResponseDTO response = new D365OutboundResponseDTO();
        try {
            String requestBody = getFormattedRequestBody(jsonNode.toString());
            ResponseEntity<String> restResponse = restService.post(url, requestBody);
            int statusCode = restResponse.getStatusCodeValue();
            if(statusCode != 200) {
                JsonNode message = objectMapper.readTree(restResponse.getBody()).get("Message");
                errorMessage = message != null ? message.asText(): "";
            } else {
                responseStatus = "C";
                getQualityOrderFromOutboundResponse(restResponse.getBody(), response);
            }
        } catch (HttpStatusCodeException ex) {
            errorMessage = Optional.ofNullable(objectMapper.readTree(ex.getResponseBodyAsString()))
                    .map(node -> node.get("error"))
                    .map(errorNode -> errorNode.get("message"))
                    .map(messageNode -> messageNode.get("value"))
                    .map(JsonNode::asText)
                    .orElse(null);
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : "
                    + errorMessage, logDTO);
        } catch (ResourceAccessException ex) {
            errorMessage = EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg();
            response.setHasConnectionError("T");
        }
        catch (Exception ex) {
            errorMessage = ex.getMessage();
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : ", logDTO);
        }
        if(!isNullorEmpty(errorMessage)) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Agent Error : " + errorMessage);
        }
        response.setResponseStatus(responseStatus);
        response.setErrorMessage(errorMessage);

        return response;
    }

    public void populateQualityOrderForReceiverFromOutboundResponse(D365OutboundResponseDTO finalResponse) {
        try {
            if(!isNullorEmpty(finalResponse.getAcceptedQualityOrder())) {
                finalResponse.setQualityOrder(finalResponse.getAcceptedQualityOrder());
            }
            if(!isNullorEmpty(finalResponse.getRejectedQualityOrder())) {
                finalResponse.setQualityOrder(finalResponse.getRejectedQualityOrder());
            }
            if(!isNullorEmpty(finalResponse.getScrappedQualityOrder())) {
                finalResponse.setQualityOrder(finalResponse.getScrappedQualityOrder());
            }

        } catch (Exception ex) {
            logger.error(ex.getMessage());
        }
    }
    private D365OutboundResponseDTO sendPostRequestForOutboundAgents(D365RestService restService, String url, JsonNode jsonNode, InterfaceAgentLogDTO logDTO) throws Exception{
        String STATUS_KEY = "Status";
        String MESSAGE_KEY = "Msg";
        String responseStatus = null;
        String errorMessage = null;
        D365OutboundResponseDTO response = new D365OutboundResponseDTO();
        try {
            String requestBody = getFormattedRequestBody(jsonNode.toString());
            ResponseEntity<String> restResponse = restService.post(url, requestBody);
            int statusCode = restResponse.getStatusCodeValue();
            if(statusCode != 200) {
                JsonNode message = objectMapper.readTree(restResponse.getBody()).get("Message");
                errorMessage = message != null ? message.asText(): "";
            } else {
                responseStatus = "C";
                if (url.contains("update")) {
                    getQualityOrderFromOutboundResponse(restResponse.getBody(), response);
                }
            }
        } catch (HttpStatusCodeException ex) {
            errorMessage = Optional.ofNullable(objectMapper.readTree(ex.getResponseBodyAsString()))
                    .map(node -> node.get("error"))
                    .map(errorNode -> errorNode.get("message"))
                    .map(messageNode -> messageNode.get("value"))
                    .map(JsonNode::asText)
                    .orElse(null);
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : "
                    + errorMessage, logDTO);
        } catch (ResourceAccessException ex) {
            errorMessage = EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg();
            response.setHasConnectionError("T");
        }
        catch (Exception ex) {
            errorMessage = ex.getMessage();
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : ", logDTO);
        }
        if(!isNullorEmpty(errorMessage)) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Agent Error : " + errorMessage);
        }
        response.setResponseStatus(responseStatus);
        response.setErrorMessage(errorMessage);
        
        return response;
    }
    
    private void getQualityOrderFromOutboundResponse(String outputResponseBody, D365OutboundResponseDTO finalResponse) {
        try {
            JsonNode acceptedQualityOrder = objectMapper.readTree(outputResponseBody).get("Quality Order for qty accepted");
            finalResponse.setAcceptedQualityOrder(acceptedQualityOrder != null ? acceptedQualityOrder.asText(): null);
            JsonNode rejectedQualityOrder = objectMapper.readTree(outputResponseBody).get("Quality Order for qty rejected");
            finalResponse.setRejectedQualityOrder(rejectedQualityOrder != null ? rejectedQualityOrder.asText(): null);
            JsonNode scrappedQualityOrder = objectMapper.readTree(outputResponseBody).get("Quality Order for qty scrapped");
            finalResponse.setScrappedQualityOrder(scrappedQualityOrder != null ? scrappedQualityOrder.asText(): null);
            JsonNode mrbQualityOrder = objectMapper.readTree(outputResponseBody).get("Quality Order for qty MRB");
            finalResponse.setMrbQualityOrder(mrbQualityOrder != null ? mrbQualityOrder.asText(): null);
            this.populateQualityOrderForReceiverFromOutboundResponse(finalResponse);
            
        } catch (Exception ex) {
            logger.error(ex.getMessage());
        }
    }
    
    private void populateOutboundResponseForUpdateRequest(D365OutboundResponseDTO outboundResponse, GHostTrans gHostTrans) {
        String qualityOrder = null;
        if (!isNullorEmpty(outboundResponse.getAcceptedQualityOrder())) {
            qualityOrder = outboundResponse.getAcceptedQualityOrder();
        } else if (!isNullorEmpty(outboundResponse.getRejectedQualityOrder())) {
            qualityOrder = outboundResponse.getRejectedQualityOrder();
        } else if (!isNullorEmpty(outboundResponse.getScrappedQualityOrder())) {
            qualityOrder = outboundResponse.getScrappedQualityOrder();
        } else if (!isNullorEmpty(outboundResponse.getMrbQualityOrder())) {
            qualityOrder = outboundResponse.getMrbQualityOrder();
        }
        if (!isNullorEmpty(qualityOrder)) {
            gHostTrans.setInspId(parseLong(qualityOrder));
        }
    }
}