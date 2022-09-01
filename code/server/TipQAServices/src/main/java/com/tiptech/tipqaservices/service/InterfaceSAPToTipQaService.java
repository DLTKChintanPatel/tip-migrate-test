// LINT_TAG D67E481C20762F8EBF09FD8BF5670A21F95211694283C89EF0D4F217BDF71C98
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceSAPToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SerialDAO;
import com.tiptech.tipqadatamodel.dao.StgAltItemDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgInventoryTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.StgOperationDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.StgPoDistributionsDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgRepairOrderDAO;
import com.tiptech.tipqadatamodel.dao.StgRoutingDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialNumDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.dao.StgWoCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderRouteHeaderDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelBumDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.SAPAgentServiceName;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "InterfaceSAPToTipQaService")
@Scope("singleton")
public class InterfaceSAPToTipQaService extends InterfaceSAPService {
    final static Logger logger = LogManager.getLogger(InterfaceSAPToTipQaService.class);

    @Autowired
    InterfaceSAPToTipQaDAO interfaceSAPToTipQaDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    private StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    private TmPersonnelBumDAO tmPersonnelBumDAO;
    
    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;

    @Autowired
    private StgReceiverDAO receiverDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgWorkCenterDAO stgWorkCenterDAO;

    @Autowired
    private StgRoutingDAO stgRoutingDAO;

    @Autowired
    private StgBomDAO stgBomDAO;

    @Autowired
    private StgInventoryTransactionsDAO stgInventoryTransactionsDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private StgAltItemDAO stgAltItemDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private StgPoDistributionsDAO stgPoDistributionsDAO;

    @Autowired
    private StgOperationDAO stgOperationDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;

    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;

    @Autowired
    private StgWoCustomerDAO stgWoCustomerDAO;

    @Autowired
    private StgRepairOrderDAO stgRepairOrderDAO;

    @Autowired
    private StgLocationCodesDAO stgLocationCodesDAO;
    
    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @Autowired
    private SerialDAO serialDAO;


    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceSAPToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.SAP);
        return super.processAgentOnce(request);
    }



    private String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName, SAPAgentServiceName sapAgentServiceName, Date lastRanDate, AgentInfoDTO agentInfo) {
        String url = getUrlForSAPAgent(agentName, sapAgentServiceName, agentInfo);
        return url.replace("%lastRanDate%", timeStampFormatter.format(lastRanDate));
    }


    public List<JsonNode> sortJSONByDate(ArrayNode jsonArray, String dateField1, String dateField2) {
        List<JsonNode> jsonNodeList = new ArrayList<>();
        for(JsonNode jsonNode : jsonArray) {
            Date date1 = isNullorEmpty(dateField1) ? null : parseDateFromJSON(jsonNode.get(dateField1).asText());
            Date date2 = isNullorEmpty(dateField2) ? null : parseDateFromJSON(jsonNode.get(dateField2).asText());
            Date maxDate = getMaxDate(date1, date2);
            ((ObjectNode) jsonNode).put("hostLastModifiedDate", maxDate == null ? null : maxDate.getTime());
            jsonNodeList.add(jsonNode);
        }


        Collections.sort(jsonNodeList, new Comparator<JsonNode>() {
            @Override
            public int compare(JsonNode node1, JsonNode node2) {
                Long timeStamp1 = node1.get("hostLastModifiedDate").asLong();
                Long timeStamp2 = node2.get("hostLastModifiedDate").asLong();
                if (timeStamp1 == null || timeStamp2 == null) {
                    return 0;
                }
                return timeStamp1.compareTo(timeStamp2);
            }
        });
        return jsonNodeList;
    }

    private StgItemMaster populateItemMasterFromJSON(JsonNode itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
        StgItemMaster itemMaster = new StgItemMaster();
        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
        itemMaster.setPartNumber(itemMasterObject.get("Matnr").asText());
        itemMaster.setPartDesc(itemMasterObject.get("Maktx").asText());
        itemMaster.setWarehouse(itemMasterObject.get("Werks").asText());
        itemMaster.setCommRefNum(itemMasterObject.get("Matkl").asText());
        itemMaster.setPartDesc2(itemMasterObject.get("Longtext").asText());
        itemMaster.setPartStdCost(BigDecimal.valueOf(itemMasterObject.get("Vmstp").asDouble()));
        itemMaster.setPartBuyer(itemMasterObject.get("Ekgrp").asText());
        itemMaster.setPartPlanner(itemMasterObject.get("Dispo").asText());
        itemMaster.setProdGroup(itemMasterObject.get("Prdha").asText());
        itemMaster.setShelfLife(itemMasterObject.get("Mhdhb").asLong());
        itemMaster.setFactoryCode(itemMasterObject.get("Werks").asText());
        itemMaster.setPartRevision(itemMasterObject.get("Revlv").asText());
        itemMaster.setTraceBySerialNumber("X".equalsIgnoreCase(itemMasterObject.get("Sernp").asText()) ? "T" : "F");
        itemMaster.setHazmatControlled("X".equalsIgnoreCase(itemMasterObject.get("Stoff").asText()) ? "T" : "F");
        itemMaster.setTraceByLotCode("X".equalsIgnoreCase(itemMasterObject.get("Xchpf").asText()) ? "T" : "F");
        String itemMakeBuyValue = itemMasterObject.get("Bsekz").asText();
        itemMaster.setItemMake("E".equals(itemMakeBuyValue) || "X".equals(itemMakeBuyValue) ? "T" : "F");
        itemMaster.setItemBuy("F".equals(itemMakeBuyValue) ||  "X".equals(itemMakeBuyValue) ? "T" : "F");
        itemMaster.setUnitOfMeasure(itemMasterObject.get("Meins").asText());
        itemMaster.setInspRequired("X".equals(itemMasterObject.get("Qinsmk").asText()) ? "T" : "F");
        itemMaster.setDrawingNumber(itemMasterObject.get("Zeinr").asText());
        //itemMaster.setTraceByShelfLife(isNullorEmpty(itemMasterObject.get("Mhdhb").asText()) ? "F" : "T");
        itemMaster.setTraceByShelfLife(
                (itemMaster.getShelfLife() != null && Long.compare(0L, itemMaster.getShelfLife()) < 0)? "T" : "F");
        itemMaster.setTimeControlledItem("X".equals(itemMasterObject.get("Tempb").asText()) ? "T": "F");
        itemMaster.setMsdsNumber(itemMasterObject.get("Normt").asText());
        itemMaster.setProductSubgroup(itemMasterObject.get("Wrkst").asText());
        itemMaster.setTransType(getTransType(itemMasterObject.get("Lvorm").asText()));
        itemMaster.setHostLastModifiedDate(new Date(itemMasterObject.get("hostLastModifiedDate").asLong()));
        return itemMaster;
    }

    private StgPersonnel populatePersonnelFromJSON(JsonNode personnelObject, AgentInfoDTO agentInfo)  {
        StgPersonnel personnel = new StgPersonnel();
        populateDefaultValuesForPersonnel(personnel, agentInfo);
        personnel.setPersonnelId(personnelObject.get("Pernr").asText());
        personnel.setWorkCenter(personnelObject.get("Workcenter").asText());
        personnel.setFirstname(personnelObject.get("Vorna").asText());
        personnel.setMiddleInitial(personnelObject.get("Inits").asText());
        personnel.setLastname(personnelObject.get("Nachn").asText());
        personnel.setPhone(personnelObject.get("Telnr").asText());
        personnel.setPhoneExtension(personnelObject.get("TelExtn").asText());
        personnel.setEmail(personnelObject.get("UsridLong").asText());
        personnel.setLoginidAlias(personnelObject.get("Usrid").asText());
        personnel.setTmAcRecord(isNullorEmpty(personnel.getLoginidAlias()) ? "T" : "B");
        personnel.setHostLastModifiedDate(parseDateFromJSON(personnelObject.get("Aedtm").asText()));
        personnel.setLoginid(stgPersonnelDAO.generateLoginId(7));
        return personnel;
    }

    private StgPersonnelBum populatePersonnelBumFromJSON(JsonNode personnelObject, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnelBum personnel = new StgPersonnelBum();
        populateDefaultValuesForPersonnelBum(personnel, agentInfo);

        if(personnelObject.has("WorkshiftDesc")) {
            personnel.setWorkShift(personnelObject.get("WorkshiftDesc").asText());
        }
        personnel.setTmSupervisor(personnelObject.get("Spernr").asText());
        personnel.setPersonnelId(personnelObject.get("Pernr").asText());

        if(personnelObject.has("PositionDesc")) {
            personnel.setPersonnelTitle(personnelObject.get("PositionDesc").asText());
        }

        //personnel.setAcSupervisor(personnelObject.get("Spernr").asText()); SAP login id is 12 chars
        return personnel;
    }

    private StgPersonnelBumJob populatePersonnelBumJobFromJSON(JsonNode personnelObject, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnelBumJob personnel = new StgPersonnelBumJob();
        populateDefaultValuesForPersonnelBumJob(personnel, agentInfo);
        personnel.setJobCode(personnelObject.get("Stell").asText());
        personnel.setPersonnelId(personnelObject.get("Pernr").asText());
        return personnel;
    }

    private void populateDefaultValuesForPersonnel(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo) {
        stgPersonnel.setValidDl("F");
        stgPersonnel.setDevPlanCreated("F");
        stgPersonnel.setShowStatus("F");
        stgPersonnel.setReceiveAmEmail("F");
        stgPersonnel.setReceiveCaEmail("F");
        stgPersonnel.setReceiveChEmail("F");
        stgPersonnel.setReceiveDmEmail("F");
        stgPersonnel.setReceiveNcEmail("F");
        stgPersonnel.setReceiveTmEmail("F");
        stgPersonnel.setReceiveSprEmail("F");
        stgPersonnel.setReceiveRiEmail("F");
        stgPersonnel.setReceiveGtEmail("F");
        stgPersonnel.setReceiveFmeEmail("F");
        stgPersonnel.setReceiveRskEmail("F");
        stgPersonnel.setReceiveCmEmail("F");
        stgPersonnel.setReceiveApqEmail("F");
        stgPersonnel.setReceiveSfeEmail("F");
        stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnel.generateDefaultValues(agentInfo);
    }

    private void populateDefaultValuesForPersonnelBum(StgPersonnelBum stgPersonnelBum, AgentInfoDTO agentInfo) throws Exception {
        stgPersonnelBum.setTmAllowBuAccess("F");
        stgPersonnelBum.setAcAllowBuAccess("F");
        stgPersonnelBum.setInstructor("F");
        stgPersonnelBum.setShowPartCost("F");
        stgPersonnelBum.setProjectAccess("F");
        stgPersonnelBum.setPrintPartCost("F");
        stgPersonnelBum.setAcTrace("F");
        stgPersonnelBum.setAmTrace("F");
        stgPersonnelBum.setCaTrace("F");
        stgPersonnelBum.setChTrace("F");
        stgPersonnelBum.setDmTrace("F");
        stgPersonnelBum.setGtTrace("F");
        stgPersonnelBum.setIpTrace("F");
        stgPersonnelBum.setNcTrace("F");
        stgPersonnelBum.setPsTrace("F");
        stgPersonnelBum.setRiTrace("F");
        stgPersonnelBum.setSnTrace("F");
        stgPersonnelBum.setSpcTrace("F");
        stgPersonnelBum.setSrTrace("F");
        stgPersonnelBum.setTmTrace("F");
        stgPersonnelBum.setSprTrace("F");
        stgPersonnelBum.setSfeTrace("F");
        stgPersonnelBum.generateDefaultValues(agentInfo);
    }

    private void populateDefaultValuesForPersonnelBumJob(StgPersonnelBumJob stgPersonnelBumJob, AgentInfoDTO agentInfo) throws Exception {
        stgPersonnelBumJob.generateDefaultValues(agentInfo);
    }

    private void populateDefaultValuesForItemMaster(StgItemMaster stgItemMaster, AgentInfoDTO agentInfo) throws Exception {
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        stgItemMaster.setTraceByDateCode("F");
        stgItemMaster.setTraceByReceiverNumber("F");
        stgItemMaster.setInspRequired("F");
        stgItemMaster.setRiPlanningRequired("F");
        stgItemMaster.setTraceByHeatCode("F");
        stgItemMaster.setTraceByTraceCode("F");
        stgItemMaster.setAutoGenSerialNumber("O");
        stgItemMaster.setItemCfeGfe("F");
        stgItemMaster.setProprietary("F");
        stgItemMaster.setTraceByUid("F");
        stgItemMaster.setTraceByWorkOrder("F");
        stgItemMaster.setConfigurationRequired("F");
        if(!isNull(businessUnit) && "T".equals(businessUnit.getUsePrvntWoDfltInInt())) {
            stgItemMaster.setPrvntWoCloseOpenIp(businessUnit.getPrvntWoCloseOpenIp());
            stgItemMaster.setPrvntWoCloseOpenNc(businessUnit.getPrvntWoCloseOpenNc());
            stgItemMaster.setPrvntWoCloseMissingConfig(businessUnit.getPrvntWoCloseMissingConfig());
            stgItemMaster.setPrvntWoCloseIncompConfig(businessUnit.getPrvntWoCloseIncompConfig());
            stgItemMaster.setPrvntWoCloseDeviceConfig(businessUnit.getPrvntWoCloseDeviceConfig());
            stgItemMaster.setPrvntWoCloseRoutedQty(businessUnit.getPrvntWoCloseRoutedQty());
        } else {
            stgItemMaster.setPrvntWoCloseOpenIp("F");
            stgItemMaster.setPrvntWoCloseOpenNc("F");
            stgItemMaster.setPrvntWoCloseMissingConfig("F");
            stgItemMaster.setPrvntWoCloseIncompConfig("F");
            stgItemMaster.setPrvntWoCloseDeviceConfig("F");
            stgItemMaster.setPrvntWoCloseRoutedQty("F");
        }
        stgItemMaster.setTimeControlledItem("F");
        stgItemMaster.setSoftwareRequired("F");
        stgItemMaster.setHazmatControlled("F");
        stgItemMaster.setItemType("E");
        stgItemMaster.setSoftwareType("N");
        stgItemMaster.setLineReplaceableUnit("N");
        stgItemMaster.setMslLevel("1");
        stgItemMaster.setCotsItem("F");
        stgItemMaster.setExternallyManaged("F");
        stgItemMaster.generateDefaultValues(agentInfo);
    }


    private ArrayNode getHostRecords(InterfaceRestService restService, String url, InterfaceAgentLogDTO logDTO) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if(responseStatus != HttpStatus.OK) {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not get host records : " + responseStatus.getReasonPhrase());
            return new ArrayNode(JsonNodeFactory.instance);
        }
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode response = objectMapper.readTree(restResponse.getBody()).get("d");
        return (ArrayNode) response.get("results");
    }

    @Override
    Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.itemMasterAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.itemMasterAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ITEM_MASTER, sapOptions.sapAgentServiceNames, lastRan, agentInfo)
                    .replace("%language%", isNullorEmpty(sapOptions.itemMasterLanguage) ? "E" : sapOptions.itemMasterLanguage);
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostItemMasters = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostItemMasterList = sortJSONByDate(hostItemMasters, "Laeda", "Ersda");
                    for (JsonNode itemMasterObject : hostItemMasterList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, agentInfo);
                        stgItemMaster.setHostOrganization(plantCode);
                        stgItemMaster.setHostLastImportDate(hostLastImportDate);
                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + stgItemMaster.getPartNumber() + "; Plant Code : " + plantCode);

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logDTO.getLogs());

                        JsonNode alternateItem = itemMasterObject.get("NavItemPartNo");
                        if(alternateItem != null) {
                            ArrayNode alternateItemList = (ArrayNode) alternateItem.get("results");
                            response = processSubAgentAltItem(alternateItemList, stgItemMaster, logDTO);
                        }

                        Date hostRecordDate = stgItemMaster.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentItemMaster", logDTO);
        } finally {
            completeAgentLogForAgent("Item Master", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentAltItem(ArrayNode altItemList, StgItemMaster itemMaster, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            for(JsonNode altItemObject : altItemList) {
                StgAltItem stgAltItem = populateAltItemFromJSON(altItemObject, logDTO.getAgentInfo());
                stgAltItem.setHostLastImportDate(itemMaster.getHostLastImportDate());
                stgAltItem.setHostOrganization(itemMaster.getHostOrganization());
                long maxAltPartSeqNo = stgAltItemDAO.geMaxAltPartSeqNo(stgAltItem.getPartNumber(), stgAltItem.getBusinessUnit());
                stgAltItem.setAltPartSeqNo(maxAltPartSeqNo + 1L);

                agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Alternate Item: Part Number: " + stgAltItem.getPartNumber() + "; Sequence: " + stgAltItem.getAltPartSeqNo() +
                                "; Mfg. PN: " + stgAltItem.getMfgPartNumber() + "; Mfg PN Rev: " + stgAltItem.getMfgPartRev());
                response = stgAltItemDAO.saveAltItem(stgAltItem, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentAltItem", logDTO);
            throw ex;
        }
        return response;
    }

    private StgAltItem populateAltItemFromJSON(JsonNode altItemObject, AgentInfoDTO agentInfo) {
        StgAltItem stgAltItem = new StgAltItem();
        stgAltItem.generateDefaultValues(agentInfo);
        stgAltItem.setPartNumber(altItemObject.get("Bmatn").asText());
        stgAltItem.setMfgPartNumber(altItemObject.get("MfgPartNumber").asText());
        stgAltItem.setMfgPartRev(altItemObject.get("Revlv").asText());
        stgAltItem.setManufacturer(altItemObject.get("Mfrnr").asText());
        stgAltItem.setPreferredPart("T"); // Default value
        return stgAltItem;
    }

    private Date processPersonnel(InterfaceRestService restService, String url, InterfaceAgentLogDTO logDTO, Date hostLastImportDate, Date lastRanDate) throws Exception {
        Date maxDateForCurrentPersonnel = lastRanDate;
        ArrayNode hostPersonnel = getHostRecords(restService, url, logDTO);
        List<JsonNode> hostPersonnelList = sortJSONByDate(hostPersonnel, "Aedtm", null);
        for (JsonNode personnelObject : hostPersonnelList) {
            if(AgentUtil.shouldForceStopAgent(logDTO.getAgentInfo())) {
                break;
            }
            StgPersonnel stgPersonnel = populatePersonnelFromJSON(personnelObject, logDTO.getAgentInfo());
            stgPersonnel.setHostLastImportDate(hostLastImportDate);

            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Personnel record: " + stgPersonnel.getPersonnelId());

            stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());

            processSubAgentPersonnelBum(personnelObject, stgPersonnel, logDTO);

            processSubAgentPersonnelBumJob(personnelObject, logDTO);

            Date hostRecordDate = stgPersonnel.getHostLastModifiedDate();
            if (hostRecordDate != null) {
                maxDateForCurrentPersonnel = hostRecordDate;
            }
        }
        return maxDateForCurrentPersonnel;
    }

    @Override
    Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Personnel");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PERSONNEL, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            try {
                originalUrl = originalUrl.replace("%personnelType%", isNullorEmpty(sapOptions.allowablePersonnelType) ? "P" : sapOptions.allowablePersonnelType);
                if(!isNullorEmpty(sapOptions.allowAblePersonnelNumber)) {
                    String[] personnelNumbers = sapOptions.allowAblePersonnelNumber.split(";");
                    originalUrl = originalUrl.replace("%personnelNumberFilter%", "and Pernr eq '%personnelNumber%'");
                    for(String personnelNumber : personnelNumbers) {
                        String url = originalUrl.replace("%personnelNumber%", personnelNumber);
                        Date maxDateForCurrentPersonnel = processPersonnel(restService, url, logDTO, hostLastImportDate, lastRan);
                        currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPersonnel);
                    }
                } else {
                    originalUrl = originalUrl.replace("%personnelNumberFilter%", "");
                    currentDate = processPersonnel(restService, originalUrl, logDTO, hostLastImportDate, lastRan);
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentPersonnel", logDTO);
        } finally {
            completeAgentLogForAgent("Personnel", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentPersonnelBum(JsonNode personnelObject, StgPersonnel stgPersonnel, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgPersonnelBum stgPersonnelBum = populatePersonnelBumFromJSON(personnelObject, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Personnel Bum ID: " + stgPersonnelBum.getPersonnelBumId());
            stgPersonnelBum.setLoginid(stgPersonnel.getLoginid());
            response = stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentPersonnelBum", logDTO);
            throw ex;
        }
        return response;
    }

    private Boolean processSubAgentPersonnelBumJob(JsonNode personnelObject, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgPersonnelBumJob stgPersonnelBumJob = populatePersonnelBumJobFromJSON(personnelObject, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Personnel Bum Job ID: " + stgPersonnelBumJob.getPersonnelBumJobId());
            response = tmPersonnelBumDAO.saveOrUpdateStgPersonnelBumJob(stgPersonnelBumJob, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentPersonnelBumJob", logDTO);
            throw ex;
        }
        return response;
    }

    private StgCommCode populateCommodityFromJSON(JsonNode commodityObject, AgentInfoDTO agentInfo) {
        StgCommCode stgCommCode = new StgCommCode();
        stgCommCode.generateDefaultValues(agentInfo);
        stgCommCode.setCommRefNum(commodityObject.get("Matkl").asText());
        String longText = commodityObject.get("Wgbez60").asText();
        if(isNullorEmpty(longText)) {                                           //if long text is null populate with short text
            stgCommCode.setCommDesc(commodityObject.get("Wgbez").asText());
        } else {
            stgCommCode.setCommDesc(longText);
        }
        stgCommCode.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        return stgCommCode;
    }

    private Boolean processCommodity(ArrayNode hostCommodity, InterfaceAgentLogDTO logDTO) throws Exception{
        Boolean response = false;
        for(JsonNode commodityObject : hostCommodity) {
            if(AgentUtil.shouldForceStopAgent(logDTO.getAgentInfo())) {
                break;
            }
            StgCommCode stgCommCode = populateCommodityFromJSON(commodityObject, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Commodity record: " + stgCommCode.getCommRefNum());

            response = stgCommCodeDAO.saveCommodityCode(stgCommCode, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        }
        return response;
    }


    @Override
    Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;

        try {
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.COMMODITY, sapOptions.sapAgentServiceNames, agentInfo);
            originalUrl = originalUrl.replace("%language%", isNullorEmpty(sapOptions.commodityLanguage) ? "E" : sapOptions.commodityLanguage);
            if(isNullorEmpty(sapOptions.commodityAllowableMaterials)) {
                originalUrl = originalUrl.replace("%materialFilter%", "");

                ArrayNode hostCommodity = getHostRecords(restService, originalUrl, logDTO);
                response = processCommodity(hostCommodity, logDTO);
            } else {
                String [] materials = sapOptions.commodityAllowableMaterials.split(";");
                originalUrl = originalUrl.replace("%materialFilter%","Matkl eq '%materialNo%'and ");
                for(String materialNo : materials) {
                    String url = originalUrl.replace("%materialNo%", materialNo);
                    ArrayNode hostCommodity = getHostRecords(restService, url, logDTO);
                    response = processCommodity(hostCommodity, logDTO);
                }
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentCommodity", logDTO);
        } finally {
            completeAgentLogForAgent("Commodity", logDTO);
        }
        return response;
    }

    @Override
    Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.customerAllowableCompanyCodes)){
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Customer agent Error: 'Agent Company Code' is null");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
            String[] companyCodeList = sapOptions.customerAllowableCompanyCodes.split(";");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.CUSTOMER, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            InterfaceRestService restService = getSAPRestService(agentInfo);
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            try {
                for(String companyCode : companyCodeList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    String url = originalUrl.replace("%companyCode%", companyCode);
                    ArrayNode hostCustomer = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostCustomerList = sortJSONByDate(hostCustomer, "Updat", "Erdat");
                    Date maxDateForCurrentCompanyCode = lastRan;
                    for (JsonNode customer : hostCustomerList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgCustomer stgCustomer = populateCustomerFromJSON(customer, agentInfo);
                        stgCustomer.setHostLastImportDate(hostLastImportDate);
                        stgCustomer.setHostOrganization(companyCode);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + stgCustomer.getCustomerNumber());
                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logDTO.getLogs());

                        JsonNode customerSite = customer.get("Customeraddr");
                        response = processSubAgentCustomerSites(customerSite, logDTO);

                        JsonNode customerSiteContacts = customer.get("Customercnct");
                        response = processSubAgentCustomerSiteContacts(customerSiteContacts, logDTO, customerSite.get("Adrnr").asText());

                        Date hostRecordDate = stgCustomer.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentCompanyCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentCompanyCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentCustomer", logDTO);
        } finally {
            completeAgentLogForAgent("Customer", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentCustomerSites(JsonNode customerSitesObject, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgCustomerSites stgCustomerSites = populateCustomerSitesFromJSON( customerSitesObject, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Customer Sites record: " + stgCustomerSites.getCustomerNumber());
            response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentCustomerSites", logDTO);
            throw ex;
        }
        return response;
    }

    private Boolean processSubAgentCustomerSiteContacts(JsonNode customerSiteContactsObject, InterfaceAgentLogDTO logDTO, String hostAddress) throws Exception {
        Boolean response = true;
        try {
            StgCustomerSiteContacts stgCustomerSitesContacts = populateCustomerSiteContactsFromJSON( customerSiteContactsObject, logDTO.getAgentInfo(), hostAddress);
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Customer Sites record: " + stgCustomerSitesContacts.getCustomerNumber());
            response = stgCustomerDAO.saveCustomerSiteContacts(stgCustomerSitesContacts, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentCustomerSiteContacts", logDTO);
            throw ex;
        }
        return response;
    }

    private StgCustomer populateCustomerFromJSON(JsonNode customerObject , AgentInfoDTO agentInfo) {
        StgCustomer stgCustomer = new StgCustomer();
        stgCustomer.generateDefaultValues(agentInfo);
        stgCustomer.setCustomerNumber(customerObject.get("Kunnr").asText());
        stgCustomer.setCustomerName(customerObject.get("Name1").asText());
        stgCustomer.setHostCustomerId(customerObject.get("Kunnr").asText());
        stgCustomer.setTransType(getTransType(customerObject.get("Loevm").asText()));
        stgCustomer.setHostLastModifiedDate(new Date(customerObject.get("hostLastModifiedDate").asLong()));

        return stgCustomer;
    }

    String getTransType(String currentTransType) {
        return "X".equalsIgnoreCase(currentTransType) ? "D" : "A";
    }

    private StgCustomerSites populateCustomerSitesFromJSON(JsonNode customerSiteObject, AgentInfoDTO agentInfo) {
        StgCustomerSites stgCustomerSites = new StgCustomerSites();
        stgCustomerSites.generateDefaultValues(agentInfo);
        stgCustomerSites.setCustomerNumber(customerSiteObject.get("Kunnr").asText());
        stgCustomerSites.setCustomerName2(customerSiteObject.get("Name2").asText());
        stgCustomerSites.setHostAddressId(customerSiteObject.get("Adrnr").asText());
        stgCustomerSites.setAddress1(customerSiteObject.get("Address1").asText());
        stgCustomerSites.setAddress2(customerSiteObject.get("Address2").asText());
        stgCustomerSites.setAddress3(customerSiteObject.get("Address3").asText());
        stgCustomerSites.setAddress4(customerSiteObject.get("Address4").asText());
        stgCustomerSites.setAddress5(customerSiteObject.get("Address5").asText());
        stgCustomerSites.setAddress6(customerSiteObject.get("Address6").asText());
        stgCustomerSites.setCity(customerSiteObject.get("Ort01").asText());
        stgCustomerSites.setCounty(customerSiteObject.get("Regio").asText());
        stgCustomerSites.setCountry(customerSiteObject.get("Land1").asText());
        stgCustomerSites.setPostalCode(customerSiteObject.get("Pstlz").asText());
        stgCustomerSites.setLocation(customerSiteObject.get("Location").asText());
        stgCustomerSites.setPhoneNumber(customerSiteObject.get("PhoneNumber").asText());
        stgCustomerSites.setFaxNumber(customerSiteObject.get("Fax").asText());
        stgCustomerSites.setEmailAddress(customerSiteObject.get("SmtpAddr").asText());
        stgCustomerSites.setInstitution(customerSiteObject.get("Institution").asText());
        stgCustomerSites.setTransType(getTransType(customerSiteObject.get("Loevm").asText()));
        stgCustomerSites.setUseForComplaintReport("F"); // Default Value.

        return stgCustomerSites;
    }

    private StgCustomerSiteContacts populateCustomerSiteContactsFromJSON(JsonNode customerSiteConObj, AgentInfoDTO agentInfo, String hostAddress) {
        StgCustomerSiteContacts stgCustSiteContacts = new StgCustomerSiteContacts();
        stgCustSiteContacts.generateDefaultValues(agentInfo);
        stgCustSiteContacts.setCustomerNumber(customerSiteConObj.get("Kunnr").asText());
        stgCustSiteContacts.setHostAddressId(hostAddress);
        stgCustSiteContacts.setHostContactId(customerSiteConObj.get("Parnr").asText());
        String lastName = customerSiteConObj.get("Name1").asText();
        stgCustSiteContacts.setLastName(isNullorEmpty(lastName) ? " ": lastName);
        stgCustSiteContacts.setFirstName(customerSiteConObj.get("Namev").asText());
        stgCustSiteContacts.setPhoneNumber(customerSiteConObj.get("Telf1").asText());
        stgCustSiteContacts.setFaxNumber(customerSiteConObj.get("Telfx").asText());
        stgCustSiteContacts.setEmailAddress(customerSiteConObj.get("SmtpAddr").asText());
        stgCustSiteContacts.setTransType(getTransType(customerSiteConObj.get("Loevm").asText()));

        return stgCustSiteContacts;
    }

    private StgVendor populateVendorFromJSON(JsonNode vendorObject, AgentInfoDTO agentInfo) {
        StgVendor stgVendor = new StgVendor();
        stgVendor.generateDefaultValues(agentInfo);
        stgVendor.setVNumber(vendorObject.get("Lifnr").asText());
        stgVendor.setVName(vendorObject.get("Name1").asText());
        stgVendor.setPoYrToDateAmt(getJsonNodeAsBigDecimal(vendorObject.get("Um01s")));
        stgVendor.setPymntYrToDateAmt(getJsonNodeAsBigDecimal(vendorObject.get("Um01h")));
        stgVendor.setPrevsYrPoTotalAmt(getJsonNodeAsBigDecimal(vendorObject.get("Um01s1")));
        stgVendor.setSubtierType("P"); //default value
        stgVendor.setVType(vendorObject.get("Ktokk").asText());
        stgVendor.setTransType(getTransType(vendorObject.get("Loevm").asText()));
        stgVendor.setHostLastModifiedDate(new Date(vendorObject.get("hostLastModifiedDate").asLong()));
        return stgVendor;
    }

    private StgVendorSites populateVendorSitesFromJSON(JsonNode vendorSitesObject, AgentInfoDTO agentInfo) {
        StgVendorSites stgVendorSites = new StgVendorSites();
        stgVendorSites.generateDefaultValues(agentInfo);
        stgVendorSites.setvNumber(vendorSitesObject.get("Lifnr").asText());
        stgVendorSites.setSiteCode(vendorSitesObject.get("City").asText());
        stgVendorSites.setAdd1(vendorSitesObject.get("Add1").asText());
        stgVendorSites.setAdd2(vendorSitesObject.get("Add2").asText());
        stgVendorSites.setAdd3(vendorSitesObject.get("Add3").asText());
        stgVendorSites.setCity(vendorSitesObject.get("City").asText());
        stgVendorSites.setState(vendorSitesObject.get("State").asText());
        stgVendorSites.setZip(vendorSitesObject.get("Zip").asText());
        stgVendorSites.setFax(vendorSitesObject.get("Fax").asText());
        stgVendorSites.setWww(vendorSitesObject.get("Www").asText());
        stgVendorSites.setProvince(vendorSitesObject.get("Province").asText());
        stgVendorSites.setCounty(vendorSitesObject.get("County").asText());
        stgVendorSites.setCountry(vendorSitesObject.get("Country").asText());
        stgVendorSites.setPhone(vendorSitesObject.get("Phone").asText());
        stgVendorSites.setContact1(vendorSitesObject.get("Name1").asText());
        stgVendorSites.setContact1Phone(vendorSitesObject.get("Contact1Phone").asText());
        stgVendorSites.setContact1Email(vendorSitesObject.get("Contact1Email").asText());
        stgVendorSites.setContact2(vendorSitesObject.get("Contact2").asText());
        stgVendorSites.setContact2Phone(vendorSitesObject.get("Contact2Phone").asText());
        stgVendorSites.setContact2Email(vendorSitesObject.get("Contact2Email").asText());
        stgVendorSites.setUseForReports("F");
        stgVendorSites.setAdd4(vendorSitesObject.get("Add4").asText());
        stgVendorSites.setAdd5(vendorSitesObject.get("Add5").asText());
        stgVendorSites.setAdd6(vendorSitesObject.get("Add6").asText());
        stgVendorSites.setvName2(vendorSitesObject.get("VName2").asText());
        stgVendorSites.setTransType(getTransType(vendorSitesObject.get("TransType").asText()));
        return stgVendorSites;
    }

    @Override
    Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.vendorAllowableCompanyCodes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Company Code' is Empty");
                return false;
            }
            if(isNullorEmpty(sapOptions.vendorPurchasingOrganization)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Purchasing Organizations' is Empty");
                return false;
            }
            String [] companyCodeList = sapOptions.vendorAllowableCompanyCodes.split(";");
            String [] purchasingOrgaziations = sapOptions.vendorPurchasingOrganization.split(";");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%purchasingOrganization%", getMultiOrConditionalParamForAgentsRequestUrl("Ekorg", purchasingOrgaziations));
            try {
                Date maxDateForCurrentVendorOrg = null;
                for(String companyCode : companyCodeList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentVendorOrg = lastRan;
                    String url = originalUrl.replace("%companyCode%", companyCode);
                    ArrayNode hostVendors = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostVendorList = sortJSONByDate(hostVendors, "Updat", "Erdat");
                    for (JsonNode vendor : hostVendorList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgVendor stgVendor = populateVendorFromJSON(vendor, agentInfo);
                        stgVendor.setHostOrganization(companyCode);
                        stgVendor.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + stgVendor.getVNumber());
                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logDTO.getLogs());

                        JsonNode vendorSite = vendor.get("Etvaddress");
                        response = processSubAgentVendorSites(vendorSite, logDTO);

                        hostRecordDate = stgVendor.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentVendorOrg = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentVendorOrg);
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentVendor", logDTO);
        } finally {
            completeAgentLogForAgent("Vendor", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(JsonNode vendorSitesObject, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgVendorSites stgVendorSites = populateVendorSitesFromJSON(vendorSitesObject, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Vendor Sites record: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode());
            response = stgVendorDAO.saveVendorSites(stgVendorSites, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentVendorSites", logDTO);
            throw ex;
        }
        return response;
    }

    private Date parseDateFromJSON(String dateString) {
        if(isNullorEmpty(dateString)) {
            return null;
        }
        Date date = null;
        Pattern pattern = Pattern.compile("\\d+");
        Matcher matcher = pattern.matcher(dateString);
        if(matcher.find()) {
            date = new Date(Long.valueOf(matcher.group()));
        }
        return date;
    }

    private StgPoLineItem populatePoLineItemFormJSON(JsonNode poLineObject, AgentInfoDTO agentInfo) throws Exception {
        StgPoLineItem stgPoLineItem = new StgPoLineItem();
        stgPoLineItem.generateDefaultValues(agentInfo);
        stgPoLineItem.setPoNumber(poLineObject.get("Ebeln").asText());
        stgPoLineItem.setPoLine(poLineObject.get("Ebelp").asLong());
        stgPoLineItem.setPartNumber(poLineObject.get("Ematn").asText());
        stgPoLineItem.setPartRevision(poLineObject.get("Revlv").asText());
        stgPoLineItem.setSupplier(poLineObject.get("Emlif").asText());
        stgPoLineItem.setSiteCode(poLineObject.get("City").asText());
        stgPoLineItem.setContractHeader(poLineObject.get("Konnr").asText());
        stgPoLineItem.setContractLineItem(poLineObject.get("Ktpnr").asLong());
        stgPoLineItem.setScheduleDate(parseDateFromJSON(poLineObject.get("Eindt").asText()));
        stgPoLineItem.setInspRequired("X".equalsIgnoreCase(poLineObject.get("Insmk").asText()) ? "T" : "F");
        stgPoLineItem.setHostOrganization(poLineObject.get("Werks").asText());
        stgPoLineItem.setShipmentQty(poLineObject.get("Menge").asLong());
        stgPoLineItem.setDateMrpNeeded(parseDateFromJSON(poLineObject.get("Slfdt").asText()));
        stgPoLineItem.setDateOrgPromised(parseDateFromJSON(poLineObject.get("Eindt").asText()));
        stgPoLineItem.setProcessDate(parseDateFromJSON(poLineObject.get("Bedat").asText()));
        stgPoLineItem.setTransType(getTransType(poLineObject.get("Loekz").asText()));
        stgPoLineItem.setPurchaseType(poLineObject.get("Bsart").asText());
        stgPoLineItem.setPurchaseHeaderText(poLineObject.get("Hdrtxt").asText());
        stgPoLineItem.setPurchaseText(poLineObject.get("Itmtxt").asText());
        stgPoLineItem.setHostLastModifiedDate(parseDateFromJSON(poLineObject.get("Aedat").asText()));
        //default value
        stgPoLineItem.setReleaseNum(1L);
        stgPoLineItem.setShipmentNum(1L);
        stgPoLineItem.setPoLineStatus("O");
        return stgPoLineItem;
    }

    private String getMultiOrConditionalParamForAgentsRequestUrl(String fieldName, String[] listOfInputValues) {
        StringBuilder newUrlParam = new StringBuilder();
        newUrlParam.append(" and (");
        String baseString = " " + fieldName + " eq " + "'%s%'" + " ";
        boolean addOr = false;
        for(String input: listOfInputValues){
            if(addOr) {
                newUrlParam.append("or");
            }
            newUrlParam.append(baseString.replace("%s%", input));
            addOr = true;
        }
        newUrlParam .append(") ");
        return newUrlParam.toString();
    }

    @Override
    Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.poLineAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "PO Line agent Error: 'Plant Code' is empty");
                return false;
            }

            if(isNullorEmpty(sapOptions.purchaseType)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "PO Line agent Error: 'Purchase Type' is empty");
                return false;
            }

            if(isNullorEmpty(sapOptions.poLineAllowableCompanyCodes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "PO Line agent Error: 'Company Code' is empty");
                return false;
            }

            String [] plantCodes = sapOptions.poLineAllowablePlants.split(";");
            String [] purchaseType = sapOptions.purchaseType.split(";");
            String [] companyCodes = sapOptions.poLineAllowableCompanyCodes.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PO_LINE, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%purchaseTypeParam%", getMultiOrConditionalParamForAgentsRequestUrl("Bsart", purchaseType));
            originalUrl = originalUrl.replace("%companyCode%", getMultiOrConditionalParamForAgentsRequestUrl("Bukrs", companyCodes));
            try{
                for(String plantCode: plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    Date maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostPoLineItems = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostPoLineItemList = sortJSONByDate(hostPoLineItems, "Aedat", null);
                    for(JsonNode hostPoLineObject : hostPoLineItemList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgPoLineItem stgPoLineItem = populatePoLineItemFormJSON(hostPoLineObject, agentInfo);
                        stgPoLineItem.setHostLastImportDate(hostLastImportDate);
                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "POLine record: " + stgPoLineItem.getPoNumber());
                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logDTO.getLogs());
                        Date hostRecordDate = stgPoLineItem.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentPoLine", logDTO);

        } finally {
            completeAgentLogForAgent("PoLine", logDTO);
        }
        return response;
    }

    private StgReceiver populateReceiverFromJSON(JsonNode receiverObject, AgentInfoDTO agentInfo) {
        StgReceiver stgReceiver = new StgReceiver();
        stgReceiver.generateDefaultValues(agentInfo);
        stgReceiver.setReceiverNum(receiverObject.get("Mblnr").asText());
        stgReceiver.setPartNumber(receiverObject.get("Matnr").asText());
        stgReceiver.setPartRevision(receiverObject.get("Revlv").asText());
        stgReceiver.setSupplier(receiverObject.get("Elifn").asText());
        stgReceiver.setPoNumber(receiverObject.get("Ebeln").asText());
        stgReceiver.setLineNumber(receiverObject.get("Ebelp").asLong());
        stgReceiver.setCommRefNum(receiverObject.get("CommRefNum").asText());
        stgReceiver.setInspRequired(receiverObject.get("Qmatv").asText());
        stgReceiver.setLotQty(getJsonNodeAsBigDecimal(receiverObject.get("Menge")));
        stgReceiver.setDateRec(parseDateFromJSON(receiverObject.get("Bldat").asText()));
        stgReceiver.setPurchPrice(getJsonNodeAsBigDecimal(receiverObject.get("Netpr")));
        stgReceiver.setLocation(receiverObject.get("Lgort").asText());
        stgReceiver.setUnitOfMeasure(receiverObject.get("Meins").asText());
        stgReceiver.setTransactionType(EnumTypes.RECEIVER_TRANSACTION_TYPE.RECEIVE.getValue());
        stgReceiver.setShipmentNum(1L);
        stgReceiver.setAttachmentOnlyUpdate("F");
        stgReceiver.setHostLastModifiedDate(new Date(receiverObject.get("hostLastModifiedDate").asLong()));
        return stgReceiver;
    }



    @Override
    Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.receiverAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Receiver agent Error: 'Plant Code' is empty");
                return false;
            }
            if(isNullorEmpty(sapOptions.receiverAllowableMovementTypes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Receiver agent Error: 'Movement Type' is empty");
                return false;
            }
            String [] plantCodes = sapOptions.receiverAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RECEIVER, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%movementType%",
                    getMultiOrConditionalParamForAgentsRequestUrl("Bwart", sapOptions.receiverAllowableMovementTypes.split(";")));
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode: plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostReceivers = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostReceiverList = sortJSONByDate(hostReceivers, "Bldat", null);
                    for(JsonNode hostReceiver : hostReceiverList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgReceiver stgReceiver = populateReceiverFromJSON(hostReceiver, agentInfo);
                        stgReceiver.setHostOrganization(plantCode);
                        stgReceiver.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver record: " + stgReceiver.getReceiverNum());
                        response = receiverDAO.saveReceiver(stgReceiver, true, logId, agentInfo, logDTO.getLogs());

                        response = processReceiverSubAgents(hostReceiver, stgReceiver, logDTO);

                        Date hostRecordDate = stgReceiver.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentReceiver", logDTO);
        } finally {
            completeAgentLogForAgent("Receiver", logDTO);
        }
        return response;
    }

    private Boolean processReceiverSubAgents(JsonNode hostReceiver, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        if(!isNullorEmpty(stgReceiver.getLocation())) {
            processSubAgentShipmentLocation(stgReceiver, logDTO);
        }

        ArrayNode serialNumbers = (ArrayNode) hostReceiver.get("NavReceiverTrace").get("results");
        processSubAgentSerialNumbers(serialNumbers, stgReceiver, logDTO);

        processSubAgentReceiverDates(hostReceiver, stgReceiver, logDTO);

        processSubAgentPoDistribution(hostReceiver, stgReceiver, logDTO);
        return  true;
    }

    private void  processSubAgentShipmentLocation(StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception{
        try {
            StgLocationCodes stgLocationCodes = new StgLocationCodes();
            BeanUtils.copyProperties(stgReceiver, stgLocationCodes);
            stgLocationCodes.setLocationCode(stgReceiver.getLocation());
            stgLocationCodes.setAppliesToRi("T");
            stgLocationCodesDAO.saveLocationCodes(stgLocationCodes, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentShipmentLocation", logDTO);
            throw ex;
        }
    }

    private StgPoDistributions populatePoDistributionFromJSON(JsonNode poDistributionObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgPoDistributions stgPoDistributions = new StgPoDistributions();
        stgPoDistributions.generateDefaultValues(agentInfo);
        stgPoDistributions.setReceiverNum(stgReceiver.getReceiverNum());
        stgPoDistributions.setPoNumber(poDistributionObject.get("Ebeln").asText());
        stgPoDistributions.setPoLine(poDistributionObject.get("Ebelp").asLong());
        stgPoDistributions.setQuantityOrdered(getJsonNodeAsBigDecimal(poDistributionObject.get("Menge")));
        stgPoDistributions.setProject(poDistributionObject.get("Prctr").asText());
        if(isNullorEmpty(stgPoDistributions.getProject())) {
            stgPoDistributions.setProject(poDistributionObject.get("PsPspPnr").asText());
        }
        if(isNullorEmpty(stgPoDistributions.getProject())) {
            stgPoDistributions.setProject(poDistributionObject.get("Nplnr").asText());
        }
        stgPoDistributions.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        stgPoDistributions.setHostOrganization(stgReceiver.getHostOrganization());
        return  stgPoDistributions;
    }

    private Boolean processSubAgentPoDistribution(JsonNode hostPoDistribution, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception{
        Boolean response = true;
        try {
            StgPoDistributions stgPoDistributions = populatePoDistributionFromJSON(hostPoDistribution, stgReceiver, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Receiver Po Distribution record,  Receiver Number: " + stgPoDistributions.getReceiverNum() +
                            " Po  Number: " + stgPoDistributions.getPoNumber());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Project fields coming from SAP:  " +
                            " Prctr : " + hostPoDistribution.get("Prctr").asText() +
                            " PsPspPnr : "+ hostPoDistribution.get("PsPspPnr").asText() +
                            " Nplnr : "+ hostPoDistribution.get("Nplnr").asText() +
                            " Project Used for TIPQA :" + stgPoDistributions.getProject());

            response = stgPoDistributionsDAO.savePoDistributions(stgPoDistributions, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentPoDistribution", logDTO);
            throw ex;
        }
        return response;

    }

    private StgReceiverDates populateReceiverDatesFromJSON(JsonNode receiverDateObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgReceiverDates stgReceiverDates = new StgReceiverDates();
        stgReceiverDates.generateDefaultValues(agentInfo);
        stgReceiverDates.setReceiverNum(stgReceiver.getReceiverNum());
        stgReceiverDates.setDateOrgPromised(parseDateFromJSON(receiverDateObject.get("Slfdt").asText()));
        stgReceiverDates.setScheduleDate(parseDateFromJSON(receiverDateObject.get("Eindt").asText()));
        stgReceiverDates.setLotQty(getJsonNodeAsBigDecimal(receiverDateObject.get("Menge")));
        stgReceiverDates.setShipmentNum(1L);
        stgReceiverDates.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        return stgReceiverDates;
    }

    private Boolean processSubAgentReceiverDates(JsonNode receiverDate, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgReceiverDates stgReceiverDates = populateReceiverDatesFromJSON(receiverDate, stgReceiver, logDTO.getAgentInfo());
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "receiver Dates record,  Receiver Number: " + stgReceiverDates.getReceiverNum() + " Shipmnet  Number: " + stgReceiverDates.getShipmentNum());
            response = receiverDAO.saveReceiverDates(stgReceiverDates, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentReceiverDates", logDTO);
            throw ex;
        }
        return response;
    }

    private StgSerialNum populateReceiverSerialNumberFromJSON(JsonNode serialNumberObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgSerialNum stgSerialNum = new StgSerialNum();
        stgSerialNum.generateDefaultValues(agentInfo);
        stgSerialNum.setReceiverNum(serialNumberObject.get("Mblnr").asText());
        stgSerialNum.setSerialNumber(serialNumberObject.get("Gernr").asText());
        stgSerialNum.setQuantity(getJsonNodeAsBigDecimal(serialNumberObject.get("Anzsn")));
        if(stgSerialNum.getQuantity() == null || BigDecimal.ZERO.compareTo(stgSerialNum.getQuantity()) == 0) {
            stgSerialNum.setQuantity(BigDecimal.ONE);
        }
        stgSerialNum.setLotCode(serialNumberObject.get("Charg").asText());
        stgSerialNum.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        stgSerialNum.setHostOrganization(stgReceiver.getHostOrganization());
        return stgSerialNum;

    }

    private Boolean processSubAgentSerialNumbers(ArrayNode serialNumberList, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            for(JsonNode serialNumbers : serialNumberList) {
                StgSerialNum stgSerialNum = populateReceiverSerialNumberFromJSON(serialNumbers, stgReceiver, logDTO.getAgentInfo());
                agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number record,  Receiver Number: " + stgSerialNum.getReceiverNum() + " Serial Number: " + stgSerialNum.getSerialNumber());
                response = stgSerialNumDAO.saveSerialNum(stgSerialNum, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentSerialNumbers", logDTO);
            throw ex;
        }
        return response;
    }

    private StgProject populateProjectFromJSON (JsonNode projectObject, AgentInfoDTO agentInfo) {
        StgProject stgProject = new StgProject();
        stgProject.generateDefaultValues(agentInfo);
        stgProject.setProject(projectObject.get("Posid").asText());
        stgProject.setProjectDesc(projectObject.get("Post1").asText());
        stgProject.setContract(projectObject.get("Pspnr").asText());
        stgProject.setUseProjMrbAppr("F");
        stgProject.setHostLastModifiedDate(new Date(projectObject.get("hostLastModifiedDate").asLong()));
        stgProject.setHostProjectId(projectObject.get("Pspnr").asLong());
        String msgfn = projectObject.get("Msgfn").asText();
        stgProject.setTransType(convertMsgfnToTransType(msgfn));
        return stgProject;
    }

    public String convertMsgfnToTransType(String msgfn) {
        String transType = null;
       if (msgfn.equals(EnumTypes.SAP_MSGFN.CHANGE.getValue()) || msgfn.equals(EnumTypes.SAP_MSGFN.REPLACE.getValue())) {
            transType = "U";
        } else if (msgfn.equals(EnumTypes.SAP_MSGFN.DELETE.getValue())) {
            transType = "D";
        } else {
           transType = "A";
       }
        return transType;
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.projectAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Project agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.projectAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PROJECT, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostProjects = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostProjectList = sortJSONByDate(hostProjects, "Aedat", "Erdat");
                    for (JsonNode projectObject : hostProjectList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgProject stgProject = populateProjectFromJSON(projectObject, agentInfo);
                        stgProject.setHostOrganization(plantCode);
                        stgProject.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + stgProject.getProject() + "; Plant Code : " + plantCode);

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logDTO.getLogs());
                        Date hostRecordDate = stgProject.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                   currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentProject", logDTO);
        } finally {
            completeAgentLogForAgent("Project", logDTO);
        }
        return response;
    }

    private StgWorkCenter populateWorkCenterFromJSON(JsonNode workCenterObject, AgentInfoDTO agentInfo) {
        StgWorkCenter stgWorkCenter = new StgWorkCenter();
        stgWorkCenter.generateDefaultValues(agentInfo);
        stgWorkCenter.setWorkCenter(workCenterObject.get("Arbpl").asText());
        stgWorkCenter.setWcDesc(workCenterObject.get("Ktext").asText());
        stgWorkCenter.setTransType(getTransType(workCenterObject.get("Lvorm").asText()));
        stgWorkCenter.setHostLastModifiedDate(parseDateFromJSON(workCenterObject.get("Aedat").asText()));
        return stgWorkCenter;
    }

    @Override
    Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.workCenterAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Center agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.workCenterAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Center");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_CENTER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_CENTER, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkCenters = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostWorkCenterList = sortJSONByDate(hostWorkCenters, "Aedat", null);
                    for (JsonNode workCenterObject : hostWorkCenterList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgWorkCenter stgWorkCenter = populateWorkCenterFromJSON(workCenterObject, agentInfo);
                        stgWorkCenter.setHostLastImportDate(hostLastImportDate);
                        stgWorkCenter.setHostOrganization(plantCode);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Center record: " + stgWorkCenter.getWorkCenter() + "; Plant Code : " + plantCode);

                        Date hostRecordDate = stgWorkCenter.getHostLastModifiedDate();
                        response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, logDTO.getLogs());
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentWorkCenter", logDTO);
        } finally {
            completeAgentLogForAgent("Work Center", logDTO);
        }
        return response;
    }

    private StgRouting populateRoutingFromJSON(JsonNode routingObject, AgentInfoDTO agentInfo) {
        StgRouting stgRouting = new StgRouting();
        stgRouting.generateDefaultValues(agentInfo);
        populateDefaultValuesForRouting(stgRouting);
        stgRouting.setRouteCode(routingObject.get("Plnnr").asText());
        stgRouting.setOperationCode(routingObject.get("Ktsch").asText());
        stgRouting.setStepOrderDesc(routingObject.get("Ltxa1").asText());
        stgRouting.setOperationDesc(routingObject.get("Txt").asText());
        stgRouting.setWorkCenter(routingObject.get("Arbpl").asText());
        String stepOrder = routingObject.get("Vornr").asText();
        stgRouting.setStepOrder(StringUtils.isNumeric(stepOrder) ? Long.valueOf(stepOrder) : 0);


        return stgRouting;
    }

    private void populateDefaultValuesForRouting(StgRouting stgRouting) {
        stgRouting.setSupersedePrev("F");
        stgRouting.setLaunchExternalType("N");
        stgRouting.setAltOperation("N");
        stgRouting.setRouteReleased("F");
        stgRouting.setRouteType("S");
        stgRouting.setStepOrderSub(1L);
        stgRouting.setRoutingSequenceId(1L);
        stgRouting.setStepOrder(0L);
        stgRouting.setOpControlManufacturing("T");
        stgRouting.setOpControlInspection("T");
    }

    private boolean validateRoutingRecord(String operationCode, long stepOrder, String operationType, InterfaceAgentLogDTO logDTO) throws Exception{
        boolean validate = true;
        if(isNullorEmpty(operationCode)) {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No Operation Code is associated to the route. Skipping the route");
            validate = false;
        }
        if(stepOrder == 0) {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Step Order is Empty. Skipping the route");
            validate = false;
        }
        if("+".equals(operationType)) {
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Route Operation Type is External. Skipping the route");
            validate = false;
        }

        return validate;
    }

    @Override
    Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        Map<String, Boolean> operationMap = new HashMap<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.routingAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Routing agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.routingAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ROUTING, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostRoutings = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostRoutingLost = sortJSONByDate(hostRoutings, "Andat", "Aedat");
                    for (JsonNode routeHeader : hostRoutingLost) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        Date hostRecordDate = new Date(routeHeader.get("hostLastModifiedDate").asLong());
                        ArrayNode routeItems = (ArrayNode) routeHeader.get("RouteHeaderToItem").get("results");
                        for(JsonNode routing : routeItems) {
                            StgRouting stgRouting = populateRoutingFromJSON(routing, agentInfo);
                            stgRouting.setHostOrganization(plantCode);
                            stgRouting.setHostLastModifiedDate(hostRecordDate);
                            stgRouting.setHostLastImportDate(hostLastImportDate);
                            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Routing  record: " + stgRouting.getRouteCode() + "; Plant Code : " + plantCode);
                            boolean validated = validateRoutingRecord(stgRouting.getOperationCode(), stgRouting.getStepOrder(), routing.get("Lief").asText(), logDTO);
                            if(!validated) {
                                continue;
                            }
                            response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logDTO.getLogs());

                            response = populateOperationCodeForRouting(stgRouting, operationMap, logDTO);
                        }
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentRouting", logDTO);
        } finally {
            completeAgentLogForAgent("Routing", logDTO);
        }
        return response;
    }

    private boolean shouldSkipOperation(StgOperation operation, Map<String, Boolean> operationMap) {

        String operationKey = operation.getOperationCode() + "#" + operation.getOperationDesc();
        if(operationMap.containsKey(operationKey)) {
            return true;
        }
        operationMap.put(operationKey, true);
        boolean isOperationAlreadyExist = false;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(operation.getBusinessUnit());
        if (!isNullorEmpty(gBusinessUnit.getParentBu()) && !gBusinessUnit.getParentBu().equals(gBusinessUnit.getBusinessUnit())) {
           isOperationAlreadyExist = stgOperationDAO.isOperationAlreadyExist(operation.getOperationCode(),
                   operation.getOperationDesc(), operation.getHostMrpType(), gBusinessUnit.getParentBu());
           if (isOperationAlreadyExist) {
               return true;
           }
        }
        isOperationAlreadyExist = stgOperationDAO.isOperationAlreadyExist(operation.getOperationCode(),
                operation.getOperationDesc(), operation.getHostMrpType(), operation.getBusinessUnit());
        if(isOperationAlreadyExist) {
            return true;
        }
        return false;
    }

    private Boolean populateOperationCodeForRouting(StgRouting stgRouting, Map<String, Boolean> operationMap, InterfaceAgentLogDTO logDTO) throws Exception{
        Boolean response = false;
        StgOperation operation = new StgOperation();
        try {
            BeanUtils.copyProperties(stgRouting, operation);
            if(shouldSkipOperation(operation, operationMap)) {
                agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Skipping Operation as it already Exist");
            } else {
                response = stgOperationDAO.saveOperation(operation, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.populateOperationCodeForRouting", logDTO);
            throw ex;
        }
        return response;
    }


    private BigDecimal getJsonNodeAsBigDecimal(JsonNode node) {
        return node == null || node.isNull() || isNullorEmpty(node.asText()) ? null : BigDecimal.valueOf(node.asDouble());
    }

    private Date getMaxDate(Date date1, Date date2) {
        if(date1 == null && date2 == null) {
            return null;
        } else if(date1 == null) {
            return date2;
        } else if(date2 == null) {
            return date1;
        }
        return date1.after(date2) ? date1 : date2;
    }

    @Override
    Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.bomAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Bom agent Error: 'Plant Code' is empty");
                return false;
            }

            if(isNullorEmpty(sapOptions.bomCategoryTypes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Bom agent Error: 'Bom Category Types' is empty");
                return false;
            }

            String [] plantCodes = sapOptions.bomAllowablePlants.split(";");
            String [] bomCategoryTypes = sapOptions.bomCategoryTypes.split(";");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.BOM, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%bomCategoryTypes%", getMultiOrConditionalParamForAgentsRequestUrl("Stlan", bomCategoryTypes));
            InterfaceRestService restService = getSAPRestService(agentInfo);
            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
            try {
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    Date maxDateForCurrentPlantCode = lastRan;
                    ArrayNode hostBomUpperList = getHostRecords(restService, url, logDTO);
                    Date hostLastImportDate = dateUtils.getDateTime();
                    for (JsonNode bomUpper : hostBomUpperList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgBomUpper stgBomUpper = populateBomUpperFromJSON(bomUpper, agentInfo, hostLastImportDate, snSetup);
                        stgBomUpper.setHostOrganization(plantCode);
                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Bom record: " + stgBomUpper.getBomUpperId());
                        response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logDTO.getLogs());

                        JsonNode bomLowerNode = bomUpper.get("BOMHearderToItem");
                        saveStgBomLower(bomLowerNode, logDTO, stgBomUpper.getBomUpperId());
                        Date hostRecordDate = stgBomUpper.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                 interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentBom", logDTO);

        } finally {
            completeAgentLogForAgent("Bom", logDTO);
        }
        return response;
    }

    private void saveStgBomLower(JsonNode bomLowerNode, InterfaceAgentLogDTO logDTO, Long upperBomId) throws Exception {
        ArrayNode bomLowerList = (ArrayNode) bomLowerNode.get("results");
        for (JsonNode bomLower : bomLowerList) {
            StgBomLower stgBomLower = populateBomLowerFromJSON(bomLower, logDTO.getAgentInfo(), upperBomId);
            stgBomDAO.saveBomLower(stgBomLower, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        }
    }

    public StgBomLower populateBomLowerFromJSON(JsonNode lowerBomObject, AgentInfoDTO agentInfo, Long upperBomId) {
        StgBomLower stgBomLower = new StgBomLower();
        BigDecimal componentConfigId = getJsonNodeAsBigDecimal(lowerBomObject.get("Stlkn"));

        if (componentConfigId != null) {
            String llComponentBomConfigId = componentConfigId.toString();
            stgBomLower.setLlComponentBomConfigId(llComponentBomConfigId);
        }

        stgBomLower.setBomUpperId(upperBomId);
        stgBomLower.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomLower.setLlOrder(new BigDecimal(lowerBomObject.get("Stlkn").asLong()));
        stgBomLower.setLlPartNumber(lowerBomObject.get("Idnrk").asText());
        stgBomLower.setLlQuantity(getJsonNodeAsBigDecimal(lowerBomObject.get("Menge")));
        stgBomLower.setLlEffectStartDate(parseDateFromJSON(lowerBomObject.get("Datuv").asText()));
        stgBomLower.setLlEffectEndDate(parseDateFromJSON(lowerBomObject.get("Datub").asText()));
        stgBomLower.setLlComponentReleaseDate(stgBomLower.getLlEffectStartDate());
        setDefaultValuesForBomLowerLevel(stgBomLower, agentInfo);
        stgBomLower.setPhantomNextAssembly(lowerBomObject.get("Dumps").asText());
        stgBomLower.setEcpNumber(lowerBomObject.get("Aennr").asText());
        stgBomLower.setTransType(getTransType(lowerBomObject.get("Lkenz").asText()));

        String llComments = getLowerBomComment(lowerBomObject);
        if (llComments != null) {
            ZNextId zNextIdForMemoText = memosDAO.getNext("SN_MEMO_TEXT", agentInfo.getBusinessUnit(), "MTSN");
            long mtsn = zNextIdForMemoText.getNextId();
            mtsn = memosDAO.updateMemo("SN", llComments, agentInfo.getBusinessUnit() , mtsn);
            stgBomLower.setLlCustMtsn(mtsn);
        }
        return stgBomLower;
    }

    private String getLowerBomComment(JsonNode lowerBomObject) {
        String llComments = lowerBomObject.get("Potx1").asText();
        String llCommentSecondPart = lowerBomObject.get("Potx2").asText();
        if(!isNullorEmpty(llCommentSecondPart)) {
            llComments = llComments + "-" + llCommentSecondPart;
        }
        return  llComments;
    }

    private void setDefaultValuesForBomLowerLevel(StgBomLower stgBomLower, AgentInfoDTO agentInfo) {
        stgBomLower.setLlQtyType("A");
        stgBomLower.setTraceBySerialNumber("F");
        stgBomLower.setTraceByLotCode("F");
        stgBomLower.setTraceByDateCode("F");
        stgBomLower.setTraceByReceiverNumber("F");
        stgBomLower.setLlComponentRelease("T");
        stgBomLower.setTraceByUid("F");
        stgBomLower.setTraceByHeatCode("F");
        stgBomLower.setTraceByWorkOrder("F");
        stgBomLower.setTraceByShelfLife("F");
        stgBomLower.setTimeControlledItem("F");
        stgBomLower.setSoftwareRequired("F");
        stgBomLower.setItemType("F");
        stgBomLower.setSoftwareType("N");
        stgBomLower.setAttachmentGrp(0);
        stgBomLower.generateDefaultValues(agentInfo);
    }

    private StgBomUpper populateBomUpperFromJSON(JsonNode lowerBomObject, AgentInfoDTO agentInfo, Date hostLastImportDate, SnSetup snSetup) {
        StgBomUpper stgBomUpper = new StgBomUpper();
        stgBomUpper.generateDefaultValues(agentInfo);
        stgBomUpper.setHostLastImportDate(hostLastImportDate);
        stgBomUpper.setUlPartNumber(lowerBomObject.get("Matnr").asText());
        stgBomUpper.setUlPartRev(lowerBomObject.get("Revlv").asText());
        stgBomUpper.setTransType(getTransType(lowerBomObject.get("Loekz").asText()));
        stgBomUpper.setWorkOrder(snSetup.getSubstWorkOrder());
        stgBomUpper.setUlBomMtsn(0L);
        stgBomUpper.setAttachmentGrp(0L);
        stgBomUpper.setAlternate(lowerBomObject.get("Stlal").asText());
        Date hostLastCreatedDate = parseDateFromJSON(lowerBomObject.get("Andat").asText());
        Date hostLastUpdateDate = parseDateFromJSON(lowerBomObject.get("Aedat").asText());
        stgBomUpper.setHostLastModifiedDate(getMaxDate(hostLastCreatedDate,hostLastUpdateDate));
        stgBomUpper.setBomConfigId((lowerBomObject.get("Stlnr").asText()));
        return stgBomUpper;
    }

    @Override
    Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.inventoryAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Inventory agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.inventoryAllowablePlants.split(";");
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Inventory");
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.INVENTORY, sapOptions.sapAgentServiceNames, agentInfo);
            for (String plantCode : plantCodes) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                String url = originalUrl.replace("%plantCode%", plantCode);
                ArrayNode hostInventoryTrans = getHostRecords(restService, url, logDTO);
                for (JsonNode inventoryObject : hostInventoryTrans) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    List<STGInventoryTransaction> stgInventoryList = populateInventoryFromJSON(inventoryObject, agentInfo);
                    for(STGInventoryTransaction stgInventory : stgInventoryList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        stgInventory.setHostOrganization(plantCode);
                        stgInventory.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Inventory record: " + stgInventory.getPartNumber() + "; Plant Code : " + plantCode);

                        response = stgInventoryTransactionsDAO.saveInventoryTransaction(stgInventory, true, logId, agentInfo, logDTO.getLogs());
                    }
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentInventory", logDTO);
        } finally {
            completeAgentLogForAgent("Inventory", logDTO);
        }
        return response;
    }

    private List<STGInventoryTransaction> populateInventoryFromJSON(JsonNode inventoryObject, AgentInfoDTO agentInfo) {
        List<STGInventoryTransaction> inventoryTransactionList = new ArrayList<>();
        STGInventoryTransaction inventory = new STGInventoryTransaction();
        inventory.generateDefaultValues(agentInfo);
        inventory.setWarehouse(inventoryObject.get("Lgnum").asText());
        inventory.setPartNumber(inventoryObject.get("Matnr").asText());
        inventory.setPartDescription(inventoryObject.get("Maktx").asText());
        inventory.setUnitOfMeasure(inventoryObject.get("Meins").asText());
        inventory.setPartRevision(inventoryObject.get("Revision").asText());
        inventory.setLocatorId(inventoryObject.get("Lgort").asText());
        inventory.setSubinventoryCode(inventoryObject.get("Lgort").asText());
        inventory.setLocationDescription(inventoryObject.get("Lgobe").asText());
        inventory.setLotNumber(inventoryObject.get("Charg").asText());
        inventory.setBin(inventoryObject.get("Lgpla").asText());
        inventory.setTransactionQuantity(getJsonNodeAsBigDecimal(inventoryObject.get("Labst")));
        inventory.setLotExpirationDate(parseDateFromJSON(inventoryObject.get("Vfdat").asText()));

        ArrayNode navInventory = (ArrayNode) inventoryObject.get("NavInventory").get("results");
        if(navInventory.size() == 0) {
            inventoryTransactionList.add(inventory);
        } else {
            for(JsonNode navInv : navInventory) {
                STGInventoryTransaction stgInventoryTransaction = new STGInventoryTransaction();
                BeanUtils.copyProperties(inventory, stgInventoryTransaction);
                stgInventoryTransaction.setSerialNumber(navInv.get("Sernr").asText());
                stgInventoryTransaction.setTransactionQuantity(getJsonNodeAsBigDecimal(navInv.get("Labst")));
                inventoryTransactionList.add(stgInventoryTransaction);
            }
        }
        return inventoryTransactionList;
    }

    private StgWoPickList populateWOPickListFromJSON(JsonNode pickListObject, AgentInfoDTO agentInfo) { //NOPMD
        StgWoPickList stgWoPickList = new StgWoPickList();
        stgWoPickList.generateDefaultValues(agentInfo);
        stgWoPickList.setWorkOrder(pickListObject.get("Aufnr").asText());
        stgWoPickList.setComponentDesc(pickListObject.get("Maktx").asText());
        stgWoPickList.setComponentRev(pickListObject.get("Revlv").asText());
        stgWoPickList.setOperation(pickListObject.get("Operation").asText());
        stgWoPickList.setSerialNumber(pickListObject.get("Serialno").asText());
        stgWoPickList.setReceiverNumber(pickListObject.get("Receiver").asText());
        stgWoPickList.setComponent(pickListObject.get("Matnr40").asText());
        stgWoPickList.setBatchLotCode(pickListObject.get("Batch").asText());
        return stgWoPickList;
    }

    private StgWorkOrder populateWorkOrderFromJSON(JsonNode workOrderObject, AgentInfoDTO agentInfo)  {
        StgWorkOrder stgWorkOrder = new StgWorkOrder();
        stgWorkOrder.generateDefaultValues(agentInfo);
        stgWorkOrder.setWorkOrder(workOrderObject.get("Aufnr").asText());
        stgWorkOrder.setPartNumber(workOrderObject.get("Matnr").asText());
        stgWorkOrder.setPlanner(workOrderObject.get("Plgrp").asText());
        stgWorkOrder.setPartRevision(workOrderObject.get("Revlv").asText());
        stgWorkOrder.setJobDate(parseDateFromJSON(workOrderObject.get("Ftrms").asText()));
        stgWorkOrder.setOrderQty(getJsonNodeAsBigDecimal(workOrderObject.get("Gamng")));
        stgWorkOrder.setBomConfigId(workOrderObject.get("BomConfigId").asText());
        stgWorkOrder.setWorkOrderType(workOrderObject.get("Auart").asText());
        stgWorkOrder.setWorkOrderStatus("REL");
        stgWorkOrder.setHostLastModifiedDate(parseDateFromJSON(workOrderObject.get("Aedat").asText()));
        return stgWorkOrder;
    }

    @Override
    Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.workOrderAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order Error: 'Plant Code' is empty");
                return false;
            }
            if(isNullorEmpty(sapOptions.workOrderOrderTypes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order Error: 'Work Order Type' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.workOrderAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_ORDER, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%workOrderType%", getMultiOrConditionalParamForAgentsRequestUrl("Auart", sapOptions.workOrderOrderTypes.split(";")));
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkOrders = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Aedat", null);
                    for(JsonNode workOrderObject : hostWorkOrderList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(workOrderObject, agentInfo);
                        stgWorkOrder.setHostOrganization(plantCode);
                        stgWorkOrder.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Order record: " + stgWorkOrder.getWorkOrder() + "; Plant Code : " + plantCode);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logDTO.getLogs());

                        ArrayNode snAssignList = (ArrayNode) workOrderObject.get("NavWOAssociation").get("results");
                        processSubAgentSnAssign(snAssignList, stgWorkOrder, logDTO);

                        if(sapOptions.activateWOCustomer != null && sapOptions.activateWOCustomer) {
                            processSubAgentWorkOrderCustomer(workOrderObject, stgWorkOrder, logDTO);
                        }
                        Date hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }

                response = processWorkOrderSubAgents(logDTO);

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentWorkOrder", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order", logDTO);
        }
        return response;
    }

    private StgSerialAssign populateSnAssignFromJSON(JsonNode hostSnAssign, StgWorkOrder stgWorkOrder, GBusinessUnit buObject, SnSetup snSetup, GItemMaster itemMaster,
                                                     GWorkOrderType workOrderType, AgentInfoDTO agentInfo) {
        StgSerialAssign stgSerialAssign = new StgSerialAssign();
        stgSerialAssign.setWorkOrder(hostSnAssign.get("Aufnr").asText());
        stgSerialAssign.setSerialnum(hostSnAssign.get("Serial").asText());
        String operation = hostSnAssign.get("Ktsch").asText();
        if (isNullorEmpty(operation)) {
            operation = snSetup.getDefaultOpcodeConfig() != null ? snSetup.getDefaultOpcodeConfig() :
                    EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue();
        }
        stgSerialAssign.setOperation(operation);
        stgSerialAssign.setStepOrder(hostSnAssign.get("Vornr").asLong());
        stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
        stgSerialAssign.setPartNumber(stgWorkOrder.getPartNumber());
        stgSerialAssign.setComponent(stgWorkOrder.getPartNumber());
        stgSerialAssign.setPartRev(stgWorkOrder.getPartRevision());
        stgSerialAssign.setOperator(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        stgSerialAssign.setHostLastImportDate(stgWorkOrder.getHostLastImportDate());
        stgSerialAssign.setHostOrganization(stgWorkOrder.getHostOrganization());
        stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
        stgSerialAssign.setOpdatetime(stgWorkOrder.getHostLastImportDate());
        stgSerialAssign.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? stgWorkOrder.getWorkOrder(): stgWorkOrder.getLotCode());
        stgSerialAssign.setFromHost("T");
        stgSerialAssign.setrStatus("A");
        String autoCreateConfig = "F";
        if ("T".equals(buObject.getAutoCreateConfiguration())
                && (itemMaster != null && "T".equals(itemMaster.getConfigurationRequired()))
                && stgWorkOrder.getOrderQty() != null
                && stgWorkOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                && workOrderType != null
                && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
            autoCreateConfig = "T";
        }
        stgSerialAssign.setCreateConfiguration(autoCreateConfig);
        return stgSerialAssign;
    }

    private void processSubAgentSnAssign(ArrayNode hostSnAssignList, StgWorkOrder stgWorkOrder, InterfaceAgentLogDTO logDTO) throws Exception {
        try {
            AgentInfoDTO agentInfo = logDTO.getAgentInfo();
            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
            GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(stgWorkOrder.getPartNumber(), agentInfo.getBusinessUnit(), businessUnitList);
            List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(stgWorkOrder.getWorkOrderType(),
                    businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit()));
            GWorkOrderType workOrderType = null;
            if (!(typeList.isEmpty() || typeList.get(0) == null)) {
                workOrderType = typeList.get(0);
            }
            for(JsonNode hostSnAssign : hostSnAssignList) {
                StgSerialAssign stgSerialAssign = populateSnAssignFromJSON(hostSnAssign, stgWorkOrder, buObject, snSetup, itemMaster, workOrderType,  agentInfo);
                agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Serial Assign Record: Work Order: " + stgSerialAssign.getWorkOrder() + " Serial Number: " +
                        stgSerialAssign.getSerialnum());
                stgSerialAssignDAO.saveOrUpdateStgSerialAssign(stgSerialAssign, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
            serialDAO.processAutoAssignSerialNumber( stgWorkOrder, itemMaster, logDTO,  buObject, snSetup );
        } catch (Exception ex) {
            logExceptionForAgent(ex,"InterfaceSAPToTipQaService.processSubAgentSnAssign", logDTO);
            throw ex;
        }
    }

    private void processSubAgentWorkOrderCustomer(JsonNode workOrderObject, StgWorkOrder stgWorkOrder, InterfaceAgentLogDTO logDTO) throws Exception {
        try {
            StgWoCustomer stgWoCustomer = new StgWoCustomer();
            BeanUtils.copyProperties(stgWorkOrder, stgWoCustomer);
            stgWoCustomer.setCustomerId(workOrderObject.get("Kunnr").asText());
            if(isNullorEmpty(stgWoCustomer.getCustomerId())) {
                return;
            }
            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Work Order Customer Record :Customer Id : " + stgWoCustomer.getCustomerId());

            stgWoCustomerDAO.saveWoCustomer(stgWoCustomer, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentWorkOrderCustomer", logDTO);
            throw ex;
        }
    }

    private Boolean processWorkOrderSubAgents(InterfaceAgentLogDTO logDTO) throws  Exception{
        SAPOptions sapOptions = logDTO.getAgentInfo().getInterfaceOptions().sapOptions;
        if(sapOptions.activateWOBOM != null && sapOptions.activateWOBOM) {
            processSubAgentWorkOrderBOM(logDTO);
        }
        if(sapOptions.activateWorkOrderPickList != null && sapOptions.activateWorkOrderPickList) {
            processSubAgentWorkOrderPickList(logDTO);
        }
        if(sapOptions.activateWORouting != null && sapOptions.activateWORouting) {
            processSubAgentWorkOrderRouting(logDTO);
        }
        return true;
    }

    private StgWorkOrderRouteHeader populateRouteHeaderFromJSON(JsonNode hostRouteHeader, AgentInfoDTO agentInfo) {
        StgWorkOrderRouteHeader stgWorkOrderRouteHeader = new StgWorkOrderRouteHeader();
        stgWorkOrderRouteHeader.generateDefaultValues(agentInfo);
        stgWorkOrderRouteHeader.setWorkOrder(hostRouteHeader.get("Aufnr").asText());
        stgWorkOrderRouteHeader.setTemplateRouteNumberUsed(1L);
        stgWorkOrderRouteHeader.setWorkOrderStatus("REL");
        return stgWorkOrderRouteHeader;
    }

    private StgWorkOrderOperationSteps populateOperationStepsFromJSON(JsonNode hostWoOperations, AgentInfoDTO agentInfo) {
        StgWorkOrderOperationSteps stgWorkOrderOperationSteps = new StgWorkOrderOperationSteps();
        stgWorkOrderOperationSteps.generateDefaultValues(agentInfo);
        stgWorkOrderOperationSteps.setStepOrder(hostWoOperations.get("Vornr").asLong());
        stgWorkOrderOperationSteps.setStepOrderDesc(hostWoOperations.get("Ltxa1").asText());
        stgWorkOrderOperationSteps.setOperationCode(hostWoOperations.get("Ktsch").asText());
        stgWorkOrderOperationSteps.setWorkCenter(hostWoOperations.get("Arbid").asText());
        stgWorkOrderOperationSteps.setOperationDesc(hostWoOperations.get("Opertxt").asText());
        stgWorkOrderOperationSteps.setOperationStatus(hostWoOperations.get("Operstatus").asText());
        stgWorkOrderOperationSteps.setOperationRemarks(stgWorkOrderOperationSteps.getOperationDesc());
        stgWorkOrderOperationSteps.setLaunchExternalType("N");
        stgWorkOrderOperationSteps.setAltOperation("N");
        stgWorkOrderOperationSteps.setOpControlOsp("F");
        stgWorkOrderOperationSteps.setOpControlManufacturing("T");
        stgWorkOrderOperationSteps.setOpControlInspection("T");
        stgWorkOrderOperationSteps.setStepOrderSub(1L);
        return stgWorkOrderOperationSteps;
    }

    private void processSubAgentWorkOrderRouting (InterfaceAgentLogDTO logDTO) throws Exception {
        try {
            AgentInfoDTO agentInfo = logDTO.getAgentInfo();
            SAPOptions sapOptions = logDTO.getAgentInfo().getInterfaceOptions().sapOptions;
            String [] plantCodes = sapOptions.workOrderAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(logDTO.getAgentInfo());
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(logDTO.getAgentInfo().getBusinessUnit(), "WO_ROUTING", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(logDTO.getAgentInfo());
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_ORDER_ROUTING, sapOptions.sapAgentServiceNames, lastRan, logDTO.getAgentInfo());
            originalUrl = originalUrl.replace("%workOrderType%", getMultiOrConditionalParamForAgentsRequestUrl("Auart", sapOptions.workOrderOrderTypes.split(";")));
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkOrders = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Aedat", null);
                    for(JsonNode workOrderObject : hostWorkOrderList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ArrayNode hostWoOperationList = (ArrayNode) workOrderObject.get("NAVWOOperations").get("results");
                        Date hostRecordDate = parseDateFromJSON(workOrderObject.get("Aedat").asText());
                        StgWorkOrderRouteHeader stgWorkOrderRouteHeader = null;
                        for(JsonNode hostWoOperations : hostWoOperationList) {
                            if(stgWorkOrderRouteHeader == null) {
                                stgWorkOrderRouteHeader = populateRouteHeaderFromJSON(hostWoOperations, logDTO.getAgentInfo());
                                stgWorkOrderRouteHeader.setHostLastImportDate(hostLastImportDate);
                                stgWorkOrderRouteHeader.setHostLastModifiedDate(hostRecordDate);
                                stgWorkOrderRouteHeader.setHostOrganization(plantCode);
                                stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWorkOrderRouteHeader, true,
                                        logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                            }
                            StgWorkOrderOperationSteps stgWorkOrderOperationSteps = populateOperationStepsFromJSON(hostWoOperations, logDTO.getAgentInfo());
                            stgWorkOrderOperationSteps.setHostLastImportDate(hostLastImportDate);
                            stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId());

                            agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Work Order Operation Step Record: Operation Code " + stgWorkOrderOperationSteps.getOperationCode()
                                            + "; Plant Code : " + plantCode);

                            if(!validateRoutingRecord(stgWorkOrderOperationSteps.getOperationCode(), stgWorkOrderOperationSteps.getStepOrder(), "", logDTO)) {
                                continue;
                            }
                            stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                            if (hostRecordDate != null) {
                                maxDateForCurrentPlantCode = hostRecordDate;
                            }
                        }
                        currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentWorkOrderROuting", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order Routing", logDTO);
        }
    }

    private StgBomUpper populateWOBomUpperFromJSON(JsonNode hostWoBOM, AgentInfoDTO agentInfo, SnSetup snSetup) {
        StgBomUpper stgBomUpper = new StgBomUpper();
        stgBomUpper.generateDefaultValues(agentInfo);
        stgBomUpper.setUlPartNumber(isNullorEmpty(hostWoBOM.get("Matnr40").asText()) ? snSetup.getSubstPartNumber() : hostWoBOM.get("Matnr40").asText());
        stgBomUpper.setUlPartRev(isNullorEmpty(hostWoBOM.get("Revlv").asText()) ? snSetup.getSubstPartRev() : hostWoBOM.get("Revlv").asText());
        stgBomUpper.setWorkOrder(hostWoBOM.get("Aufnr").asText());
        stgBomUpper.setUlBomMtsn(0L);
        stgBomUpper.setAttachmentGrp(0L);
        return stgBomUpper;
    }

    private StgBomLower populateWOBomLowerFromJSON(JsonNode hostWoBOM, AgentInfoDTO agentInfo, SnSetup snSetup) throws Exception{
        StgBomLower stgBomLower = new StgBomLower();
        stgBomLower.generateDefaultValues(agentInfo);
        setDefaultValuesForBomLowerLevel(stgBomLower, agentInfo);
        stgBomLower.setLlPartNumber(isNullorEmpty(hostWoBOM.get("Matnr40").asText()) ? snSetup.getSubstPartNumber() : hostWoBOM.get("Matnr40").asText());
        stgBomLower.setLlPartRev(isNullorEmpty(hostWoBOM.get("Revlv").asText()) ? snSetup.getSubstPartRev() : hostWoBOM.get("Revlv").asText());
        stgBomLower.setLlMakeBuy(hostWoBOM.get("MakeBuy").asText());
        stgBomLower.setLlOrder(getJsonNodeAsBigDecimal(hostWoBOM.get("Posnr")));
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyyymmdd");
        Date llEffectStartDate = isNullorEmpty(hostWoBOM.get("Datuv").asText()) ? null : dateFormat.parse(hostWoBOM.get("Datuv").asText());
        Date llEffectEndDate = isNullorEmpty(hostWoBOM.get("Datub").asText()) ? null : dateFormat.parse(hostWoBOM.get("Datub").asText());
        stgBomLower.setLlEffectStartDate(llEffectStartDate);
        stgBomLower.setLlEffectEndDate(llEffectEndDate);
        stgBomLower.setLlQuantity(getJsonNodeAsBigDecimal(hostWoBOM.get("Menge")));

        return stgBomLower;
    }

    private  boolean isBomUpperProcessed(StgBomUpper previouslyProcessedBomUpper, StgBomUpper currentlyProcessingBomUpper) {
        if(previouslyProcessedBomUpper == null)  {
            return false;
        }
        return  Objects.equals(currentlyProcessingBomUpper.getUlPartNumber(), previouslyProcessedBomUpper.getUlPartNumber())
                && Objects.equals(currentlyProcessingBomUpper.getUlPartRev(), previouslyProcessedBomUpper.getUlPartRev())
                && Objects.equals(currentlyProcessingBomUpper.getWorkOrder(), previouslyProcessedBomUpper.getWorkOrder())
                && Objects.equals(currentlyProcessingBomUpper.getBomConfigId(), previouslyProcessedBomUpper.getBomConfigId());

    }

    private Boolean processSubAgentWorkOrderBOM(InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = false;
        try {
            AgentInfoDTO agentInfo = logDTO.getAgentInfo();
            SAPOptions sapOptions = logDTO.getAgentInfo().getInterfaceOptions().sapOptions;
            String [] plantCodes = sapOptions.workOrderAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(logDTO.getAgentInfo());
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(logDTO.getAgentInfo().getBusinessUnit(), "WORK_ORDER_BOM", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(logDTO.getAgentInfo());
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_ORDER_BOM, sapOptions.sapAgentServiceNames, lastRan, logDTO.getAgentInfo());
            originalUrl = originalUrl.replace("%workOrderType%", getMultiOrConditionalParamForAgentsRequestUrl("Auart", sapOptions.workOrderOrderTypes.split(";")));
            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkOrders = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Aedat", null);
                    for(JsonNode workOrderObject : hostWorkOrderList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ArrayNode hostWorkOrderBOMList = (ArrayNode) workOrderObject.get("NavBOMWOAssociation").get("results");
                        String bomConfigId = workOrderObject.get("BomConfigId").asText();
                        Date hostRecordDate = parseDateFromJSON(workOrderObject.get("Aedat").asText());
                        StgBomUpper previouslyProcessedBomUpper = null;
                        for(JsonNode hostWoBOM : hostWorkOrderBOMList) {
                            StgBomUpper stgBomUpper = populateWOBomUpperFromJSON(workOrderObject, logDTO.getAgentInfo(), snSetup);
                            stgBomUpper.setHostOrganization(plantCode);
                            stgBomUpper.setHostLastImportDate(hostLastImportDate);
                            stgBomUpper.setHostLastModifiedDate(hostRecordDate);
                            stgBomUpper.setBomConfigId(bomConfigId);
                            if(!isBomUpperProcessed(previouslyProcessedBomUpper, stgBomUpper)) {
                                response = stgBomDAO.saveBomUpper(stgBomUpper, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                                previouslyProcessedBomUpper = stgBomUpper;
                            }
                            StgBomLower stgBomLower = populateWOBomLowerFromJSON(hostWoBOM, logDTO.getAgentInfo(), snSetup);
                            stgBomLower.setBomUpperId(previouslyProcessedBomUpper.getBomUpperId());
                            stgBomDAO.saveBomLower(stgBomLower, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                        }
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentWorkOrderBOM", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order BOM", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentWorkOrderPickList(InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = false;
        try {
            AgentInfoDTO agentInfo = logDTO.getAgentInfo();
            SAPOptions sapOptions = logDTO.getAgentInfo().getInterfaceOptions().sapOptions;
            String [] plantCodes = sapOptions.workOrderAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order PICKLIST");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(logDTO.getAgentInfo());
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(logDTO.getAgentInfo().getBusinessUnit(), "WO_PICK_LIST", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            InterfaceRestService restService = getSAPRestService(logDTO.getAgentInfo());
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_ORDER_PICKLIST, sapOptions.sapAgentServiceNames, lastRan, logDTO.getAgentInfo());
            originalUrl = originalUrl.replace("%workOrderType%", getMultiOrConditionalParamForAgentsRequestUrl("Auart", sapOptions.workOrderOrderTypes.split(";")));
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkOrders = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Aedat", null);
                    for(JsonNode workOrderObject : hostWorkOrderList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ArrayNode hostWorkOrderPickLists = (ArrayNode) workOrderObject.get("NavWOPlistAssociation").get("results");
                        Date hostRecordDate = parseDateFromJSON(workOrderObject.get("Aedat").asText());
                        for(JsonNode hostWoPickList : hostWorkOrderPickLists) {
                            StgWoPickList stgWoPickList = populateWOPickListFromJSON(hostWoPickList, logDTO.getAgentInfo());
                            stgWoPickList.setHostOrganization(plantCode);
                            stgWoPickList.setHostLastImportDate(hostLastImportDate);
                            stgWoPickList.setHostLastModifiedDate(hostRecordDate);
                            stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                        }
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentWorkOrderPickList", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order PickList", logDTO);
        }
        return response;
    }

    private StgRepairOrder populateRepairOrderFromJSON(JsonNode hostRepairOrder, AgentInfoDTO agentInfo) {
        StgRepairOrder stgRepairOrder = new StgRepairOrder();
        stgRepairOrder.generateDefaultValues(agentInfo);
        stgRepairOrder.setRepairNumber(hostRepairOrder.get("Aufnr").asText());
        stgRepairOrder.setPartNumber(hostRepairOrder.get("Matnr").asText());
        stgRepairOrder.setPartRevision(hostRepairOrder.get("Revlv").asText());
        stgRepairOrder.setUnitOfMeasure(hostRepairOrder.get("Gmein").asText());
        stgRepairOrder.setCustomerNumber(hostRepairOrder.get("Kunnr").asText());
        stgRepairOrder.setSerialNumber(hostRepairOrder.get("Sernr").asText());
        stgRepairOrder.setProblemDescription(hostRepairOrder.get("Ktext").asText());
        stgRepairOrder.setDateCreated(parseDateFromJSON(hostRepairOrder.get("Erdat").asText()));
        stgRepairOrder.setQuantity(getJsonNodeAsBigDecimal(hostRepairOrder.get("Gamng")));
        stgRepairOrder.setWorkOrder(hostRepairOrder.get("Refnr").asText().trim());
        stgRepairOrder.setHostLastModifiedDate(new Date(hostRepairOrder.get("hostLastModifiedDate").asLong()));

        /**
         *  stgRepairOrder.setRequestType(hostRepairOrder.get("XYZ").asText().trim());
         *  stgRepairOrder.setServiceRequestNumber(hostRepairOrder.get("ZYX").asText().trim());
         */
        return stgRepairOrder;
    }

    @Override
    Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.repairOrderAllowablePlants)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order agent Error: 'Plant Code' is empty");
                return false;
            }
            if(isNullorEmpty(sapOptions.repairOrderOrderTypes)) {
                agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order agent Error: 'Order Type' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.repairOrderAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Repair Order");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "REPAIR_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.REPAIR_ORDER, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
            originalUrl = originalUrl.replace("%repairOrderType%", getMultiOrConditionalParamForAgentsRequestUrl("Auart", sapOptions.repairOrderOrderTypes .split(";")));

            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostRepairOrders = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostRepairOrderList = sortJSONByDate(hostRepairOrders, "Aedat", "Erdat");
                    for(JsonNode repairOrderObject : hostRepairOrderList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgRepairOrder stgRepairOrder = populateRepairOrderFromJSON(repairOrderObject, agentInfo);
                        stgRepairOrder.setHostLastImportDate(hostLastImportDate);
                        stgRepairOrder.setHostOrganization(plantCode);

                        agentLog.addAgentLogDetails(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Repair Order Record. Repair Number" + stgRepairOrder.getRepairNumber());

                         response = stgRepairOrderDAO.saveRepairOrder(stgRepairOrder, true, logId, agentInfo,logDTO.getLogs());

                        Date hostRecordDate = stgRepairOrder.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentRepairOrder", logDTO);
        } finally {
            completeAgentLogForAgent("Repair Order", logDTO);
        }
        return response;
    }

    private Date getMinimumHostDate(Date currentDate, Date hostRecordDate) {
        return (currentDate == null || hostRecordDate.before(currentDate)) ? hostRecordDate : currentDate;
    }
}
