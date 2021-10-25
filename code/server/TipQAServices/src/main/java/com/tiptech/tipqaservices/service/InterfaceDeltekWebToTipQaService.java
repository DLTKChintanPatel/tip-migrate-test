// LINT_TAG 439C7CB42EA17B3FCCC28326B6B5121088279BDCDF284A844D55FA8920FF7722
package com.tiptech.tipqaservices.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import java.text.SimpleDateFormat;
import java.util.Date;

@Repository(value = "InterfaceDeltekWebToTipQaService")
@Scope("singleton")
public class InterfaceDeltekWebToTipQaService extends InterfaceDeltekService {
    final static Logger logger = LogManager.getLogger(InterfaceDeltekWebToTipQaService.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    private ObjectMapper objectMapper = new ObjectMapper();
    private SimpleDateFormat timeStampFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");

    private String getJsonBodyForPostRequest(String id, String rsId, String lastRanDateField, Date lastRanDate) {
        String jsonBody = "\n" +
                "{\n" +
                " \"filter\":{\n" +
                "  \"id\":\"%id%\",\n" +
                "  \"where\":[\n" +
                "   {\n" +
                "    \"rsWhere\":{\n" +
                "     \"rsId\":\"%rsId%\",\n" +
                "     \"conditions\":[\n" +
                "        {\n" +
                "            \"joinWithParent\":\"N\",\n" +
                "            \"relations\":[\n" +
                "                {\n" +
                "                \"name\":\"%lastRanDateField%\",\n" +
                "                \"relation\":\"gt=\",\n" +
                "                \"value\":\"%lastRanDate%\"\n" +
                "            }" +
                "           ]\n" +
                "        }\n" +
                "      ],\n" +
                "     \"children\":[\n" +
                "      ]\n" +
                "     }\n" +
                "    }\n" +
                "   ]\n" +
                "  }\n" +
                " }\n";
        jsonBody = jsonBody.replace("%id%", id)
                .replace("%rsId%", rsId)
                .replace("%lastRanDateField%", lastRanDateField)
                .replace("%lastRanDate%", timeStampFormatter.format(lastRanDate));
        return jsonBody;
    }


    private String getJsonBody(EnumTypes.BACKGROUND_AGENT agent, Date lastRanDate) {
        String jsonBody = null;
        switch (agent) {
            case COMMODITY:
                jsonBody = getJsonBodyForPostRequest("test_pdmcomcd", "MMMCOMCD_COMM", "MMMCOMCD_COMM_LAST_MODIFIED", lastRanDate);
                break;
            default:
                break;
        }
        return jsonBody;
    }

    private ArrayNode getHostRecords(DeltekInterfaceRestService restService, String requestBody) throws Exception{
        ResponseEntity<String> responseEntity = restService.post("",  requestBody);
        JsonNode response = objectMapper.readTree(responseEntity.getBody()).get("document");
        return (ArrayNode) response.get("rows");
    }

    private StgCommCode populateCommCodeFromJSON(JsonNode hostCommodity, AgentInfoDTO agentInfo) {
        StgCommCode stgCommCode = new StgCommCode();
        stgCommCode.generateDefaultValues(agentInfo);
        JsonNode commodityNode = hostCommodity.get("row");
        JsonNode dataNode = commodityNode.get("data");
        if(!dataNode.isNull()) {
            stgCommCode.setTransType("Y".equals(dataNode.get("ACTIVE_FL").asText())  ? "A" : "I");
            stgCommCode.setCommDesc(dataNode.get("COMM_CD_DESC").asText());
            stgCommCode.setCommRefNum(dataNode.get("COMM_CD").asText());
        }
        stgCommCode.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        return stgCommCode;
    }

    @Override
    public Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekInterfaceRestService restService = getDeltekRestService(agentInfo);
            String requestBody = getJsonBody(EnumTypes.BACKGROUND_AGENT.COMMODITY, lastRan);
            ArrayNode hostRecords = getHostRecords(restService, requestBody);
            try {
                for (JsonNode commodityRecord : hostRecords) {
                    StgCommCode stgCommCode = populateCommCodeFromJSON(commodityRecord, agentInfo);
                    agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Commodity record: " + stgCommCode.getCommRefNum());
                    hostRecordDate = stgCommCode.getHostLastModifiedDate();
                    response = stgCommCodeDAO.saveCommodityCode(stgCommCode, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                    currentDate = getMinimumHostDate(currentDate, hostRecordDate);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekWebToTipQaService.processAgentCommodity", logDTO);
        } finally {
            completeAgentLogForAgent("Commodity", logDTO);
        }
        return response;
    }


    private Date getMinimumHostDate(Date currentDate, Date hostRecordDate) {
        return (currentDate == null || hostRecordDate.before(currentDate)) ? hostRecordDate : currentDate;
    }
}
