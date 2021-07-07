// LINT_TAG D076DF6DC4601C62E0748B492D66CE15E2092C6E2EA26F636D6392AB6697A460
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
import com.tiptech.tipqadatamodel.util.JsonHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;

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

//    @Autowired
//    private GHostTransDeliverDAO gHostTransDeliverDAO;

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
            //todo temporary url commit
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT, sapOptions.sapAgentServiceNames);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransListForReceiver(agentInfo, sapOptions.receiverAllowablePlants);
            ObjectMapper objectMapper = new ObjectMapper();
            for(GHostTrans gHostTrans : gHostTransList) {

                String [] ignoredFieldsForGHostTrans = {"moduleCode", "transtat", "transId", "ncsn", "hostPoKey", "useInvtAbbrv", "ardNumber",
                "hostInspId", "autoReceivedMethod", "ncSummary", "ncnumber", "hostQtyAccepted", "hostQtyRejected", "hostQtyScrap",
                "hostQtyMrb", "hostQtyDestroyed", "costpointQcInspectId", "stepOrderSub", "ncReferenceDoc", "receiptLine", "gHostTransPk",
                "paymentDisp", "mfgCageCode", "holdStatus", "inspOrigin", "paymentDispDit", "gHostTransPk"};

                ObjectNode rootNode = objectMapper.createObjectNode();
                JsonNode gHostTransJSONObject = objectMapper.valueToTree(gHostTrans);
                JsonHelper.removeKeysFromJSON(gHostTransJSONObject, ignoredFieldsForGHostTrans);

                String []ignoredFieldsForGHostTransDisp = {"ghostTransDispPk", "transId", "businessUnit", "moduleCode", "qaOrderNumber", "transtat",
                "ncsn", "heatCode", "ardNumber", "ncnumber", "paymentDisp", "traceCode", "gHostTransPk"};

                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {
                    gHostTransDispList.add(new GHostTransDisp());
                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    JsonNode ghostTransDispJSONObject = objectMapper.valueToTree(gHostTransDisp);
                    JsonHelper.removeKeysFromJSON(ghostTransDispJSONObject, ignoredFieldsForGHostTransDisp);
                    JsonNode mergedObject = JsonHelper.mergeJSON(gHostTransJSONObject, ghostTransDispJSONObject);



                    rootNode.put("gHostTrans", mergedObject);

                    logger.debug("Receiver Out Record :");
                    logger.debug(gHostTransJSONObject.toString());

                    agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + gHostTransJSONObject.toString() , logDTO.getLogs());

                     System.out.println(mergedObject.toString());

                    ResponseEntity<String> restResponse = restService.post(url, mergedObject.toString());
                    HttpStatus responseStatus = restResponse.getStatusCode();
                    String transStat = responseStatus == HttpStatus.OK ? "C" : "E";
                    gHostTransDisp.setTranstat(transStat);
                    gHostTransDAO.saveOrUpdate(gHostTransDisp);
                }

                gHostTrans.setTranstat("C");
                gHostTransDAO.saveOrUpdate(gHostTrans);

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentReceiverOut", logDTO);
        } finally {
            completeAgentLogForAgent("Receiver Out", logDTO);
        }

        return response;
    }

    private String convertToString(Object object) {
        return object == null ? "" : object.toString();
    }

    private JsonNode prepareJSONForOperationOut(GHostTrans gHostTrans) {
        ObjectMapper objectMapper = new ObjectMapper();
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted()));
       // gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb()));
        gHostTransJSONObject.put("DATE_COMPLETED", convertToString(dateFormatter.format(gHostTrans.getDateCompleted())));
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
                //JsonNode gHostTransJSONObject = objectMapper.valueToTree(gHostTrans);
                JsonNode gHostTransJSONObject = prepareJSONForOperationOut(gHostTrans);
                logger.debug("Operation Out Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Operation Out Record \n" + gHostTransJSONObject.toString() , logDTO.getLogs());

                addRequestHeadersForOutboundAgent(restService, url);
                HttpStatus responseStatus = null;
                try {
                    ResponseEntity<String> restResponse = restService.post(url, gHostTransJSONObject.toString());
                    responseStatus = restResponse.getStatusCode();
                } catch (HttpStatusCodeException ex) {
                    responseStatus = ex.getStatusCode();
                    gHostTrans.setErrorMsg(responseStatus.getReasonPhrase() + " " + ex.getMessage());
                }
                gHostTrans.setTranstat(responseStatus == HttpStatus.CREATED ? "C" : "E");
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentOperation", logDTO);
        } finally {
            completeAgentLogForAgent("Operation Out", logDTO);
        }
        return response;
    }

    private void addRequestHeadersForOutboundAgent(InterfaceRestService restService,  String url) {
        HttpHeaders httpHeaders = null;
        String CSRF_TOKEN_KEY = "x-csrf-token";
        String COOKIE_KEY = "Cookie";
        restService.removeHeader(COOKIE_KEY);
        restService.removeHeader(CSRF_TOKEN_KEY);
        restService.addHeader(CSRF_TOKEN_KEY, "fetch");
        try {
            ResponseEntity<String> responseEntity = restService.get(url);
            httpHeaders = responseEntity.getHeaders();
        } catch (HttpStatusCodeException ex) {
            System.out.println(ex);
            httpHeaders = ex.getResponseHeaders();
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
