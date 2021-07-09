// LINT_TAG DA5D10B1820D41ECE4DFDDA7A0247C932CCBC14F505F91C35D620DCE8C34332C
package com.tiptech.tipqaservices.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


@Service(value = "InterfaceTipQaToSAPService")
@Scope("singleton")
public class InterfaceTipQaToSAPService extends InterfaceSAPService {
    final static Logger logger = LogManager.getLogger(InterfaceTipQaToSAPService.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    private  ObjectMapper objectMapper = new ObjectMapper();

    private JsonNode prepareGHostTransJSONForReceiverOut(GHostTrans gHostTrans) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", convertToString(gHostTrans.getHostOrderNumber()));
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted() == null ? BigDecimal.ZERO : gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected() == null ? BigDecimal.ZERO : gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap() == null ? BigDecimal.ZERO : gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb() == null ? BigDecimal.ZERO : gHostTrans.getQtyMrb()));
        if(gHostTrans.getDateCompleted() != null) {
            gHostTransJSONObject.put("DATE_COMPLETED", dateFormatter.format(gHostTrans.getDateCompleted()));
        }
        gHostTransJSONObject.put("LOCATION", convertToString(gHostTrans.getLocation()));
        gHostTransJSONObject.put("INSP_ID", convertToString(gHostTrans.getInspId()));
        gHostTransJSONObject.put("INSP_BY", convertToString(gHostTrans.getInspBy()));
        gHostTransJSONObject.put("HOST_PO_KEY", convertToString(gHostTrans.getHostPoKey()));
        gHostTransJSONObject.put("LINE_NUMBER", convertToString(gHostTrans.getLineNumber()));
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("LOCATION_ACCEPT", convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("LOCATION_MRB", convertToString(gHostTrans.getLocationMrb()));
        gHostTransJSONObject.put("LOCATION_REJECT", convertToString(gHostTrans.getLocationReject()));
        gHostTransJSONObject.put("REASON_CD_REJECT", convertToString(gHostTrans.getReasonCdReject()));
        gHostTransJSONObject.put("REASON_CD_SCRAP", convertToString(gHostTrans.getReasonCdScrap()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
        gHostTransJSONObject.put("QTY_DESTROYED", convertToString(gHostTrans.getQtyDestroyed() == null ? BigDecimal.ZERO : gHostTrans.getQtyDestroyed()));
        gHostTransJSONObject.put("ORIG_LOT_QTY", convertToString(gHostTrans.getOrigLotQty() == null ? BigDecimal.ZERO : gHostTrans.getOrigLotQty()));
        gHostTransJSONObject.put("PART_NUMBER", convertToString(gHostTrans.getPartNumber()));
        gHostTransJSONObject.put("INVENTORY_UOM", convertToString(gHostTrans.getInventoryUom()));
        gHostTransJSONObject.put("LOCATION_SCRAP", convertToString(gHostTrans.getLocationScrap()));
        gHostTransJSONObject.put("LOCATION_DIT", convertToString(gHostTrans.getLocationDit()));
        gHostTransJSONObject.put("LOCATION_ACCEPT_BIN", convertToString(gHostTrans.getLocationAcceptBin()));
        gHostTransJSONObject.put("LOCATION_REJECT_BIN", convertToString(gHostTrans.getLocationRejectBin()));
        gHostTransJSONObject.put("LOCATION_MRB_BIN", convertToString(gHostTrans.getLocationMrbBin()));
        gHostTransJSONObject.put("LOCATION_SCRAP_BIN", convertToString(gHostTrans.getLocationScrapBin()));
        gHostTransJSONObject.put("LOCATION_DIT_BIN", convertToString(gHostTrans.getLocationDitBin()));
        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransDispJSONForReceiverOut (ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp) {
        gHostTransJSONObject.put("SERIAL_NUM", convertToString(gHostTransDisp.getSerialNum()));
        gHostTransJSONObject.put("LOT_CODE", convertToString(gHostTransDisp.getLotCode()));
        gHostTransJSONObject.put("DISPOSITION", convertToString(gHostTransDisp.getDisposition()));
        gHostTransJSONObject.put("SHELF_LIFE_EXPIRE", convertToString(gHostTransDisp.getShelfLifeExpire()));
        return gHostTransJSONObject;
    }

    @Override
    Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.receiverAllowablePlants)) { //todo. using temporary agent option filter
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Out filter 'Plant Code' is empty");
                return false;
            }

            InterfaceRestService restService = getSAPRestService(agentInfo);
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT, sapOptions.sapAgentServiceNames);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                JsonNode gHostTransJSONObject = prepareGHostTransJSONForReceiverOut(gHostTrans);

                String errorMsg = "";
                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {
                    gHostTransDispList.add(new GHostTransDisp());
                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    JsonNode receiverOutJson = prepareGHostTransDispJSONForReceiverOut((ObjectNode) gHostTransJSONObject, gHostTransDisp);

                    logger.debug("Receiver Out Record :");
                    logger.debug(gHostTransJSONObject.toString());
                    agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + receiverOutJson.toString() , logDTO.getLogs());

                    Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, receiverOutJson, logDTO);
                    gHostTransDisp.setTranstat(responseStatus.getLeft());
                    errorMsg = responseStatus.getRight();
                    if(gHostTransDisp.getGHostTransDispPk() > 0) {
                        gHostTransDAO.saveOrUpdate(gHostTransDisp);
                    }
                }

                gHostTrans.setTranstat(isNullorEmpty(errorMsg) ?  "C" : "E" );
                gHostTrans.setErrorMsg(errorMsg);
                gHostTransDAO.saveOrUpdate(gHostTrans);

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentReceiverOut", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Receiver Out", logDTO);
        }

        return response;
    }

    private String convertToString(Object object) {
        return object == null ? "" : object.toString();
    }

    private JsonNode prepareJSONForOperationOut(GHostTrans gHostTrans) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb()));
        if(gHostTrans.getDateCompleted() != null) {
            gHostTransJSONObject.put("DATE_COMPLETED", dateFormatter.format(gHostTrans.getDateCompleted()));
        }
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getHostOrganization()));
        gHostTransJSONObject.put("STEP_ORDER", convertToString(gHostTrans.getStepOrder()));
        gHostTransJSONObject.put("STEP_ORDER_SUB", convertToString(gHostTrans.getStepOrderSub()));
        return gHostTransJSONObject;
    }

    @Override
    Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started OperationOut Agent");

            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.OPERATION, sapOptions.sapAgentServiceNames);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("SFE", "IP", "SN"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                JsonNode gHostTransJSONObject = prepareJSONForOperationOut(gHostTrans);
                logger.debug("Operation Out Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Operation Out Record \n" + gHostTransJSONObject.toString(), logDTO.getLogs());

                Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, gHostTransJSONObject, logDTO);
                gHostTrans.setTranstat(responseStatus.getLeft());
                gHostTrans.setErrorMsg(responseStatus.getRight());
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentOperation", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Operation Out", logDTO);
        }
        return response;
    }

    private JsonNode prepareGHostTransJSONForMaterialTransaction(GHostTrans gHostTrans) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted() == null ? BigDecimal.ZERO : gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected() == null ? BigDecimal.ZERO : gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap() == null ? BigDecimal.ZERO : gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb() == null ? BigDecimal.ZERO : gHostTrans.getQtyMrb()));
        if(gHostTrans.getDateCompleted() != null) {
            gHostTransJSONObject.put("DATE_COMPLETED", dateFormatter.format(gHostTrans.getDateCompleted()));
        }
        gHostTransJSONObject.put("LOCATION", convertToString(gHostTrans.getLocation()));
        gHostTransJSONObject.put("INSP_ID", convertToString(gHostTrans.getInspId()));
        gHostTransJSONObject.put("INSP_BY", convertToString(gHostTrans.getInspBy()));
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("LOCATION_ACCEPT", convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("LOCATION_MRB", convertToString(gHostTrans.getLocationMrb()));
        gHostTransJSONObject.put("LOCATION_REJECT", convertToString(gHostTrans.getLocationReject()));
        gHostTransJSONObject.put("REASON_CD_REJECT", convertToString(gHostTrans.getReasonCdReject()));
        gHostTransJSONObject.put("REASON_CD_SCRAP", convertToString(gHostTrans.getReasonCdScrap()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
        gHostTransJSONObject.put("QTY_DESTROYED", convertToString(gHostTrans.getQtyDestroyed() == null ? BigDecimal.ZERO : gHostTrans.getQtyDestroyed()));
        gHostTransJSONObject.put("ORIG_LOT_QTY", convertToString(gHostTrans.getOrigLotQty() == null ? BigDecimal.ZERO : gHostTrans.getOrigLotQty()));
        gHostTransJSONObject.put("PART_NUMBER", convertToString(gHostTrans.getPartNumber()));
        gHostTransJSONObject.put("INVENTORY_UOM", convertToString(gHostTrans.getInventoryUom()));
        gHostTransJSONObject.put("LOCATION_SCRAP", convertToString(gHostTrans.getLocationScrap()));
        gHostTransJSONObject.put("LOCATION_DIT", convertToString(gHostTrans.getLocationDit()));
        gHostTransJSONObject.put("LOCATION_ACCEPT_BIN", convertToString(gHostTrans.getLocationAcceptBin()));
        gHostTransJSONObject.put("LOCATION_REJECT_BIN", convertToString(gHostTrans.getLocationRejectBin()));
        gHostTransJSONObject.put("LOCATION_MRB_BIN", convertToString(gHostTrans.getLocationMrbBin()));
        gHostTransJSONObject.put("LOCATION_SCRAP_BIN", convertToString(gHostTrans.getLocationScrapBin()));
        gHostTransJSONObject.put("LOCATION_DIT_BIN", convertToString(gHostTrans.getLocationDitBin()));
        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransDispJSONForMaterialTransction(ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp) {
        gHostTransJSONObject.put("SERIAL_NUM", convertToString(gHostTransDisp.getSerialNum()));
        gHostTransJSONObject.put("LOT_CODE", convertToString(gHostTransDisp.getLotCode()));
        gHostTransJSONObject.put("DISPOSITION", convertToString(gHostTransDisp.getDisposition()));
        return gHostTransJSONObject;
    }

    @Override
    Boolean processAgentMaterialTransactions(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Material Transaction Agent");

            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.MATERIAL_TRANSACTIONS, sapOptions.sapAgentServiceNames);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("TCM"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                JsonNode gHostTransJSONObject = prepareGHostTransJSONForMaterialTransaction(gHostTrans);
                GHostTransDisp gHostTransDisp = gHostTransDispDAO.getGHostTransDisp(gHostTrans.getGHostTransPk(), agentInfo);
                if(gHostTransDisp == null){
                    agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "TCM Material Allocation Record Failed: No G Host Trans Disp record is associated with G HOST TRANS record. G Host Trans Pk :"+ gHostTrans.getGHostTransPk() +
                                    " Transaction Type Id :"+ gHostTrans.getHostOrderNumber() + "  for Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + " Quantity:  "
                                    + gHostTrans.getQtyAccepted());
                    continue;
                }

                JsonNode materialTransactionJSON = prepareGHostTransDispJSONForMaterialTransction((ObjectNode) gHostTransJSONObject, gHostTransDisp);
                logger.debug("Material Transaction Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Material TransactionRecord \n" + materialTransactionJSON.toString() , logDTO.getLogs());

                Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, materialTransactionJSON, logDTO);
                gHostTrans.setTranstat(responseStatus.getLeft());
                gHostTrans.setErrorMsg(responseStatus.getRight());
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentMaterialTransactions", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            completeAgentLogForAgent("Material Transaction", logDTO);
        }
        return response;
    }

    private Pair<String, String> sendPostRequestForOutboundAgents(InterfaceRestService restService, String url, JsonNode jsonNode, InterfaceAgentLogDTO logDTO) throws Exception{
        addRequestHeadersForOutboundAgent(restService, url);
        String STATUS_KEY = "Status";
        String MESSAGE_KEY = "Msg";
        String responseStatus = null;
        String errorMessage = null;
        try {
            ResponseEntity<String> restResponse = restService.post(url, jsonNode.toString());
            JsonNode response = objectMapper.readTree(restResponse.getBody()).get("d");
            if(!response.has(STATUS_KEY)) {
                STATUS_KEY = STATUS_KEY.toUpperCase();
                MESSAGE_KEY = MESSAGE_KEY.toUpperCase();
            }
            responseStatus = response.get(MESSAGE_KEY).asText();
            if(!"S".equals(responseStatus)) {
                errorMessage = response.get(STATUS_KEY).asText();
            } else {
                responseStatus = "C";
            }
        } catch (HttpStatusCodeException ex) {
            errorMessage = objectMapper.readTree(ex.getResponseBodyAsString()).get("error").get("message").get("value").asText();
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : "
                   + errorMessage, logDTO);
            responseStatus = "E";
        } catch (Exception ex) {
            errorMessage = ex.getMessage();
            responseStatus = "E";
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : ", logDTO);
        }
        if(!isNullorEmpty(errorMessage)) {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Agent Error :" + errorMessage);
        }
        return new Pair<>(responseStatus, errorMessage);
    }

    private void addRequestHeadersForOutboundAgent(InterfaceRestService restService, String url) {
        HttpHeaders httpHeaders = null;
        String CSRF_TOKEN_KEY = "x-csrf-token";
        String COOKIE_KEY = "Cookie";
        restService.removeHeader(COOKIE_KEY);
        restService.removeHeader(CSRF_TOKEN_KEY);
        restService.addHeader(CSRF_TOKEN_KEY, "fetch");
        try {
            ResponseEntity<String> responseEntity = restService.get(url);
            httpHeaders = responseEntity.getHeaders();
        } catch (Exception ex) {
           logger.error("Error: InterfaceTipQaToSAPService.addRequestHeadersForOutboundAgent", ex);
            throw ex;
        }
        if (httpHeaders != null) {
            String csrfToken = httpHeaders.getFirst(CSRF_TOKEN_KEY);
            restService.removeHeader(CSRF_TOKEN_KEY);
            restService.addHeader(CSRF_TOKEN_KEY, csrfToken);
            List<String> cookies = httpHeaders.get("set-cookie");
            if(cookies != null) {
                for (String cookie : cookies) {
                    restService.addHeader(COOKIE_KEY, cookie);
                }
            }
        }
    }
}
