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
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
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

import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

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

    private SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();
//    private JSONParser jsonParser = new JSONParser();

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceSAPToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.SAP);
        return super.processAgentOnce(request);
    }

    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName) {
        switch (agentName) {
            case ITEM_MASTER:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%'&$expand=etmarc&";  //todo look for library to build up URL
            case COMMODITY:
                return "TIP/TIPQADATA_SRV_01/etcomcodeSet?";
            case CUSTOMER:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%' "; ///todo Change when requirement is available
            case VENDOR:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%' "; //todo Change when requirement is available
            default:
                break;
        }
        return "";
    }

//    private StgItemMaster populateItemMasterFromJSON(JSONObject itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
//        StgItemMaster itemMaster = new StgItemMaster();
//        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
//        //TODO populate as per DB ordering
//        JSONObject tipExtObject = (JSONObject) itemMasterObject.get("TipExt");
//        itemMaster.setPartNumber((String) itemMasterObject.get("materialNo"));
//        itemMaster.setCommRefNum((String) itemMasterObject.get("Matkl"));
//        itemMaster.setPartBuyer((String) itemMasterObject.get("Ekgrp"));
//        itemMaster.setPartPlanner((String) itemMasterObject.get("Dispo"));
//        itemMaster.setShelfLife(itemMasterObject.get("Mhdhb") == null ? null : Long.valueOf(String.valueOf(itemMasterObject.get("Mhdhb"))));
//        itemMaster.setPartRevision((String) tipExtObject.get("Revlv"));
//        itemMaster.setUnitOfMeasure((String) itemMasterObject.get("Meins"));
//        return itemMaster;
//    }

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
           // url = url.replace("%lastRanDate%", "15-10-2014");
            for(String plantCode : plantCodes) {
                InterfaceRestService restService = getSAPRestService(agentInfo);
                //TODO replace url with plantCode;
                try {
//                   JSONArray hostItemMaster = getHostRecords(restService, url);
//                    for (Object itemMasterObject : hostItemMaster) {
//                        StgItemMaster stgItemMaster = populateItemMasterFromJSON((JSONObject) itemMasterObject, agentInfo);
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                                "ItemMaster record: " + stgItemMaster.getPartNumber() + "; Warehouse: " + stgItemMaster.getWarehouse(), logs); //plant Code
//                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
//                        hostRecordDate = dateUtils.getCurrentDBDate(); // TODO change
//                        if (hostRecordDate.after(currentDate)) {
//                            currentDate = hostRecordDate;
//                        }
//                    }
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


//    private StgVendor populateVendorFromJSON(JSONObject vendorObject, AgentInfoDTO agentInfo) {
//        StgVendor stgVendor = new StgVendor();
//        stgVendor.generateDefaultValues(agentInfo);
//        stgVendor.setSubtierType("P");
//        //todo populate fields
//        return stgVendor;
//    }

    @Override
    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = lastRan;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR);
            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
            InterfaceRestService restService = getSAPRestService(agentInfo);
            try {
                //loop through Plant Code
//                JSONArray hostVendors = getHostRecords(restService, url);
//                for(Object vendor : hostVendors) {
//                    StgVendor stgVendor = populateVendorFromJSON((JSONObject)vendor, agentInfo);
//                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                            "Vendor record: " + stgVendor.getvNumber(),logs);
//                    response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);
//                    hostRecordDate = stgVendor.getHostLastImportDate();
//                    if (hostRecordDate.after(currentDate)) {
//                        currentDate = hostRecordDate;
//                    }
//                }
            } finally {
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
}
