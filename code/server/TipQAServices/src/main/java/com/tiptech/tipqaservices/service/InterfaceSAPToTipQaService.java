// LINT_TAG FCE6F5574FA56074EF09325CD70A94FD8BCCB152E0004DB9F62B9373B1C5A014
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceSAPToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.StgAltItemDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgInventoryTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
com.tiptech.tipqadatamodel.dao.StgPoDistributionsDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgRoutingDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialNumDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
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
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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


    private SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");
    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceSAPToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.SAP);
        return super.processAgentOnce(request);
    }


    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName) {
        String urlPrefix = "TIP/TIPQADATA_SRV_01/";
        String agentUrl = "";
        switch (agentName) {
            case ITEM_MASTER:
                agentUrl = "etitemmasterSet?$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&$expand=NavItemPartNo&";
                break;
            case PERSONNEL:
                agentUrl = "ethrSet?$filter= Aedtm eq datetime'%lastRanDate%'&";
                break;
            case COMMODITY:
                agentUrl = "etcomcodeSet?";
                break;
            case CUSTOMER:
                agentUrl = "etcustomermasterSet?$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' &";
                break;
            case VENDOR:
                agentUrl = "etvendormasterSet?$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' %purchasingOrganization% &";
                break;
            case PO_LINE:
                agentUrl = "etpoitemmasterSet?$filter= Werks eq '%plantCode%' %purchaseTypeParam% and Eindt eq datetime'%lastRanDate%'&";
                break;
            case PROJECT:
                agentUrl = "etprojectorderSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case ROUTING:
                agentUrl = "etrouteheaderSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&$expand=RouteHeaderToItem&";
                break;
            case WORK_CENTER:
                agentUrl = "etworkcenterSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case BOM:
                agentUrl = "etbomheaderSet?$filter=Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%' %bomCategoryTypes% &$expand=BOMHearderToItem&";
                break;
            case INVENTORY:
                agentUrl = "etbatchinventorySet?$filter= Werks eq '1000'&";
                break;
            case RECEIVER:
                agentUrl = "etreceivermaster1Set?$filter= Werks eq '%plantCode%' and Bldat eq datetime'%lastRanDate%'&";
        	    break;
            case WORK_ORDER:
                agentUrl = "";
	        default:
                break;
        }
        return urlPrefix + agentUrl;
    }

    private String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName, Date lastRanDate) {
        String url = getUrlForSAPAgent(agentName);
        return url.replace("%lastRanDate%", dateFormatter.format(lastRanDate));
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
        itemMaster.setTraceByLotCode("X".equalsIgnoreCase(itemMasterObject.get("Xchpf").asText()) ? "T" : "F");
        itemMaster.setItemMake("T".equals(itemMasterObject.get("Bsekz").asText()) ? "T" : "F");
        itemMaster.setItemBuy("F".equals(itemMasterObject.get("Bsekz").asText()) ? "T" : "F");
        itemMaster.setUnitOfMeasure(itemMasterObject.get("Meins").asText());
        itemMaster.setInspRequired("X".equals(itemMasterObject.get("Qinsmk").asText()) ? "T" : "F");
        itemMaster.setDrawingNumber(itemMasterObject.get("Zeinr").asText());
        itemMaster.setTraceByShelfLife(isNullorEmpty(itemMasterObject.get("Mhdhb").asText()) ? "F" : "T");
        itemMaster.setTimeControlledItem("X".equals(itemMasterObject.get("Tempb").asText()) ? "T": "F");
        itemMaster.setMsdsNumber(itemMasterObject.get("Normt").asText());
        itemMaster.setProductSubgroup(itemMasterObject.get("Wrkst").asText());
        itemMaster.setTransType(getTransType(itemMasterObject.get("Lvorm").asText()));
        itemMaster.setHostLastModifiedDate(new Date(itemMasterObject.get("hostLastModifiedDate").asLong()));
        return itemMaster;
    }

    private StgPersonnel populatePersonnelFromJSON(JsonNode personnelObject, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnel personnel = new StgPersonnel();
        populateDefaultValuesForPersonnel(personnel, agentInfo);
        personnel.setStgPersonnelId(personnelObject.get("x").asLong());
        personnel.setTmAcRecord(personnelObject.get("x").asText());
        personnel.setPersonnelId(personnelObject.get("x").asText());
        personnel.setLoginid(personnelObject.get("x").asText());
        personnel.setLoginidAlias(personnelObject.get("x").asText());
        personnel.setFirstname(personnelObject.get("x").asText());
        personnel.setMiddleInitial(personnelObject.get("x").asText());
        personnel.setLastname(personnelObject.get("x").asText());
        personnel.setPhone(personnelObject.get("x").asText());
        personnel.setPhoneExtension(personnelObject.get("x").asText());
        personnel.setEmail(personnelObject.get("x").asText());
        personnel.setPersonnelType(personnelObject.get("x").asText());
        personnel.setPersonnelClass(personnelObject.get("x").asText());
        personnel.setDateHired(new Date(personnelObject.get("x").asLong()));
        personnel.setDateAssigned(new Date(personnelObject.get("x").asLong()));
        personnel.setInspStampId(personnelObject.get("x").asText());
        personnel.setWorkCenter(personnelObject.get("x").asText());
        personnel.setValidDl(personnelObject.get("x").asText());
        personnel.setDevPlanCreated(personnelObject.get("x").asText());
        personnel.setDfltBusinessUnit(personnelObject.get("x").asText());
        personnel.setShowStatus(personnelObject.get("x").asText());
        personnel.setReceiveAmEmail(personnelObject.get("x").asText());
        personnel.setReceiveCaEmail(personnelObject.get("x").asText());
        personnel.setReceiveChEmail(personnelObject.get("x").asText());
        personnel.setReceiveDmEmail(personnelObject.get("x").asText());
        personnel.setReceiveNcEmail(personnelObject.get("x").asText());
        personnel.setReceiveTmEmail(personnelObject.get("x").asText());
        personnel.setReceiveSprEmail(personnelObject.get("x").asText());
        personnel.setReceiveRiEmail(personnelObject.get("x").asText());
        personnel.setReceiveGtEmail(personnelObject.get("x").asText());
        personnel.setPartBuyer(personnelObject.get("x").asText());
        personnel.setPartPlanner(personnelObject.get("x").asText());
        personnel.setDateAssessed(new Date(personnelObject.get("x").asLong()));
        personnel.setNextAssessmentDate(new Date(personnelObject.get("x").asLong()));
        return personnel;
    }

    private void populateDefaultValuesForPersonnel(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo) throws Exception {
        stgPersonnel.setTmAcRecord("T");
        stgPersonnel.setrStatus("A");
        stgPersonnel.setTransType("A");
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
        stgPersonnel.setHostMrpType("SAP");
        stgPersonnel.generateDefaultValues(agentInfo);
        stgPersonnel.setHostLastImportDate(dateUtils.getDateTime());
    }

    private void populateDefaultValuesForItemMaster(StgItemMaster stgItemMaster, AgentInfoDTO agentInfo) throws Exception {
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        stgItemMaster.setTraceBySerialNumber("F");
        stgItemMaster.setTraceByLotCode("F");
        stgItemMaster.setTraceByLotCode("F");
        stgItemMaster.setTraceByDateCode("F");
        stgItemMaster.setTraceByReceiverNumber("F");
        stgItemMaster.setItemMake("F");
        stgItemMaster.setItemBuy("F");
        stgItemMaster.setInspRequired("F");
        stgItemMaster.setRiPlanningRequired("F");
        stgItemMaster.setTraceByShelfLife("F");
        stgItemMaster.setTransType("A");
        stgItemMaster.setrStatus("A");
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

    private InterfaceRestService getSAPRestService(AgentInfoDTO agentInfo) {
        if(!restServiceMap.containsKey(agentInfo.getBusinessUnit())) {
            InterfaceRestService restService = new InterfaceRestService();
            restServiceMap.put(agentInfo.getBusinessUnit(), restService);
        }
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        InterfaceRestService restService = restServiceMap.get(agentInfo.getBusinessUnit());
        restService.addBasicAuthentication(interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword()); // schemaName = username
        restService.setHttpServer(interfaceProfile.getDbConnUrl()); //SAP connection URL is set as DbConnUrl in database
       return restService;
    }


    private ArrayNode getHostRecords(InterfaceRestService restService, String url, AgentInfoDTO agentInfo,
                                     Long logId, List<AgentLogDTO> logs) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if(responseStatus != HttpStatus.OK) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not get host records : " + responseStatus.getReasonPhrase(), logs);
            return new ArrayNode(JsonNodeFactory.instance);
        }
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode response = objectMapper.readTree(restResponse.getBody()).get("d");
        return (ArrayNode) response.get("results");
    }

    @Override
    Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.itemMasterAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Item Master agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.itemMasterAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ITEM_MASTER, lastRan);
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostItemMasters = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostItemMasterList = sortJSONByDate(hostItemMasters, "Laeda", "Ersda");
                    for (JsonNode itemMasterObject : hostItemMasterList) {
                        StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, agentInfo);
                        stgItemMaster.setHostOrganization(plantCode);
                        stgItemMaster.setHostLastImportDate(hostLastImportDate);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + stgItemMaster.getPartNumber() + "; Plant Code : " + plantCode, logs);

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);

                        JsonNode alternateItem = itemMasterObject.get("NavItemPartNo");
                        if(alternateItem != null) {
                            ArrayNode alternateItemList = (ArrayNode) alternateItem.get("results");
                            response = processSubAgentAltItem(alternateItemList, stgItemMaster, agentInfo, logId, logs);
                        }

                        Date hostRecordDate = stgItemMaster.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentItemMaster", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Item Master", agentInfo, logId, logs);
        }
        return response;
    }

    // Alt Item sub agent WIP
    private Boolean processSubAgentAltItem(ArrayNode altItemList, StgItemMaster itemMaster,
                                           AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            for(JsonNode altItemObject : altItemList) {
                StgAltItem stgAltItem = populateAltItemFromJSON(altItemObject, agentInfo);
                stgAltItem.setHostLastImportDate(itemMaster.getHostLastImportDate());
                stgAltItem.setHostOrganization(itemMaster.getHostOrganization());
                long maxAltPartSeqNo = stgAltItemDAO.geMaxAltPartSeqNo(stgAltItem.getPartNumber(), stgAltItem.getBusinessUnit());
                stgAltItem.setAltPartSeqNo(maxAltPartSeqNo + 1L);

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Alternate Item: Part Number: " + stgAltItem.getPartNumber() + "; Sequence: " + stgAltItem.getAltPartSeqNo() +
                                "; Mfg. PN: " + stgAltItem.getMfgPartNumber() + "; Mfg PN Rev: " + stgAltItem.getMfgPartRev(), logs);
                response = stgAltItemDAO.saveAltItem(stgAltItem, true, logId, agentInfo, logs);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentAltItem", agentInfo, logId, logs);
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

    @Override
    Boolean processAgentPersonnel(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.plantCodes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Personnel agent Error: 'Personnel' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.plantCodes.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Personnel");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PERSONNEL, lastRan);
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    // Need to add functionality for plantcode.
                    //String url = originalUrl.replace("%plantCode%", plantCode);
                    String url = originalUrl;
                    ArrayNode hostPersonnel = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostPersonnelList = sortJSONByDate(hostPersonnel, "Aedtm", "Aedtm");
                    for (JsonNode personnelObject : hostPersonnelList) {
                        StgPersonnel stgPersonnel = populatePersonnelFromJSON(personnelObject, agentInfo);
                     //   stgPersonnel.setHostOrganization(plantCode);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Personnel record: " + stgPersonnel.getPersonnelId() + "; Plant Code : " + plantCode, logs);

                        response = stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logId, agentInfo, logs);
                        Date hostRecordDate = stgPersonnel.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentPersonnel", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Personnel", agentInfo, logId, logs);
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
        stgCommCode.setHostLastImportDate(dateUtils.getCurrentDBDate());
        return stgCommCode;
    }


    @Override
    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.COMMODITY);
            InterfaceRestService restService = getSAPRestService(agentInfo);
            ArrayNode hostCommodity = getHostRecords(restService, url, agentInfo, logId, logs);
            for(JsonNode commodityObject : hostCommodity) {
                StgCommCode stgCommCode = populateCommodityFromJSON(commodityObject, agentInfo);

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Commodity record: " + stgCommCode.getCommRefNum(), logs);

                response = stgCommCodeDAO.saveCommodityCode(stgCommCode, true, logId, agentInfo, logs);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentCommodity", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Commodity", agentInfo, logId, logs);
        }
        return response;
    }

    @Override
    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.customerAllowableCompanyCodes)){
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Customer agent Error: 'Agent Company Code' is null");
                return false;
            }
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
            String[] companyCodeList = sapOptions.customerAllowableCompanyCodes.split(";");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.CUSTOMER, lastRan);
            InterfaceRestService restService = getSAPRestService(agentInfo);
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            try {
                for(String companyCode : companyCodeList) {
                    String url = originalUrl.replace("%companyCode%", companyCode);
                    ArrayNode hostCustomer = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostCustomerList = sortJSONByDate(hostCustomer, "Updat", null);
                    Date maxDateForCurrentCompanyCode = lastRan;
                    for (JsonNode customer : hostCustomerList) {
                        StgCustomer stgCustomer = populateCustomerFromJSON(customer, agentInfo);
                        stgCustomer.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + stgCustomer.getCustomerNumber(), logs);
                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);

                        JsonNode customerSite = customer.get("Customeraddr");
                        response = processSubAgentCustomerSites(customerSite, agentInfo, logId, logs);

                        JsonNode customerSiteContacts = customer.get("Customercnct");
                        response = processSubAgentCustomerSiteContacts(customerSiteContacts, agentInfo, logId, logs, customerSite.get("Adrnr").asText());

                        Date hostRecordDate = stgCustomer.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentCompanyCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentCompanyCode.before(currentDate)) {
                        currentDate = maxDateForCurrentCompanyCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentCustomer", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Customer", agentInfo, logId, logs);
        }
        return response;
    }

    private Boolean processSubAgentCustomerSites(JsonNode customerSitesObject, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            StgCustomerSites stgCustomerSites = populateCustomerSitesFromJSON( customerSitesObject, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Customer Sites record: " + stgCustomerSites.getCustomerNumber(), logs);
            response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentCustomerSites", agentInfo, logId, logs);
            throw ex;
        }
        return response;
    }

    private Boolean processSubAgentCustomerSiteContacts(JsonNode customerSiteContactsObject, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String hostAddress) throws Exception {
        Boolean response = true;
        try {
            StgCustomerSiteContacts stgCustomerSitesContacts = populateCustomerSiteContactsFromJSON( customerSiteContactsObject, agentInfo, hostAddress);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Customer Sites record: " + stgCustomerSitesContacts.getCustomerNumber(), logs);
            response = stgCustomerDAO.saveCustomerSiteContacts(stgCustomerSitesContacts, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentCustomerSiteContacts", agentInfo, logId, logs);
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
        stgCustomer.setHostLastModifiedDate(parseDateFromJSON(customerObject.get("Updat").asText()));
        stgCustomer.setHostLastImportDate(dateUtils.getCurrentDBDate());

        return stgCustomer;
    }

    String getTransType(String currentTransType) {
        return "X".equalsIgnoreCase(currentTransType) ? "D" : "A";
    }

    private StgCustomerSites populateCustomerSitesFromJSON(JsonNode customerSiteObject, AgentInfoDTO agentInfo) {
        StgCustomerSites stgCustomerSites = new StgCustomerSites();
        stgCustomerSites.generateDefaultValues(agentInfo);
        stgCustomerSites.setCustomerNumber(customerSiteObject.get("Kunnr").asText());
        stgCustomerSites.setHostAddressId(customerSiteObject.get("Adrnr").asText());
        stgCustomerSites.setAddress1(customerSiteObject.get("Address1").asText());
        stgCustomerSites.setAddress2(customerSiteObject.get("Address2").asText());
        stgCustomerSites.setAddress3(customerSiteObject.get("Address3").asText());
        stgCustomerSites.setAddress4(customerSiteObject.get("Address4").asText());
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
        stgCustomerSites.setAddress5(customerSiteObject.get("Address5").asText());
        stgCustomerSites.setAddress6(customerSiteObject.get("Address6").asText());
        stgCustomerSites.setCustomerName2(customerSiteObject.get("Name2").asText());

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
        stgVendor.setPoYrToDateAmt(convertLongToBigDecimal(vendorObject.get("Um01s").asLong()));
        stgVendor.setPymntYrToDateAmt(convertLongToBigDecimal(vendorObject.get("Um01h").asLong()));
        stgVendor.setPrevsYrPoTotalAmt(convertLongToBigDecimal(vendorObject.get("Um01s1").asLong()));
        stgVendor.setSubtierType("P"); //default value
        stgVendor.setVType(vendorObject.get("Ktokk").asText());
        stgVendor.setTransType(getTransType(vendorObject.get("Loevm").asText()));
        stgVendor.setHostLastModifiedDate(new Date(vendorObject.get("hostLastModifiedDate").asLong()));
        stgVendor.setHostLastImportDate(dateUtils.getCurrentDBDate());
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
    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.vendorAllowableCompanyCodes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Company Code' is Empty");
                return false;
            }
            if(isNullorEmpty(sapOptions.vendorPurchasingOrganization)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Purchasing Organizations' is Empty");
                return false;
            }
            String [] companyCodeList = sapOptions.vendorAllowableCompanyCodes.split(";");
            String [] purchasingOrgaziations = sapOptions.vendorPurchasingOrganization.split(";");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR, lastRan);
            originalUrl = originalUrl.replace("%purchasingOrganization%", getMultiOrConditionalParamForAgentsRequestUrl("Ekorg", purchasingOrgaziations));
            try {
                Date maxDateForCurrentVendorOrg = null;
                for(String companyCode : companyCodeList) {
                    maxDateForCurrentVendorOrg = lastRan;
                    String url = originalUrl.replace("%companyCode%", companyCode);
                    ArrayNode hostVendors = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostVendorList = sortJSONByDate(hostVendors, "Updat", "Erdat");
                    for (JsonNode vendor : hostVendorList) {
                        StgVendor stgVendor = populateVendorFromJSON(vendor, agentInfo);
                        stgVendor.setHostOrganization(companyCode);
                        stgVendor.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + stgVendor.getVNumber(), logs);
                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);

                        JsonNode vendorSite = vendor.get("Etvaddress");
                        response = processSubAgentVendorSites(vendorSite, agentInfo, logId, logs);
                        hostRecordDate = stgVendor.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentVendorOrg = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentVendorOrg.before(currentDate)) {
                        currentDate = maxDateForCurrentVendorOrg;
                    }
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentVendor", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Vendor", agentInfo, logId, logs);
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(JsonNode vendorSitesObject, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            StgVendorSites stgVendorSites = populateVendorSitesFromJSON(vendorSitesObject, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Vendor Sites record: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode(), logs);
            response = stgVendorDAO.saveVendorSites(stgVendorSites, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentVendorSites", agentInfo, logId, logs);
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
        stgPoLineItem.setReleaseNum(1L);
        stgPoLineItem.setPoLine(poLineObject.get("Ebelp").asLong());
        stgPoLineItem.setShipmentNum(1L);
        stgPoLineItem.setShipmentQty(poLineObject.get("Menge").asLong());
        stgPoLineItem.setScheduleDate(parseDateFromJSON(poLineObject.get("Eindt").asText()));
        stgPoLineItem.setDateMrpNeeded(parseDateFromJSON(poLineObject.get("Slfdt").asText()));
        stgPoLineItem.setDateOrgPromised(parseDateFromJSON(poLineObject.get("Eindt").asText()));
        stgPoLineItem.setPartNumber(poLineObject.get("Ematn").asText());
        stgPoLineItem.setPartRevision(poLineObject.get("Revlv").asText());
        stgPoLineItem.setSupplier(poLineObject.get("Emlif").asText());
        stgPoLineItem.setInspRequired("X".equalsIgnoreCase(poLineObject.get("Insmk").asText()) ? "T" : "F");
        stgPoLineItem.setPurchaseType(poLineObject.get("Bsart").asText());
        stgPoLineItem.setContractHeader(poLineObject.get("Konnr").asText());
        stgPoLineItem.setContractLineItem(poLineObject.get("Ktpnr").asLong());
        stgPoLineItem.setPoLineStatus("O");
        stgPoLineItem.setHostOrganization(poLineObject.get("Werks").asText());
        stgPoLineItem.setPurchaseHeaderText(poLineObject.get("Hdrtxt").asText());
        stgPoLineItem.setPurchaseText(poLineObject.get("Itmtxt").asText());
        stgPoLineItem.setTransType(getTransType(poLineObject.get("Loekz").asText()));
        stgPoLineItem.setHostLastImportDate(dateUtils.getCurrentDBDate());
        stgPoLineItem.setHostLastModifiedDate(parseDateFromJSON(poLineObject.get("Aedat").asText()));
        stgPoLineItem.setProcessDate(parseDateFromJSON(poLineObject.get("Bedat").asText()));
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
    Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.poLineAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "PO Line agent Error: 'Plant Code' is empty");
                return false;
            }

            if(isNullorEmpty(sapOptions.purchaseType)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "PO Line agent Error: 'Purchase Type' is empty");
                return false;
            }

            String [] plantCodes = sapOptions.poLineAllowablePlants.split(";");
            String [] purchaseType = sapOptions.purchaseType.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PO_LINE, lastRan);
            originalUrl = originalUrl.replace("%purchaseTypeParam%", getMultiOrConditionalParamForAgentsRequestUrl("Bsart", purchaseType));
            try{
                for(String plantCode: plantCodes) {
                    Date maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostPoLineItems = getHostRecords(restService, url, agentInfo, logId, logs);
                    for(JsonNode hostPoLineObject : hostPoLineItems) {
                        StgPoLineItem stgPoLineItem = populatePoLineItemFormJSON(hostPoLineObject, agentInfo);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "POLine record: " + stgPoLineItem.getPoNumber(), logs);
                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logs);
                        Date hostRecordDate = stgPoLineItem.getHostLastImportDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentPoLine", agentInfo, logId, logs);

        } finally {
            completeAgentLogForAgent("PoLine", agentInfo, logId, logs);
        }
        return response;
    }

    private StgReceiver populateReceiverFromJSON(JsonNode receiverObject, AgentInfoDTO agentInfo) {
        StgReceiver stgReceiver = new StgReceiver();
        stgReceiver.generateDefaultValues(agentInfo);
        stgReceiver.setReceiverNum(receiverObject.get("Xblnr").asText());
        stgReceiver.setPartNumber(receiverObject.get("Matnr").asText());
        stgReceiver.setPartRevision(receiverObject.get("Revlv").asText());
        stgReceiver.setSupplier(receiverObject.get("Elifn").asText());
        stgReceiver.setPoNumber(receiverObject.get("Bstnr").asText());
        stgReceiver.setLineNumber(receiverObject.get("Ebelp").asLong());
        stgReceiver.setCommRefNum(receiverObject.get("CommRefNum").asText());
        stgReceiver.setInspRequired(receiverObject.get("Qmatv").asText());
        stgReceiver.setLotQty(convertLongToBigDecimal(receiverObject.get("Menge").asLong()));
        stgReceiver.setDateRec(parseDateFromJSON(receiverObject.get("Eindt").asText()));
        stgReceiver.setPurchPrice(convertLongToBigDecimal(receiverObject.get("Netpr").asLong()));
        stgReceiver.setLocation(receiverObject.get("Lgort").asText());
        stgReceiver.setUnitOfMeasure(receiverObject.get("Meins").asText());
        stgReceiver.setTransactionType(EnumTypes.RECEIVER_TRANSACTION_TYPE.RECEIVE.getValue());
        stgReceiver.setShipmentNum(1L);
        stgReceiver.setAttachmentOnlyUpdate("F");
        return stgReceiver;
    }



    @Override
    Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.receiverAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Receiver agent Error: 'Plant Code' is empty");
                return false;
            }
            String [] plantCodes = sapOptions.receiverAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RECEIVER, lastRan);
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode: plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostReceivers = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostReceiverList = sortJSONByDate(hostReceivers, null, null); //@TODO
                    for(JsonNode hostReceiver : hostReceiverList) {
                        StgReceiver stgReceiver = populateReceiverFromJSON(hostReceiver, agentInfo);
                        stgReceiver.setHostOrganization(plantCode);
                        stgReceiver.setHostLastImportDate(hostLastImportDate);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver record: " + stgReceiver.getReceiverNum(), logs);
                        response = receiverDAO.saveReceiver(stgReceiver, true, logId, agentInfo, logs);

                        response = processReceiverSubAgents(hostReceiver, stgReceiver, agentInfo, logId, logs);

                        Date hostRecordDate = stgReceiver.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentReceiver", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Receiver", agentInfo, logId, logs);
        }
        return response;
    }

    private Boolean processReceiverSubAgents(JsonNode hostReceiver, StgReceiver stgReceiver, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        JsonNode serialNumbers = hostReceiver.get("Rcvrtrbl");
        processSubAgentSerialNumbers(serialNumbers, stgReceiver, agentInfo, logId, logs);

        JsonNode receiverDates = hostReceiver.get("Rcvrdlvry");
        processSubAgentReceiverDates(receiverDates, stgReceiver, agentInfo, logId, logs);

        JsonNode poDistribution = hostReceiver.get("Rcvrdist");
        processSubAgentPoDistribution(poDistribution, stgReceiver, agentInfo, logId, logs);
        return  true;
    }

    private StgPoDistributions populatePoDistributionFromJSON(JsonNode poDistributionObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgPoDistributions stgPoDistributions = new StgPoDistributions();
        stgPoDistributions.generateDefaultValues(agentInfo);
        stgPoDistributions.setReceiverNum(stgReceiver.getReceiverNum());
        stgPoDistributions.setPoNumber(poDistributionObject.get("Ebeln").asText());
        stgPoDistributions.setPoLine(poDistributionObject.get("Ebelp").asLong());
        stgPoDistributions.setTransType(getTransType(poDistributionObject.get("Loekz").asText()));
        stgPoDistributions.setQuantityOrdered(convertLongToBigDecimal(poDistributionObject.get("Menge").asLong()));
        stgPoDistributions.setProject(poDistributionObject.get("Prctr").asText());
        if(isNullorEmpty(stgPoDistributions.getProject())) {
            stgPoDistributions.setProject(poDistributionObject.get("PsPspPnr").asText());
        }
        if(isNullorEmpty(stgPoDistributions.getProject())) {
            stgPoDistributions.setProject(poDistributionObject.get("Nplnr").asText());
        }
        stgPoDistributions.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        return  stgPoDistributions;
    }

    private Boolean processSubAgentPoDistribution(JsonNode hostPoDistribution, StgReceiver stgReceiver, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception{
        Boolean response = true;
        try {
            StgPoDistributions stgPoDistributions = populatePoDistributionFromJSON(hostPoDistribution, stgReceiver, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Project fields coming from SAP:  " +
                            " Prctr : " + hostPoDistribution.get("Prctr").asText() +
                            " PsPspPnr : "+ hostPoDistribution.get("PsPspPnr").asText() +
                            " Nplnr : "+ hostPoDistribution.get("Nplnr").asText() +
                            " Project Used for TIPQA :" + stgPoDistributions.getProject() , logs);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Receiver Po Distribution record,  Receiver Number: " + stgPoDistributions.getReceiverNum() + " Po  Number: " + stgPoDistributions.getPoNumber(), logs);

            response = stgPoDistributionsDAO.savePoDistributions(stgPoDistributions, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentPoDistribution", agentInfo, logId, logs);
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
        stgReceiverDates.setLotQty(convertLongToBigDecimal(receiverDateObject.get("Menge").asLong()));
        stgReceiverDates.setShipmentNum(1L);
        stgReceiverDates.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        return stgReceiverDates;
    }

    private Boolean processSubAgentReceiverDates(JsonNode receiverDate, StgReceiver stgReceiver, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            StgReceiverDates stgReceiverDates = populateReceiverDatesFromJSON(receiverDate, stgReceiver, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "receiver Dates record,  Receiver Number: " + stgReceiverDates.getReceiverNum() + " Shipmnet  Number: " + stgReceiverDates.getShipmentNum(), logs);
            response = receiverDAO.saveReceiverDates(stgReceiverDates, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "InterfaceSAPToTipQaService.processSubAgentReceiverDates Exception: " + stackTrace, logs);
          //  throw ex;
        }
        return response;
    }

    private StgSerialNum populateReceiverSerialNumberFromJSON(JsonNode serialNumberObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgSerialNum stgSerialNum = new StgSerialNum();
        stgSerialNum.generateDefaultValues(agentInfo);
        stgSerialNum.setReceiverNum(stgReceiver.getReceiverNum());
        stgSerialNum.setSerialNumber(serialNumberObject.get("Gernr").asText());
        stgSerialNum.setQuantity(convertLongToBigDecimal(serialNumberObject.get("Anzsn").asLong()));
        stgSerialNum.setLotCode(serialNumberObject.get("Charg").asText());
        stgSerialNum.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        return stgSerialNum;

    }

    private Boolean processSubAgentSerialNumbers(JsonNode serialNumbers, StgReceiver stgReceiver, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            StgSerialNum stgSerialNum = populateReceiverSerialNumberFromJSON(serialNumbers, stgReceiver, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Serial Number record,  Receiver Number: " + stgSerialNum.getReceiverNum() + " Serial Number: " + stgSerialNum.getSerialNumber(), logs);
            response = stgSerialNumDAO.saveSerialNum(stgSerialNum, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "InterfaceSAPToTipQaService.processSubAgentSerialNumbers Exception: " + stackTrace, logs);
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
        stgProject.setHostLastImportDate(dateUtils.getCurrentDBDate());
        stgProject.setHostProjectId(projectObject.get("Pspnr").asLong());
        String msgfn = projectObject.get("Msgfn").asText();
        stgProject.setTransType(convertMsgfnToTransType(msgfn));
        return stgProject;
    }

    public String convertMsgfnToTransType(String msgfn) {
        String transType = null;
        if (msgfn.equals(EnumTypes.SAP_MSGFN.ORIGINAL.getValue())) {
            transType = "A";
        } else if (msgfn.equals(EnumTypes.SAP_MSGFN.CHANGE.getValue()) || msgfn.equals(EnumTypes.SAP_MSGFN.REPLACE.getValue())) {
            transType = "U";
        } else if (msgfn.equals(EnumTypes.SAP_MSGFN.DELETE.getValue())) {
            transType = "D";
        }
        return transType;
    }

    @Override
    Boolean processAgentProject(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.projectAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Project agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.projectAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.PROJECT, lastRan);
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostProjects = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostProjectList = sortJSONByDate(hostProjects, "Aedat", "Erdat");
                    for (JsonNode projectObject : hostProjectList) {
                        StgProject stgProject = populateProjectFromJSON(projectObject, agentInfo);
                        stgProject.setHostOrganization(plantCode);
                        stgProject.setHostLastImportDate(hostLastImportDate);

                        if (isNullorEmpty(stgProject.getTransType())) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                    "Invalid Transaction Type: Project record: " + stgProject.getProject() + "; Plant Code : "
                                            + plantCode + "; Transaction Type: " + stgProject.getTransType(), logs);
                            continue;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + stgProject.getProject() + "; Plant Code : " + plantCode, logs);

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        Date hostRecordDate = stgProject.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentProject", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Project", agentInfo, logId, logs);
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
    Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.workCenterAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Center agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.workCenterAllowablePlants.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Center");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_CENTER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.WORK_CENTER, lastRan);
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkCenters = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostWorkCenterList = sortJSONByDate(hostWorkCenters, "Aedat", null);
                    for (JsonNode workCenterObject : hostWorkCenterList) {
                        StgWorkCenter stgWorkCenter = populateWorkCenterFromJSON(workCenterObject, agentInfo);
                        stgWorkCenter.setHostLastImportDate(hostLastImportDate);
                        stgWorkCenter.setHostOrganization(plantCode);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Center record: " + stgWorkCenter.getWorkCenter() + "; Plant Code : " + plantCode, logs);

                        Date hostRecordDate = stgWorkCenter.getHostLastModifiedDate();
                        response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, logs);
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentWorkCenter", agentInfo, logId,logs);
        } finally {
            completeAgentLogForAgent("Work Center", agentInfo, logId, logs);
        }
        return response;
    }

    private StgRouting populateRoutingFromJSON(JsonNode routingObject, AgentInfoDTO agentInfo) {
        StgRouting stgRouting = new StgRouting();
        stgRouting.generateDefaultValues(agentInfo);
        populateDefaultValuesForRouting(stgRouting);
        stgRouting.setRouteCode(routingObject.get("Plnnr").asText());
        stgRouting.setOperationCode(routingObject.get("Vornr").asText());
        stgRouting.setOperationDesc(routingObject.get("Ltxa1").asText());
        stgRouting.setWorkCenter(routingObject.get("Arblp").asText());
        Date createdDate = parseDateFromJSON(routingObject.get("Andat").asText());
        Date lastModifiedDate = parseDateFromJSON(routingObject.get("Aedat").asText());
        stgRouting.setHostLastModifiedDate(getMaxDate(createdDate, lastModifiedDate));
        stgRouting.setHostLastImportDate(dateUtils.getCurrentDBDate());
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
    }

    @Override
    Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.plantCodes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Routing agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.plantCodes.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ROUTING);
            originalUrl = originalUrl.replace("%lastRanDate%", dateFormatter.format(lastRan));
            for(String plantCode : plantCodes) {
                currentDate = lastRan;
                String url = originalUrl.replace("%plantCode%", plantCode);
                try {
                    ArrayNode hostRoutings = getHostRecords(restService, url, agentInfo, logId, logs);
                    //todo sort if necessary
                    for (JsonNode routing : hostRoutings) {
                        StgRouting stgRouting = populateRoutingFromJSON(routing, agentInfo);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + stgRouting.getRouteCode() + "; Plant Code : " + plantCode, logs);
                        stgRouting.setHostOrganization(plantCode);
                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logs);
                        Date hostRecordDate = stgRouting.getHostLastImportDate();
                        if(hostRecordDate != null) {
                            currentDate = hostRecordDate; // we will not check after condition because record is already sorted
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaService.processAgentRouting Exception: " + ex.getMessage(), logs, stackTrace);
            logger.error("InterfaceSAPToTipQaService.processAgentRouting Exception ", ex);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Routing");
        }
        return response;
    }

    //add new agents before this line

    private BigDecimal convertLongToBigDecimal(Long value) {
        return isNull(value) ? null : BigDecimal.valueOf(value);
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
    Boolean processAgentBom(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.bomAllowablePlants)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Bom agent Error: 'Plant Code' is empty");
                return false;
            }

            if(isNullorEmpty(sapOptions.bomCategoryTypes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Bom agent Error: 'Bom Category Types' is empty");
                return false;
            }

            String [] plantCodes = sapOptions.bomAllowablePlants.split(";");
            String [] bomCategoryTypes = sapOptions.bomCategoryTypes.split(";");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.BOM, lastRan);
            originalUrl = originalUrl.replace("%bomCategoryTypes%", getMultiOrConditionalParamForAgentsRequestUrl("Stlan", bomCategoryTypes));
            InterfaceRestService restService = getSAPRestService(agentInfo);
            try {
                for(String plantCode : plantCodes) {
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    Date maxDateForCurrentPlantCode = lastRan;
                    ArrayNode hostBomUpperList = getHostRecords(restService, url, agentInfo, logId, logs);
                    Date hostLastImportDate = dateUtils.getDateTime();
                    for (JsonNode bomUpper : hostBomUpperList) {

                        StgBomUpper stgBomUpper = populateBomUpperFromJSON(bomUpper, agentInfo, hostLastImportDate);
                        stgBomUpper.setHostOrganization(plantCode);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Bom record: " + stgBomUpper.getBomUpperId(), logs);
                        response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);

                        JsonNode bomLowerNode = bomUpper.get("BOMHearderToItem");
                        saveStgBomLower(bomLowerNode, agentInfo, logId, logs, stgBomUpper.getBomUpperId());
                        Date hostRecordDate = stgBomUpper.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }

                }
            } finally {
                 interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentBom", agentInfo, logId, logs);

        } finally {
            completeAgentLogForAgent("Bom", agentInfo, logId, logs);
        }
        return response;
    }

    private void saveStgBomLower(JsonNode bomLowerNode, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, Long upperBomId) throws Exception {
        ArrayNode bomLowerList = (ArrayNode) bomLowerNode.get("results");
        for (JsonNode bomLower : bomLowerList) {
            StgBomLower stgBomLower = populateBomLowerFromJSON(bomLower, agentInfo, upperBomId);
            stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
        }
    }

    public StgBomLower populateBomLowerFromJSON(JsonNode lowerBomObject, AgentInfoDTO agentInfo, Long upperBomId) {
        StgBomLower stgBomLower = new StgBomLower();
        BigDecimal componentConfigId = convertLongToBigDecimal(lowerBomObject.get("Stlkn").asLong());

        if (componentConfigId != null) {
            String llComponentBomConfigId = componentConfigId.toString();
            stgBomLower.setLlComponentBomConfigId(llComponentBomConfigId);
        }

        stgBomLower.setBomUpperId(upperBomId);
        stgBomLower.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomLower.setLlOrder(new BigDecimal(lowerBomObject.get("Stlkn").asLong()));
        stgBomLower.setLlPartNumber(lowerBomObject.get("Idnrk").asText());
        stgBomLower.setLlQuantity(lowerBomObject.get("Menge").decimalValue());
        stgBomLower.setLlQtyType("A");
        stgBomLower.setLlEffectStartDate(new Date(lowerBomObject.get("Datuv").asLong()));
        stgBomLower.setLlEffectEndDate(parseDateFromJSON(lowerBomObject.get("Datub").asText()));
        stgBomLower.setLlComponentReleaseDate(stgBomLower.getLlEffectStartDate());
        setDefaultValuesForBomLowerLevel(stgBomLower, agentInfo);
        stgBomLower.setPhantomNextAssembly(lowerBomObject.get("Dumps").asText());
        stgBomLower.setEcpNumber(lowerBomObject.get("Aennr").asText());

        String llComments = lowerBomComment(lowerBomObject);
        if (llComments != null) {
            ZNextId zNextIdForMemoText = memosDAO.getNext("SN_MEMO_TEXT", agentInfo.getBusinessUnit(), "MTSN");
            long mtsn = zNextIdForMemoText.getNextId();
            mtsn = memosDAO.updateMemo("SN", llComments, agentInfo.getBusinessUnit() , mtsn);
            stgBomLower.setLlCustMtsn(mtsn);
        }
        return stgBomLower;
    }

    String lowerBomComment(JsonNode lowerBomObject) {
        String llComments = lowerBomObject.get("Potx1").asText();
        String llCommentSecondPart = lowerBomObject.get("Potx2").asText();
        if(!isNullorEmpty(llCommentSecondPart)) {
            llComments = llComments + "-" + llCommentSecondPart;
        }
        return  llComments;
    }

    private void setDefaultValuesForBomLowerLevel(StgBomLower stgBomLower, AgentInfoDTO agentInfo) {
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
        stgBomLower.setSoftwareType("F");
        stgBomLower.setAttachmentGrp(0);
        stgBomLower.generateDefaultValues(agentInfo);
    }

    private StgBomUpper populateBomUpperFromJSON(JsonNode lowerBomObject, AgentInfoDTO agentInfo, Date hostLastImportDate) throws Exception {
        StgBomUpper stgBomUpper = new StgBomUpper();
        stgBomUpper.generateDefaultValues(agentInfo);
        stgBomUpper.setHostLastImportDate(hostLastImportDate);
        stgBomUpper.setUlPartNumber(lowerBomObject.get("Matnr").asText());
        stgBomUpper.setUlPartRev(lowerBomObject.get("Revlv").asText());
        stgBomUpper.setTransType(getTransType(lowerBomObject.get("Lkenz").asText()));
        stgBomUpper.setWorkOrder("N/A");
        stgBomUpper.setUlBomMtsn(0L);
        stgBomUpper.setAttachmentGrp(0L);
        stgBomUpper.setAlternate(lowerBomObject.get("Stlal").asText());
        Date hostLastCreatedDate = parseDateFromJSON(lowerBomObject.get("Andat").asText());
        Date hostLastUpdateDate = parseDateFromJSON(lowerBomObject.get("Aedat").asText());
        stgBomUpper.setHostLastModifiedDate(getMaxDate(hostLastCreatedDate,hostLastUpdateDate));
        stgBomUpper.setBomConfigId(lowerBomObject.get("Stlnr").asLong());
        return stgBomUpper;
    }

    @Override
    Boolean processAgentInventory(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.plantCodes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Inventory agent Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.plantCodes.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Inventory");
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.INVENTORY);
            for (String plantCode : plantCodes) {
                String url = originalUrl.replace("%plantCode%", plantCode);
                ArrayNode hostInventoryTrans = getHostRecords(restService, url, agentInfo, logId, logs);
                for (JsonNode inventoryObject : hostInventoryTrans) {
                    STGInventoryTransaction stgInventory = populateInventoryFromJSON(inventoryObject, agentInfo);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Inventory record: " + stgInventory.getPartNumber() + "; Plant Code : " + plantCode, logs);
                    stgInventory.setHostOrganization(plantCode);
                    response = stgInventoryTransactionsDAO.saveInventoryTransaction(stgInventory, true, logId, agentInfo, logs);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentInventory", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Inventory", agentInfo, logId, logs);
        }
        return response;
    }

    private STGInventoryTransaction populateInventoryFromJSON(JsonNode inventoryObject, AgentInfoDTO agentInfo) throws Exception {
        STGInventoryTransaction inventory = new STGInventoryTransaction();
        inventory.generateDefaultValues(agentInfo);
        inventory.setWarehouse(inventoryObject.get("Lgnum").asText());
        inventory.setPartNumber(inventoryObject.get("Matnr").asText());
        inventory.setPartDescription(inventoryObject.get("Maktx").asText());
        inventory.setUnitOfMeasure(inventoryObject.get("Meins").asText());
        inventory.setPartRevision(inventoryObject.get("Revision").asText());
        inventory.setLocatorId(inventoryObject.get("Lgort").asLong());
        inventory.setLocationDescription(inventoryObject.get("Lgort1").asText());
        inventory.setLotNumber(inventoryObject.get("Charg").asText());
        inventory.setHostLastImportDate(dateUtils.getDateTime());
        return inventory;
    }

    private StgWoPickList populateWOPickListFromJSON(JsonNode pickListObject, AgentInfoDTO agentInfo) {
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
        stgWorkOrder.setPartNumber(workOrderObject.get("Matnr40").asText());
        stgWorkOrder.setPlanner(workOrderObject.get("Plgrp").asText());
        //stgWorkOrder.setPartNumber(workOrderObject.get(""));
        stgWorkOrder.setPartRevision(workOrderObject.get("Revlv").asText());
        stgWorkOrder.setJobDate(parseDateFromJSON(workOrderObject.get("Ftrms").asText()));
        stgWorkOrder.setOrderQty(convertLongToBigDecimal(workOrderObject.get("Gamng").asLong()));
        stgWorkOrder.setHostLastImportDate(dateUtils.getCurrentDBDate());
        return stgWorkOrder;
    }

    @Override
    Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            if(isNullorEmpty(sapOptions.plantCodes)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order Error: 'Plant Code' is empty");
                return false;
            }
            String[] plantCodes = sapOptions.plantCodes.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ITEM_MASTER, lastRan);
            try {
                Date maxDateForCurrentPlantCode = null;
                for(String plantCode : plantCodes) {
                    maxDateForCurrentPlantCode = lastRan;
                    String url = originalUrl.replace("%plantCode%", plantCode);
                    ArrayNode hostWorkOrders = getHostRecords(restService, url, agentInfo, logId, logs);
                    List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Laeda", "Ersda");
                    for(JsonNode workOrderObject : hostWorkOrderList) {
                        StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(workOrderObject, agentInfo);
                        stgWorkOrder.setHostOrganization(plantCode);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Inventory record: " + stgWorkOrder.getWorkOrder() + "; Plant Code : " + plantCode, logs);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);
                        Date hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
                    if(currentDate == null || maxDateForCurrentPlantCode.before(currentDate)) {
                        currentDate = maxDateForCurrentPlantCode;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentWorkOrder", agentInfo, logId, logs);
        } finally {
            completeAgentLogForAgent("Work Order", agentInfo, logId, logs);
        }
        return response;
    }
}
