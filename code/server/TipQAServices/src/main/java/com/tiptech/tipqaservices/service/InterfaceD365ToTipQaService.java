package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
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
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.WarehouseFilterItem;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.text.ParseException;
import java.util.*;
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
    StgOperationDAO stgOperationDAO;

    @Autowired
    StgWorkCenterDAO stgWorkCenterDAO;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;
    
    @Autowired
    UtilService utilService;

    @Autowired
    StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    StgItemMasterDAO stgItemMasterDAO;
    
    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceD365ViewsToTipQaDAO.getEBSConnection(EnumTypes.MRP_TYPE.D365);
        return super.processAgentOnce(request);
    }

    private ArrayNode getHostRecords(D365RestService restService, String url, InterfaceAgentLogDTO logDTO) throws Exception {
        ResponseEntity<String> restResponse = restService.get(url);
        HttpStatus responseStatus = restResponse.getStatusCode();
        if (responseStatus != HttpStatus.OK) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not get host records : " + responseStatus.getReasonPhrase());
            return new ArrayNode(JsonNodeFactory.instance);
        }
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode response = objectMapper.readTree(restResponse.getBody());
        return (ArrayNode) response.get("value");
    }

    @Override
    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(interfaceAgentLogDTO);
            //response = processSubAgentAltItem(interfaceAgentLogDTO) && response;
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
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ItemMaster", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            D365RestService restService = getD365RestService(agentInfo);
            String itemMasterReleasedProductsV2Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_RELEASED_PRODUCTS_V2, lastRan, agentInfo);
            String itemMasterProductDefaultOrderSettingsV3Url = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3, lastRan, agentInfo);
            String itemMasterTrackingDimensionGroupsUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_DIMENSION_GROUPS, lastRan, agentInfo);
            String itemMasterTrackingNumberGroupEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY, lastRan, agentInfo);
            String itemMasterProductCategoryEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_CATEGORY_ENTITY, lastRan, agentInfo);
            String itemMasterProductSafetyDataSheetEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY, lastRan, agentInfo);
            String itemMasterQualityAssociationEntityUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY, lastRan, agentInfo);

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
                    Date newModifiedDate = new Date(itemMasterObject.get("ModifiDateTime").asLong());
                    if(hostItemMasterProductDefaultOrderSettingsV3List.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterProductDefaultOrderSettingsV3LastModifiedDates.get(itemMasterId)) < 0)) {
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
                    Date newModifiedDate = new Date(itemMasterObject.get("Modified_Date").asLong());
                    if(hostItemMasterTrackingDimensionGroupsList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterTrackingDimensionGroupsModifiedDates.get(itemMasterId)) < 0)) {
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
                    Date newModifiedDate = new Date(itemMasterObject.get("ModifiDateTime").asLong());
                    if(hostItemMasterTrackingNumberGroupEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterTrackingNumberGroupEntityModifiedDates.get(itemMasterId)) < 0)) {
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
                    Date newModifiedDate = new Date(itemMasterObject.get("ModifiDateTime").asLong());
                    if(hostItemMasterProductCategoryEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterProductCategoryEntityModifiedDates.get(itemMasterId)) < 0)) {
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
                    Date newModifiedDate = new Date(itemMasterObject.get("ModifiDateTime").asLong());
                    if(hostItemMasterQualityAssociationEntityList.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterQualityAssociationEntityModifiedDates.get(itemMasterId)) < 0)) {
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
                    Date newModifiedDate = new Date(itemMasterObject.get("TTModifiedDateTime_InventTable").asLong());
                    if(hostItemMasterReleasedProductsV2List.containsKey(itemMasterId) &&
                            (newModifiedDate.compareTo(hostItemMasterReleasedProductsV2ModifiedDates.get(itemMasterId)) < 0)) {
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

                    /*TODO: these will be removed after feedbacks are provided from Alex*/
                    stgItemMaster.setInspRequired("F");
                    stgItemMaster.setTraceByDateCode("F");
                    stgItemMaster.setTraceByShelfLife("F");
                    stgItemMaster.setLifeCycleDuration(1000L);
                    stgItemMaster.setTimeControlledItem("F");
                    stgItemMaster.setMsdsNumber("ANY_NUM");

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
            if(!isNullorEmpty(itemMasterObject.get("TTProductName").asText())) {
                stgItemMaster.setPartNumber(itemMasterObject.get("TTProductName").asText());
            } else {
                stgItemMaster.setPartNumber("dummyPartNumber");
            }
            stgItemMaster.setPartDesc(itemMasterObject.get("Description").asText());
            stgItemMaster.setCommRefNum(itemMasterObject.get("CommodityCodeId").asText());
            stgItemMaster.setPartDesc2(itemMasterObject.get("ProductSearchName").asText());
            stgItemMaster.setPartStdCost( new BigDecimal(itemMasterObject.get("AverageCostPrice").asText()));
            stgItemMaster.setPartBuyer(itemMasterObject.get("BuyerGroupId").asText());
            stgItemMaster.setProdGroup(itemMasterObject.get("ProductGroupId").asText());
            stgItemMaster.setShelfLife(itemMasterObject.get("ShelfLifePeriodDays").asLong());
            if(!isNullorEmpty(itemMasterObject.get("TrackingDimensionGroupName").asText())) {
                stgItemMaster.setTraceBySerialNumber(itemMasterObject.get("TrackingDimensionGroupName").asText());
                stgItemMaster.setTraceByLotCode(itemMasterObject.get("TrackingDimensionGroupName").asText());
            } else {
                stgItemMaster.setTraceBySerialNumber("F");
                stgItemMaster.setTraceByLotCode("F");
            }
            stgItemMaster.setTraceByDateCode(itemMasterObject.get("TrackingDimensionGroupName").asText());
            stgItemMaster.setUnitOfMeasure(itemMasterObject.get("InventoryUnitSymbol").asText());
            stgItemMaster.setCountryCode(itemMasterObject.get("OriginCountryRegionId").asText());
            stgItemMaster.setHazmatControlled(itemMasterObject.get("HMIMIndicator").asText());
            stgItemMaster.setItemType(itemMasterObject.get("ProductType").asText());
            stgItemMaster.setCotsItem(itemMasterObject.get("AverageCostPrice").asText());
            stgItemMaster.setHostLastImportDate(new Date(itemMasterObject.get("TTCreatedDateTime_InventTable").asLong()));
            stgItemMaster.setHostLastModifiedDate(new Date(itemMasterObject.get("TTModifiedDateTime_InventTable").asLong()));
            stgItemMaster.setHostOrganization(itemMasterObject.get("dataAreaId").asText());
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3.equals(agentName)) {
            stgItemMaster.setWarehouse(String.valueOf(itemMasterObject.get("ProcurementWarehouseId")));
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_PRODUCT_CATEGORY_ENTITY.equals(agentName)) {
            stgItemMaster.setClassCode(itemMasterObject.get("CategoryHierarchyName").asText());
        } else if (EnumTypes.D365_AGENT_TABLE.ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY.equals(agentName)) {
//            stgItemMaster.setInspRequired(itemMasterObject.get("").asText());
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

    private Boolean processAgentWorkOrderPriorToSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO, Boolean isFromWOrkOrder) throws Exception {
        Boolean response;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        if (!isFromWOrkOrder) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "SNAssign is running the Work Order Agent prior to processing records");
        }
        response = this.processAgentWorkOrder(interfaceAgentLogDTO, null);

        if (isFromWOrkOrder) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order Agent is now running the SNAssign Agent");
        }
        response &= processAgentSnAssignHost(interfaceAgentLogDTO);

        return response;
    }

    @Override
    public Boolean processAgentSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return processAgentWorkOrderPriorToSnAssign(interfaceAgentLogDTO, false);
    }

    /**
     * this method is called for both "SN Assign" and "Work Order" agents, which ensures that the Work Order agent always runs prior to SNAssign.
     *
     * @param interfaceAgentLogDTO
     * @throws Exception
     */
    public Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        logger.trace("D365 Work order agent info DTO is : " + agentInfo.toString());
        long logId = interfaceAgentLogDTO.getLogId();
        int totalProcessedWO = 0;
        int totalProcessedSn = 0;
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            logger.trace("D365 Work order agent to QA Options are : " + agentOptions.toString());
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryD365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String[] orgIds = getOrganizationIDFilters(agentOptions);
            logger.trace("D365 Work order agent organization IDs are : " + (orgIds != null ? Arrays.toString(orgIds) : "Empty"));
            String tableName = "WORK_ORDER";
            String viewStr = "TIPQA_WORK_ORDER_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryD365));

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
//            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
//            logger.trace("D365 Work order GHostTable Dates are : "+ (hostDateObj != null ? hostDateObj: "NULL"));
//            lastRan = hostDateObj.getDateModified();
//            List<String> businessUnitList = new ArrayList<>();
//            businessUnitList.add(agentInfo.getBusinessUnit());
            if (!isNull(sessionFactoryD365)) {
                try {
//                    boolean mainViewPresent = interfaceD365ViewsToTipQaDAO.isViewPresent(sessionFactoryD365, viewStr, agentInfo);
//                    if (!mainViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "Work Order agent Error: " + mainViewName + " not found");
//                        return false;
//                    }
                    // To check view version
//                    VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                    String warPath = context.getRealPath("");
//                    versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                    if (versionInfoResponse.getCostpointViewVersion() != null) {
//                        String manifestViewVersion = versionInfoResponse.getCostpointViewVersion();
//                        Boolean viewVersionMatch = interfaceD365ViewsToTipQaDAO.isViewVersionMatch(sessionFactoryD365, agentOptions, mainViewName,
//                                lastRan, agentInfo, manifestViewVersion);
//                        if (!viewVersionMatch) {
//                            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                    "Work Order agent Error: " + mainViewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.");
//                            return false;
//                        }
//                    }
//
//                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
//                    logger.trace("D365 Work order agent SNSETUP details retrieved are : "+ (snSetup != null ? snSetup: "NULL"));

                    List<Object[]> hostWorkOrders = null;// = InterfaceDeltekViewsToTipQaDAO.getHostWorkOrder(sessionFactoryD365, agentOptions, mainViewName,lastRan, subAgentWorkOrder, agentInfo);

                    logger.trace("No. of D365 Work orders  retrieved from ERP is : " + hostWorkOrders.size());
                    currentDate = lastRan;
                    for (Object[] queryResult : hostWorkOrders) {
//                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
//                            break;
//                        }
//                        hostRecordDate = (Date) queryResult[9];


                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode workOrderJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgWorkOrder stgWorkOrder = interfaceD365ViewsToTipQaDAO.populateWorkOrderFromJSON(workOrderJson, agentInfo);


                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);
                        //stgWorkOrder.generateDefaultValues(agentInfo);
                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        logger.trace("D365 WO Agent : About to check the Project details for the WorkOrder");
//                        GProject gContract = stgProjectDAO.getProject(agentInfo.getBusinessUnit() ,stgWorkOrder.getProject());
//                        stgWorkOrder.setContract(gContract.getContract());
//                        logger.trace("About to save the WO record in STG WORK_ORDER Table : "+ stgWorkOrder);
//                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);
//                        if (response) {
//                            totalProcessedWO++;
//                        }
                        logger.trace("About to process WO Subagent as lot code. And the STG WO Save response is : " + response);
//                        if (processSubAgentWoAsLotCode(snSetup, stgWorkOrder, interfaceAgentLogDTO, agentOptions)) {
//                            totalProcessedSn++;
//                        }
//                        logger.trace("Done reviewing and processing WO Subagent as lot code and about to review and process WOSNAssign");
//                        // WO SN Assign
//                        if (agentOptions != null && agentOptions.activateWorkOrderSNAssign != null && agentOptions.activateWorkOrderSNAssign && isNull(subAgentWorkOrder)) {
//                            processSubAgentWoSNAssign(snSetup, stgWorkOrder, orgIds, interfaceAgentLogDTO);
//                            logger.trace("Done reviewing and processing WO Subagent as for SN Assignments");
//                        }
//
//                        if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
//                            currentDate = hostRecordDate;
//                        }
                    }
                } catch (Exception ex) {
                    logExceptionForAgent(ex, "InterfaceD365ToTipQAService.processAgentWorkOrder", interfaceAgentLogDTO);
                    logger.error(ex);
                } finally {
                    //interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);

                }

                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList && isNull(subAgentWorkOrder)) {
                    response = processSubAgentWoPicklist(interfaceAgentLogDTO);
                }

                // WO Routing // this is WOOperation Subagent
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting && isNull(subAgentWorkOrder)) {
                    processSubAgentWoRouting(interfaceAgentLogDTO);
                }

                /*Work Order BOM*/
                if (agentOptions.activateWOBOM != null && agentOptions.activateWOBOM && isNull(subAgentWorkOrder)) {
                    processAgentWorkOrderBom(interfaceAgentLogDTO);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQAService.processAgentWorkOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Order", interfaceAgentLogDTO);
            if (totalProcessedWO > 0) {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WORK_ORDER.getValue(), totalProcessedWO);
            }
            if (totalProcessedSn > 0) {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_SNASSIGN.getValue(), totalProcessedSn);
            }
        }
        return response;
    }

    private String[] getOrganizationIDFilters(D365ToQAOptions agentOptions) {
        String organizationID = agentOptions.companyID;
        return organizationID.split(";");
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

    public Boolean processAgentSnAssignHost(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        int totalProcessedSn = 0;

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started SN Assign");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Sn Assign 'companyID' is empty");
                return false;
            }
//            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
//            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
            String tableName = "SNAssign";
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            SessionFactory sessionFactoryD365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_TRANSACT_ASSIGN_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryD365));

            if (!isNull(sessionFactoryD365)) {
                try {
//                    boolean isViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryD365, viewStr, agentInfo);
//                    if(!isViewPresent) {
//                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "SN Assign View: " + viewName + " is missing", logs);
//                        return false;
//                    }

                    // To check view version
//                    VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                    String warPath = context.getRealPath("");
//                    versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                    if (versionInfoResponse.getCostpointViewVersion() != null) {
//                        String manifestViewVersion = versionInfoResponse.getCostpointViewVersion();
//                        Boolean viewVersionMatch = interfaceDeltekToTipQaDAO.isViewVersionMatch(sessionFactoryD365, agentOptions, viewName,
//                                lastRan, agentInfo, manifestViewVersion);
//                        if (!viewVersionMatch) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "SN Assign View: " + viewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                            return false;
//                        }
//                    }

                    List<Object[]> hostSnAssign = null;// = interfaceDeltekToTipQaDAO.getHostSnAssgign(sessionFactoryD365, agentOptions, viewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Map<String, String> workOrderToLotCodeMap = new HashMap<>();
                    for (Object[] queryResult : hostSnAssign) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode serialAssignJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgSerialAssign stgSerialAssign = interfaceD365ViewsToTipQaDAO.populateSerialAssignFromJSON(serialAssignJson, agentInfo);

//                        if(!StringHelper.isNullorEmpty(stgSerialAssign.getLotCode())
//                                && !decideWhetherToProcessLotTracedSnAssign(sessionFactoryD365, agentInfo, viewName, stgSerialAssign, workOrderToLotCodeMap, logs, logId)) {
//                            continue;
//                        }
//
//                        String partNumber = stgSerialAssign.getPartNumber();
//                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
//                                "Sn Assign record, Part Number : "+partNumber, logs);
//                        GItemMaster itemMaster = itemDAO.getItemMaster(partNumber, businessUnitList);
//                        if(itemMaster == null) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                    "No item master record is found for Part Number : "+ partNumber, logs);
//                            continue;
//                        }
//                        if("I".equals(itemMaster.getAutoGenSerialNumber())) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
//                                    "Part Number " + partNumber + " is set to Auto-Generate Serial Number in TIPQA. " +
//                                            "Serial Numbers from Costpoint will be ignored.'", logs);
//                            continue;
//                        }
//                        if("T".equals(gBusinessUnit.getAutoCreateConfiguration()) && "T".equals(itemMaster.getConfigurationRequired())) {
//                            stgSerialAssign.setCreateConfiguration("T");
//                        } else {
//                            stgSerialAssign.setCreateConfiguration("F");
//                        }
//                        stgSerialAssign.setHostLastImportDate(dateUtils.getCurrentUTCDate());
//                        if(stgSerialAssignDAO.saveOrUpdateStgSerialAssign(stgSerialAssign, logId, agentInfo, logs)) {
//                            totalProcessedSn++;
//                        }
//                        hostRecordDate = (Date) queryResult[3];
//                        if(!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
//                            currentDate = hostRecordDate;
//                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
//                    if (totalProcessedSn > 0) {
//                        utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_SNASSIGN.getValue(), totalProcessedSn);
//                    }
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentSNAssign", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("SN Assign", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processSubAgentWoAsLotCode(SnSetup snSetup, StgWorkOrder workOrder, InterfaceAgentLogDTO interfaceAgentLogDTO,
                                              D365ToQAOptions agentOptions) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode", logs);
//            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
//            GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), businessUnitList);
//            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
//            boolean shouldRunLotCodeAgent = "T".equals(buObject.getAutoCreateLotConfiguration()) &&
//                    "T".equals(buObject.getWorkOrderAsLotCode()) &&
//                    "T".equals(snSetup.getActivateTraceItemConfig()) &&
//                    (itemMaster != null) && "T".equals(itemMaster.getConfigurationRequired()) &&
//                    "T".equals(itemMaster.getTraceByLotCode()) &&
//                    "F".equals(itemMaster.getTraceBySerialNumber());

            //if the parameters are set to run the lot code agent, we need to check to make sure we are not bringing the
            //traceability from the host.  If traceability is coming from the host, we should use that and not run the
            //lot code agent logic
//            if (shouldRunLotCodeAgent) {
//                SessionFactory sessionFactoryD365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);
//                String viewStr = "TIPQA_WO_TRANSACT_ASSIGN_V";
//                String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryD365));
//                List<Object[]> hostSnAssignExists = interfaceDeltekToTipQaDAO.getHostSnAssignExists(sessionFactoryD365, agentOptions,
//                        viewName, agentInfo, workOrder.getWorkOrder(), workOrder.getPartNumber());
//                shouldRunLotCodeAgent = hostSnAssignExists == null || hostSnAssignExists.isEmpty();
//            }
//
//            if (shouldRunLotCodeAgent) {
//                StgSerialAssign stgSerialAssign = new StgSerialAssign();
//                stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
//                populateStgSerialAssignFieldsFromWorkOrder(stgSerialAssign, workOrder, buObject);
//                stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
//                if (snSetup.getDefaultOpcodeConfig() != null) {
//                    stgSerialAssign.setOperation(snSetup.getDefaultOpcodeConfig());
//                } else {
//                    stgSerialAssign.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
//                }
//                //response = stgSerialAssignDAO.saveOrUpdateStgSerialAssignAsLotCodeSubagent(stgSerialAssign, logId, agentInfo, logs);
//            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processSubAgentWoAsLotCode", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoSNAssign(SnSetup snSetup, StgWorkOrder workOrder, String[] orgIds, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

//        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
//        List<String> buList = new ArrayList<>();
//        buList.add(buObject.getBusinessUnit());
//        buList.add(buObject.getParentBu());
//
//        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), buList);
//
//        List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
//        GWorkOrderType workOrderType = null;
//        if (!(typeList.isEmpty() || typeList.get(0) == null)) {
//            workOrderType = typeList.get(0);
//        }

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
        SessionFactory sessionFactoryD365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session session = sessionFactoryD365.openSession();
        try {
            //autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, logs, workOrderType, interfaceAgentLogDTO); //TODO : Need to check if its need to include or not
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQAService.processSubAgentWoSNAssign", interfaceAgentLogDTO);
        } finally {
            session.close();
        }
        return true;
    }

    Boolean canUpdateCurrentDate(Date hostRecordDate, Date currentDate) {
        return (hostRecordDate.compareTo(currentDate) > 0);
    }

    public Boolean processSubAgentWoPicklist(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String tableName = "WO_PICK_LIST";
            int numberOfPickListRecordInsertedOnStgTbl = 0;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_PICK_LIST_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                try {
//                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
//                    if (!mainViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "Subagent WoPickList Error: " + mainViewName + " not found");
//                        return false;
//                    }
//
//                    // To check view version
//                    VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                    String warPath = context.getRealPath("");
//                    versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                    if (versionInfoResponse.getCostpointViewVersion() != null) {
//                        String manifestViewVersion = versionInfoResponse.getCostpointViewVersion();
//                        Boolean viewVersionMatch = interfaceDeltekToTipQaDAO.isViewVersionMatch(sessionFactoryDeltek, agentOptions, mainViewName,
//                                lastRan, agentInfo, manifestViewVersion);
//                        if (!viewVersionMatch) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Subagent WoPickList Error: " + mainViewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                            return false;
//                        }
//                    }
//                    String currentWorkOrder = null;
                    List<Object[]> hostWoPickLists = null; // TODO: = interfaceDeltekToTipQaDAO.getHostPickLists(sessionFactoryDeltek, agentOptions, mainViewName, lastRan, agentInfo);
//
//                    currentDate = lastRan;
                    for (Object[] queryResult : hostWoPickLists) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[15];
//                        currentWorkOrder = (String) queryResult[0];
//                        boolean workOrderExists = isWorkOrderExist(currentWorkOrder, agentInfo.getBusinessUnit());
//                        if (!workOrderExists) {
//                            //processAgentWorkOrder(agentInfo, logId, currentWorkOrder);
//                            currentDate = null;
//                            continue;
//                        }
//                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                                "Work Order Picklist record: " + currentWorkOrder, logs);
                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode pickListJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgWoPickList stgWoPickList = interfaceD365ViewsToTipQaDAO.populatePickListRecordFromJSON(pickListJson, agentInfo);

                        stgWoPickList.setHostLastImportDate(dateUtils.getDateTime());
                        stgWoPickList.setHostLastModifiedDate(hostRecordDate);
//                        response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);
                        if (!isNull(currentDate) && !isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        numberOfPickListRecordInsertedOnStgTbl++;
                    }
                } finally {
                    utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_PICKLIST.getValue(), numberOfPickListRecordInsertedOnStgTbl);
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQAService.processSubagentWoPickList", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    public boolean processSubAgentWoRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String tableName = "WO_ROUTING";
            int numberOfRoutingRecInsertedIntoStgTbl = 0;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            SessionFactory sessionFactory365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_ROUTINGS_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactory365));
            String operationStepViewStr = "TIPQA_WO_OPERATIONS_V";
            String operationStepViewName = getFullyQualifiedViewName(operationStepViewStr, getSchemaName(sessionFactory365));

            if (!isNull(sessionFactory365)) {
                try {
//                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
//                    boolean operationStepViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, operationStepViewStr, agentInfo);
//
//                    if (!mainViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "WO Routing subagent Error: " + mainViewName + " not found");
//
//                        return false;
//                    }
//                    if(!operationStepViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "WO Routing subagent Error: " + operationStepViewName + " not found");
//                        return false;
//                    }
//
//                    // To check view version
//                    VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                    String warPath = context.getRealPath("");
//                    versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                    if (versionInfoResponse.getCostpointViewVersion() != null) {
//                        String manifestViewVersion = versionInfoResponse.getCostpointViewVersion();
//                        Boolean viewVersionMatch = interfaceDeltekToTipQaDAO.isViewVersionMatch(sessionFactoryDeltek, agentOptions, mainViewName,
//                                lastRan, agentInfo, manifestViewVersion);
//                        if (!viewVersionMatch) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "WO Routing subagent Error: " + mainViewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                            return false;
//                        }
//                    }

                    List<Object[]> hostWoRouting = null; // = interfaceDeltekToTipQaDAO.getHostWorkOrderRoutings(sessionFactoryDeltek,agentOptions, mainViewName, operationStepViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Object[] prevHeader = {null, null, null};
                    Object[] curHeader = new Object[3];
                    long routeHeaderId = 0;

                    for (Object[] queryResult : hostWoRouting) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Order: " + queryResult[3].toString() +
                                ", Routing Information - Route Code: " + queryResult[4].toString() +
                                ", Operation Code: " + queryResult[13].toString() +
                                ", Step Order: " + queryResult[12].toString(), logs);

                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode routeHeaderJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgWorkOrderRouteHeader stgWoRouteHeader = interfaceD365ViewsToTipQaDAO.populateWoRouteHeaderFromJSON(routeHeaderJson, agentInfo);


                        String organizationId = stgWoRouteHeader.getHostOrganization();
                        String routeCode = StringHelper.getStringValueFromQueryResult(queryResult[4]);
                        String workOrder = stgWoRouteHeader.getWorkOrder();
                        hostRecordDate = stgWoRouteHeader.getHostLastModifiedDate();
                        curHeader[0] = organizationId;
                        curHeader[1] = routeCode;
                        curHeader[2] = workOrder;
                        if (!Arrays.equals(prevHeader, curHeader)) {
                            stgWoRouteHeader.generateDefaultValues(agentInfo);
                            stgWoRouteHeader.setHostLastImportDate(dateUtils.getCurrentUTCDate());
//                            response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo, logs);
//                            prevHeader = Arrays.copyOf(curHeader, curHeader.length);
//                            StgWorkOrderRouteHeader savedStgRouteHeader = stgWorkOrderRouteHeaderDAO.getStgRouteHeader(organizationId, workOrder, agentInfo.getBusinessUnit());
//                            if (savedStgRouteHeader != null) {
//                                routeHeaderId = savedStgRouteHeader.getWorkOrderRouteHeaderId();
//                            }
//                            processWorkOrderOperationSteps(sessionFactoryDeltek, agentInfo, operationStepViewName, routeHeaderId, workOrder, organizationId, interfaceAgentLogDTO);
                        }
                        if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        numberOfRoutingRecInsertedIntoStgTbl++;
                    }
                } finally {
                    utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_ROUTING.getValue(), numberOfRoutingRecInsertedIntoStgTbl);
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQAService.processSubagentWoRouting", interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Wo Routing", logs);
        }
        return response;
    }

    private Boolean processAgentWorkOrderBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
        int totalProcessedBomUpper = 0;

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM Upper", logs);
            String tableName = "WORK_ORDER_BOM";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order BOM filter 'Company ID' is empty", logs);
                return false;
            }
            Date currentDate = null;
            SessionFactory sessionFactoryD365 = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WOBOM_UPPER_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryD365));
            String lowerViewStr = "TIPQA_WOBOM_LOWER_V";
            String lowerViewName = getFullyQualifiedViewName(lowerViewStr, getSchemaName(sessionFactoryD365));

            if (!isNull(sessionFactoryD365)) {
                try {
//                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
//                    Boolean lowerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, lowerViewStr, agentInfo);
//                    if (!isMainViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                                "Work Order BOM Upper View: " + mainViewName + " is missing");
//                        return false;
//                    }
//                    if(!lowerViewPresent) {
//                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,  //ERROR RETURN ? OR WARNING AND  PROCESS ONLY UPPER
//                                "Work Order BOM Lower View: " + lowerViewName + " is missing");
//                        return false;
//                    }
//
//                    // To check view version
//                    VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                    String warPath = context.getRealPath("");
//                    versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                    if (versionInfoResponse.getCostpointViewVersion() != null) {
//                        String manifestViewVersion = versionInfoResponse.getCostpointViewVersion();
//                        Boolean viewVersionMatch = interfaceDeltekToTipQaDAO.isViewVersionMatch(sessionFactoryDeltek, agentOptions, mainViewName,
//                                lastRan, agentInfo, manifestViewVersion);
//                        if (!viewVersionMatch) {
//                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM Upper View: " + mainViewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                            return false;
//                        }
//                    }
                    List<Object[]> hostWoBomUpperList = null; // = interfaceDeltekToTipQaDAO.getHostWoBomUppers(sessionFactoryDeltek,agentOptions, mainViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Date hostRecordDate = null;
                    for (Object[] upperQueryResult : hostWoBomUpperList) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode bomUpperJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgBomUpper bomUpper = interfaceD365ViewsToTipQaDAO.populateBomUpperFromJSON(bomUpperJson, agentInfo);


//                        boolean shouldProcessRecord = populateBomUpperFormView(bomUpper, upperQueryResult, agentInfo, logId, logs);
//                        if(shouldProcessRecord) {
//                            String workOrder = bomUpper.getWorkOrder();
//                            boolean isWorkOrderExist = isWorkOrderExist(workOrder, agentInfo.getBusinessUnit());
//                            if (!isWorkOrderExist) {
//                                currentDate = null;
//                                continue;
//                            }
//                            StgWorkOrder workOrderObjectInSystem = getWorkOrderInSystem(workOrder, agentInfo.getBusinessUnit());
//                            if (isNull(workOrderObjectInSystem)) {
//                                continue;
//                            }
//                            bomUpper.generateDefaultValues(agentInfo);
//                            bomUpper.setHostLastImportDate(dateUtils.getCurrentUTCDate());
//                            hostRecordDate = bomUpper.getHostLastModifiedDate();
//                            if (stgBomDAO.saveBomUpper(bomUpper, true, logId, agentInfo, logs)) {
//                                totalProcessedBomUpper++;
//                            }
//                            processWorkOrderBomLower(agentInfo, logId, agentOptions, logs, workOrderObjectInSystem, lowerViewName, bomUpper.getBomUpperId(), interfaceAgentLogDTO);
//                            if (!isNull(hostRecordDate) && !isNull(currentDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
//                                currentDate = hostRecordDate;
//                            }
//                        }
                    }
                    response = true;
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceD365ToTipQAService.processWorkOrderBomUpper Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceD365ToTipQAService.processWorkOrderBomUpper Exception: ", e);

        } finally {
            if (totalProcessedBomUpper > 0) {
                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WO_BOM_UPPER.getValue(), totalProcessedBomUpper);
            }
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Order Bom Upper", logs);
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
                    StgBomLower stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLowerJson, agentInfo);
                    stgBomLower.setBomUpperId(bomUpperId);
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

    @Override
    public Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        Map<String, Boolean> operationMap = new HashMap<>();
        try {
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
//            if(isNullorEmpty(d365ToQAOptions.routingAllowablePlants)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Routing agent Error: 'Plant Code' is empty");
//                return false;
//            }
            String[] plantCodes = null; //TODO: = d365ToQAOptions.routingAllowablePlants.split(";");
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;

            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            try {
                Date maxDateForCurrentPlantCode = null;
                for (String plantCode : plantCodes) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentPlantCode = lastRan;
//                    String url = originalUrl.replace("%plantCode%", plantCode);
//                    ArrayNode hostRoutings = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostRoutingLost = null; // TODO: = sortJSONByDate(hostRoutings, "Andat", "Aedat");
                    for (JsonNode routeHeader : hostRoutingLost) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        Date hostRecordDate = new Date(routeHeader.get("hostLastModifiedDate").asLong());
                        ArrayNode routeItems = (ArrayNode) routeHeader.get("RouteHeaderToItem").get("results");
                        for (JsonNode routing : routeItems) {

                            ObjectMapper objectMapper = new ObjectMapper();
                            JsonNode routingJson = objectMapper.createObjectNode(); // TODO: populate through API
                            StgRouting stgRouting = interfaceD365ViewsToTipQaDAO.populateRoutingFromJSON(routingJson, agentInfo);

                            stgRouting.setHostOrganization(plantCode);
                            stgRouting.setHostLastModifiedDate(hostRecordDate);
                            stgRouting.setHostLastImportDate(hostLastImportDate);
                            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Routing  record: " + stgRouting.getRouteCode() + "; Plant Code : " + plantCode);
//                            boolean validated = validateRoutingRecord(stgRouting.getOperationCode(), stgRouting.getStepOrder(), routing.get("Lief").asText(), logDTO);
//                            if(!validated) {
//                                continue;
//                            }
//                            response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logDTO.getLogs());
//
//                            response = populateOperationCodeForRouting(stgRouting, operationMap, logDTO);
                        }
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
//                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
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

    @Override
    public Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {

            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");

            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line filter 'companyID' is empty");
                return false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_PO_LINE_ITEM_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
            String viewStrClause = "TIPQA_PO_LINE_CLAUSE_V";
            String viewNameForClause = getFullyQualifiedViewName(viewStrClause, getSchemaName(sessionFactoryDel));
//            Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

//            if (!isMainViewPresent) {
//                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
//                return false;
//            }

            response = processSubTaskPoLineItem(agentInfo, logId, viewName, agentOptions, sessionFactoryDel, logs);
            response &= insertItemClauseRelatedToQualityClause(agentInfo, logId, viewNameForClause, agentOptions, sessionFactoryDel, logs);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentPoLine", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Line", interfaceAgentLogDTO);
        }
        return response;
    }

    private Boolean processSubTaskPoLineItem(AgentInfoDTO agentInfo, long logId, String viewName, D365ToQAOptions agentOptions,
                                             SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");
            if (!isNull(sessionFactoryDel)) {
                Date poLineTimeStamp = null;
                Date hrdNoteTimeStamp = null;
                Date lnNoteTimeStamp = null;

                String poLineTable = "PO_LINE_ITEM_TABLE";
                String hrdNoteTable = "PO_LINE_HARD_NOTE_TABLE";
                String lnNoteTable = "PO_LINE_LN_NOTE_TABLE";

                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
                GHostTableDates poLineObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), poLineTable, interfaceTimeZoneId);
                poLineTimeStamp = poLineObj.getDateModified();

                GHostTableDates hrdNoteObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), hrdNoteTable, interfaceTimeZoneId);
                hrdNoteTimeStamp = hrdNoteObj.getDateModified();

                GHostTableDates lnNoteObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), lnNoteTable, interfaceTimeZoneId);
                lnNoteTimeStamp = lnNoteObj.getDateModified();

                Date hostPoLineTimeStamp = null;
                Date hostHrdNoteTimeStamp = null;
                Date hostLnNoteTimeStamp = null;
                Date currentPoLineTimeStamp = null;
                Date currentHrdNoteTimeStamp = null;
                Date currentLnNoteTimeStamp = null;
                String viewStr = "TIPQA_PO_LINE_ITEM_V";
                try {
//                    Boolean isMainViewPresent = interfaceD365ViewsToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);
//
//                    if (!isMainViewPresent) {
//                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
//                        return false;
//                    }

                    //Under TQ-1788, it was instructued to use multiple timestamp and we are saving all timestamp as well
                    //this behavior is common to some other agent as well where view does not have last update field

                    List<Object[]> poLines = null; // TODO: = interfaceD365ViewsToTipQaDAO.getPOLineItemData(viewName, poLineTimeStamp, hrdNoteTimeStamp,lnNoteTimeStamp, agentOptions, sessionFactoryDel, agentInfo);

//                    // To check view version
//                    if (poLines.size() > 0 && poLines.get(0) != null) {
//                        Object[] hostRecord = poLines.get(0);
//                        VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                        String warPath = context.getRealPath("");
//                        versionInfoResponse = versionInfoService.getVersionInfo(warPath);
//                        if (versionInfoResponse.getCostpointViewVersion() != null) {
//                            String viewVersion = (String) hostRecord[28]; // view version from view
//                            if (!versionInfoResponse.getCostpointViewVersion().equals(viewVersion)) {
//                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                                return false;
//                            }
//                        }
//                    }

                    currentPoLineTimeStamp = poLineTimeStamp;

                    currentHrdNoteTimeStamp = hrdNoteTimeStamp;

                    currentLnNoteTimeStamp = lnNoteTimeStamp;


                    for (Object[] queryResult : poLines) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item record: " + (String) queryResult[3], logs);

                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode poLineJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgPoLineItem stgPoLineItem = interfaceD365ViewsToTipQaDAO.populatePoLineFromJSON(poLineJson, agentInfo);

                        hostPoLineTimeStamp = (Date) queryResult[0];
                        hostHrdNoteTimeStamp = (Date) queryResult[1];
                        hostLnNoteTimeStamp = (Date) queryResult[2];

//                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logs);

                        if (!isNull(hostPoLineTimeStamp) && canUpdateCurrentDate(hostPoLineTimeStamp, currentPoLineTimeStamp)) {
                            currentPoLineTimeStamp = hostPoLineTimeStamp;
                        }
                        if (!isNull(hostHrdNoteTimeStamp) && canUpdateCurrentDate(hostHrdNoteTimeStamp, currentHrdNoteTimeStamp)) {
                            currentHrdNoteTimeStamp = hostHrdNoteTimeStamp;
                        }
                        if (!isNull(hostLnNoteTimeStamp) && canUpdateCurrentDate(hostLnNoteTimeStamp, currentLnNoteTimeStamp)) {
                            currentLnNoteTimeStamp = hostLnNoteTimeStamp;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineObj, currentPoLineTimeStamp, poLineTimeStamp, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(hrdNoteObj, currentHrdNoteTimeStamp, hrdNoteTimeStamp, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(lnNoteObj, currentLnNoteTimeStamp, lnNoteTimeStamp, interfaceTimeZoneId);
                    agentLog.pushAgentLog(logs, true);
                }
            }
        } finally {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");
        }
        return response;
    }

    private Boolean insertItemClauseRelatedToQualityClause(AgentInfoDTO agentInfo, long logId, String viewName, D365ToQAOptions agentOptions,
                                                           SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {

            if (!isNull(sessionFactoryDel)) {
                String poLineClauseTable = "PO_LINE_CLAUSE_TABLE";
                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

                GHostTableDates poLineClauseObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(),
                        poLineClauseTable, interfaceTimeZoneId);

                Date poLineClauseTimeStamp = null;
                poLineClauseTimeStamp = poLineClauseObj.getDateModified();

                Date hostPoLineClauseTimeStamp = null;
                Date currentPoLineClauseTimeStamp = null;

                try {
                    List<Object[]> hostQualityClause = null; // TODO: = interfaceDeltekToTipQaDAO.getPOLineClauseData(viewName, poLineClauseTimeStamp,agentOptions, sessionFactoryDel, agentInfo);

                    // To check view version
//                    if (hostQualityClause.size() > 0 && hostQualityClause.get(0) != null) {
//                        Object[] hostRecord = hostQualityClause.get(0);
//                        VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
//                        String warPath = context.getRealPath("");
//                        versionInfoResponse = versionInfoService.getVersionInfo(warPath);;
//                        if (versionInfoResponse.getCostpointViewVersion() != null) {
//                            String viewVersion = (String) hostRecord[6]; // view version from view
//                            if (!versionInfoResponse.getCostpointViewVersion().equals(viewVersion)) {
//                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line Clause  View: " + viewName + ": TIPQA costpoint view version mismatch. Please contact your administrator.", logs);
//                                return false;
//                            }
//                        }
//                    }

                    currentPoLineClauseTimeStamp = poLineClauseTimeStamp;

                    for (Object[] queryResults : hostQualityClause) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode poLineItemClauseJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgPoLineItemClause stgPoLineItemClause = interfaceD365ViewsToTipQaDAO.populatePoLineItemClauseFromJSON(poLineItemClauseJson, agentInfo);

                        hostPoLineClauseTimeStamp = (Date) queryResults[0];

//                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                        if (!isNull(hostPoLineClauseTimeStamp) && canUpdateCurrentDate(hostPoLineClauseTimeStamp, currentPoLineClauseTimeStamp)) {
                            currentPoLineClauseTimeStamp = hostPoLineClauseTimeStamp;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineClauseObj, currentPoLineClauseTimeStamp, poLineClauseTimeStamp, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceD365ToTipQaService.insertItemClauseRelatedToQualityClause: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceD365ToTipQaService.insertItemClauseRelatedToQualityClause: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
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
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
//            if(isNullorEmpty(sapOptions.vendorAllowableCompanyCodes)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Vendor agent Error: 'Company Code' is Empty");
//                return false;
//            }
//            if(isNullorEmpty(sapOptions.vendorPurchasingOrganization)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Vendor agent Error: 'Purchasing Organizations' is Empty");
//                return false;
//            }
            String[] companyCodeList = null; // TODO: = d365ToQAOptions.vendorAllowableCompanyCodes.split(";");
//            String [] purchasingOrgaziations = d365ToQAOptions.vendorPurchasingOrganization.split(";");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
//            InterfaceRestService restService = getSAPRestService(agentInfo);
//            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
//            originalUrl = originalUrl.replace("%purchasingOrganization%", getMultiOrConditionalParamForAgentsRequestUrl("Ekorg", purchasingOrgaziations));
            try {
                Date maxDateForCurrentVendorOrg = null;
                for (String companyCode : companyCodeList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    maxDateForCurrentVendorOrg = lastRan;
//                    String url = originalUrl.replace("%companyCode%", companyCode);
//                    ArrayNode hostVendors = getHostRecords(restService, url, logDTO);
                    List<JsonNode> hostVendorList = null; // TODO: = sortJSONByDate(hostVendors, "Updat", "Erdat");
                    for (JsonNode vendor : hostVendorList) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        ObjectMapper objectMapper = new ObjectMapper();
                        JsonNode vendorJson = objectMapper.createObjectNode(); // TODO: populate through API
                        StgVendor stgVendor = interfaceD365ViewsToTipQaDAO.populateVendorFromJSON(vendorJson, agentInfo);

                        stgVendor.setHostOrganization(companyCode);
                        stgVendor.setHostLastImportDate(hostLastImportDate);

                        agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + stgVendor.getVNumber());
//                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logDTO.getLogs());

                        JsonNode vendorSite = vendor.get("Etvaddress");
                        response = processSubAgentVendorSites(vendorSite, logDTO);

                        hostRecordDate = stgVendor.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentVendorOrg = hostRecordDate;
                        }
                    }
//                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentVendorOrg);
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

            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Vendor Sites record: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode());
//            response = stgVendorDAO.saveVendorSites(stgVendorSites, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processSubAgentVendorSites", logDTO);
            throw ex;
        }
        return response;
    }

    @Override
    Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        int totalBomUpperRecCount = 0;
        int totalBomLowerRecCount = 0;
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM");
            D365ToQAOptions d365ToQAOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
//            if(isNullorEmpty(sapOptions.bomAllowablePlants)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Bom agent Error: 'Plant Code' is empty");
//                return false;
//            }
//
//            if(isNullorEmpty(sapOptions.bomCategoryTypes)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Bom agent Error: 'Bom Category Types' is empty");
//                return false;
//            }

            String[] plantCodes = null; // TODO: = sapOptions.bomAllowablePlants.split(";");
//            String [] bomCategoryTypes = d365ToQAOptions.bomCategoryTypes.split(";");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
//            String originalUrl = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.BOM, sapOptions.sapAgentServiceNames, lastRan, agentInfo);
//            originalUrl = originalUrl.replace("%bomCategoryTypes%", getMultiOrConditionalParamForAgentsRequestUrl("Stlan", bomCategoryTypes));
//            InterfaceRestService restService = getSAPRestService(agentInfo);
//            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
            try {
                for (String plantCode : plantCodes) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
//                    String url = originalUrl.replace("%plantCode%", plantCode);
                    Date maxDateForCurrentPlantCode = lastRan;
                    ArrayNode hostBomUpperList = null; // TODO: = getHostRecords(restService, url, logDTO);
                    Date hostLastImportDate = dateUtils.getDateTime();
                    for (JsonNode bomUpper : hostBomUpperList) {
                        if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgBomUpper stgBomUpper = interfaceD365ViewsToTipQaDAO.populateBomUpperFromJSON(bomUpper, agentInfo);
                        stgBomUpper.setHostOrganization(plantCode);
                        agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Bom record: " + stgBomUpper.getBomUpperId());
//                        response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logDTO.getLogs());
                        totalBomUpperRecCount++;
                        JsonNode bomLowerNode = bomUpper.get("BOMHearderToItem");
                        saveStgBomLower(bomLowerNode, logDTO, stgBomUpper.getBomUpperId());
                        totalBomLowerRecCount++;
                        Date hostRecordDate = stgBomUpper.getHostLastModifiedDate();
                        if (hostRecordDate != null) {
                            maxDateForCurrentPlantCode = hostRecordDate;
                        }
                    }
//                    currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceD365ToTipQaService.processAgentBom", logDTO);

        } finally {
            completeAgentLogForAgent("Bom", logDTO);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_UPPER.getValue(), totalBomUpperRecCount);
            utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(), EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.BOM_LOWER.getValue(), totalBomLowerRecCount);
        }
        return response;
    }

    private void saveStgBomLower(JsonNode bomLowerNode, InterfaceAgentLogDTO logDTO, Long upperBomId) throws Exception {
        ArrayNode bomLowerList = (ArrayNode) bomLowerNode.get("results");
        for (JsonNode bomLower : bomLowerList) {
            StgBomLower stgBomLower = interfaceD365ViewsToTipQaDAO.populateBomLowerFromJSON(bomLower, logDTO.getAgentInfo());
            //stgBomDAO.saveBomLower(stgBomLower, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        }
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String projectUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PROJECT, lastRan, agentInfo);
            String projectManagementUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PROJECT_MANAGEMENT, lastRan, agentInfo);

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
                                       .sorted(Map.Entry.comparingByValue(compareFunction()))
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

    private Comparator<StgProject> compareFunction() {
        Comparator<StgProject> comparator = new Comparator<StgProject>() {
            @Override
            public int compare(StgProject appr1, StgProject appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());

//                System.out.format("appr1 asmntOrder: %d type: %d presp: %s appr2 asmntOrder: %d type: %d presp: %s
//                comparison: %d\n",
//                        appr1.getLeft().getAsmntOrder(), appr1.getRight(), appr1.getLeft().getPresp(),
//                        appr2.getLeft().getAsmntOrder(), appr2.getRight(), appr2.getLeft().getPresp(), comparison);
                return comparison;
            }
        };

        return comparator;
    }

    private Comparator<StgWorkOrder> compareFunctionForWorkOrder() {
        Comparator<StgWorkOrder> comparator = new Comparator<StgWorkOrder>() {
            @Override
            public int compare(StgWorkOrder appr1, StgWorkOrder appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate() , appr2.getHostLastModifiedDate());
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
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processRepairOrder", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Repair Order");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if (!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;//HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_REPAIR_ORDER_V";
            String viewName = "";

            if (!isNull(sessionFactoryDel)) {
                try {

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processRepairOrder", interfaceAgentLogDTO);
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
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentPersonnel", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Personnel", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Personnel");

        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL", interfaceTimeZoneId);
        Date lastRan = hostDateObj.getDateModified();
        Date currentDate = null;
        Date hostLastImportDate = dateUtils.getCurrentUTCDate();
        D365RestService restService = getD365RestService(agentInfo);
        String workerUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.WORKER, lastRan, agentInfo);
        String userToPersonUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.USER_TO_PERSON, lastRan, agentInfo);
        String userInformationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.USER_INFORMATION, lastRan, agentInfo);
        String employmentUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.EMPLOYMENT, lastRan, agentInfo);

        try {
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
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_CENTER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String workCenterUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.WORK_CENTER, lastRan, agentInfo);
//            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
//            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
//                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center filter 'companyID' is empty");
//                return false;
//            }

            try {
                ArrayNode hostWorkCenters = getHostRecords(restService, workCenterUrl, interfaceAgentLogDTO);
                Map<String, StgWorkCenter> hostWorkCenterList = new HashMap<>();

                for (JsonNode workCenterObject : hostWorkCenters) {
                    String workCenterId = workCenterObject.get("WrkCtrId").asText();
                    if (!hostWorkCenterList.containsKey(workCenterId)) {
                        StgWorkCenter stgWorkCenter = new StgWorkCenter();
                        hostWorkCenterList.put(workCenterId, stgWorkCenter);
                    }
                    StgWorkCenter stgWorkCenter = interfaceD365ViewsToTipQaDAO.populateWorkCenterFromJSON(workCenterObject, hostWorkCenterList.get(workCenterId), agentInfo);
                    hostWorkCenterList.put(workCenterId, stgWorkCenter);
                }

                List<StgWorkCenter> sortedHostWorkCenterList = hostWorkCenterList.entrySet().stream()
                                                                                 .sorted(Map.Entry.comparingByValue(compareFunctionForWorkCenterAgent()))
                                                                                 .map(item -> item.getValue()).collect(Collectors.toList());

                for (StgWorkCenter stgWorkCenter : sortedHostWorkCenterList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    // stgWorkCenter.setUseProjMrbAppr("F");
                    stgWorkCenter.setHostLastImportDate(hostLastImportDate);

                    agentLog.addNextAgentLog(interfaceAgentLogDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Center record: " + stgWorkCenter.getWorkCenter());
                    response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());

                    Date hostRecordDate = stgWorkCenter.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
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

    private Comparator<StgWorkCenter> compareFunctionForWorkCenterAgent() {
        Comparator<StgWorkCenter> comparator = new Comparator<StgWorkCenter>() {
            @Override
            public int compare(StgWorkCenter appr1, StgWorkCenter appr2) {
                int comparison = utilService.nullComparison(appr1.getHostLastModifiedDate(), appr2.getHostLastModifiedDate());
                return comparison;
            }
        };

        return comparator;
    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processOperation(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentOperation", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Operation", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation");

        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION", interfaceTimeZoneId);
        Date lastRan = hostDateObj.getDateModified();
        Date currentDate = null;
        Date hostLastImportDate = dateUtils.getCurrentUTCDate();
        D365RestService restService = getD365RestService(agentInfo);
        String operationUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.OPERATION, lastRan, agentInfo);

        try {
            ArrayNode hostOperations = getHostRecords(restService, operationUrl, interfaceAgentLogDTO);
            List<StgOperation> stgOperations = new ArrayList<>(hostOperations.size());
            for (JsonNode operationJson : hostOperations) {
                StgOperation stgOperation = interfaceD365ViewsToTipQaDAO.populateOperationFromJSON(
                        operationJson,
                        null,
                        agentInfo
                );
                stgOperations.add(stgOperation);
            }

            stgOperations.sort(this::compareStgOperationByHostLastModifiedDate);

            for (StgOperation stgOperation : stgOperations) {
                if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                stgOperation.generateDefaultValues(agentInfo);
                stgOperation.setHostLastImportDate(hostLastImportDate);

                agentLog.addNextAgentLog(
                        interfaceAgentLogDTO,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Operation record: " + stgOperation.getOperationCode()
                );
                response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, interfaceAgentLogDTO.getLogs());
                if (stgOperation.getHostLastModifiedDate() != null) {
                    currentDate = stgOperation.getHostLastModifiedDate();
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processOperation", interfaceAgentLogDTO);
        } finally {
            interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
        }
        return response;
    }

    private int compareStgOperationByHostLastModifiedDate(StgOperation a, StgOperation b) {
        return utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate());
    }

    private int compareStgPersonnelByHostLastModifiedDate(StgPersonnel a, StgPersonnel b) {
        return utilService.nullComparison(a.getHostLastModifiedDate(), b.getHostLastModifiedDate());
    }

    @Override
    Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            D365ToQAOptions d365Options = agentInfo.getInterfaceOptions().d365ToQAOptions;
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();

            try {
                Date maxDateForCurrentPlantCode = null;
                maxDateForCurrentPlantCode = lastRan;
                String url = "";//originalUrl.replace("%plantCode%", plantCode);
                ObjectMapper objectMapper = new ObjectMapper();
                JsonNode itemJson = objectMapper.createObjectNode();
                List<JsonNode> hostReceiverList = new ArrayList<>();//sortJSONByDate(hostReceivers, "Bldat", null);
                for (JsonNode hostReceiver : hostReceiverList) {
                    if (AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    StgReceiver stgReceiver = interfaceD365ViewsToTipQaDAO.populateReceiverFromJSON(hostReceiver, agentInfo);
                    stgReceiver.setHostOrganization("");
                    stgReceiver.setHostLastImportDate(hostLastImportDate);

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Receiver record: " + stgReceiver.getReceiverNum());

                    Date hostRecordDate = stgReceiver.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        maxDateForCurrentPlantCode = hostRecordDate;
                    }
                }
                currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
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
        if (!isNullorEmpty(stgReceiver.getLocation())) {
            processSubAgentShipmentLocation(stgReceiver, logDTO);
        }

        ArrayNode serialNumbers = (ArrayNode) hostReceiver.get("NavReceiverTrace").get("results");
        processSubAgentSerialNumbers(serialNumbers, stgReceiver, logDTO);

        processSubAgentReceiverDates(hostReceiver, stgReceiver, logDTO);
//
//        processSubAgentPoDistribution(hostReceiver, stgReceiver, logDTO);
        return true;
    }

    private Boolean processSubAgentSerialNumbers(ArrayNode serialNumberList, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            for (JsonNode serialNumbers : serialNumberList) {
                StgSerialNum stgSerialNum = interfaceD365ViewsToTipQaDAO.populateReceiverSerialNumberFromJSON(serialNumbers, stgReceiver, logDTO.getAgentInfo());
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number record,  Receiver Number: " + stgSerialNum.getReceiverNum() + " Serial Number: " + stgSerialNum.getSerialNumber());
                response = stgSerialNumDAO.saveSerialNum(stgSerialNum, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentSerialNumbers", logDTO);
            throw ex;
        }
        return response;
    }

    private Boolean processSubAgentPoDistribution(JsonNode hostPoDistribution, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgPoDistributions stgPoDistributions = null;//populatePoDistributionFromJSON(hostPoDistribution, stgReceiver, logDTO.getAgentInfo());
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Receiver Po Distribution record,  Receiver Number: " + stgPoDistributions.getReceiverNum() +
                    " Po  Number: " + stgPoDistributions.getPoNumber());
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Project fields coming from SAP:  " +
                    " Prctr : " + hostPoDistribution.get("Prctr").asText() +
                    " PsPspPnr : " + hostPoDistribution.get("PsPspPnr").asText() +
                    " Nplnr : " + hostPoDistribution.get("Nplnr").asText() +
                    " Project Used for TIPQA :" + stgPoDistributions.getProject());

            response = null;//stgPoDistributionsDAO.savePoDistributions(stgPoDistributions, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentPoDistribution", logDTO);
            throw ex;
        }
        return response;

    }

    private Boolean processSubAgentReceiverDates(JsonNode receiverDate, StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        Boolean response = true;
        try {
            StgReceiverDates stgReceiverDates = interfaceD365ViewsToTipQaDAO.populateReceiverDatesFromJSON(receiverDate, stgReceiver, logDTO.getAgentInfo());
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "receiver Dates record,  Receiver Number: " + stgReceiverDates.getReceiverNum() + " Shipmnet  Number: " + stgReceiverDates.getShipmentNum());
            response = receiverDAO.saveReceiverDates(stgReceiverDates, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentReceiverDates", logDTO);
            throw ex;
        }
        return response;
    }

    private void processSubAgentShipmentLocation(StgReceiver stgReceiver, InterfaceAgentLogDTO logDTO) throws Exception {
        try {
            StgLocationCodes stgLocationCodes = new StgLocationCodes();
            BeanUtils.copyProperties(stgReceiver, stgLocationCodes);
            stgLocationCodes.setLocationCode(stgReceiver.getLocation());
            stgLocationCodes.setAppliesToRi("T"); // ASK Q
            stgLocationCodesDAO.saveLocationCodes(stgLocationCodes, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceSAPToTipQaService.processSubAgentShipmentLocation", logDTO);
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
//            if(isNullorEmpty(d365ToQAOptions.workOrderAllowablePlants)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Work Order Error: 'Plant Code' is empty");
//                return false;
//            }
//            if(isNullorEmpty(d365ToQAOptions.workOrderOrderTypes)) {
//                agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                        "Work Order Error: 'Work Order Type' is empty");
//                return false;
//            }
//            String[] plantCodes = d365ToQAOptions.workOrderAllowablePlants.split(";");
            agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER", interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            D365RestService restService = getD365RestService(agentInfo);
            String productionOrdersUrl = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS, lastRan, agentInfo);
            String releaseProductsUrl  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.RELEASE_PRODUCTS, lastRan, agentInfo);
            String tTProductionOrderAttachmentUrl   = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_ATTACHMENT, lastRan, agentInfo);
            String tTProductionCostEntityUrl  = getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_COST_ENTITY, lastRan, agentInfo);

            productionOrdersUrl = addWareHouseFilter(d365ToQAOptions, productionOrdersUrl, "ProductionWarehouseId");


            //int numberOfWORecInsertedOnStgTbl = 0;
            try {
                ArrayNode productionOrders = getHostRecords(restService, productionOrdersUrl, logDTO);
                ArrayNode releaseProducts = getHostRecords(restService, releaseProductsUrl, logDTO);
                ArrayNode tTProductionOrderAttachments = getHostRecords(restService, tTProductionOrderAttachmentUrl, logDTO);
                ArrayNode tTProductionCostEntities = getHostRecords(restService, tTProductionCostEntityUrl, logDTO);
                Map<String, StgWorkOrder> hostWorkOrderList = new HashMap<>();
                Map<String, StgWorkOrder> hostWorkOrderItemNumberMap = new HashMap<>();

                for (JsonNode productionOrder : productionOrders) {
                    String productionOrderNumber = productionOrder.get("ProductionOrderNumber").asText();
                    if (!hostWorkOrderList.containsKey(productionOrderNumber)) {
                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        hostWorkOrderList.put(productionOrderNumber, stgWorkOrder);
                    }
                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(productionOrder, hostWorkOrderList.get(productionOrderNumber),
                            EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS);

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
                                .map(item->item.getValue()).collect(Collectors.toList());

                for(StgWorkOrder stgWorkOrder: sortedHostWorkOrderList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    stgWorkOrder.generateDefaultValues(agentInfo);
                    stgWorkOrder.setWorkOrderType("P");
                    response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logDTO.getLogs());

                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Work Order record: " + stgWorkOrder.getWorkOrder());


                    Date hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
                    if (hostRecordDate != null) {
                        currentDate = hostRecordDate;
                    }
                }
//
//
//
//
//
//
//                Date maxDateForCurrentPlantCode = null;
//
//                maxDateForCurrentPlantCode = lastRan;
//                String url = originalUrl.replace("%plantCode%", plantCode);
//                ArrayNode hostWorkOrders = getHostRecords(restService, url, logDTO);
//                List<JsonNode> hostWorkOrderList = sortJSONByDate(hostWorkOrders, "Aedat", null);
//                for(JsonNode workOrderObject : hostWorkOrderList) {
//                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
//                        break;
//                    }
//                    StgWorkOrder stgWorkOrder = populateWorkOrderFromJSON(workOrderObject, agentInfo);
//                    stgWorkOrder.setHostOrganization(plantCode);
//                    stgWorkOrder.setHostLastImportDate(hostLastImportDate);
//
//                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                            "Work Order record: " + stgWorkOrder.getWorkOrder() + "; Plant Code : " + plantCode);
//
//                    response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logDTO.getLogs());
//
//                    ArrayNode snAssignList = (ArrayNode) workOrderObject.get("NavWOAssociation").get("results");
//                    processSubAgentSnAssign(snAssignList, stgWorkOrder, logDTO);
//
//                    if(d365ToQAOptions.activateWOCustomer != null && d365ToQAOptions.activateWOCustomer) {
//                        processSubAgentWorkOrderCustomer(workOrderObject, stgWorkOrder, logDTO);
//                    }
//                    Date hostRecordDate = stgWorkOrder.getHostLastModifiedDate();
//                    if (hostRecordDate != null) {
//                        maxDateForCurrentPlantCode = hostRecordDate;
//                    }
//                    numberOfWORecInsertedOnStgTbl++;
//                }
//                currentDate = getMinimumHostDate(currentDate, maxDateForCurrentPlantCode);
//
//
//                response = processWorkOrderSubAgents(logDTO);

            } finally {
//                utilDAO.addCountInStgProcessedRecord(interfaceAgentLogDTO.getProcessedStgRecordCountList(),
//                        EnumTypes.BACKGROUND_AGENT_SUBAGENT_NAME.WORK_ORDER.getValue(), numberOfWORecInsertedOnStgTbl);
                //interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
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
            for (WarehouseFilterItem warehouseFilterItem: d365ToQAOptions.warehouses) {
                if (!isFirst) {
                    url = url + " or";
                }
                url = url + " " + wareHouseFieldName + " eq '" + warehouseFilterItem.filterField + "'";
                isFirst = false;
            }
        }
        return url;
    }

    private StgWorkOrder populateWorkOrderFromJSON (JsonNode workOrderObject, StgWorkOrder stgWorkOrder, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if (EnumTypes.D365_AGENT_TABLE.PRODUCTION_ORDERS.equals(agentName)) {
            stgWorkOrder.setWorkOrder(workOrderObject.get("ProductionOrderNumber").asText());
            stgWorkOrder.setPartNumber(workOrderObject.get("ItemNumber").asText());
            stgWorkOrder.setOrderQty(BigDecimal.valueOf(workOrderObject.get("ScheduledQuantity").asDouble()));
            stgWorkOrder.setProject(workOrderObject.get("ProjId").asText());
            stgWorkOrder.setJobDate(getDateObjectFromHostRecord(workOrderObject.get("ScheduledStartDate")));
            stgWorkOrder.setBomConfigId(workOrderObject.get("SourceBOMId").asText());
            stgWorkOrder.setWorkOrderStatus(workOrderObject.get("ProductionOrderStatus").asText());
            stgWorkOrder.setWarehouse(workOrderObject.get("ProductionWarehouseId").asText());
            stgWorkOrder.setHostLastModifiedDate(getDateObjectFromHostRecord(workOrderObject.get("TTModifiedDateTime_ProdTable")));
            stgWorkOrder.setHostLastImportDate(getDateObjectFromHostRecord(workOrderObject.get("TTCreatedDateTime_ProdTable")));
            stgWorkOrder.setHostOrganization(workOrderObject.get("dataAreaId").asText());
            stgWorkOrder.setProjectId(workOrderObject.get("ProjId").asLong());
            stgWorkOrder.setTaskId(workOrderObject.get("ActivityNumber").asLong());
        } else if (EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_ATTACHMENT.equals(agentName)){
            stgWorkOrder.setWorkOrderNoteMtsn(workOrderObject.get("Notes").asLong());
        } else if (EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_COST_ENTITY.equals(agentName)) {
            stgWorkOrder.setActualCost(BigDecimal.valueOf(workOrderObject.get("CostPricePcs").asDouble()));
            stgWorkOrder.setPartStdCost(BigDecimal.valueOf(workOrderObject.get("CostPricePcs").asDouble()));
        } else if (EnumTypes.D365_AGENT_TABLE.RELEASE_PRODUCTS.equals(agentName)) {
            stgWorkOrder.setProductGroup(workOrderObject.get("ProductType").asText());
        }
        return stgWorkOrder;
    }

}
