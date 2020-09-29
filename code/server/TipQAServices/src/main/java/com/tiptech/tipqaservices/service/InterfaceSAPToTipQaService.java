// LINT_TAG E12C1372848268F9C5E2DB1281AA0991893B7B72456116C276F2496C8EFB68C
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceSAPToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.VendorOrganizationList;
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
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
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
    DateUtils dateUtils;

    @Autowired
    StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    StgCustomerDAO stgCustomerDAO;

    @Autowired
    StgVendorDAO stgVendorDAO;

    private SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");
    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();
//    private JSONParser jsonParser = new JSONParser();

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceSAPToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.SAP);
        return super.processAgentOnce(request);
    }

    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName) {
        String urlPrefix = "TIP/TIPQADATA_SRV_01/";
        String agentUrl = "";
        switch (agentName) {
            case ITEM_MASTER:
                agentUrl = "etitemmasterSet?$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case COMMODITY:
                agentUrl = "etcomcodeSet?";
                break;
            case CUSTOMER:
                agentUrl = "etmaraSet?$filter=changedOn eq '%lastRanDate%' "; ///todo Change when requirement is available
                break;
            case VENDOR:
                agentUrl = "etvendormasterSet?$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%po%' and Ekorg eq '%companyCode%' &$expand=etvendoraddressSet&";
                break;
            default:
                break;
        }
        return urlPrefix + agentUrl;
    }

    private StgItemMaster populateItemMasterFromJSON(JsonNode itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
        StgItemMaster itemMaster = new StgItemMaster();
        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
        //TODO: some of the fields are currntly empty/null in JSON. If these fields are still null after final development in SAP side we need to populate these fields with default value
        //TODO: populate fields in the same order as they exist in the database
        itemMaster.setPartNumber(itemMasterObject.get("Matnr").asText());
        itemMaster.setPartDesc(itemMasterObject.get("Maktx").asText());
        itemMaster.setPartDesc2(itemMasterObject.get("Longtext").asText());
        itemMaster.setWarehouse(itemMasterObject.get("Werks").asText());
        itemMaster.setCommRefNum(itemMasterObject.get("Matkl").asText());
        itemMaster.setPartStdCost(BigDecimal.valueOf(itemMasterObject.get("Vmstp").asDouble()));
        itemMaster.setPartBuyer(itemMasterObject.get("Ekgrp").asText());
        itemMaster.setPartPlanner(itemMasterObject.get("Dispo").asText());
        itemMaster.setShelfLife(itemMasterObject.get("Mhdhb").asLong());
        itemMaster.setFactoryCode(itemMasterObject.get("Werks").asText());
        itemMaster.setPartRevision(itemMasterObject.get("Revlv").asText());
        itemMaster.setTraceBySerialNumber(itemMasterObject.get("Sernp").asText());
        itemMaster.setTraceByLotCode(itemMasterObject.get("Xchpf").asText());
        itemMaster.setItemMake(itemMasterObject.get("Bsekz").asText());
        itemMaster.setUnitOfMeasure(itemMasterObject.get("Meins").asText());
        itemMaster.setInspRequired(itemMasterObject.get("Qinsmk").asText());
        Date laeda = parseDateFromJSON(itemMasterObject.get("Laeda").asText());
        Date ersda = parseDateFromJSON(itemMasterObject.get("Ersda").asText());
        itemMaster.setHostLastImportDate(isNull(laeda) ? ersda : laeda);
        return itemMaster;
    }

    private void populateDefaultValuesForItemMaster(StgItemMaster stgItemMaster, AgentInfoDTO agentInfo) throws SQLException {
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        //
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
        //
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
        stgItemMaster.setHostLastImportDate(dateUtils.getDateTime());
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


    private ArrayNode getHostRecords(InterfaceRestService restService, String url) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if(responseStatus != HttpStatus.OK) {
            //TODO add log if necessary.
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
            String[] plantCodes = sapOptions.plantCodes.split(";");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = lastRan;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.ITEM_MASTER);
            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
            for(String plantCode : plantCodes) {
                InterfaceRestService restService = getSAPRestService(agentInfo);
                url = url.replace("%plantCode%", plantCode);
                try {
                   ArrayNode hostItemMaster = getHostRecords(restService, url);
                    for (JsonNode itemMasterObject : hostItemMaster) {
                        StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, agentInfo);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + stgItemMaster.getPartNumber() + "; Warehouse: " + stgItemMaster.getWarehouse(), logs); //plant Code
                        stgItemMaster.setHostOrganization(plantCode);
                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
                        hostRecordDate = stgItemMaster.getHostLastImportDate();
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }

        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaService.processAgentItemMaster Exception: " + ex.getMessage(), logs, stackTrace);
            logger.error("InterfaceSAPToTipQaService.processAgentItemMaster Exception ", ex);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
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

//    private StgCustomer populateCustomerFromJSON(JSONObject customerObject, AgentInfoDTO agentInfo) {
//        StgCustomer stgCustomer = new StgCustomer();
//        stgCustomer.generateDefaultValues(agentInfo);
//        //populateFields
//        return stgCustomer;
//    }

    @Override
    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.COMMODITY);
            InterfaceRestService restService = getSAPRestService(agentInfo);
            ArrayNode hostCommodity = getHostRecords(restService, url);
            for(JsonNode commodityObject : hostCommodity) {
                StgCommCode stgCommCode = populateCommodityFromJSON(commodityObject, agentInfo);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Commodity record: " + stgCommCode.getCommRefNum(), logs);
                response = stgCommCodeDAO.saveCommodityCode(stgCommCode, true, logId, agentInfo, logs);
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaService.processAgentCommodity Exception: " + ex.getMessage(), logs, stackTrace);
            logger.error("InterfaceSAPToTipQaService.processAgentCommodity Exception ", ex);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        return response;
    }

//    @Override
//    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
//        Boolean response = false;
//        List<AgentLogDTO> logs = new ArrayList<>();
//        try {
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
//            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
//            Date lastRan = hostDateObj.getDateModified();
//            Date hostRecordDate = null;
//            Date currentDate = lastRan;
//            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.CUSTOMER);
//            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
//            InterfaceRestService restService = getSAPRestService(agentInfo);
//            try {
//                //agentOption
//                //checkPlant Cod
//                JSONArray hostCustomer = getHostRecords(restService, url);
//                for(Object customerObject : hostCustomer) {
//                    StgCustomer stgCustomer = populateCustomerFromJSON((JSONObject) customerObject, agentInfo);
//                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                            "Customer record: " + stgCustomer.getCustomerNumber(), logs);
//                    hostRecordDate = stgCustomer.getHostLastImportDate();
//                    response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
//                    if (hostRecordDate.after(currentDate)) {
//                        currentDate = hostRecordDate;
//                    }
//                }
//            } finally {
//                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
//            }
//        } catch (Exception ex) {
//            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                    "InterfaceSAPToTipQaDAO.processAgentCustomer Exception: " + ex.getMessage(), logs, stackTrace);
//            logger.error("InterfaceSAPToTipQaDAO.processAgentCustomer Exception ", ex);
//        } finally {
//            agentLog.pushAgentLog(logs, true);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer");
//        }
//        return response;
//    }


    private StgVendor populateVendorFromJSON(JsonNode vendorObject, AgentInfoDTO agentInfo) {
        StgVendor stgVendor = new StgVendor();
        stgVendor.generateDefaultValues(agentInfo);
        stgVendor.setvNumber(vendorObject.get("Lifnr").asText());
        stgVendor.setvName(vendorObject.get("Name1").asText());
        stgVendor.setPoYrToDateAmt(getFieldAsBigDecimal(vendorObject.get("Um01s").asLong()));
        stgVendor.setPymntYrToDateAmt(getFieldAsBigDecimal(vendorObject.get("Um01h").asLong()));
        stgVendor.setPrevsYrPoTotalAmt(getFieldAsBigDecimal(vendorObject.get("Um01s1").asLong()));
        stgVendor.setSubtierType("P"); //default value
        stgVendor.setvType(vendorObject.get("Ktokk").asText());
        String transType = vendorObject.get("Loevm").asText();
        stgVendor.setTransType(isNullorEmpty(transType) ? "A" : transType);
        stgVendor.setHostLastModifiedDate(parseDateFromJSON(vendorObject.get("Erdat").asText()));
        stgVendor.setHostLastImportDate(dateUtils.getCurrentDBDate());
        return stgVendor;
    }

    private StgVendorSites populateVendorSitesFromJSON(JsonNode vendorSitesObject, AgentInfoDTO agentInfo) {
        StgVendorSites stgVendorSites = new StgVendorSites();
        stgVendorSites.generateDefaultValues(agentInfo);
        stgVendorSites.setvNumber(vendorSitesObject.get("Lifnr").asText());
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
        String transType = vendorSitesObject.get("TransType").asText();
        stgVendorSites.setTransType(isNullorEmpty(transType) ? "A" : transType);
        return stgVendorSites;
    }

    @Override
    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
//            if(isNullorEmpty(sapOptions.purchasingOrganization)) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Vendor agent Error: 'Purchasing Organization' is Empty");
//                return false;
//            }
//            if(isNullorEmpty(sapOptions.companyCode)) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Vendor agent Error: 'Company Code' is Empty");
//                return false;
//            }
            if(sapOptions.vendorOrganizationLists.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Organization mapping' is Empty");
                return false;
            }
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = lastRan;
            InterfaceRestService restService = getSAPRestService(agentInfo);
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR);
            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
            try {
                for(VendorOrganizationList vendorOrganizationItem : sapOptions.vendorOrganizationLists) {
                    url = url.replace("%po%", vendorOrganizationItem.purchasingOrganization);
                    url = url.replace("%companyCode%", vendorOrganizationItem.companyCode);
                    ArrayNode hostVendors = getHostRecords(restService, url);
                    for (JsonNode vendor : hostVendors) {
                        StgVendor stgVendor = populateVendorFromJSON(vendor, agentInfo);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + stgVendor.getvNumber(), logs);
                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);

                        JsonNode vendorSite = vendor.get("Etvaddress");
                        response = processSubAgentVendorSites(vendorSite, agentInfo, logId, logs);

                        hostRecordDate = stgVendor.getHostLastModifiedDate();
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                }
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaService.processAgentVendor Exception: " + ex.getMessage() , stackTrace);
            logger.error("InterfaceSAPToTipQaService.processAgentVendor Exception ", ex);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(JsonNode vendorSitesObject, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            StgVendorSites stgVendorSites = populateVendorSitesFromJSON(vendorSitesObject, agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Vendor Sites record: " + stgVendorSites.getvNumber(), logs);
            response = stgVendorDAO.saveVendorSites(stgVendorSites, true, logId, agentInfo, logs);
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "InterfaceSAPToTipQaService.processSubAgentVendorSites Exception: " + stackTrace, logs);
            throw ex;
        }
        return response;
    }

    private Date parseDateFromJSON(String dateString) {
        Date date = null;
        Pattern pattern = Pattern.compile("\\d+");
        Matcher matcher = pattern.matcher(dateString);
        if(matcher.find()) {
            date = new Date(Long.valueOf(matcher.group()));
        }
        return date;
    }

    private BigDecimal getFieldAsBigDecimal(Long value) {
        return isNull(value) ? null : BigDecimal.valueOf(value);
    }
}
