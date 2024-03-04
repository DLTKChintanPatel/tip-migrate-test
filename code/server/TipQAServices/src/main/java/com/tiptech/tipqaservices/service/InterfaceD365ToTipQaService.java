package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.InterfaceD365ViewsToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.StgOperationDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.StgPoDistributionsDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverStockDAO;
import com.tiptech.tipqadatamodel.dao.StgRepairOrderDAO;
import com.tiptech.tipqadatamodel.dao.StgRoutingDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialNumDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderRouteHeaderDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.WarehouseFilterItem;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverD365ViewToStgDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "InterfaceD365ToTipQaService")
@Scope("singleton")
public class InterfaceD365ToTipQaService extends InterfaceD365Service {

    @Autowired
    private AgentLog agentLog;
    @Autowired
    private InterfaceD365ViewsToTipQaDAO interfaceD365ViewsToTipQaDAO;
    @Autowired
    private DateUtils dateUtils;
    @Autowired
    UtilDAO utilDAO;

    @Autowired
    StgLocationCodesDAO stgLocationCodesDAO;

    @Autowired
    StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    StgReceiverDAO receiverDAO;

    @Autowired
    StgProjectDAO stgProjectDAO;

    @Autowired
    StgVendorDAO stgVendorDAO;

    @Autowired
    StgOperationDAO stgOperationDAO;

    @Autowired
    StgWorkCenterDAO stgWorkCenterDAO;

    @Autowired
    StgBomDAO stgBomDAO;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    UtilService utilService;

    @Autowired
    StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    StgRoutingDAO stgRoutingDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;

    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @Autowired
    StgReceiverStockDAO stgReceiverStockDAO;

    @Autowired
    StgRepairOrderDAO stgRepairOrderDAO;
    
    @Autowired
    StgItemMasterDAO stgItemMasterDAO;
    
    @Autowired
    private StgPoLineDAO stgPoLineDAO;

    @Autowired
    private StgPoDistributionsDAO stgPoDistributionsDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;

    @Autowired
    private ItemDAO itemDAO;
    
    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceD365ViewsToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.D365);
        return super.processAgentOnce(request);
    }

    private ArrayNode getHostRecords(D365RestService restService, String url, InterfaceAgentLogDTO logDTO) throws Exception {
        ArrayNode records = JsonNodeFactory.instance.arrayNode();
        boolean isThereUrl = true;
        JsonNode hostResponse;

        long skipLimit = 0;
        String baseUrl = url;
        while(isThereUrl){
            hostResponse = getHostResponse(restService, url, logDTO);
            if(hostResponse.has("value")){
                records.addAll((ArrayNode) hostResponse.get("value"));
            }
            if(hostResponse.has("@odata.nextLink")){
                url = addDataLimitToTheUrl(baseUrl,skipLimit);
                skipLimit++;
            } else {
                isThereUrl = false;
            }
        }

        return records;
    }

    private String addDataLimitToTheUrl(String url, long skipLimit) {
        String modifiedUrl = url;
        if(skipLimit == 0) {
            modifiedUrl += "&$top=10000";
        } else {
            modifiedUrl += ("&$skip="+(skipLimit*10000)+"&$top=10000");
        }

        return modifiedUrl;
    }

    private JsonNode getHostResponse(D365RestService restService, String url, InterfaceAgentLogDTO logDTO) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if (responseStatus != HttpStatus.OK) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not get host records : " + responseStatus.getReasonPhrase());
            return new ArrayNode(JsonNodeFactory.instance);
        }
        ObjectMapper objectMapper = new ObjectMapper();
        return objectMapper.readTree(restResponse.getBody());
    }

    @Override
    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentItemMaster", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master filter 'companyID' is empty");
                return false;
            }
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ItemMaster", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            D365RestService restService = getD365RestService(agentInfo);
            String itemMasterReleasedProductsV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_RELEASED_PRODUCTS_V2, lastRan, agentInfo, true);
            String itemMasterProductDefaultOrderSettingsV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3,  lastRan, agentInfo, true);
            String itemMasterTrackingDimensionGroupsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_DIMENSION_GROUPS,  lastRan, agentInfo);
            String itemMasterTrackingNumberGroupEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY,  lastRan, agentInfo, true);
            String itemMasterProductCategoryEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_CATEGORY_ENTITY,  lastRan, agentInfo, true);
            String itemMasterProductSafetyDataSheetEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY, lastRan, agentInfo);
            String itemMasterQualityAssociationEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY,  lastRan, agentInfo, true);

            itemMasterProductDefaultOrderSettingsV3Url = addWareHouseFilter(agentInfo.getInterfaceOptions().d365ToQAOptions, itemMasterProductDefaultOrderSettingsV3Url, "ProcurementWarehouseId");

            try {
                ArrayNode hostItemMasterReleasedProductsV2 = getHostRecords(restService, itemMasterReleasedProductsV2Url, logDTO);
                ArrayNode hostItemMasterProductDefaultOrderSettingsV3 = getHostRecords(restService, itemMasterProductDefaultOrderSettingsV3Url, logDTO);
                ArrayNode hostItemMasterTrackingDimensionGroups = getHostRecords(restService, itemMasterTrackingDimensionGroupsUrl, logDTO);
                ArrayNode hostItemMasterTrackingNumberGroupEntity = getHostRecords(restService, itemMasterTrackingNumberGroupEntityUrl, logDTO);
                ArrayNode hostItemMasterProductCategoryEntity = getHostRecords(restService, itemMasterProductCategoryEntityUrl, logDTO);
                ArrayNode hostItemMasterProductSafetyDataSheetEntity = getHostRecords(restService, itemMasterProductSafetyDataSheetEntityUrl, logDTO);
                ArrayNode hostItemMasterQualityAssociationEntity = getHostRecords(restService, itemMasterQualityAssociationEntityUrl, logDTO);
                Map<String, StgItemMaster> hostItemMasterReleasedProductsV2List = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterProductDefaultOrderSettingsV3List = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterTrackingDimensionGroupsList = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterTrackingNumberGroupEntityList = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterProductCategoryEntityList = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterProductSafetyDataSheetEntityList = new HashMap<>();
                Map<String, StgItemMaster> hostItemMasterQualityAssociationEntityList = new HashMap<>();

                Map<String, Date> hostItemMasterReleasedProductsV2ModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterProductDefaultOrderSettingsV3LastModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterTrackingDimensionGroupsModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterTrackingNumberGroupEntityModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterProductCategoryEntityModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterProductSafetyDataSheetEntityModifiedDates = new HashMap<>();
                Map<String, Date> hostItemMasterQualityAssociationEntityModifiedDates = new HashMap<>();

                for(JsonNode itemMasterObject: hostItemMasterProductDefaultOrderSettingsV3) {
                    String itemMasterId = itemMasterObject.get("ItemNumber").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("ModifiDateTime"));
                    if(hostItemMasterProductDefaultOrderSettingsV3List.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterProductDefaultOrderSettingsV3LastModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterProductDefaultOrderSettingsV3LastModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3);
                    hostItemMasterProductDefaultOrderSettingsV3List.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterTrackingDimensionGroups) {
                    String itemMasterId = itemMasterObject.get("GroupName").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("Modified_Date"));
                    if(hostItemMasterTrackingDimensionGroupsList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterTrackingDimensionGroupsModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterTrackingDimensionGroupsModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_DIMENSION_GROUPS);
                    hostItemMasterTrackingDimensionGroupsList.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterTrackingNumberGroupEntity) {
                    String itemMasterId = itemMasterObject.get("NumGroupId").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("ModifiDateTime"));
                    if(hostItemMasterTrackingNumberGroupEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterTrackingNumberGroupEntityModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterTrackingNumberGroupEntityModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY);
                    hostItemMasterTrackingNumberGroupEntityList.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterProductCategoryEntity) {
                    String itemMasterId = itemMasterObject.get("ItemId").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("ModifiDateTime"));
                    if(hostItemMasterProductCategoryEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterProductCategoryEntityModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterProductCategoryEntityModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_CATEGORY_ENTITY);
                    hostItemMasterProductCategoryEntityList.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterProductSafetyDataSheetEntity) {
                    String itemMasterId = itemMasterObject.get("ItemId").asText();
                    if(hostItemMasterProductSafetyDataSheetEntityList.containsKey(itemMasterId)) {
                        continue;
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY);
                    hostItemMasterProductSafetyDataSheetEntityList.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterQualityAssociationEntity) {
                    String itemMasterId = itemMasterObject.get("ItemRelation").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("ModifiDateTime"));
                    if(hostItemMasterQualityAssociationEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterQualityAssociationEntityModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterQualityAssociationEntityModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY);
                    hostItemMasterQualityAssociationEntityList.put(itemMasterId, stgItemMaster);
                }

                for(JsonNode itemMasterObject: hostItemMasterReleasedProductsV2) {
                    String itemMasterId = itemMasterObject.get("ItemNumber").asText();
                    Date newModifiedDate = getDateObjectFromHostRecord(itemMasterObject.get("TTModifiedDateTime_InventTable"));
                    if(hostItemMasterReleasedProductsV2List.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterReleasedProductsV2ModifiedDates.get(itemMasterId)) <= 0)) {
                        continue;
                    } else {
                        hostItemMasterReleasedProductsV2ModifiedDates.put(itemMasterId, newModifiedDate);
                    }
                    StgItemMaster stgItemMaster = populateItemMasterFromJSON(itemMasterObject, new StgItemMaster(),
                            EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_RELEASED_PRODUCTS_V2);
                    if(hostItemMasterProductDefaultOrderSettingsV3List.containsKey(itemMasterObject.get("ItemNumber").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterProductDefaultOrderSettingsV3List.get(itemMasterObject.get("ItemNumber").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }

                    if(hostItemMasterTrackingDimensionGroupsList.containsKey(itemMasterObject.get("TrackingDimensionGroupName").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterTrackingDimensionGroupsList.get(itemMasterObject.get("TrackingDimensionGroupName").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }

                    if(hostItemMasterTrackingNumberGroupEntityList.containsKey(itemMasterObject.get("BatchNumberGroupCode").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterTrackingNumberGroupEntityList.get(itemMasterObject.get("BatchNumberGroupCode").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }

                    if(hostItemMasterProductCategoryEntityList.containsKey(itemMasterObject.get("ItemNumber").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterProductCategoryEntityList.get(itemMasterObject.get("ItemNumber").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }

                    if(hostItemMasterProductSafetyDataSheetEntityList.containsKey(itemMasterObject.get("ItemNumber").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterProductSafetyDataSheetEntityList.get(itemMasterObject.get("ItemNumber").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }

                    if(hostItemMasterQualityAssociationEntityList.containsKey(itemMasterObject.get("ItemNumber").asText())) {
                        StgItemMaster sourceStgItemMaster = hostItemMasterQualityAssociationEntityList.get(itemMasterObject.get("ItemNumber").asText());
                        BeanUtils.copyProperties(sourceStgItemMaster, stgItemMaster, PropertyHelper.getNullPropertyNames(sourceStgItemMaster));
                    }
                    hostItemMasterReleasedProductsV2List.put(itemMasterId, stgItemMaster);
                }

                List<StgItemMaster> sortedHostItemMasterList = hostItemMasterReleasedProductsV2List.entrySet().stream()
                        .sorted(Map.Entry.comparingByValue(compareFunctionForItemMaster()))
                        .map(item->item.getValue()).collect(Collectors.toList());

                for(StgItemMaster stgItemMaster: sortedHostItemMasterList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgItemMaster.generateDefaultValues(agentInfo);
                    stgItemMaster.setTraceByReceiverNumber("F");
                    stgItemMaster.setItemMake("F");
                    stgItemMaster.setItemBuy("F");
                    stgItemMaster.setRiPlanningRequired("F");
                    stgItemMaster.setTraceByHeatCode("F");
                    stgItemMaster.setTraceByTraceCode("F");
                    stgItemMaster.setAutoGenSerialNumber("O");
                    stgItemMaster.setItemCfeGfe("F");
                    stgItemMaster.setProprietary("F");
                    stgItemMaster.setTraceByUid("F");
                    stgItemMaster.setTraceByWorkOrder("F");
                    stgItemMaster.setConfigurationRequired("F");
                    stgItemMaster.setPrvntWoCloseOpenIp("F");
                    stgItemMaster.setPrvntWoCloseOpenNc("F");
                    stgItemMaster.setPrvntWoCloseMissingConfig("F");
                    stgItemMaster.setPrvntWoCloseIncompConfig("F");
                    stgItemMaster.setPrvntWoCloseDeviceConfig("F");
                    stgItemMaster.setPrvntWoCloseRoutedQty("F");
                    stgItemMaster.setSoftwareRequired("F");
                    stgItemMaster.setSoftwareType("N");
                    stgItemMaster.setLineReplaceableUnit("F");
                    stgItemMaster.setMslLevel("1");
                    stgItemMaster.setExternallyManaged("F");
                    stgItemMaster.setTransType("A");

                    if (isNullorEmpty(stgItemMaster.getInspRequired())) {
                        stgItemMaster.setInspRequired("F");
                    }
                    if (isNullorEmpty(stgItemMaster.getTraceByDateCode())) {
                        stgItemMaster.setTraceByDateCode("F");
                    }
                    if (isNullorEmpty(stgItemMaster.getTraceByShelfLife())) {
                        stgItemMaster.setTraceByShelfLife("F");
                    }
                    if (isNullorEmpty(stgItemMaster.getTimeControlledItem())) {
                        stgItemMaster.setTimeControlledItem("F");
                    }
                    if (isNullorEmpty(stgItemMaster.getTraceBySerialNumber())) {
                        stgItemMaster.setTraceBySerialNumber("F");
                    }

                    if (isNullorEmpty(stgItemMaster.getTraceByLotCode())) {
                        stgItemMaster.setTraceByLotCode("F");
                    }

                    if (isNullorEmpty(stgItemMaster.getHazmatControlled())) {
                        stgItemMaster.setHazmatControlled("F");
                    }

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Project record: " + stgItemMaster.getItemMasterId());

                    response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logDTO.getLogs());

                    Date hostRecordDate = stgItemMaster.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processItemMaster", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Item Master", interfaceAgentLogDTO);
        }
        return response;
    }

    private StgItemMaster populateItemMasterFromJSON (JsonNode itemMasterObject, StgItemMaster stgItemMaster, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_RELEASED_PRODUCTS_V2.equals(agentName)) {
            stgItemMaster.setPartNumber(itemMasterObject.get("ItemNumber").asText());
            stgItemMaster.setPartDesc(itemMasterObject.get("Description").asText());
            stgItemMaster.setCommRefNum(itemMasterObject.get("CommodityCodeId").asText());
            stgItemMaster.setPartDesc2(itemMasterObject.get("ProductSearchName").asText());
            stgItemMaster.setPartStdCost( new BigDecimal(itemMasterObject.get("AverageCostPrice").asText()));
            stgItemMaster.setPartBuyer(itemMasterObject.get("BuyerGroupId").asText());
            stgItemMaster.setProdGroup(itemMasterObject.get("ProductGroupId").asText());
            stgItemMaster.setShelfLife(itemMasterObject.get("ShelfLifePeriodDays").asLong());
            stgItemMaster.setUnitOfMeasure(itemMasterObject.get("InventoryUnitSymbol").asText());
            stgItemMaster.setCountryCode(itemMasterObject.get("OriginCountryRegionId").asText());
            String hazmatControlled = itemMasterObject.get("HMIMIndicator").asText();
            if ("No".equals(hazmatControlled)) {
                stgItemMaster.setHazmatControlled("F");
            } else {
                stgItemMaster.setHazmatControlled("T");
            }
            stgItemMaster.setItemType("E");
            stgItemMaster.setCotsItem("F");
            stgItemMaster.setHostLastImportDate(getDateObjectFromHostRecord(itemMasterObject.get("TTCreatedDateTime_InventTable")));
            stgItemMaster.setHostLastModifiedDate(getDateObjectFromHostRecord(itemMasterObject.get("TTModifiedDateTime_InventTable")));
            stgItemMaster.setHostOrganization(itemMasterObject.get("dataAreaId").asText());
            boolean isTrue = itemMasterObject.get("ShelfAdvicePeriodDays").asLong() > 0 || itemMasterObject.get("ShelfLifePeriodDays").asLong() > 0
                    || itemMasterObject.get("BestBeforePeriodDays").asLong() > 0;
            stgItemMaster.setTraceByShelfLife(isTrue ? "T" : "F");
            stgItemMaster.setLifeCycleDuration(itemMasterObject.get("ShelfLifePeriodDays").asLong());
            stgItemMaster.setTimeControlledItem(isTrue ? "T" : "F");
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3.equals(agentName)) {
            stgItemMaster.setWarehouse(String.valueOf(itemMasterObject.get("ProcurementWarehouseId")));
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_CATEGORY_ENTITY.equals(agentName)) {
            stgItemMaster.setClassCode(itemMasterObject.get("CategoryHierarchyName").asText());
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY.equals(agentName)) {
            stgItemMaster.setInspRequired(commonCodeMaintService.getInspReqFieldValue(itemMasterObject.get("ItemRelation").asText(),
                    itemMasterObject.get("OrderType").asText(), itemMasterObject.get("DocumentType").asText(),
                    itemMasterObject.get("ItemCode").asText()));
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY.equals(agentName)) {
            stgItemMaster.setTraceByDateCode("Yes".equals(itemMasterObject.get("InclExpectedDate").asText())? "T" : "F");
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_DIMENSION_GROUPS.equals(agentName)) {
            stgItemMaster.setTraceBySerialNumber("Yes".equals(itemMasterObject.get("IsSerialNumberActive").asText())? "T" : "F");
            stgItemMaster.setTraceByLotCode("Yes".equals(itemMasterObject.get("IsBatchNumberActive").asText())? "T" : "F");
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY.equals(agentName)) {
            stgItemMaster.setMsdsNumber((itemMasterObject.get("DocumentId").asText()));
        }
        return stgItemMaster;
    }

    private Comparator<StgItemMaster> compareFunctionForItemMaster() {
        Comparator<StgItemMaster> comparator = new Comparator<StgItemMaster>() {
            @Override
            public int compare(StgItemMaster appr1, StgItemMaster appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate() , appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    protected String getFullyQualifiedViewName(String viewName, String schemaUserName) {
        String result = viewName;

        if (schemaUserName != null && schemaUserName.trim().length() > 0) {
            result = schemaUserName.trim() + "." + viewName.trim();
        }
        logger.trace("Deltek view fully qualified name is : " + result);
        return result;
    }

    protected String getSchemaName(SessionFactory sessionFactory) {
        String schemaName = "";
        if (sessionFactory != null && sessionFactory.getProperties().containsKey("hibernate.connection.schemausername")) {
            schemaName = (String) sessionFactory.getProperties().get("hibernate.connection.schemausername");
        }
        return schemaName;
    }

    Boolean canUpdateCurrentDate(Date hostRecordDate, Date currentDate) {
        return (hostRecordDate.compareTo(currentDate) > 0);
    }

    public Boolean processSubAgentWoPicklist(InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, StgWorkOrder> hostWorkOrderList) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            String tTPickingListInventoryTransactionsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PICKING_LIST_INVENTORY_TRANSACTIONS,  lastRan, agentInfo, true);
            String tTProductionOrderPickingListEntityUrl  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_PICKING_LIST_ENTITY,  lastRan, agentInfo, true);
            int numberOfPickListRecordInsertedOnStgTbl = 0;

            try {
                ArrayNode pickingListInventoryTransactions = getHostRecords(restService, tTPickingListInventoryTransactionsUrl, logDTO);
                ArrayNode productionOrderPickingListEntities = getHostRecords(restService, tTProductionOrderPickingListEntityUrl, logDTO);
                Map<String, StgWoPickList> hostWoPickListMap = new HashMap<>();

                for (JsonNode productionOrderPickingListEntity : productionOrderPickingListEntities) {
                    String productionOrderNumber = productionOrderPickingListEntity.get("ProdId").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        continue;
                    }
                    if (!hostWoPickListMap.containsKey(productionOrderNumber)) {
                        StgWoPickList stgWoPickList = new StgWoPickList();
                        hostWoPickListMap.put(productionOrderNumber, stgWoPickList);
                    }
                    StgWoPickList stgWoPickList = interfaceD365ViewsToTipQaDAO.populatePickListRecordFromJSON(productionOrderPickingListEntity, hostWoPickListMap.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_PICKING_LIST_ENTITY);

                    hostWoPickListMap.put(productionOrderNumber, stgWoPickList);
                }

                for (JsonNode pickingListInventoryTransaction : pickingListInventoryTransactions) {
                    String productionOrderNumber = pickingListInventoryTransaction.get("ReferenceId").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber) || !hostWoPickListMap.containsKey(productionOrderNumber)) {
                        continue;
                    }

                    StgWoPickList stgWoPickList = interfaceD365ViewsToTipQaDAO.populatePickListRecordFromJSON(pickingListInventoryTransaction, hostWoPickListMap.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.TT_PICKING_LIST_INVENTORY_TRANSACTIONS);

                    hostWoPickListMap.put(productionOrderNumber, stgWoPickList);
                }

//
                List<StgWoPickList> sortedHostWoPickList =
                        hostWoPickListMap.entrySet().stream()
                                .sorted(Map.Entry.comparingByValue(compareFunctionForPickList()))
                                .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgWoPickList stgWoPickList : sortedHostWoPickList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgWoPickList.generateDefaultValues(agentInfo);


                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Wo Pick List record Id: " + stgWoPickList.getWoPickListId());
                    stgWoPickList.setHostLastImportDate(hostLastImportDate);
                    response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());

                    Date hostRecordDate = stgWoPickList.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                    numberOfPickListRecordInsertedOnStgTbl++;
                }
            } finally {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_PICKLIST.getValue(), numberOfPickListRecordInsertedOnStgTbl);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQAService.processSubagentWoPickList", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    public boolean processSubAgentWoRouting(InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, StgWorkOrder> hostWorkOrderList) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            String prodOrdRouteOperationsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTION_ROUTE_OPERATIONS, lastRan, agentInfo, true);
            String qualityAssocUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_QUALITY_ASSO_ENTITY, lastRan, agentInfo, true);
            String operationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION, lastRan, agentInfo, true);
            int numberOfRoutingRecInsertedIntoStgTbl = 0;
            int numberOfRoutingOpRecInsertedIntoStgTbl = 0;
            try {
                ArrayNode prodOrdRouteOperations = getHostRecords(restService, prodOrdRouteOperationsUrl, logDTO);
                ArrayNode qualityAssociations = getHostRecords(restService, qualityAssocUrl, logDTO);
                ArrayNode hostOperations = getHostRecords(restService, operationUrl, interfaceAgentLogDTO);
                Map<String, String> opIdOpNameMap = new HashMap<>();
                for(JsonNode operationJson: hostOperations) {
                    String operationId = operationJson.get("OperationId").asText();
                    opIdOpNameMap.put(operationId, operationJson.get("OperationName").asText());
                }
                Map<String, JsonNode> opIdAccRelMap = new HashMap<>();

                for (JsonNode qualityAsoc : qualityAssociations) {
                    String operationId = qualityAsoc.get("AccountRelation").asText();
                    if (!isNullorEmpty(operationId)) {
                        opIdAccRelMap.put(operationId, qualityAsoc);
                    }
                }

                Map<String, StgWorkOrderRouteHeader> hostWoRouteHeaderList = new HashMap<>();
                Map<String, List<StgWorkOrderOperationSteps>> hostWoOperationStepsListMap = new HashMap<>();
                for (JsonNode prodOrdRouteOperation : prodOrdRouteOperations) {
                    String prodId = prodOrdRouteOperation.get("ProductionOrderNumber").asText();
                    if (!hostWorkOrderList.containsKey(prodId)) {
                        continue;
                    }
                    String operationId = prodOrdRouteOperation.get("OperationId").asText();
                    StgWorkOrderRouteHeader stgWorkOrderRouteHeader = populateRouteHeaderFromJSON(prodOrdRouteOperation, agentInfo);
                    StgWorkOrderOperationSteps stgWorkOrderOperationSteps
                            = interfaceD365ViewsToTipQaDAO.populateOperationStepsFromJSON(prodOrdRouteOperation, logDTO.getAgentInfo());
                    stgWorkOrderOperationSteps.setOperationCode(StringUtils.upperCase(stgWorkOrderOperationSteps.getOperationCode()));
                    String operationName = opIdOpNameMap.get(operationId);
                    if (isNullorEmpty(operationName)) {
                        GOperation gOperation = stgOperationDAO.getGOperation(operationId, agentInfo.getBusinessUnit());
                        if (!isNull(gOperation)) {
                            operationName = gOperation.getOperationDesc();
                        }
                    }
                    stgWorkOrderOperationSteps.setOperationDesc(operationName);
                    stgWorkOrderOperationSteps.setStepOrderDesc(operationName);
                    hostWoRouteHeaderList.put(prodId, stgWorkOrderRouteHeader);
                    if (!isNullorEmpty(operationId) && !isNull(opIdAccRelMap.get(operationId))) {
                        String accountCode = opIdAccRelMap.get(operationId).get("AccountCode").asText();
                        String orderType = opIdAccRelMap.get(operationId).get("OrderType").asText();
                        if (!isNullorEmpty(accountCode) && !isNullorEmpty(orderType)) {
                            stgWorkOrderOperationSteps.setOpControlInspection("T");
                        } else {
                            stgWorkOrderOperationSteps.setOpControlInspection("F");
                        }
                    } else {
                        stgWorkOrderOperationSteps.setOpControlInspection("F");
                    }

                    if (!hostWoOperationStepsListMap.containsKey(prodId)) {
                        hostWoOperationStepsListMap.put(prodId,new ArrayList<>());
                    }
                    hostWoOperationStepsListMap.get(prodId).add(stgWorkOrderOperationSteps);
                }

                List<StgWorkOrderRouteHeader> sortedHostWoRouteHeaderList =
                        hostWoRouteHeaderList.entrySet().stream()
                                .sorted(Map.Entry.comparingByValue(compareFunctionForWoRouteHeader()))
                                .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgWorkOrderRouteHeader stgWorkOrderRouteHeader : sortedHostWoRouteHeaderList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgWorkOrderRouteHeader.setHostLastImportDate(hostLastImportDate);
                    response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWorkOrderRouteHeader, true,
                            logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                    numberOfRoutingRecInsertedIntoStgTbl++;
                    for (StgWorkOrderOperationSteps stgWorkOrderOperationSteps : hostWoOperationStepsListMap.get(stgWorkOrderRouteHeader.getWorkOrder())) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        stgWorkOrderOperationSteps.setHostLastImportDate(hostLastImportDate);
                        stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId());
                        response = stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
                        numberOfRoutingOpRecInsertedIntoStgTbl++;
                    }
                    Date hostRecordDate = stgWorkOrderRouteHeader.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }

            } finally {
                utilDAO.addCountInStgProcessedRecord(logDTO.getProcessedStgRecordCountList(),
                        EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_ROUTING.getValue(), numberOfRoutingRecInsertedIntoStgTbl);
                utilDAO.addCountInStgProcessedRecord(logDTO.getProcessedStgRecordCountList(),
                        EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_ROUTING_OPERATION.getValue(), numberOfRoutingOpRecInsertedIntoStgTbl);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentWorkOrderROuting", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order Routing", logDTO);
        }
        return response;
    }

    private Boolean processAgentWorkOrderBom(InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, List<StgWorkOrder>> bomConfigIdToWorkOrderList) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        int totalBomUpperRecCount = 0;
        int totalBomLowerRecCount = 0;
        try {
            agentLog.pushNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER_BOM", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();

            try {
                // handle BOM upper records
                Map<String, List<StgBomUpper>> hostBomUpperList = getHostWorkOrderBomUpperList(lastRan, interfaceAgentLogDTO, agentInfo,
                        bomConfigIdToWorkOrderList);
                List<StgBomUpper> allHostBomUpper = hostBomUpperList.values().stream()
                        .flatMap(List::stream)
                        .collect(Collectors.toList());
                List<StgBomUpper> sortedHostBomUpperList = allHostBomUpper.stream()
                        .sorted((entry1, entry2) -> utilService.nullComparison(
                                entry1.getHostLastModifiedDate(),
                                entry2.getHostLastModifiedDate()
                        )).collect(Collectors.toList());

                for(StgBomUpper stgBomUpper: sortedHostBomUpperList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgBomUpper.setHostLastImportDate(hostLastImportDate);
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Bom record: " + stgBomUpper.getUlPartNumber());
                    response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, interfaceAgentLogDTO.getLogs()); // TODO: check
                    totalBomUpperRecCount++;

                    Date hostRecordDate = stgBomUpper.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }

                // handle BOM lower records
                Map<String, List<StgBomLower>> hostBomLowerList = getHostWorkOrderBomLowerList(hostBomUpperList, lastRan, interfaceAgentLogDTO, agentInfo);
                List<StgBomLower> allHostBomLower = hostBomLowerList.values().stream()
                        .flatMap(List::stream)
                        .collect(Collectors.toList());
                List<StgBomLower> sortedHostBomLowerList = allHostBomLower.stream()
                        .sorted((entry1, entry2) -> utilService.nullComparison(
                                entry1.getLlHostLastModifiedDate(),
                                entry2.getLlHostLastModifiedDate()
                        )).collect(Collectors.toList());
                for(StgBomLower stgBomLower: sortedHostBomLowerList){
                    if(AgentUtil.shouldForceStopAgent(agentInfo)){
                        break;
                    }
                    stgBomLower.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                    response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                    totalBomLowerRecCount++;
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentBom", interfaceAgentLogDTO);

        } finally {
            completeAgentLogForAgent("Bom", interfaceAgentLogDTO);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_UPPER.getValue(), totalBomUpperRecCount);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_LOWER.getValue(), totalBomLowerRecCount);
        }
        return response;
    }

    public Boolean processWorkOrderBomLower(AgentInfoDTO agentInfo, long logId, D365ToQAOptions agentOptions, List<AgentLogDTO> logs,
                                            StgWorkOrder workOrder, String viewName, long bomUpperId, InterfaceAgentLogDTO interfaceAgentLogDTO) {
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Started Work Order Bom Lower", logs);
        Boolean response = false;
        int totalProcessedBomLower = 0;
        try {
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                List<Object[]> hostWoBomLowerList = null; // = interfaceDeltekToTipQaDAO.getHostWorkOrderBomLowers(sessionFactoryDeltek, agentOptions, viewName, workOrder);
                for (Object[] lowerQueryResult : hostWoBomLowerList) {
                    ObjectMapper objectMapper = new ObjectMapper();
                    JsonNode bomLowerJson = objectMapper.createObjectNode(); // TODO: populate through API
                    // StgBomLower stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerJson, agentInfo);
                    // stgBomLower.setBomUpperId(bomUpperId);
                    //populateBomLowerIdFromView(workOrder, stgBomLower, lowerQueryResult);
                    //response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
                    if (response) {
                        totalProcessedBomLower++;
                    }
                }
            }
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceD365ToTipQAService.processWorkOrderBomLower Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceD365ToTipQAService.processWorkOrderBomLower Exception: ", e);

        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Order Bom Lower", logs);
            if (totalProcessedBomLower > 0) {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_BOM_LOWER.getValue(), totalProcessedBomLower);
            }
        }
        return response;
    }

    private List<StgRouting> getSortedHostRoutingList(AgentInfoDTO agentInfo, InterfaceAgentLogDTO interfaceAgentLogDTO, Date lastRan) throws Exception {
        D365RestService restService = getD365RestService(agentInfo);
        Map<String, Map<String, StgRouting>> hostRoutingList = new HashMap<>(); // <RouteId, <OperationId, StgRouting>> -> since we are getting multiple operationId for same routeId

        String routeOperationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ROUTE_OPERATION,lastRan, agentInfo, true);
        ArrayNode routeOperationList = getHostRecords(restService, routeOperationUrl, interfaceAgentLogDTO);
        for(JsonNode routeOperation: routeOperationList) {
            String routeId = routeOperation.get("RouteId").asText();
            String operationId = routeOperation.get("OperationId").asText();
            if(StringHelper.isNullorEmpty(routeId) || StringHelper.isNullorEmpty(operationId)){
                continue;
            }
            if(!hostRoutingList.containsKey(routeId)){
                hostRoutingList.put(routeId, new HashMap<>());
            }
            if(!hostRoutingList.get(routeId).containsKey(operationId)){
                StgRouting stgRouting = new StgRouting();
                stgRouting.generateDefaultValues(agentInfo);
                stgRouting.setRoutingSequenceId(1L);
                stgRouting.setSupersedePrev("F");
                stgRouting.setLaunchExternalType("N");
                stgRouting.setAltOperation("N");
                stgRouting.setRouteType("S");
                stgRouting.setRouteReleased("F");
                stgRouting.setRouteNumber(1L);
                hostRoutingList.get(routeId).put(operationId, stgRouting);
            }
            StgRouting stgRouting = interfaceD365ViewsToTipQaDAO.populateRoutingFromJSON(EnumTypes.D365_AGENT_TABLE.ROUTE_OPERATION, hostRoutingList.get(routeId).get(operationId), routeOperation);
            hostRoutingList.get(routeId).put(operationId, stgRouting);
        }

        String routeVersionV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ROUTE_VERSION, lastRan, agentInfo, true);
        ArrayNode routeVersionV2List = getHostRecords(restService, routeVersionV2Url, interfaceAgentLogDTO);
        for (JsonNode routeNode: routeVersionV2List) {
            String routeId = routeNode.get("RouteId").asText();
            if(!hostRoutingList.containsKey(routeId)){
                continue;
            }
            for(String operationId: hostRoutingList.get(routeId).keySet()){
                StgRouting stgRouting = interfaceD365ViewsToTipQaDAO.populateRoutingFromJSON(EnumTypes.D365_AGENT_TABLE.ROUTE_VERSION, hostRoutingList.get(routeId).get(operationId), routeNode);
                hostRoutingList.get(routeId).put(operationId, stgRouting);
            }
        }



        String operationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION, lastRan, agentInfo, true);
        ArrayNode operationList = getHostRecords(restService, operationUrl, interfaceAgentLogDTO);
        Map<String, String> opNameIdMapping = new HashMap<>(); // <OperationName, OperationId>
        for(JsonNode operation: operationList) {
            String operationId = operation.get("OperationId").asText();
            if(StringHelper.isNullorEmpty(operationId)){
                continue;
            }
            for(String routeId: hostRoutingList.keySet()){
                if(hostRoutingList.get(routeId).containsKey(operationId)){
                    StgRouting stgRouting = interfaceD365ViewsToTipQaDAO.populateRoutingFromJSON(EnumTypes.D365_AGENT_TABLE.OPERATION, hostRoutingList.get(routeId).get(operationId), operation);
                    if(!StringHelper.isNullorEmpty(stgRouting.getOperationDesc())){
                        opNameIdMapping.put(stgRouting.getOperationDesc(), operationId);
                    }
                    hostRoutingList.get(routeId).put(operationId, stgRouting);
                }
            }
        }

//        The mapping described this API to set WorkOrder.
//        but the field used to set the property is the same as the field used to create relation with RouteOperationV2 API
//        so we can use the value from RouteOperationV2 API directly, instead of making another API request.
//        String productionOrderUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS, lastRan, agentInfo, true);
//        ArrayNode productionOrderList = getHostRecords(restService, productionOrderUrl, interfaceAgentLogDTO);

//        don't see any necessity for this API if we are going to use OPERATIONS API for mapping anyway
//        String routeOperationPropertiesUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_ROUTE_OPERATION_PROPERTIES_RESOURCE_REQUIREMENT_ENTITY, lastRan, agentInfo);
//        ArrayNode routeOperationPropertiesList = getHostRecords(restService, routeOperationPropertiesUrl, interfaceAgentLogDTO);

        String resourceEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_RESOURCE_ENTITY, lastRan, agentInfo, true);
        ArrayNode resourceEntityList = getHostRecords(restService, resourceEntityUrl, interfaceAgentLogDTO);
        for(JsonNode resourceEntity: resourceEntityList) {
            String resourceEntityName = resourceEntity.get("Name").asText();
            if(StringHelper.isNullorEmpty(resourceEntityName)){
                continue;
            }
            String operationId = opNameIdMapping.get(resourceEntityName);
            if(StringHelper.isNullorEmpty(operationId)){
                continue;
            }
            for(String routeId: hostRoutingList.keySet()){
                if(hostRoutingList.get(routeId).containsKey(operationId)){
                    StgRouting stgRouting = interfaceD365ViewsToTipQaDAO.populateRoutingFromJSON(EnumTypes.D365_AGENT_TABLE.TT_RESOURCE_ENTITY, hostRoutingList.get(routeId).get(operationId), resourceEntity);
                    hostRoutingList.get(routeId).put(operationId, stgRouting);
                }
            }
        }

        List<StgRouting> stgRoutingList = new ArrayList<>();
        for(String routeId: hostRoutingList.keySet()){
            stgRoutingList.addAll(hostRoutingList.get(routeId).values());
        }
        stgRoutingList.sort((a, b) -> utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate()));
        stgRoutingList.forEach(stgRouting -> stgRouting.setOperationCode(stgRouting.getOperationCode().toUpperCase())); // since we are saving operation code in uppercase

        return stgRoutingList;
    }

    @Override
    public Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;

        try {
            AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
            agentLog.pushNextAgentLog(interfaceAgentLogDTO.getLogId(), agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(interfaceAgentLogDTO.getLogId(), agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Routing filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date latestHostLastModifiedDate = null;
            Date currentUTCDate = dateUtils.getCurrentUTCDate();

            try {
                List<StgRouting> sortedHostRoutingList = getSortedHostRoutingList(agentInfo, interfaceAgentLogDTO, lastRan);
                for (StgRouting stgRouting: sortedHostRoutingList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    stgRouting.setHostLastImportDate(currentUTCDate);
                    response = stgRoutingDAO.saveRouting(stgRouting, true, interfaceAgentLogDTO.getLogId(), agentInfo, interfaceAgentLogDTO.getLogs());
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Routing record: " + stgRouting.getRouteCode());
                    if (stgRouting.getHostLastModifiedDate() != null) {
                        latestHostLastModifiedDate = stgRouting.getHostLastModifiedDate();
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, latestHostLastModifiedDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentRouting", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Routing", interfaceAgentLogDTO);
        }
        return response;
    }
    
    @Override
    public Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = processPoLine(interfaceAgentLogDTO);
        return response;
    }
    
    public Boolean processPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(d365ToQAOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "PO Line filter 'companyID' is empty");
                return false;
            }
    
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            Date currentDate = null;
            D365RestService restService = getD365RestService(agentInfo);
            String purchaseOrderHeaderV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_HEADER_V2, lastRan, agentInfo, true);
            String purchaseOrderlineV2Url  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_LINE_V2, lastRan, agentInfo, true);
            String qualityAssociationEntityUrl  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_QUALITY_ASSOCIATION_ENTITY, lastRan, agentInfo, true);
    
            purchaseOrderlineV2Url = addWareHouseFilter(d365ToQAOptions, purchaseOrderlineV2Url, "ReceivingWarehouseId");
            try {
                ArrayNode hostpurchaseOrderHeaders = getHostRecords(restService, purchaseOrderHeaderV2Url, logDTO);
                ArrayNode hostPurchaseOrderlines = getHostRecords(restService, purchaseOrderlineV2Url, logDTO);
                ArrayNode hostTTQualityAssociationEntities = getHostRecords(restService, qualityAssociationEntityUrl, logDTO);
                Map<String, StgPoLineItem> hostPoLineList = new HashMap<>();
                Map<String, StgPoLineItem> hostPoLineListFromHeader = new HashMap<>();
                Map<String, Date> partNumberUpdateMap = new HashMap<>();
                Map<String, String> partNumberInspRequiredMap = new HashMap<>();
        
                for (JsonNode poHeaderObject : hostpurchaseOrderHeaders) {
                    String purchaseOrderNumber = poHeaderObject.get("PurchaseOrderNumber").asText();
                    if (!hostPoLineListFromHeader.containsKey(purchaseOrderNumber)) {
                        StgPoLineItem stgPoLineItem = new StgPoLineItem();
                        hostPoLineListFromHeader.put(purchaseOrderNumber, stgPoLineItem);
                    }
                    StgPoLineItem stgPoLineItem = interfaceD365ViewsToTipQaDAO.populatePoLineFromJSON(poHeaderObject,
                            hostPoLineListFromHeader.get(purchaseOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_HEADER_V2);
            
                    hostPoLineListFromHeader.put(purchaseOrderNumber, stgPoLineItem);
                }
        
                for (JsonNode poLineObject : hostPurchaseOrderlines) {
                    String purchaseOrderNumber = poLineObject.get("PurchaseOrderNumber").asText();
                    if (!hostPoLineListFromHeader.containsKey(purchaseOrderNumber)) {
                        // Since We are filtering base on HostLastModifiedDate value from the Header table,
                        // we are only joining data with reference to that table
                        continue;
                    }
                    
                    StgPoLineItem stgPoLineItem = interfaceD365ViewsToTipQaDAO.populatePoLineFromJSON(poLineObject,
                            hostPoLineListFromHeader.get(purchaseOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_LINE_V2);
            
                    hostPoLineList.put(purchaseOrderNumber, stgPoLineItem);
                    partNumberInspRequiredMap.put(stgPoLineItem.getPartNumber(), "F");
                }
    
                for (JsonNode qualityAssociationObj : hostTTQualityAssociationEntities) {
                    String itemRelation = qualityAssociationObj.get("ItemRelation").asText();
                    if (!partNumberInspRequiredMap.containsKey(itemRelation)) {
                        // Since We are filtering base on HostLastModifiedDate value from the Header table,
                        // we are only joining data with reference to that table
                        continue;
                    }
                    
                    Date dateModified = new Date(qualityAssociationObj.get("ModifiDateTime").asLong());
                    if (!partNumberUpdateMap.containsKey(itemRelation)
                                || partNumberUpdateMap.get(itemRelation).before(dateModified)) {
                        partNumberUpdateMap.put(itemRelation, dateModified);
                        partNumberInspRequiredMap.put(itemRelation,
                                interfaceD365ViewsToTipQaDAO.findInspectionRequired(qualityAssociationObj));
                    }
                }
        
                List<StgPoLineItem> sortedHostPoLineList =
                        hostPoLineList.entrySet().stream()
                                .sorted(Map.Entry.comparingByValue(compareFunctionForPoLine()))
                                .map(item -> item.getValue()).collect(Collectors.toList());
        
                for (StgPoLineItem stgPoLineItem : sortedHostPoLineList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    stgPoLineItem.generateDefaultValues(agentInfo);
                    stgPoLineItem.setReleaseNum(0L);
                    stgPoLineItem.setShipmentNum(1L);
                    stgPoLineItem.setPurchaseType("O");
                    stgPoLineItem.setHostLastImportDate(hostLastImportDate);
                    
                    if (partNumberInspRequiredMap.containsKey(stgPoLineItem.getPartNumber())) {
                        stgPoLineItem.setInspRequired(partNumberInspRequiredMap.get(stgPoLineItem.getPartNumber()));
                    } else {
                        stgPoLineItem.setInspRequired("F");
                    }
    
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "POLine record: " + stgPoLineItem.getPoNumber());
                    
                    response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logDTO.getLogs());
            
                    Date hostRecordDate = stgPoLineItem.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
            
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");
    
            //po line item clause
            response &= processSubAgentPoLineItemClause(interfaceAgentLogDTO);
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentPoLine", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Line", interfaceAgentLogDTO);
        }
        return response;
    }
    
    private Boolean processSubAgentPoLineItemClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
    
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started PoLineItemClause");
        
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PO_LINE_CLAUSE", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            Date currentDate = null;
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            D365RestService restService = getD365RestService(agentInfo);
            String purchaseOrderLineV2Url  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_LINE_V2, lastRan, agentInfo, true);
            String purchaseOrderLineNotesUrl  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_ORDER_LINE_NOTES, lastRan, agentInfo, true);
    
            purchaseOrderLineV2Url = addWareHouseFilter(d365ToQAOptions, purchaseOrderLineV2Url, "ReceivingWarehouseId");
            try {
                ArrayNode hostPurchaseOrderLines = getHostRecords(restService, purchaseOrderLineV2Url, logDTO);
                ArrayNode hostPurchaseOrderLineNotes = getHostRecords(restService, purchaseOrderLineNotesUrl, logDTO);
                Map<String, StgPoLineItemClause> hostPoLineItemClauseList = new HashMap<>();
                Map<String, StgPoLineItemClause> hostPoLineItemClauseListFromNotes = new HashMap<>();

                for (JsonNode poLineObject : hostPurchaseOrderLines) {
                    String purchaseOrderNumber = poLineObject.get("PurchaseOrderNumber").asText();
                    if (!hostPoLineItemClauseList.containsKey(purchaseOrderNumber)) {
                        StgPoLineItemClause stgPoLineItem = new StgPoLineItemClause();
                        hostPoLineItemClauseList.put(purchaseOrderNumber, stgPoLineItem);
                    }

                    StgPoLineItemClause stgPoLineItemClause = interfaceD365ViewsToTipQaDAO.populatePoLineItemClauseFromJSON(
                            poLineObject, hostPoLineItemClauseList.get(purchaseOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.PURCHASE_ORDER_LINE_V2);

                    hostPoLineItemClauseList.put(purchaseOrderNumber, stgPoLineItemClause);
                }

                for (JsonNode poLineNoteObject : hostPurchaseOrderLineNotes) {
                    String purchaseOrderNumber = poLineNoteObject.get("PurchId").asText();
                    String clauseCode = poLineNoteObject.get("TypeId").asText();
                    if (isNullorEmpty(clauseCode) || !hostPoLineItemClauseList.containsKey(purchaseOrderNumber)) {
                        // Since We are filtering base on HostLastModifiedDate value from the Line Notes table,
                        // we are only joining data with reference to that table
                        // also clause code is a not nullable field in Base table
                        // so we are ignoring records where clause code is not populated
                        continue;
                    }
                    StgPoLineItemClause stgPoLineItemClause = interfaceD365ViewsToTipQaDAO.populatePoLineItemClauseFromJSON(
                            poLineNoteObject, hostPoLineItemClauseList.get(purchaseOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_ORDER_LINE_NOTES);

                    hostPoLineItemClauseListFromNotes.put(purchaseOrderNumber, stgPoLineItemClause);
                }
            
                List<StgPoLineItemClause> sortedHostPoLineClausesItemList =
                        hostPoLineItemClauseListFromNotes.entrySet().stream()
                                .sorted(Map.Entry.comparingByValue(compareFunctionForPoLineItemClause()))
                                .map(item -> item.getValue()).collect(Collectors.toList());
            
                for (StgPoLineItemClause stgPoLineItemClause : sortedHostPoLineClausesItemList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                
                    stgPoLineItemClause.generateDefaultValues(agentInfo);
                    stgPoLineItemClause.setReleaseNum(0L);
                    stgPoLineItemClause.setShipmentNum(1L);
                    stgPoLineItemClause.setHostLastImportDate(hostLastImportDate);
                
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "POLine Item Clause record: " + stgPoLineItemClause.getPoNumber());
                
                    response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logDTO.getLogs());
                
                    Date hostRecordDate = stgPoLineItemClause.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
            
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentPoLineItemClause", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PoLineItemClause", interfaceAgentLogDTO);
        }
        return response;
    }
    
    @Override
    Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
                return false;
            }
            
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String vendorUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.VENDOR, lastRan, agentInfo, true);
            try {
                ArrayNode hostVendors = getHostRecords(restService, vendorUrl, logDTO);
                List<Pair<JsonNode, StgVendor>> hostVendorList = new ArrayList<>();

                for (JsonNode vendorObject : hostVendors) {
                    hostVendorList.add(new Pair<>(vendorObject, interfaceD365ViewsToTipQaDAO.populateVendorFromJSON(vendorObject, agentInfo)));
                }

                Collections.sort(hostVendorList, compareFunctionForVendor());

                for (Pair<JsonNode, StgVendor> hostVendorPair : hostVendorList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    StgVendor stgVendor = hostVendorPair.getRight();
                    JsonNode vendorJsonNode = hostVendorPair.getLeft();

                    stgVendor.setHostLastImportDate(hostLastImportDate);

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Vendor record: " + stgVendor.getVName());
                    response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logDTO.getLogs());

                    response = processSubAgentVendorSites(vendorJsonNode, logDTO);

                    Date hostRecordDate = stgVendor.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentVendor", logDTO);
        } finally {
            completeAgentLogForAgent("Vendor", logDTO);
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(JsonNode vendorSitesJson, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgVendorSites stgVendorSites = interfaceD365ViewsToTipQaDAO.populateVendorSitesFromJSON(vendorSitesJson, logDTO.getAgentInfo());
            stgVendorSites.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Vendor Sites record: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode());
            response = stgVendorDAO.saveVendorSites(stgVendorSites, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentVendorSites", logDTO);
            throw ex;
        }
        return response;
    }

    @Override
    Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        int totalBomUpperRecCount = 0;
        int totalBomLowerRecCount = 0;
        try {
            agentLog.pushNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date lastHostRecordDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();

            try {
                // handle BOM upper records
                Map<String, StgBomUpper> hostBomUpperList = getHostBomUpperList(interfaceAgentLogDTO, agentInfo, lastRan);
                List<StgBomUpper> sortedHostBomUpperList = hostBomUpperList.entrySet().stream()
                                .sorted((entry1, entry2) -> utilService.nullComparison(
                                        entry1.getValue().getHostLastModifiedDate(),
                                        entry2.getValue().getHostLastModifiedDate()
                                )).map(Map.Entry::getValue).toList();

                for(StgBomUpper stgBomUpper: sortedHostBomUpperList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgBomUpper.setHostLastImportDate(hostLastImportDate);
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Bom record: " + stgBomUpper.getUlPartNumber());
                    response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                    totalBomUpperRecCount++;

                    Date hostRecordDate = stgBomUpper.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        lastHostRecordDate = hostRecordDate;
                    }
                }

                // handle BOM lower records
                List<StgBomLower> sortedHostBomLowerList = getSortedHostBomLowerList(hostBomUpperList, lastRan, interfaceAgentLogDTO, agentInfo);
                for(StgBomLower stgBomLower: sortedHostBomLowerList){
                    if(AgentUtil.shouldForceStopAgent(agentInfo)){
                        break;
                    }
                    stgBomLower.setHostLastImportDate(hostLastImportDate);
                    response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                    totalBomLowerRecCount++;
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, lastHostRecordDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentBom", interfaceAgentLogDTO);

        } finally {
            completeAgentLogForAgent("Bom", interfaceAgentLogDTO);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_UPPER.getValue(), totalBomUpperRecCount);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_LOWER.getValue(), totalBomLowerRecCount);
        }
        return response;
    }

    private Map<String, StgBomUpper> getHostBomUpperList(InterfaceAgentLogDTO interfaceAgentLogDTO, AgentInfoDTO agentInfo, Date lastRan) throws Exception {
        D365RestService restService = getD365RestService(agentInfo);
        String bomUpperV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.BOMUPPERSVERSIONV3, lastRan, agentInfo, true);
        ArrayNode hostBomUppers = getHostRecords(restService, bomUpperV3Url, interfaceAgentLogDTO);
        Map<String, StgBomUpper> hostBomUpperList = new HashMap<>();

        for (JsonNode bomUpperObject: hostBomUppers) {
            String bomId = bomUpperObject.get("BOMId").asText();
            if (!hostBomUpperList.containsKey(bomId)) {
                StgBomUpper stgBomUpper = new StgBomUpper();
                hostBomUpperList.put(bomId, stgBomUpper);
            }
            interfaceD365ViewsToTipQaDAO.populateBomUpperFromJSON(bomUpperObject, hostBomUpperList.get(bomId), agentInfo, false, null);
        }

        return hostBomUpperList;
    }

    private List<StgBomLower> getSortedHostBomLowerList(Map<String, StgBomUpper> hostBomUpperList, Date lastRan, InterfaceAgentLogDTO interfaceAgentLogDTO, AgentInfoDTO agentInfo) throws Exception {
        D365RestService restService = getD365RestService(agentInfo);
        Map<String, List<StgBomLower>> hostBomLowerList = new HashMap<>();

        // fetch and process BOM Lower records from BOMLOWERLINESV3 API
        String bomLowerV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.BOMLOWERLINESV3, lastRan, agentInfo, true);
        ArrayNode bomLowerV3Records = getHostRecords(restService, bomLowerV3Url, interfaceAgentLogDTO);
        Map<String, String> itemNumberBomIdRelation = new HashMap<>(); // <ItemNumber, BomId>
        for (JsonNode bomLowerObject: bomLowerV3Records) {
            String bomId = bomLowerObject.get("BOMId").asText();
            if (!hostBomUpperList.containsKey(bomId)) {
                // if BOM upper do not have any record with this ID, there is no point saving this BOM lower
                continue;
            }
            if(!hostBomLowerList.containsKey(bomId)){
                hostBomLowerList.put(bomId, new ArrayList<>());
            }
            StgBomLower stgBomLower = new StgBomLower();
            stgBomLower.setBomUpperId(hostBomUpperList.get(bomId).getBomUpperId());
            // set default values
            stgBomLower.generateDefaultValues(agentInfo);
            stgBomLower.setTraceByReceiverNumber("F");
            stgBomLower.setTraceByUid("F");
            stgBomLower.setTraceByHeatCode("F");
            stgBomLower.setTraceByShelfLife("F");
            stgBomLower.setTraceByWorkOrder("F");
            stgBomLower.setTraceByDateCode("F"); // this value will be modified by API response, if the response has value
            stgBomLower.setTimeControlledItem("F");
            stgBomLower.setSoftwareRequired("F");
            stgBomLower.setItemType("F");
            stgBomLower.setSoftwareType("N");
            stgBomLower.setAttachmentGrp(0);
            stgBomLower.setLlComponentRelease("T");
            // populate data from api response
            stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.BOMLOWERLINESV3);
            hostBomLowerList.get(bomId).add(stgBomLower);
            if(StringUtils.isNotEmpty(bomLowerObject.get("ItemNumber").asText())){
                GItemMaster itemMaster = itemDAO.getItemMaster(stgBomLower.getLlPartNumber(), Collections.singletonList(stgBomLower.getBusinessUnit()));
                if(!isNull(itemMaster)){
                    stgBomLower.setTraceBySerialNumber(itemMaster.getTraceBySerialNumber());
                    stgBomLower.setTraceByLotCode(itemMaster.getTraceByLotCode());
                    stgBomLower.setTraceByDateCode(itemMaster.getTraceByDateCode());
                } else {
                    itemNumberBomIdRelation.put(bomLowerObject.get("ItemNumber").asText(), bomId);
                }
            }
        }

        // fetch and process BOM Lower records from PRODUCTIONORDERS API
        // This API is used only for setting TraceByWorkOrder.
        // but we are setting default value for this field
        // see TFS: 2039426 to know why
//        String productionOrdersUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTIONORDERS, lastRan, agentInfo, true);
//        ArrayNode productionOrdersRecords = getHostRecords(restService, productionOrdersUrl, interfaceAgentLogDTO);
//        for (JsonNode bomLowerObject: productionOrdersRecords) {
//            String bomLowerId = bomLowerObject.get("SourceBOMId").asText();
//            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
//                StgBomLower stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, hostBomLowerList.get(bomLowerId), EnumTypes.D365_AGENT_TABLE.PRODUCTIONORDERS);
//                hostBomLowerList.put(bomLowerId, stgBomLower);
//            }
//        }

        // fetch and process BOM Lower records from RELEASEDPRODUCTSV2 API
        // we are not using any fields from this API to populate BOM Lower. only creating relation to other APIs
        String releasedProductsV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RELEASEDPRODUCTSV2, lastRan, agentInfo, true);
        ArrayNode releasedProductsRecords = getHostRecords(restService, releasedProductsV2Url, interfaceAgentLogDTO);
        Map<String, String> trackingDimensionGroupNameBomIdRelation = new HashMap<>(); // <TrackingDimensionGroupName, BomId>
        Map<String, String> batchNumberGroupCodeBomIdRelation = new HashMap<>(); // <BatchNumberGroupCode, BomId>
        for (JsonNode bomLowerObject: releasedProductsRecords) {
            String itemNumber = bomLowerObject.get("ItemNumber").asText();
            if(StringUtils.isEmpty(itemNumber)){
                continue;
            }
            String bomLowerId = itemNumberBomIdRelation.get(itemNumber);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                if(StringUtils.isNotEmpty(bomLowerObject.get("TrackingDimensionGroupName").asText())){
                    trackingDimensionGroupNameBomIdRelation.put(bomLowerObject.get("TrackingDimensionGroupName").asText(), bomLowerId);
                }
                if(StringUtils.isNotEmpty(bomLowerObject.get("BatchNumberGroupCode").asText())){
                    batchNumberGroupCodeBomIdRelation.put(bomLowerObject.get("BatchNumberGroupCode").asText(), bomLowerId);
                }
            }
        }

        // fetch and process BOM Lower records from TRACKINGDIMENSIONGROUPS API
        String trackingDimensionGroupsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TRACKINGDIMENSIONGROUPS, lastRan, agentInfo);
        ArrayNode trackingDimensionGroupsRecords = getHostRecords(restService, trackingDimensionGroupsUrl, interfaceAgentLogDTO);
        for (JsonNode bomLowerObject: trackingDimensionGroupsRecords) {
            String groupName = bomLowerObject.get("GroupName").asText();
            if(StringUtils.isEmpty(groupName)){
                continue;
            }
            String bomLowerId = trackingDimensionGroupNameBomIdRelation.get(groupName);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                for(StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.TRACKINGDIMENSIONGROUPS);
                }
            }
        }

        // fetch and process BOM Lower records from TRACKINGNUMBERGROUPENTITY API
        String trackingNumberGroupEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TRACKINGNUMBERGROUPENTITY, lastRan, agentInfo, true);
        ArrayNode trackingNumberGroupEntityRecords = getHostRecords(restService, trackingNumberGroupEntityUrl, interfaceAgentLogDTO);
        for (JsonNode bomLowerObject: trackingNumberGroupEntityRecords) {
            String numGroupId = bomLowerObject.get("NumGroupId").asText();
            if(StringUtils.isEmpty(numGroupId)){
                continue;
            }
            String bomLowerId = batchNumberGroupCodeBomIdRelation.get(numGroupId);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                for(StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.TRACKINGNUMBERGROUPENTITY);
                }
            }
        }

        List<StgBomLower> sortedHostBomLowerList = new ArrayList<>();
        for(List<StgBomLower> stgBomLowerList: hostBomLowerList.values()){
            sortedHostBomLowerList.addAll(stgBomLowerList);
        }
        sortedHostBomLowerList.sort((entry1, entry2) -> utilService.nullComparison(entry1.getLlHostLastModifiedDate(), entry2.getLlHostLastModifiedDate()));

        return sortedHostBomLowerList;
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Project filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String projectUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PROJECT, lastRan, agentInfo, true);
            String projectManagementUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PROJECT_MANAGEMENT, lastRan, agentInfo, true);

            try {
                ArrayNode hostProjects = getHostRecords(restService, projectUrl, logDTO);
                ArrayNode hostProjectManagements = getHostRecords(restService, projectManagementUrl, logDTO);
                Map<String, StgProject> hostProjectList = new HashMap<>();

                for (JsonNode projectObject : hostProjectManagements) {
                    String projectId = projectObject.get("ProjectId").asText();
                    if (!hostProjectList.containsKey(projectId)) {
                        StgProject stgProject = new StgProject();
                        hostProjectList.put(projectId, stgProject);
                    }
                    StgProject stgProject = populateProjectFromJSON(projectObject, hostProjectList.get(projectId),
                            EnumTypes.D365_AGENT_TABLE.PROJECT_MANAGEMENT);

                    hostProjectList.put(projectId, stgProject);
                }

                for (JsonNode projectObject : hostProjects) {
                    String projectId = projectObject.get("ProjId").asText();
                    if (!hostProjectList.containsKey(projectId)) {
                        // Since We are filtering base on HostLastModifiedDate value from the Task Management table,
                        // we are only joining data with reference to that table
                        continue;
                    }

                    StgProject stgProject = populateProjectFromJSON(projectObject, hostProjectList.get(projectId),
                            EnumTypes.D365_AGENT_TABLE.PROJECT);

                    hostProjectList.put(projectId, stgProject);
                }

                List<StgProject> sortedHostProjectList =
                        hostProjectList.entrySet().stream()
                                       .sorted(Map.Entry.comparingByValue(compareFunctionForProject()))
                                       .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgProject stgProject : sortedHostProjectList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgProject.generateDefaultValues(agentInfo);
                    stgProject.setUseProjMrbAppr("F");
                    stgProject.setHostLastImportDate(hostLastImportDate);

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Project record: " + stgProject.getProject());

                    response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logDTO.getLogs());

                    Date hostRecordDate = stgProject.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentProject", logDTO);
        } finally {
            completeAgentLogForAgent("Project", logDTO);
        }
        return response;
    }

    private StgProject populateProjectFromJSON(JsonNode projectObject, StgProject stgProject, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if (EnumTypes.D365_AGENT_TABLE.PROJECT.equals(agentName)) {
            stgProject.setProject(projectObject.get("ProjId").asText());
            stgProject.setProjectDesc(projectObject.get("Name").asText());
            stgProject.setContract(projectObject.get("ProjInvoiceProjId").asText());
        } else {
            stgProject.setTaskNumber(projectObject.get("WBSID").asText());
            stgProject.setTaskName(projectObject.get("TaskName").asText());
            stgProject.setTaskId(projectObject.get("TaskId").asLong());
            stgProject.setHostLastImportDate(getDateObjectFromHostRecord(projectObject.get("CreatDateTime")));
            stgProject.setHostOrganization(projectObject.get("dataAreaId").asText());
            stgProject.setHostLastModifiedDate(getDateObjectFromHostRecord(projectObject.get("ModifiDateTime")));
        }
        return stgProject;
    }

    private Date getDateObjectFromHostRecord(JsonNode nodeObj) throws ParseException {
        Date date;
        String dateTimeString = nodeObj.asText();
        dateTimeString = dateTimeString.substring(0, dateTimeString.length() - 1);

        try {
            date = timeStampFormatter.parse(dateTimeString);
        } catch (Exception ex) {
            date = timeStampFormatterForHost.parse(dateTimeString);
        }
        return date;
    }

    private Comparator<StgProject> compareFunctionForProject() {
        Comparator<StgProject> comparator = new Comparator<StgProject>() {
            @Override
            public int compare(StgProject appr1, StgProject appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgWoPickList> compareFunctionForPickList() {
        Comparator<StgWoPickList> comparator = new Comparator<StgWoPickList>() {
            @Override
            public int compare(StgWoPickList appr1, StgWoPickList appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgSerialAssign> compareFunctionForSnAssignList() {
        Comparator<StgSerialAssign> comparator = new Comparator<StgSerialAssign>() {
            @Override
            public int compare(StgSerialAssign appr1, StgSerialAssign appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgRepairOrder> compareFunctionForRepairOrder(){
        Comparator<StgRepairOrder> comparator = new Comparator<StgRepairOrder>() {
            @Override
            public int compare(StgRepairOrder appr1, StgRepairOrder appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgWorkOrder> compareFunctionForWorkOrder() {
        Comparator<StgWorkOrder> comparator = new Comparator<StgWorkOrder>() {
            @Override
            public int compare(StgWorkOrder appr1, StgWorkOrder appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgWorkOrderRouteHeader> compareFunctionForWoRouteHeader() {
        Comparator<StgWorkOrderRouteHeader> comparator = new Comparator<StgWorkOrderRouteHeader>() {
            @Override
            public int compare(StgWorkOrderRouteHeader appr1, StgWorkOrderRouteHeader appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    @Override
    public Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processRepairOrder(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processRepairOrder", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Repair Order");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "REPAIR_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            D365RestService restService = getD365RestService(agentInfo);
            String tTPurchaseReturnOrderHeadersUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_HEADERS, lastRan, agentInfo, true);
            String tTPurchaseReturnOrderLinesUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_LINES, lastRan, agentInfo, true);
            tTPurchaseReturnOrderLinesUrl = addWareHouseFilter(agentOptions, tTPurchaseReturnOrderLinesUrl, "ReceivingWarehouseId");

            try {
                ArrayNode hostTTPurchaseReturnOrderHeaders = getHostRecords(restService, tTPurchaseReturnOrderHeadersUrl, interfaceAgentLogDTO);
                ArrayNode hostTTPurchaseReturnOrderLines = getHostRecords(restService, tTPurchaseReturnOrderLinesUrl, interfaceAgentLogDTO);
                Map<String, StgRepairOrder> hostRepairOrderList = new HashMap<>();
                Map<String, Boolean> commonNodes = new HashMap<>();

                for(JsonNode hostRecord : hostTTPurchaseReturnOrderLines){
                    String purchaseOrderNumber = hostRecord.get("PurchaseOrderNumber").asText();
                    commonNodes.put(purchaseOrderNumber, Boolean.FALSE);
                }

                for(JsonNode hostRecord: hostTTPurchaseReturnOrderHeaders){
                    String purchaseOrderNumber = hostRecord.get("PurchaseOrderNumber").asText();
                    if(commonNodes.containsKey(purchaseOrderNumber)){
                        commonNodes.put(purchaseOrderNumber, Boolean.TRUE);
                    }
                }

                for (JsonNode hostRecord : hostTTPurchaseReturnOrderHeaders) {
                    String purchaseOrderNumber = hostRecord.get("PurchaseOrderNumber").asText();
                    if (!commonNodes.containsKey(purchaseOrderNumber) || commonNodes.get(purchaseOrderNumber) == Boolean.FALSE) {
                        continue;
                    }
                    if (!hostRepairOrderList.containsKey(purchaseOrderNumber)) {
                        StgRepairOrder stgRepairOrder = new StgRepairOrder();
                        hostRepairOrderList.put(purchaseOrderNumber, stgRepairOrder);
                    }
                    StgRepairOrder stgRepairOrder = interfaceD365ViewsToTipQaDAO.populateRepairOrderFromJSON(hostRecord,
                            hostRepairOrderList.get(purchaseOrderNumber), EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_HEADERS);
                    hostRepairOrderList.put(purchaseOrderNumber, stgRepairOrder);
                }

                for (JsonNode hostRecord : hostTTPurchaseReturnOrderLines) {
                    String purchaseOrderNumber = hostRecord.get("PurchaseOrderNumber").asText();
                    if (!commonNodes.containsKey(purchaseOrderNumber) || commonNodes.get(purchaseOrderNumber) == Boolean.FALSE) {
                        continue;
                    }
                    StgRepairOrder stgRepairOrder = interfaceD365ViewsToTipQaDAO.populateRepairOrderFromJSON(hostRecord,
                            hostRepairOrderList.get(purchaseOrderNumber), EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_LINES);
                    hostRepairOrderList.put(purchaseOrderNumber, stgRepairOrder);
                }

                List<StgRepairOrder> sortedHostRepairOrderList = hostRepairOrderList.entrySet().stream()
                        .sorted(Map.Entry.comparingByValue(compareFunctionForRepairOrder()))
                        .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgRepairOrder stgRepairOrder : sortedHostRepairOrderList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Repair Order record: " + stgRepairOrder.getRepairNumber());
                    stgRepairOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgRepairOrder.setHostMrpType(agentInfo.getMrpType());
                    stgRepairOrder.setTransType("A");
                    stgRepairOrder.setrStatus("A");
                    response = stgRepairOrderDAO.saveRepairOrder(stgRepairOrder, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                    Date hostRecordDate = stgRepairOrder.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processRepairOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Repair Order", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processPersonnel(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentPersonnel", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Personnel", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL", interfaceTimeZoneId);
        Date lastRan = hostDateObj.getDateModified();
        Date currentDate = null;
        Date hostLastImportDate = dateUtils.getCurrentUTCDate();
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Personnel");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel filter 'companyID' is empty");
                return false;
            }
            
            D365RestService restService = getD365RestService(agentInfo);
            String workerUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.WORKER, lastRan, agentInfo);
            String userToPersonUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.USER_TO_PERSON, lastRan, agentInfo);
            String userInformationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.USER_INFORMATION, lastRan, agentInfo, true, "Company");
            String employmentUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.EMPLOYMENT, lastRan, agentInfo, true, "LegalEntityId");
            
            ArrayNode userToPersonList = getHostRecords(restService, userToPersonUrl, interfaceAgentLogDTO);
            Map<String, JsonNode> userToPersonByNameAlias =
                    StreamSupport.stream(userToPersonList.spliterator(), false)
                                 .filter(userToPerson -> userToPerson.get("PersonNameAlias") != null)
                                 .collect(Collectors.toMap(
                                         userToPerson -> userToPerson.get("PersonNameAlias").asText(),
                                         Function.identity(),
                                         (e1, e2) -> e2
                                 ));

            ArrayNode userInformationList = getHostRecords(restService, userInformationUrl, interfaceAgentLogDTO);
            Map<String, JsonNode> userInformationByUserId =
                    StreamSupport.stream(userInformationList.spliterator(), false)
                                 .filter(userInformation -> userInformation.get("UserID") != null)
                                 .collect(Collectors.toMap(
                                         userInformation -> userInformation.get("UserID").asText(),
                                         Function.identity(),
                                         (e1, e2) -> e2
                                 ));

            ArrayNode employmentList = getHostRecords(restService, employmentUrl, interfaceAgentLogDTO);
            Map<String, JsonNode> employmentByPersonnelNumber =
                    StreamSupport.stream(employmentList.spliterator(), false)
                                 .filter(employment -> employment.get("PersonnelNumber") != null)
                                 .collect(Collectors.toMap(
                                         employment -> employment.get("PersonnelNumber").asText(),
                                         Function.identity(),
                                         (e1, e2) -> e2
                                 ));

            ArrayNode workers = getHostRecords(restService, workerUrl, interfaceAgentLogDTO);
            List<StgPersonnel> stgPersonnelList = new ArrayList<>(workers.size());
            List<StgPersonnelBum> stgPersonnelBumList = new ArrayList<>(workers.size());
            for (JsonNode worker : workers) {
                String nameAlias = worker.get("NameAlias").asText();
                JsonNode userToPerson = userToPersonByNameAlias.get(nameAlias);
                JsonNode userInformation = null;
                if (userToPerson != null) {
                    String userId = userToPerson.get("UserId").asText();
                    userInformation = userInformationByUserId.get(userId);
                }else{
                    continue;
                }
                String personnelNumber = worker.get("PersonnelNumber").asText();
                JsonNode employment = employmentByPersonnelNumber.get(personnelNumber);

                StgPersonnel stgPersonnel = interfaceD365ViewsToTipQaDAO.populatePersonnelFromJSON(
                        agentInfo,
                        worker,
                        userInformation,
                        employment
                );
                stgPersonnelList.add(stgPersonnel);

                StgPersonnelBum stgPersonnelBum = interfaceD365ViewsToTipQaDAO.populatePersonnelBumFromJSON(
                        agentInfo,
                        worker,
                        userInformation
                );
                stgPersonnelBumList.add(stgPersonnelBum);
            }

            stgPersonnelList.sort(this::compareStgPersonnelByHostLastModifiedDate);

            for (StgPersonnel stgPersonnel : stgPersonnelList) {
                if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                stgPersonnel.setHostLastImportDate(hostLastImportDate);
                response = stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Personnel record: " + stgPersonnel.getPersonnelId());
                if (stgPersonnel.getHostLastModifiedDate() != null) {
                    currentDate = stgPersonnel.getHostLastModifiedDate();
                }
            }

            for (StgPersonnelBum stgPersonnelBum : stgPersonnelBumList) {
                if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                response = stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Personnel Bum record: " + stgPersonnelBum.getPersonnelBumId());
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processPersonnel", interfaceAgentLogDTO);
        } finally {
            interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
        }
        return response;
    }

    @Override
    public Boolean processAgentReceiverStock(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverStock");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Stock filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER_STOCK", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String receiverStockUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RECEIVER_STOCK, lastRan, agentInfo, true);

            try {
                ArrayNode hostReceiverStocks = getHostRecords(restService, receiverStockUrl, interfaceAgentLogDTO);
                List<StgReceiverStock> hostReceiverStockList = new ArrayList<>();

                for (JsonNode receiverStockObject: hostReceiverStocks) {
                    StgReceiverStock stgReceiverStock = new StgReceiverStock();
                    stgReceiverStock.generateDefaultValues(agentInfo);
                    stgReceiverStock.setHostLastImportDate(hostLastImportDate);
                    stgReceiverStock = interfaceD365ViewsToTipQaDAO.populateReceiverStockFromJSON(receiverStockObject, stgReceiverStock);
                    hostReceiverStockList.add(stgReceiverStock);
                }

                hostReceiverStockList.sort((entry1, entry2) -> utilService.nullComparison(
                        entry1.getHostLastModifiedDate(),
                        entry2.getHostLastModifiedDate()
                ));

                for(StgReceiverStock stgReceiverStock: hostReceiverStockList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Stock record: " + stgReceiverStock.getReceiverNum());
                    response = stgReceiverStockDAO.saveStgReceiverStock(stgReceiverStock, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());

                    Date hostRecordDate = stgReceiverStock.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception exception) {
            logExceptionForAgent(exception, "InterfaceD365ToTipQaService.processAgentReceiverStock", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Receiver Stock", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processWorkCenter(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentWorkCenter", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started WorkCenter");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_CENTER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String workCenterUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.WORK_CENTER, lastRan, agentInfo);

            try {
                ArrayNode hostWorkCenters = getHostRecords(restService, workCenterUrl, interfaceAgentLogDTO);
                List<StgWorkCenter> hostWorkCenterList = new ArrayList<>();

                for (JsonNode workCenterObject: hostWorkCenters) {
                    StgWorkCenter stgWorkCenter = new StgWorkCenter();
                    stgWorkCenter.generateDefaultValues(agentInfo);
                    stgWorkCenter = interfaceD365ViewsToTipQaDAO.populateWorkCenterFromJSON(workCenterObject, stgWorkCenter);
                    hostWorkCenterList.add(stgWorkCenter);
                }
                hostWorkCenterList.sort(((a, b) -> utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate())));

                for (StgWorkCenter stgWorkCenter: hostWorkCenterList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    stgWorkCenter.setHostLastImportDate(hostLastImportDate);
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Center record: " + stgWorkCenter.getWorkCenter());
                    response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                    if (stgWorkCenter.getHostLastModifiedDate() != null) {
                        currentDate = stgWorkCenter.getHostLastModifiedDate();
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processWorkCenter", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Center", interfaceAgentLogDTO);
        }
        return response;
    }

    private Comparator<Pair<JsonNode, StgVendor>> compareFunctionForVendor() {
        Comparator<Pair<JsonNode, StgVendor>> comparator = new Comparator<Pair<JsonNode, StgVendor>>() {
            @Override
            public int compare(Pair<JsonNode, StgVendor> pair1, Pair<JsonNode, StgVendor> pair2) {
                return utilService.nullComparison(pair1.getRight().getHostLastModifiedDate(), pair2.getRight().getHostLastModifiedDate());
            }
        };
        return comparator;
    }
    
    private Comparator<StgPoLineItem> compareFunctionForPoLine() {
        Comparator<StgPoLineItem> comparator = new Comparator<StgPoLineItem>() {
            @Override
            public int compare(StgPoLineItem appr1, StgPoLineItem appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };
        
        return comparator;
    }
    
    private Comparator<StgPoLineItemClause> compareFunctionForPoLineItemClause() {
        Comparator<StgPoLineItemClause> comparator = new Comparator<StgPoLineItemClause>() {
            @Override
            public int compare(StgPoLineItemClause appr1, StgPoLineItemClause appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };
        
        return comparator;
    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        try {
            agentLog.pushNextAgentLog(interfaceAgentLogDTO.getLogId(), agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(isNullorEmpty(agentOptions.companyID)) {
                agentLog.pushNextAgentLog(interfaceAgentLogDTO.getLogId(), agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Operation filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date latestLastModifiedDate = null;
            Date currentUTCDate = dateUtils.getCurrentUTCDate();

            try {
                D365RestService restService = getD365RestService(agentInfo);
                Map<String, StgOperation> hostOperationList = new HashMap<>();

                // get data from Operations API
                String operationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION, lastRan, agentInfo, true);
                ArrayNode hostOperations = getHostRecords(restService, operationUrl, interfaceAgentLogDTO);
                for(JsonNode operationJson: hostOperations) {
                    String operationId = operationJson.get("OperationId").asText();
                    if(!hostOperationList.containsKey(operationId)) {
                        StgOperation stgOperation = new StgOperation();
                        stgOperation.generateDefaultValues(agentInfo);
                        hostOperationList.put(operationId, stgOperation);
                    }
                    interfaceD365ViewsToTipQaDAO.populateOperationFromJSON(EnumTypes.D365_AGENT_TABLE.OPERATION, hostOperationList.get(operationId), operationJson);
                }

                // get data from TTQualityAssociationEntity API
                String qualityAssociationEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.QUALITYASSOCIATIONENTITY, lastRan, agentInfo, true);
                ArrayNode hostQualityAssociationEntities = getHostRecords(restService, qualityAssociationEntityUrl, interfaceAgentLogDTO);
                for(JsonNode qualityAssociationEntityJson: hostQualityAssociationEntities) {
                    String accountRelation = qualityAssociationEntityJson.get("AccountRelation").asText();
                    if(StringHelper.isNullorEmpty(accountRelation) || !hostOperationList.containsKey(accountRelation)) {
                        continue;
                    }
                    interfaceD365ViewsToTipQaDAO.populateOperationFromJSON(EnumTypes.D365_AGENT_TABLE.OPERATION, hostOperationList.get(accountRelation), qualityAssociationEntityJson);
                }

                List<StgOperation> sortedHostOperationList = hostOperationList.entrySet().stream()
                        .sorted(Map.Entry.comparingByValue((a, b) -> utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate())))
                        .map(Map.Entry::getValue)
                        .toList();

                for(StgOperation stgOperation: sortedHostOperationList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    stgOperation.setHostLastImportDate(currentUTCDate);
                    stgOperation.setOperationCode(stgOperation.getOperationCode().toUpperCase());   // Capitalizing Operation Code making it consistent with other interfaces.
                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + stgOperation.getOperationCode());
                    response = stgOperationDAO.saveOperation(stgOperation, true, interfaceAgentLogDTO.getLogId(), agentInfo, interfaceAgentLogDTO.getLogs());
                    if (stgOperation.getHostLastModifiedDate() != null) {
                        latestLastModifiedDate = stgOperation.getHostLastModifiedDate();
                    }
                }
            } catch (Exception e) {
                logExceptionForAgent(e, "InterfaceD365ToTipQaService.processOperation", interfaceAgentLogDTO);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, latestLastModifiedDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentOperation", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Operation", interfaceAgentLogDTO);
        }
        return response;
    }

    private int compareStgPersonnelByHostLastModifiedDate(StgPersonnel a, StgPersonnel b) {
        return utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate());
    }

    @Override
    Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        ReceiverD365ViewToStgDTO viewToStgDTO = new ReceiverD365ViewToStgDTO();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            D365ToQAOptions d365Options = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (isNullorEmpty(d365Options.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            D365RestService restService = getD365RestService(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            viewToStgDTO.setLastRan(lastRan);
            viewToStgDTO.setHostLastImportDate(hostLastImportDate);

            try {
                currentDate = lastRan;

                populateStgReceiver(restService, agentInfo, interfaceAgentLogDTO, viewToStgDTO);

                for (StgReceiver stgReceiver : viewToStgDTO.getOriginalStgReceiverList()) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Receiver record: " + stgReceiver.getReceiverNum());
                    response = receiverDAO.saveReceiver(stgReceiver, true, logId, agentInfo, logDTO.getLogs());
                    response = processReceiverSubAgents(viewToStgDTO, stgReceiver, logDTO);
                    Date hostRecordDate = stgReceiver.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                lastRan = null;
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentReceiver", logDTO);
        } finally {
            completeAgentLogForAgent("Receiver", logDTO);
        }
        return response;
    }


    public List<JsonNode> sortJSONByDate(ArrayNode jsonArray, String dateField1) throws Exception {
        List<JsonNode> jsonNodeList = new ArrayList<>();
        for(JsonNode jsonNode : jsonArray) {
            Date dateStr = isNullorEmpty(dateField1) ? null : getDateObjectFromHostRecord(jsonNode.get(dateField1));
            ((ObjectNode) jsonNode).put("hostLastModifiedDate", dateStr == null ? null : dateStr.getTime());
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

    private void populateStgReceiver(D365RestService restService, AgentInfoDTO agentInfo, InterfaceAgentLogDTO interfaceAgentLogDTO, ReceiverD365ViewToStgDTO viewToStgDTO) throws Exception {
        try {
            populateInitialDataForViewToStgDTO(restService, agentInfo, interfaceAgentLogDTO, viewToStgDTO);
            populateFromStgDtoToStg(viewToStgDTO, agentInfo);
        } catch(Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return;
    }

    private void populateFromStgDtoToStg(ReceiverD365ViewToStgDTO viewToStgDTO, AgentInfoDTO agentInfo) throws  Exception {
        for(String receiverNumber: viewToStgDTO.getVendorReceipts().keySet()) {
            StgReceiver stgReceiver =
            interfaceD365ViewsToTipQaDAO.populateReceiverFromJSON(receiverNumber, agentInfo, viewToStgDTO);
            viewToStgDTO.getOriginalStgReceiverList().add(stgReceiver);
        }
        return;
    }


    private void populateInitialDataForViewToStgDTO(D365RestService restService, AgentInfoDTO agentInfo, InterfaceAgentLogDTO interfaceAgentLogDTO,
                                                    ReceiverD365ViewToStgDTO viewToStgDTO) throws Exception {
        String urlOfVendorReceipt = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_VEND_RECEIPT, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode vendorReceipts = getHostRecords(restService, urlOfVendorReceipt, interfaceAgentLogDTO);
        List<JsonNode> vendorReceiptsList = sortJSONByDate(vendorReceipts, "ModifiedDateTime_VendPackingSlipJour");
        for(JsonNode vendorReceipt: vendorReceiptsList) {
            String receiverNum = vendorReceipt.get("PackingSlipId").asText();
            String purchId = vendorReceipt.get("PurchId").asText();
            System.out.println(vendorReceipt.get("hostLastModifiedDate"));
            if(viewToStgDTO.getVendorReceipts().containsKey(receiverNum)) {
                viewToStgDTO.getVendorReceipts().replace(receiverNum, vendorReceipt);

            } else {
                viewToStgDTO.getVendorReceipts().put(receiverNum, vendorReceipt);
            }
        }

        String urlOfVendorReceiptLine = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_VEND_RECEIPT_LINES, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode vendorReceiptLines = getHostRecords(restService, urlOfVendorReceiptLine, interfaceAgentLogDTO);
        List<JsonNode> vendorReceiptLineList = sortJSONByDate(vendorReceiptLines, "ModifiDateTime");
        for(JsonNode vendorReceiptLine: vendorReceiptLineList) {
            String receiverNum = vendorReceiptLine.get("PackingSlipId").asText();
            System.out.println(vendorReceiptLine.get("hostLastModifiedDate"));
            if(viewToStgDTO.getVendorReceiptsLine().containsKey(receiverNum)) {
                viewToStgDTO.getVendorReceiptsLine().replace(receiverNum, vendorReceiptLine);

            } else {
                viewToStgDTO.getVendorReceiptsLine().put(receiverNum, vendorReceiptLine);
            }
        }

        String urlOfPurchaseOrderLineV2 = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_PUR_LINE_V2, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode purchaseOrderLinesV2 = getHostRecords(restService, urlOfPurchaseOrderLineV2, interfaceAgentLogDTO);
        List<JsonNode> purchaseOrderLinesV2List = sortJSONByDate(purchaseOrderLinesV2, "TTModifiedDateTime_PurchLine");
        for(JsonNode purchaseOrderLineV2: purchaseOrderLinesV2List) {
            String purchaseNo = purchaseOrderLineV2.get("PurchaseOrderNumber").asText();
            if(viewToStgDTO.getPurchaseOrderLineV2().containsKey(purchaseNo)) {
                viewToStgDTO.getPurchaseOrderLineV2().replace(purchaseNo, purchaseOrderLineV2);

            } else {
                viewToStgDTO.getPurchaseOrderLineV2().put(purchaseNo, purchaseOrderLineV2);
            }
        }

        String urlOfPurchaseHeaderV2 = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_PUR_HEADER_V2, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode purchaseOrderHeadersV2 = getHostRecords(restService, urlOfPurchaseHeaderV2, interfaceAgentLogDTO);
        List<JsonNode> purchaseOrderHeadersV2List = sortJSONByDate(purchaseOrderHeadersV2, "TTModifiedDateTime_PurchTable");
        for(JsonNode purchaseOrderHeaderV2: purchaseOrderHeadersV2List) {
            String purchaseNo = purchaseOrderHeaderV2.get("PurchaseOrderNumber").asText();
            System.out.println(purchaseOrderHeaderV2.get("hostLastModifiedDate"));
            if(viewToStgDTO.getGetPurchaseOrderHeaderV2().containsKey(purchaseNo)) {
                viewToStgDTO.getGetPurchaseOrderHeaderV2().replace(purchaseNo, purchaseOrderHeaderV2);

            } else {
                viewToStgDTO.getGetPurchaseOrderHeaderV2().put(purchaseNo, purchaseOrderHeaderV2);
            }
        }

        String urlOfTraceabilityInfo = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_TRANSACTION_ENTITY, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode traceabilityInfo = getHostRecords(restService, urlOfTraceabilityInfo, interfaceAgentLogDTO);
        List<JsonNode> traceabilityInfoList = sortJSONByDate(traceabilityInfo, "TT_ModifiedDateTime");
        for(JsonNode traceability: traceabilityInfoList) {
            String receiverNum = traceability.get("PackingSlipId").asText();
            System.out.println(traceability.get("hostLastModifiedDate"));
            if(viewToStgDTO.getTraceabilityInfo().containsKey(receiverNum)) {
                List<JsonNode> listOfTraceabilityInfo = viewToStgDTO.getTraceabilityInfo().get(receiverNum);
                listOfTraceabilityInfo.add(traceability);
            } else {
                List<JsonNode> listOfTraceabilityInfo = new ArrayList<>();
                listOfTraceabilityInfo.add(traceability);
                viewToStgDTO.getTraceabilityInfo().put(receiverNum, listOfTraceabilityInfo);
            }
        }

        String urlOfQualityInfo = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.REC_QUALITY_ASSO_ENTITY, viewToStgDTO.getLastRan(), agentInfo, true);
        ArrayNode qualityInfo = getHostRecords(restService, urlOfQualityInfo, interfaceAgentLogDTO);
        List<JsonNode> qualityAssociationList = sortJSONByDate(qualityInfo, "ModifiDateTime");
        for(JsonNode qualityAssociation: qualityAssociationList) {
            String itemNumber = qualityAssociation.get("ItemRelation").asText();
            System.out.println(qualityAssociation.get("hostLastModifiedDate"));
            if(viewToStgDTO.getQualityAssociationEntity().containsKey(itemNumber)) {
                viewToStgDTO.getQualityAssociationEntity().replace(itemNumber, qualityAssociation);

            } else {
                viewToStgDTO.getQualityAssociationEntity().put(itemNumber, qualityAssociation);
            }
        }
    }

    private Boolean processReceiverSubAgents(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        if (!isNullorEmpty(stgReceiver.getLocation())) {
            processSubAgentShipmentLocation(stgReceiver, logDTO);
        }
        processSubAgentSerialNumbers(viewToStgDTO, stgReceiver, logDTO);
        processSubAgentReceiverDates(viewToStgDTO, stgReceiver, logDTO);
        processSubAgentPoDistribution(viewToStgDTO, stgReceiver, logDTO);
        return true;
    }

    private Boolean processSubAgentSerialNumbers(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            if(viewToStgDTO.getTraceabilityInfo().get(stgReceiver.getReceiverNum()) == null || viewToStgDTO.getTraceabilityInfo().get(stgReceiver.getReceiverNum()).size() == 0) {
                return true;
            }
            for (JsonNode serialNumbers : viewToStgDTO.getTraceabilityInfo().get(stgReceiver.getReceiverNum())) {
                StgSerialNum stgSerialNum = interfaceD365ViewsToTipQaDAO.populateReceiverSerialNumberFromJSON(serialNumbers, stgReceiver, logDTO.getAgentInfo());
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number record,  Receiver Number: " + stgSerialNum.getReceiverNum() + " Serial Number: " + stgSerialNum.getSerialNumber());
                response = stgSerialNumDAO.saveSerialNum(stgSerialNum, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentSerialNumbers", logDTO);
            throw ex;
        }
        return response;
    }

    private Boolean processSubAgentPoDistribution(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            String purchaseOrderInfo = viewToStgDTO.getVendorReceipts().get(stgReceiver.getReceiverNum()).get("PurchId").asText();
            JsonNode purchaseLine = viewToStgDTO.getPurchaseOrderLineV2().get(purchaseOrderInfo);
            if(purchaseLine == null) {
                return true;
            }
            StgPoDistributions stgPoDistributions = interfaceD365ViewsToTipQaDAO.populatePoDistributionFromJSON(viewToStgDTO, stgReceiver, logDTO.getAgentInfo(), purchaseLine);
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Receiver Po Distribution record,  Receiver Number: " + stgPoDistributions.getReceiverNum() +
                    " Po  Number: " + stgPoDistributions.getPoNumber());

            response = stgPoDistributionsDAO.savePoDistributions(stgPoDistributions, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentPoDistribution", logDTO);
            throw ex;
        }
        return response;

    }

    private Boolean processSubAgentReceiverDates(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgReceiverDates stgReceiverDates = interfaceD365ViewsToTipQaDAO.populateReceiverDatesFromJSON(viewToStgDTO, stgReceiver, logDTO.getAgentInfo());
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "receiver Dates record,  Receiver Number: " + stgReceiverDates.getReceiverNum() + " Shipmnet  Number: " + stgReceiverDates.getShipmentNum());
            response = receiverDAO.saveReceiverDates(stgReceiverDates, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentReceiverDates", logDTO);
            throw ex;
        }
        return response;
    }

    private void processSubAgentShipmentLocation(StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        try {
            StgLocationCodes stgLocationCodes = new StgLocationCodes();
            BeanUtils.copyProperties(stgReceiver, stgLocationCodes);
            stgLocationCodes.setLocationCode(stgReceiver.getLocation());
            stgLocationCodes.setAppliesToRi("T");
            stgLocationCodesDAO.saveLocationCodes(stgLocationCodes, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentShipmentLocation", logDTO);
            throw ex;
        }
    }

    private Date getMinimumHostDate(Date currentDate, Date hostRecordDate) {
        return (currentDate == null || hostRecordDate.before(currentDate)) ? hostRecordDate : currentDate;
    }

    @Override
    Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        int totalProcessedSn = 0;
        try {
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            if (isNullorEmpty(d365ToQAOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String productionOrdersUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS, lastRan, agentInfo, true);
            String releaseProductsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RELEASE_PRODUCTS, lastRan, agentInfo, true);
            String tTProductionOrderAttachmentUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_ATTACHMENT, lastRan, agentInfo, true);
            String tTProductionCostEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_COST_ENTITY, lastRan, agentInfo, true);

            productionOrdersUrl = addWareHouseFilter(d365ToQAOptions, productionOrdersUrl, "ProductionWarehouseId");


            int numberOfWORecInsertedOnStgTbl = 0;
            try {
                ArrayNode productionOrders = getHostRecords(restService, productionOrdersUrl, logDTO);
                ArrayNode releaseProducts = getHostRecords(restService, releaseProductsUrl, logDTO);
                ArrayNode tTProductionOrderAttachments = getHostRecords(restService, tTProductionOrderAttachmentUrl, logDTO);
                ArrayNode tTProductionCostEntities = getHostRecords(restService, tTProductionCostEntityUrl, logDTO);
                Map<String, StgWorkOrder> hostWorkOrderList = new HashMap<>();
                Map<String, StgWorkOrder> hostWorkOrderItemNumberMap = new HashMap<>();
                Map<String, List<StgWorkOrder>> bomConfigIdToWorkOrderList = new HashMap<>();
                Map<String, String> workOrderStatusMap = new HashMap() {{
                    put("StartedUp", "WIP");
                    put("Completed", "CMP");
                    put("Released", "REL");
                }};

                for (JsonNode productionOrder : productionOrders) {
                    String productionOrderNumber = productionOrder.get("ProductionOrderNumber").asText();
                    String workOrderStatus = productionOrder.get("ProductionOrderStatus").asText();
                    if (!workOrderStatusMap.containsKey(workOrderStatus)) {
                        continue;
                    }
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        hostWorkOrderList.put(productionOrderNumber, stgWorkOrder);
                    }

                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(productionOrder, hostWorkOrderList.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS);
                    // We are currently ignoring work order status "ReportedFinished". But in future it may be processed based on requirements
                    stgWorkOrder.setWorkOrderStatus(workOrderStatusMap.get(workOrderStatus));
                    hostWorkOrderList.put(productionOrderNumber, stgWorkOrder);
                    if (!isNullorEmpty(stgWorkOrder.getPartNumber())) {
                        hostWorkOrderItemNumberMap.put(stgWorkOrder.getPartNumber(), stgWorkOrder);
                    }
                }

                for (JsonNode tTProductionOrderAttachment : tTProductionOrderAttachments) {
                    String productionOrderNumber = tTProductionOrderAttachment.get("ProdId").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        continue;
                    }

                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(tTProductionOrderAttachment, hostWorkOrderList.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_ATTACHMENT);

                    hostWorkOrderList.put(productionOrderNumber, stgWorkOrder);
                    if (!isNullorEmpty(stgWorkOrder.getPartNumber())) {
                        hostWorkOrderItemNumberMap.put(stgWorkOrder.getPartNumber(), stgWorkOrder);
                    }
                }

                for (JsonNode tTProductionCostEntity : tTProductionCostEntities) {
                    String productionOrderNumber = tTProductionCostEntity.get("TransRefId").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        continue;
                    }

                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(tTProductionCostEntity, hostWorkOrderList.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_COST_ENTITY);

                    hostWorkOrderList.put(productionOrderNumber, stgWorkOrder);
                    if (!isNullorEmpty(stgWorkOrder.getPartNumber())) {
                        hostWorkOrderItemNumberMap.put(stgWorkOrder.getPartNumber(), stgWorkOrder);
                    }
                }

                for (JsonNode releaseProduct : releaseProducts) {
                    String itemNumber = releaseProduct.get("ItemNumber").asText();
                    if (!hostWorkOrderItemNumberMap.containsKey(itemNumber)) {
                        continue;
                    }

                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(releaseProduct, hostWorkOrderItemNumberMap.get(itemNumber),
                            EnumTypes.D365_AGENT_TABLE.RELEASE_PRODUCTS);

                    hostWorkOrderList.put(stgWorkOrder.getWorkOrder(), stgWorkOrder);
                    if (!isNullorEmpty(stgWorkOrder.getPartNumber())) {
                        hostWorkOrderItemNumberMap.put(stgWorkOrder.getPartNumber(), stgWorkOrder);
                    }
                }


                List<StgWorkOrder> sortedHostWorkOrderList =
                        hostWorkOrderList.entrySet().stream()
                                         .sorted(Map.Entry.comparingByValue(compareFunctionForWorkOrder()))
                                         .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgWorkOrder stgWorkOrder : sortedHostWorkOrderList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    String bomConfigId = stgWorkOrder.getBomConfigId();
                    if (!bomConfigIdToWorkOrderList.containsKey(bomConfigId)) {
                        bomConfigIdToWorkOrderList.put(bomConfigId, new ArrayList<StgWorkOrder>());
                    }
                    bomConfigIdToWorkOrderList.get(bomConfigId).add(stgWorkOrder);
                    stgWorkOrder.generateDefaultValues(agentInfo);
                    stgWorkOrder.setWorkOrderType("P");
                    stgWorkOrder.setHostLastImportDate(hostLastImportDate);
                    response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logDTO.getLogs());

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Work Order record: " + stgWorkOrder.getWorkOrder());


                    Date hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                    numberOfWORecInsertedOnStgTbl++;
                }

                processWorkOrderSubAgents(d365ToQAOptions, interfaceAgentLogDTO, hostWorkOrderList, bomConfigIdToWorkOrderList);
            } finally {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(),
                        EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WORK_ORDER.getValue(), numberOfWORecInsertedOnStgTbl);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processAgentWorkOrder", logDTO);
        } finally {
            completeAgentLogForAgent("Work Order", logDTO);
            if (totalProcessedSn > 0) {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_SNASSIGN.getValue(), totalProcessedSn);
            }
        }
        return response;
    }

    private String addWareHouseFilter(D365ToQAOptions d365ToQAOptions, String url, String wareHouseFieldName) {
        if (!ListUtils.isListNullOrEmpty(d365ToQAOptions.warehouses)) {
            url = url + " and";
            boolean isFirst = true;
            for (WarehouseFilterItem warehouseFilterItem : d365ToQAOptions.warehouses) {
                if (!isFirst) {
                    url = url + " or";
                }
                url = url + " " + wareHouseFieldName + " eq '" + warehouseFilterItem.filterField + "'";
                isFirst = false;
            }
        }
        return url;
    }

    private StgWorkOrder populateWorkOrderFromJSON(JsonNode workOrderObject, StgWorkOrder stgWorkOrder, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if (EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS.equals(agentName)) {
            stgWorkOrder.setWorkOrder(workOrderObject.get("ProductionOrderNumber").asText());
            stgWorkOrder.setPartNumber(workOrderObject.get("ItemNumber").asText());
            stgWorkOrder.setOrderQty(BigDecimal.valueOf(workOrderObject.get("ScheduledQuantity").asDouble()));
            stgWorkOrder.setProject(workOrderObject.get("ProjId").asText());
            stgWorkOrder.setJobDate(getDateObjectFromHostRecord(workOrderObject.get("ScheduledStartDate")));
            stgWorkOrder.setBomConfigId(workOrderObject.get("SourceBOMId").asText());
            stgWorkOrder.setWarehouse(workOrderObject.get("ProductionWarehouseId").asText());
            stgWorkOrder.setHostLastModifiedDate(getDateObjectFromHostRecord(workOrderObject.get("TTModifiedDateTime_ProdTable")));
            stgWorkOrder.setHostLastImportDate(getDateObjectFromHostRecord(workOrderObject.get("TTCreatedDateTime_ProdTable")));
            stgWorkOrder.setHostOrganization(workOrderObject.get("dataAreaId").asText());
            stgWorkOrder.setProjectId(workOrderObject.get("ProjId").asLong());
            stgWorkOrder.setTaskId(workOrderObject.get("ActivityNumber").asLong());
        } else if (EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_ATTACHMENT.equals(agentName)) {
            stgWorkOrder.setWorkOrderNoteMtsn(workOrderObject.get("Notes").asLong());
        } else if (EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_COST_ENTITY.equals(agentName)) {
            stgWorkOrder.setActualCost(BigDecimal.valueOf(workOrderObject.get("CostPricePcs").asDouble()));
            stgWorkOrder.setPartStdCost(BigDecimal.valueOf(workOrderObject.get("CostPricePcs").asDouble()));
        } else if (EnumTypes.D365_AGENT_TABLE.RELEASE_PRODUCTS.equals(agentName)) {
            stgWorkOrder.setProductGroup(workOrderObject.get("ProductType").asText());
        }
        return stgWorkOrder;
    }

    private void processWorkOrderSubAgents(D365ToQAOptions d365ToQAOptions, InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, StgWorkOrder> hostWorkOrderList,
                                           Map<String, List<StgWorkOrder>> bomConfigIdToWorkOrderList) throws  Exception {
        // WO Pick List
        if (d365ToQAOptions.activateWorkOrderPickList != null && d365ToQAOptions.activateWorkOrderPickList) {
            processSubAgentWoPicklist(interfaceAgentLogDTO, hostWorkOrderList);
        }

         //WO SN Assign
        if (d365ToQAOptions != null && d365ToQAOptions.traceabilityAssignment != null && d365ToQAOptions.traceabilityAssignment) {
            logger.trace("Done reviewing and processing WO Subagent as for SN Assignments");
            processSubAgentWoSNAssign(interfaceAgentLogDTO, hostWorkOrderList);
        }

//        // WO Routing // this is WOOperation Subagent
        if (d365ToQAOptions.activateWORouting != null && d365ToQAOptions.activateWORouting) {
            processSubAgentWoRouting(interfaceAgentLogDTO, hostWorkOrderList);
        }
//
        /*Work Order BOM*/
        if (d365ToQAOptions.activateWOBOM != null && d365ToQAOptions.activateWOBOM) {
            processAgentWorkOrderBom(interfaceAgentLogDTO,  bomConfigIdToWorkOrderList);
        }
    }

    public Boolean processSubAgentWoSNAssign(InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, StgWorkOrder> hostWorkOrderList) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "SNAssign", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            String tTReportAsFinishedInventoryTransUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_REPORT_AS_FINISHED_INVENTORY_TRANS, lastRan, agentInfo, true);
            int numberOfPickListRecordInsertedOnStgTbl = 0;
            try {
                ArrayNode tTReportAsFinishedInventoryTrans = getHostRecords(restService, tTReportAsFinishedInventoryTransUrl, logDTO);

                Map<String, StgSerialAssign> hostSnAssignMap = new HashMap<>();

                for (JsonNode reportAsFinishedInventoryTrans : tTReportAsFinishedInventoryTrans) {
                    String productionOrderNumber = reportAsFinishedInventoryTrans.get("ReferenceId").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        continue;
                    }
                    if (!hostSnAssignMap.containsKey(productionOrderNumber)) {
                        StgSerialAssign stgSerialAssign = new StgSerialAssign();
                        hostSnAssignMap.put(productionOrderNumber, stgSerialAssign);
                    }
                    StgSerialAssign stgSerialAssign = interfaceD365ViewsToTipQaDAO.populateSerialAssignFromJSON(reportAsFinishedInventoryTrans, hostSnAssignMap.get(productionOrderNumber), agentInfo, snSetup);

                    hostSnAssignMap.put(productionOrderNumber, stgSerialAssign);
                }

                List<StgSerialAssign> sortedStgSerialAssignList =
                        hostSnAssignMap.entrySet().stream()
                                .sorted(Map.Entry.comparingByValue(compareFunctionForSnAssignList()))
                                .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgSerialAssign stgSerialAssign : sortedStgSerialAssignList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgSerialAssign.generateDefaultValues(agentInfo);
                    stgSerialAssign.setHostLastImportDate(hostLastImportDate);
                    response = stgSerialAssignDAO.saveOrUpdateStgSerialAssign(stgSerialAssign, logId, agentInfo, logs);

                    Date hostRecordDate = stgSerialAssign.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                    numberOfPickListRecordInsertedOnStgTbl++;
                }
            } finally {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_PICKLIST.getValue(), numberOfPickListRecordInsertedOnStgTbl);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQAService.processSubAgentWoSNAssign", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        }
        return response;
    }
    private StgWorkOrderRouteHeader populateRouteHeaderFromJSON(JsonNode hostRouteHeader, AgentInfoDTO agentInfo) throws ParseException {
        StgWorkOrderRouteHeader stgWorkOrderRouteHeader = new StgWorkOrderRouteHeader();
        stgWorkOrderRouteHeader.generateDefaultValues(agentInfo);
        stgWorkOrderRouteHeader.setWorkOrder(hostRouteHeader.get("ProductionOrderNumber").asText());
        stgWorkOrderRouteHeader.setTemplateRouteNumberUsed(1L);
        stgWorkOrderRouteHeader.setWorkOrderStatus("REL");
        stgWorkOrderRouteHeader.setHostLastModifiedDate(getDateObjectFromHostRecord(hostRouteHeader.get("TTModifiedDateTime_ProdRoute")));
        stgWorkOrderRouteHeader.setHostOrganization(hostRouteHeader.get("dataAreaId").asText());
        return stgWorkOrderRouteHeader;
    }

    private Map<String, List<StgBomUpper>> getHostWorkOrderBomUpperList(Date lastRan, InterfaceAgentLogDTO interfaceAgentLogDTO,
                                                                  AgentInfoDTO agentInfo, Map<String, List<StgWorkOrder>> bomConfigIdToWorkOrderList) throws Exception {
        D365RestService restService = getD365RestService(agentInfo);
        D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
        String bomUpperV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTION_BILL_OF_MAT_LINES, lastRan, agentInfo, true);
        ArrayNode hostBomUppers = getHostRecords(restService, bomUpperV3Url, interfaceAgentLogDTO);
        Map<String, List<StgBomUpper>> hostBomUpperList = new HashMap<>();
        for (JsonNode bomUpperObject : hostBomUppers) {
            String bomId = bomUpperObject.get("SourceBOMId").asText();
            if (!bomConfigIdToWorkOrderList.containsKey(bomId)) {
                continue;
            }
            List<StgBomUpper>  stgBomUpperList = new ArrayList<>();
            for (StgWorkOrder stgWorkOrder : bomConfigIdToWorkOrderList.get(bomId)) {
                StgBomUpper stgBomUpper = new StgBomUpper();
                stgBomUpper = interfaceD365ViewsToTipQaDAO.populateBomUpperFromJSON(bomUpperObject, stgBomUpper, agentInfo, true, stgWorkOrder);
                stgBomUpperList.add(stgBomUpper);
            }
            hostBomUpperList.put(bomId, stgBomUpperList);
        }

        return hostBomUpperList;
    }

    private Map<String, List<StgBomLower>> getHostWorkOrderBomLowerList(Map<String, List<StgBomUpper>> hostBomUpperList, Date lastRan, InterfaceAgentLogDTO interfaceAgentLogDTO, AgentInfoDTO agentInfo) throws Exception {
        D365RestService restService = getD365RestService(agentInfo);
        Map<String, List<StgBomLower>> hostBomLowerList = new HashMap<>();
        D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
        String bomLowerV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.BOMLOWERLINESV3, lastRan, agentInfo, true);
        ArrayNode bomLowerV3Records = getHostRecords(restService, bomLowerV3Url, interfaceAgentLogDTO);
        Map<String, String> itemNumberBomIdRelation = new HashMap<>(); // <ItemNumber, BomId>
        for (JsonNode bomLowerObject : bomLowerV3Records) {
            String bomLowerId = bomLowerObject.get("BOMId").asText();
            if (!hostBomUpperList.containsKey(bomLowerId)) {
                // if BOM upper do not have this ID, there is no point saving this BOM lower
                continue;
            }
            List<StgBomLower>  stgBomLowerList = new ArrayList<>();
            for (StgBomUpper stgBomUpper: hostBomUpperList.get(bomLowerId)) {
                StgBomLower stgBomLower = new StgBomLower();
                stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.BOMLOWERLINESV3);
                stgBomLower.setBomUpperId(stgBomUpper.getBomUpperId());
                // set default values
                stgBomLower.generateDefaultValues(agentInfo);
                stgBomLower.setTraceByReceiverNumber("F");
                stgBomLower.setTraceBySerialNumber("F");
                stgBomLower.setTraceByUid("F");
                stgBomLower.setTraceByHeatCode("F");
                stgBomLower.setTraceByShelfLife("F");
                stgBomLower.setTimeControlledItem("F");
                stgBomLower.setSoftwareRequired("F");
                stgBomLower.setItemType("F");
                stgBomLower.setSoftwareType("N");
                stgBomLower.setAttachmentGrp(0);
                stgBomLower.setLlComponentRelease("T");
                stgBomLower.setTraceByLotCode("F");
                stgBomLower.setTraceByWorkOrder("F");
                stgBomLower.setTraceByDateCode("F");
                if (!hostBomLowerList.containsKey(bomLowerId)) {
                    hostBomLowerList.put(bomLowerId, new ArrayList<>());
                }
                hostBomLowerList.get(bomLowerId).add(stgBomLower);
                if(StringUtils.isNotEmpty(bomLowerObject.get("ItemNumber").asText())){
                    itemNumberBomIdRelation.put(bomLowerObject.get("ItemNumber").asText(), bomLowerId);
                }
            }
        }

        String productionOrdersUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTIONORDERS, lastRan, agentInfo, true);
        ArrayNode productionOrdersRecords = getHostRecords(restService, productionOrdersUrl, interfaceAgentLogDTO);
        for (JsonNode bomLowerObject : productionOrdersRecords) {
            String bomLowerId = bomLowerObject.get("SourceBOMId").asText();
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                List<StgBomLower> stgBomLowerList = new ArrayList<>();
                for (StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    StgBomLower stgBomLowerRec = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.PRODUCTIONORDERS);
                    stgBomLowerList.add(stgBomLowerRec);
                }
                hostBomLowerList.put(bomLowerId, stgBomLowerList);
            }
        }

        String releasedProductsV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RELEASEDPRODUCTSV2, lastRan, agentInfo, true);
        ArrayNode releasedProductsRecords = getHostRecords(restService, releasedProductsV2Url, interfaceAgentLogDTO);
        Map<String, String> trackingDimensionGroupNameBomIdRelation = new HashMap<>(); // <TrackingDimensionGroupName, BomId>
        Map<String, String> batchNumberGroupCodeBomIdRelation = new HashMap<>(); // <BatchNumberGroupCode, BomId>
        for (JsonNode bomLowerObject : releasedProductsRecords) {
            String itemNumber = bomLowerObject.get("ItemNumber").asText();
            if(StringUtils.isEmpty(itemNumber)){
                continue;
            }
            String bomLowerId = itemNumberBomIdRelation.get(itemNumber);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                List<StgBomLower> stgBomLowerList = new ArrayList<>();
                for (StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    StgBomLower stgBomLowerRec = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.RELEASEDPRODUCTSV2);
                    stgBomLowerList.add(stgBomLowerRec);
                }
                hostBomLowerList.put(bomLowerId, stgBomLowerList);
                if(StringUtils.isNotEmpty(bomLowerObject.get("TrackingDimensionGroupName").asText())){
                    trackingDimensionGroupNameBomIdRelation.put(bomLowerObject.get("TrackingDimensionGroupName").asText(), bomLowerId);
                }
                if(StringUtils.isNotEmpty(bomLowerObject.get("BatchNumberGroupCode").asText())){
                    batchNumberGroupCodeBomIdRelation.put(bomLowerObject.get("BatchNumberGroupCode").asText(), bomLowerId);
                }
            }
        }

        String trackingDimensionGroupsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TRACKINGDIMENSIONGROUPS, lastRan, agentInfo);
        ArrayNode trackingDimensionGroupsRecords = getHostRecords(restService, trackingDimensionGroupsUrl, interfaceAgentLogDTO);
        for (JsonNode bomLowerObject : trackingDimensionGroupsRecords) {
            String groupName = bomLowerObject.get("GroupName").asText();
            if(StringUtils.isEmpty(groupName)){
                continue;
            }
            String bomLowerId = trackingDimensionGroupNameBomIdRelation.get(groupName);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                List<StgBomLower> stgBomLowerList = new ArrayList<>();
                for (StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    StgBomLower stgBomLowerRec = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.TRACKINGDIMENSIONGROUPS);
                    stgBomLowerList.add(stgBomLowerRec);
                }
                hostBomLowerList.put(bomLowerId, stgBomLowerList);
            }
        }

        String trackingNumberGroupEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TRACKINGNUMBERGROUPENTITY, lastRan, agentInfo, true);
        ArrayNode trackingNumberGroupEntityRecords = getHostRecords(restService, trackingNumberGroupEntityUrl, interfaceAgentLogDTO);
        for (JsonNode bomLowerObject : trackingNumberGroupEntityRecords) {
            String numGroupId = bomLowerObject.get("NumGroupId").asText();
            if(StringUtils.isEmpty(numGroupId)){
                continue;
            }
            String bomLowerId = batchNumberGroupCodeBomIdRelation.get(numGroupId);
            if (StringUtils.isNotEmpty(bomLowerId) && hostBomLowerList.containsKey(bomLowerId) && hostBomUpperList.containsKey(bomLowerId)) {
                List<StgBomLower> stgBomLowerList = new ArrayList<>();
                for (StgBomLower stgBomLower: hostBomLowerList.get(bomLowerId)) {
                    StgBomLower stgBomLowerRec = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerObject, stgBomLower, EnumTypes.D365_AGENT_TABLE.TRACKINGNUMBERGROUPENTITY);
                    stgBomLowerList.add(stgBomLowerRec);
                }
                hostBomLowerList.put(bomLowerId, stgBomLowerList);
            }
        }

        return hostBomLowerList;
    }


}
