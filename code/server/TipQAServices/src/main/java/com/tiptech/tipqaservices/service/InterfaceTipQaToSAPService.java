// LINT_TAG 15351A0EBE452459DD41ABB520590E4D92E4A879A25C367809C3FF9C8ECB9C24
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
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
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

    private SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-mm-dd");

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

    private JsonNode prepareJSONForOperationOut(GHostTrans gHostTrans) {
        ObjectMapper objectMapper = new ObjectMapper();
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", gHostTrans.getQaOrderNumber());
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", gHostTrans.getHostOrderNumber());
        gHostTransJSONObject.put("QTY_ACCEPTED", gHostTrans.getQtyAccepted());
        gHostTransJSONObject.put("QTY_REJECTED", gHostTrans.getQtyRejected());
        gHostTransJSONObject.put("QTY_SCRAP", gHostTrans.getQtyScrap());
        gHostTransJSONObject.put("QTY_MRB", gHostTrans.getQtyMrb());
        gHostTransJSONObject.put("DATE_COMPLETED", dateFormat.format(gHostTrans.getDateCompleted()));
        gHostTransJSONObject.put("HOST_ORGANIZATION", gHostTrans.getHostOrganization());
        gHostTransJSONObject.put("PERSONNEL_ID", gHostTrans.getPersonnelId());
        gHostTransJSONObject.put("WAREHOUSE", gHostTrans.getWarehouse());
        gHostTransJSONObject.put("STEP_ORDER", gHostTrans.getStepOrder());
        gHostTransJSONObject.put("STEP_ORDER_SUB", gHostTrans.getStepOrderSub());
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

                ResponseEntity<String> restResponse = restService.post(url, gHostTransJSONObject.toString());
                HttpStatus responseStatus = restResponse.getStatusCode();
                gHostTrans.setTranstat(responseStatus == HttpStatus.OK ? "C" : "E");
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentOperation", logDTO);
        } finally {
            completeAgentLogForAgent("Operation Out", logDTO);
        }
        return response;
    }
}
