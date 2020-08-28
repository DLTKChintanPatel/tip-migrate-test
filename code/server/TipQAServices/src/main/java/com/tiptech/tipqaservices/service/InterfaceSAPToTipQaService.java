package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceSAPToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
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
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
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

    private SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();
    private JSONParser jsonParser = new JSONParser();

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceSAPToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.SAP);
        return super.processAgentOnce(request);
    }

    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName) {
        switch (agentName) {
            case ITEM_MASTER:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%' ";
            case COMMODITY:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%' "; //todo Change
            case CUSTOMER:
                return "TIP/TIPQADATA_SRV_01/etmaraSet?$filter=changedOn eq '%lastRanDate%' "; //todo Change
            default:
                break;
        }
        return "";
    }

    private StgItemMaster populateItemMasterFromJSON(JSONObject itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
        StgItemMaster itemMaster = new StgItemMaster();
        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
        //TODO populate as per DB ordering
        JSONObject tipExtObject = (JSONObject) itemMasterObject.get("TipExt");
        itemMaster.setPartNumber((String) itemMasterObject.get("materialNo"));
        itemMaster.setCommRefNum((String) itemMasterObject.get("Matkl"));
        itemMaster.setPartBuyer((String) itemMasterObject.get("Ekgrp"));
        itemMaster.setPartPlanner((String) itemMasterObject.get("Dispo"));
        itemMaster.setShelfLife(itemMasterObject.get("Mhdhb") == null ? null : Long.valueOf(String.valueOf(itemMasterObject.get("Mhdhb"))));
        itemMaster.setPartRevision((String) tipExtObject.get("Revlv"));
        itemMaster.setUnitOfMeasure((String) itemMasterObject.get("Meins"));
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


    private JSONArray getHostItemMaster(InterfaceRestService restService, String url) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if(responseStatus != HttpStatus.OK) {
            //TODO add log if necessary.
            return new JSONArray();
        }
        JSONObject jsonObject = (JSONObject) ((JSONObject) jsonParser.parse(restResponse.getBody())).get("d");
        return  (JSONArray) jsonObject.get("results");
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
                   JSONArray hostItemMaster = getHostItemMaster(restService, url);
                    for (Object itemMasterObject : hostItemMaster) {
                        StgItemMaster stgItemMaster = populateItemMasterFromJSON((JSONObject) itemMasterObject, agentInfo);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + stgItemMaster.getPartNumber() + "; Warehouse: " + stgItemMaster.getWarehouse(), logs); //plant Code
                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
                        hostRecordDate = dateUtils.getCurrentDBDate(); // TODO change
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

    private StgCommCode populateCommodityFromJSON(JSONObject commodityObject) {
        StgCommCode stgCommCode = new StgCommCode();
        //populateFields
        return stgCommCode;
    }

    private StgCustomer populateCustomerFromJSON(JSONObject customerObject) {
        StgCustomer stgCustomer = new StgCustomer();
        //populateFields
        return stgCustomer;
    }

    @Override
    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.COMMODITY);
            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
            InterfaceRestService restService = getSAPRestService(agentInfo);
            if(restService != null) {
                try {
                    //agentOption
                    //checkPlant Cod
                    //loop through every plant code
                    ResponseEntity<String> restResponse = restService.get(url);
                    HttpStatus responseStatus = restResponse.getStatusCode();
                    if(responseStatus == HttpStatus.OK) {
                        JSONObject jsonObject = (JSONObject) ((JSONObject) jsonParser.parse(restResponse.getBody())).get("d");
                        JSONArray hostCommodity = (JSONArray) jsonObject.get("results");
                        currentDate = lastRan;
                        for(Object commodityObject : hostCommodity) {
                            StgCommCode stgCommCode = populateCommodityFromJSON((JSONObject) commodityObject);
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Commodity record: " + stgCommCode.getCommRefNum(), logs);
                            hostRecordDate = dateUtils.getCurrentDBDate();
                            stgCommCode.setHostLastModifiedDate(hostRecordDate);
                            response = stgCommCodeDAO.saveCommodityCode(stgCommCode, true, logId, agentInfo, logs);
                            if (hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaDAO.processAgentCommodity Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceSAPToTipQaDAO.processAgentCommodity Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        return response;
    }

    @Override
    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.CUSTOMER);
            url = url.replace("%lastRanDate%", dateFormatter.format(lastRan));
            InterfaceRestService restService = getSAPRestService(agentInfo);
            if(restService != null) {
                try {
                    //agentOption
                    //checkPlant Cod
                    //loop through every plant code
                    ResponseEntity<String> restResponse = restService.get(url);
                    HttpStatus responseStatus = restResponse.getStatusCode();
                    if(responseStatus == HttpStatus.OK) {
                        JSONObject jsonObject = (JSONObject) ((JSONObject) jsonParser.parse(restResponse.getBody())).get("d");
                        JSONArray hostCustomer = (JSONArray) jsonObject.get("results");
                        currentDate = lastRan;
                        for(Object customerObject : hostCustomer) {
                            StgCustomer stgCustomer = populateCustomerFromJSON((JSONObject) customerObject);
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Customer record: " + stgCustomer.getCustomerNumber(), logs);
                            stgCustomer.generateDefaultValues(agentInfo);
                            hostRecordDate = dateUtils.getCurrentDBDate();
                            stgCustomer.setHostLastModifiedDate(hostRecordDate);
                            response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
                            if (hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceSAPToTipQaDAO.processAgentCustomer Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer");
        }
        return response;
    }


}
