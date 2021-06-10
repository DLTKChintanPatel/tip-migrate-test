// LINT_TAG 5E2AC221C3F1A0E4CE2378A44B806DF5FFDB49644ACAEAB315D7ABBF966AC0E0
package com.tiptech.tipqaservices.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.databind.ser.FilterProvider;
import com.fasterxml.jackson.databind.ser.impl.SimpleBeanPropertyFilter;
import com.fasterxml.jackson.databind.ser.impl.SimpleFilterProvider;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDeliverDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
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

    @Autowired
    private GHostTransDeliverDAO gHostTransDeliverDAO;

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
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT);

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

                    agentLog.addAgentLogDetailsSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + rootNode.toString() , logDTO.getLogs());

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

}
