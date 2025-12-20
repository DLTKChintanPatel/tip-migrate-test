// LINT_TAG 439C7CB42EA17B3FCCC28326B6B5121088279BDCDF284A844D55FA8920FF7722
package com.tiptech.tipqaservices.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@Repository(value = "InterfaceDeltekWebToTipQaService")
@Scope("singleton")
public class InterfaceDeltekWebToTipQaService extends InterfaceDeltekService {
    final static Logger logger = LogManager.getLogger(InterfaceDeltekWebToTipQaService.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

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
            case WORK_ORDER:
                jsonBody = getJsonBodyForPostRequest("test_pcmmomnt", "PCMMOMNT_MOHDR_HDR", "PCMMOMNT_MOHDR_HDR_LAST_MODIFIED", lastRanDate);
                break;
            case WORK_ORDER_PICKLIST:
                jsonBody = getJsonBodyForPostRequest("test_pcmmomnt_picklist", "PCMMOMNT_MOHDR_HDR", "PCMMOMNT_MOHDR_HDR_LAST_MODIFIED", lastRanDate);
                break;
	    case PROJECT:
                jsonBody = getJsonBodyForPostRequest("test_pjmbasic","PJMBASIC_PROJ","PJMBASIC_PROJ_LAST_MODIFIED",lastRanDate);
                break;
            case CUSTOMER:
                jsonBody = getJsonBodyForPostRequest("test_armcust","CPMCUST_CUST_HDR","CPMCUST_CUST_HDR_LAST_MODIFIED",lastRanDate);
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

    private StgProject populateProjectFromJSON(JsonNode hostProject, AgentInfoDTO agentInfo) {
        StgProject stgProject = new StgProject();
        stgProject.generateDefaultValues(agentInfo);
        JsonNode projectNode = hostProject.get("row");
        JsonNode dataNode = projectNode.get("data");
        if(!dataNode.isNull()) {
            stgProject.setTransType("Y".equals(dataNode.get("ACTIVE_FL").asText())  ? "A" : "I");
            stgProject.setProjectDesc(dataNode.get("PROJ_NAME").asText());
            stgProject.setProject(dataNode.get("PROJECT_ID").asText());
            if(dataNode.has("PRIME_CONTR_ID")) {
                stgProject.setContract(dataNode.get("PRIME_CONTR_ID").asText());
            }
        }
        stgProject.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        return stgProject;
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

    private StgCustomer populateCustomerFromJSON(JsonNode hostCustomer, AgentInfoDTO agentInfo) {
        StgCustomer stgCustomer = new StgCustomer();
        stgCustomer.generateDefaultValues(agentInfo);
        JsonNode customerNode = hostCustomer.get("row");
        JsonNode dataNode = customerNode.get("data");
        if(!dataNode.isNull()) {
            stgCustomer.setTransType("Y".equals(dataNode.get("ACTIVE_FL").asText())  ? "A" : "I");
        }
        stgCustomer.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        return stgCustomer;
    }

    @Override
    public Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            DeltekToQAOptions deltekToQAOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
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
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Commodity record: " + stgCommCode.getCommRefNum());
                    stgCommCode.setHostOrganization(deltekToQAOptions.companyID);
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

    private StgWorkOrder populateWorkOrderFromJSON(JsonNode hostWorkOrder, AgentInfoDTO agentInfo) throws Exception{
        StgWorkOrder stgWorkOrder = new StgWorkOrder();
        stgWorkOrder.generateDefaultValues(agentInfo);

        JsonNode workOrderNode = hostWorkOrder.get("row");
        JsonNode dataNode = workOrderNode.get("data");
        if(!dataNode.isNull()){
            stgWorkOrder.setWorkOrder(dataNode.get("MO_ID").asText());
            stgWorkOrder.setPartNumber(dataNode.get("BUILD_PART_ID").asText());
            stgWorkOrder.setOrderQty(dataNode.get("BUILD_QTY").decimalValue());
            stgWorkOrder.setProject(dataNode.get("BLD_PROJ_ID").asText());
            stgWorkOrder.setJobDate(timeStampFormatter.parse(dataNode.get("REL_DT").asText()));
            stgWorkOrder.setSchCompleteDate(timeStampFormatter.parse(dataNode.get("NEED_DT").asText()));
            stgWorkOrder.setPlanner(dataNode.get("PLANNER_ID").asText());
            stgWorkOrder.setPartRevision(dataNode.get("USER_RVSN_FLD").asText());
            //partStgCost is always NULL
            stgWorkOrder.setConfigEffDate(timeStampFormatter.parse(dataNode.get("EFF_DT").asText()));
            stgWorkOrder.setBomConfigId(dataNode.has("BOM_CONFIG_ID") ? dataNode.get("BOM_CONFIG_ID").asText() : null);
            //stgWorkOrder.setWorkOrderStatus();
            stgWorkOrder.setWarehouse(dataNode.get("WHSE_ID").asText());
            stgWorkOrder.setWorkOrderType(dataNode.has("S_MO_TYPE_CD") ? dataNode.get("S_MO_TYPE_CD").asText() : null);
            String memoText = (dataNode.has("MO_EXPDT_NOTES") ? dataNode.get("MO_EXPDT_NOTES").asText() : "") +
                    (dataNode.has("MO_NOTES") ? dataNode.get("MO_NOTES").asText(): "");
            Long memoMtsn = StringHelper.isNullorEmpty(memoText) ? 0 : memoService.saveMemo("G", agentInfo.getBusinessUnit(), memoText, 0L);
            stgWorkOrder.setWorkOrderNoteMtsn(memoMtsn);
            stgWorkOrder.setRoutingRevision(stgWorkOrder.getPartRevision());  // TFS-2506375
        }
        stgWorkOrder.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        return stgWorkOrder;
    }

    @Override
    Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            Date lastRan = null;
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekInterfaceRestService restService = getDeltekRestService(agentInfo);
            String requestBody = getJsonBody(EnumTypes.BACKGROUND_AGENT.WORK_ORDER, lastRan);
            ArrayNode hostRecords = getHostRecords(restService, requestBody);
            try {
                for(JsonNode hostWorkOrder : hostRecords) {
                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(hostWorkOrder, agentInfo);
                    agentLog.addNextAgentLog(agentInfo, logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logDTO.getLogs());
                    hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
                    GProject gContract = stgProjectDAO.getProject(agentInfo.getBusinessUnit() ,stgWorkOrder.getProject());
                    stgWorkOrder.setContract(gContract.getContract());
                    stgWorkOrder.setHostOrganization(agentOptions.companyID);

                    response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logDTO.getLogId(), agentInfo, logDTO.getLogs());
                    currentDate = getMinimumHostDate(currentDate, hostRecordDate);
                }

                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList) {
                    response = processSubAgentWoPicklist(interfaceAgentLogDTO);
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekWebToTipQaService.processAgentWorkOrder", logDTO);
        } finally {
            completeAgentLogForAgent("Commodity", logDTO);
        }
        return response;
    }

    private StgWoPickList populateWoPickListFromJson(JsonNode hostPickList, AgentInfoDTO agentInfo) {
        StgWoPickList stgWoPickList = new StgWoPickList();
        stgWoPickList.generateDefaultValues(agentInfo);
        return stgWoPickList;
    }


    private Boolean processSubAgentWoPicklist(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            DeltekInterfaceRestService restService = getDeltekRestService(agentInfo);
            String requestBody = getJsonBody(EnumTypes.BACKGROUND_AGENT.WORK_ORDER_PICKLIST, lastRan);
            ArrayNode hostRecords = getHostRecords(restService, requestBody);
            try {
                for(JsonNode hostPickList : hostRecords) {
                    StgWoPickList stgWoPickList = populateWoPickListFromJson(hostPickList, agentInfo);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Work Order Picklist record: " + stgWoPickList.getWorkOrder(), logs);
                    hostRecordDate = stgWoPickList.getHostLastModifiedDate();
                    stgWoPickList.setHostOrganization(agentOptions.companyID);
                    stgWoPickList.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                    response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);

                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekWebToTipQaService.processSubagentWoPickList", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    @Override
    public Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekInterfaceRestService restService = getDeltekRestService(agentInfo);
            String requestBody = getJsonBody(EnumTypes.BACKGROUND_AGENT.PROJECT, lastRan);
            ArrayNode hostRecords = getHostRecords(restService, requestBody);
            try {
                for (JsonNode projectRecord : hostRecords) {
                    StgProject stgProject = populateProjectFromJSON(projectRecord, agentInfo);
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Project record: " + stgProject.getProject());
                    stgProject.setHostOrganization(agentOptions.companyID);
                    hostRecordDate = stgProject.getHostLastModifiedDate();
                    response = stgProjectDAO.saveProject(stgProject, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                    currentDate = getMinimumHostDate(currentDate, hostRecordDate);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekWebToTipQaService.processAgentProject", logDTO);
        } finally {
            completeAgentLogForAgent("Project", logDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekInterfaceRestService restService = getDeltekRestService(agentInfo);
            String requestBody = getJsonBody(EnumTypes.BACKGROUND_AGENT.CUSTOMER, lastRan);
            ArrayNode hostRecords = getHostRecords(restService, requestBody);
            try {
                for (JsonNode customerRecord : hostRecords) {
                    StgCustomer stgCustomer = populateCustomerFromJSON(customerRecord, agentInfo);
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Customer record: " + stgCustomer.getCustomerId());
                    hostRecordDate = stgCustomer.getHostLastModifiedDate();
                    response = stgCustomerDAO.saveCustomer(stgCustomer, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                    currentDate = getMinimumHostDate(currentDate, hostRecordDate);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekWebToTipQaService.processAgentCustomer", logDTO);
        } finally {
            completeAgentLogForAgent("Customer", logDTO);
        }
        return response;
    }


    private Date getMinimumHostDate(Date currentDate, Date hostRecordDate) {
        return (currentDate == null || hostRecordDate.before(currentDate)) ? hostRecordDate : currentDate;
    }
}
