package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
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
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverD365ViewToStgDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Optional;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "InterfaceD365ViewsToTipQaDAO")
public class InterfaceD365ViewsToTipQaDAO extends InterfaceERPToTipQaDAO {
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    public SimpleDateFormat timeStampFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");
    public SimpleDateFormat timeStampFormatterForHost = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");

    public StgItemMaster populateItemMasterFromJSON(JsonNode itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
        StgItemMaster itemMaster = new StgItemMaster();
        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
        itemMaster.setPartNumber(itemMasterObject.get("TTPRODUCTNAME").asText());
        itemMaster.setPartDesc(itemMasterObject.get("DESCRIPTION").asText());
        itemMaster.setWarehouse(itemMasterObject.get("PROCUREMENTWAREHOUSEID").asText());
        itemMaster.setCommRefNum(itemMasterObject.get("COMMODITYCODEID").asText());
        itemMaster.setPartDesc2(itemMasterObject.get("PRODUCTSEARCHNAME").asText());
        itemMaster.setPartStdCost(BigDecimal.valueOf(itemMasterObject.get("AVERAGECOSTPRICE").asDouble()));
        itemMaster.setClassCode("CATEGORYHIERARCHYNAME");
        itemMaster.setPartBuyer(itemMasterObject.get("BUYERGROUPID").asText());
        itemMaster.setProdGroup(itemMasterObject.get("PRODUCTGROUPID").asText());
        itemMaster.setShelfLife(itemMasterObject.get("SHELFLIFEPERIODDAYS").asLong());
        itemMaster.setTraceBySerialNumber("X".equalsIgnoreCase(itemMasterObject.get("TRACKINGDIMENSIONGROUPNAME").asText()) ? "T" : "F"); // TODO: May be no Need X
        itemMaster.setHazmatControlled("X".equalsIgnoreCase(itemMasterObject.get("HMIMINDICATOR").asText()) ? "T" : "F"); // TODO
        itemMaster.setTraceByLotCode("X".equalsIgnoreCase(itemMasterObject.get("TRACKINGDIMENSIONGROUPNAME").asText()) ? "T" : "F"); // TODO:
        itemMaster.setTraceByDateCode("TRACKINGDIMENSIONGROUPNAME");// TODO:
        itemMaster.setUnitOfMeasure(itemMasterObject.get("INVENTORYUNITSYMBOL").asText());
        itemMaster.setInspRequired("X".equals(itemMasterObject.get("ITEMRELATION").asText()) ? "T" : "F"); // TODO:
        itemMaster.setCountryCode("ORIGINCOUNTRYREGIONID");
        itemMaster.setTraceByShelfLife(
                (itemMaster.getShelfLife() != null && Long.compare(0L, itemMaster.getShelfLife()) < 0) ? "T" : "F"); // "SHELFADVICEPERIODDAYS"
        itemMaster.setLifeCycleDuration(1L);//TODO SHELFADVICEPERIODDAYS
        itemMaster.setTimeControlledItem("X".equals(itemMasterObject.get("Tempb").asText()) ? "T" : "F"); // TODO
        itemMaster.setMsdsNumber(itemMasterObject.get("DOCUMENTID").asText()); // TODO
        itemMaster.setProductSubgroup(itemMasterObject.get("Wrkst").asText());
        itemMaster.setItemType("PRODUCTTYPE");
        itemMaster.setCotsItem("AVERAGECOSTPRICE");
        itemMaster.setHostLastModifiedDate(new Date(itemMasterObject.get("TTModifiedDateTime_InventTable").asLong())); // TODO
        itemMaster.setHostOrganization("dataAreaId"); //TODO
        return itemMaster;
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
        if (!isNull(businessUnit) && "T".equals(businessUnit.getUsePrvntWoDfltInInt())) {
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

    public StgWorkOrder populateWorkOrderFromJSON(JsonNode workOrderObject, AgentInfoDTO agentInfo) throws Exception {
        StgWorkOrder stgWorkOrder = new StgWorkOrder();

        stgWorkOrder.generateDefaultValues(agentInfo);

        stgWorkOrder.setWorkOrder(workOrderObject.get("PRODUCTIONORDERNUMBER").asText());
        stgWorkOrder.setPartNumber(workOrderObject.get("ITEMNUMBER").asText());
        stgWorkOrder.setOrderQty(BigDecimal.valueOf(workOrderObject.get("SCHEDULEDQUANTITY").asDouble()));
        stgWorkOrder.setProject(workOrderObject.get("PROJID").asText());
        stgWorkOrder.setJobDate(new Date(workOrderObject.get("SCHEDULEDSTARTDATE").asLong()));
        stgWorkOrder.setPartStdCost(BigDecimal.valueOf(workOrderObject.get("COSTPRICEPCS").asDouble()));
        stgWorkOrder.setBomConfigId(workOrderObject.get("SOURCEBOMID").asText());
        stgWorkOrder.setProductGroup(workOrderObject.get("PRODUCTTYPE").asText());
        stgWorkOrder.setActualCost(BigDecimal.valueOf(workOrderObject.get("COSTPRICEPCS").asDouble())); // TODO: Field name same as Part Std Cost
        stgWorkOrder.setWorkOrderStatus(workOrderObject.get("PRODUCTIONORDERSTATUS").asText());
        stgWorkOrder.setWarehouse(workOrderObject.get("PRODUCTIONWAREHOUSEID").asText());
        stgWorkOrder.setHostLastModifiedDate(new Date(workOrderObject.get("TTModifiedDateTime_ProdTable").asLong()));
        stgWorkOrder.setHostLastImportDate(new Date(workOrderObject.get("TTCreatedDateTime_ProdTable").asLong()));
        stgWorkOrder.setHostOrganization(workOrderObject.get("dataAreaId").asText());
        stgWorkOrder.setProjectId(workOrderObject.get("PROJID").asLong()); // TODO : Project and ProjectID field name same but expected type different
        stgWorkOrder.setTaskId(workOrderObject.get("ACTIVITYNUMBER").asLong());
        stgWorkOrder.setWorkOrderNoteMtsn(workOrderObject.get("NOTES").asLong());
        return stgWorkOrder;
    }

    public StgSerialAssign populateSerialAssignFromJSON(JsonNode serialAssignObject, StgSerialAssign stgSerialAssign, AgentInfoDTO agentInfo, SnSetup snSetup) throws Exception {
        populateSnTranStampDefaultValues(stgSerialAssign, agentInfo);

        String operation = snSetup.getDefaultOpcodeConfig() != null ? snSetup.getDefaultOpcodeConfig() :
                EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue();

        stgSerialAssign.setOperation(operation);
        stgSerialAssign.setSerialnum(serialAssignObject.get("inventSerialId").asText());
        stgSerialAssign.setPartNumber(serialAssignObject.get("ItemId").asText());
        stgSerialAssign.setWorkOrder(serialAssignObject.get("ReferenceCategory").asText()); // TODO: REFERENCEID is also provided as field name
        stgSerialAssign.setLotCode(serialAssignObject.get("inventBatchId").asText());
        stgSerialAssign.setHostOrganization(serialAssignObject.get("dataAreaId").asText());
        stgSerialAssign.setHostLastImportDate(new Date(serialAssignObject.get("TT_CreatedDateTime").asLong()));
        stgSerialAssign.setHostLastModifiedDate(new Date(serialAssignObject.get("TT_ModifiedDateTime").asLong()));
        return stgSerialAssign;
    }

    private void populateSnTranStampDefaultValues(StgSerialAssign stgSerialAssign, AgentInfoDTO agentInfo) {
        stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
        stgSerialAssign.setOperator(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        stgSerialAssign.setFromHost("T");
        stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
        stgSerialAssign.setrStatus("A");
    }

    public StgWoPickList populatePickListRecordFromJSON(JsonNode pickListObject, StgWoPickList stgWoPickList, EnumTypes.D365_AGENT_TABLE agentName) {
        if (EnumTypes.D365_AGENT_TABLE.TT_PRODUCTION_ORDER_PICKING_LIST_ENTITY.equals(agentName)) {
            stgWoPickList.setWoPickListId(pickListObject.get("JournalId").asLong());
            stgWoPickList.setWorkOrder(pickListObject.get("ProdId").asText());
            stgWoPickList.setComponent(pickListObject.get("ItemId").asText());
            stgWoPickList.setComponentDesc(pickListObject.get("ItemName").asText());
            stgWoPickList.setQtyRequired(BigDecimal.valueOf(pickListObject.get("BOMProposal").asDouble()));
            stgWoPickList.setQtyIssued(BigDecimal.valueOf(pickListObject.get("BOMConsump").asDouble()));
            stgWoPickList.setDateCode(pickListObject.get("TransDate").asText());
            stgWoPickList.setLlComponentBomConfigId(pickListObject.get("BOMId").asText());
            stgWoPickList.setHostLastImportDate(new Date(pickListObject.get("TT_CreatedDateTime").asLong()));
            stgWoPickList.setHostLastModifiedDate(new Date(pickListObject.get("TT_ModifiedDateTime").asLong()));
            stgWoPickList.setHostOrganization(pickListObject.get("dataAreaId").asText());
        } else {
            stgWoPickList.setBatchLotCode(pickListObject.get("inventBatchId").asText());
            stgWoPickList.setWarehouse(pickListObject.get("InventLocationId").asText());
            stgWoPickList.setSerialNumber(pickListObject.get("inventSerialId").asText());
        }

        return stgWoPickList;
    }

    public StgBomUpper populateBomUpperFromJSON(JsonNode bomUpperObject, StgBomUpper stgBomUpper, AgentInfoDTO agentInfo, boolean isWorkOrderSub) throws ParseException {
        stgBomUpper.generateDefaultValues(agentInfo);
        if (isWorkOrderSub) {
            stgBomUpper.setAttachmentGrp(0);
            stgBomUpper.setUlPartNumber(bomUpperObject.get("ItemNumber").asText());
            stgBomUpper.setAlternate(bomUpperObject.get("SourceBOMId").asText());
            stgBomUpper.setBomConfigId(bomUpperObject.get("SourceBOMId").asText());
            stgBomUpper.setHostLastModifiedDate(getDateObjectFromHostRecord(bomUpperObject.get("TTModifiedDateTime_ProdBOM")));
            stgBomUpper.setHostOrganization(bomUpperObject.get("dataAreaId").asText());
        } else {
            stgBomUpper.setAttachmentGrp(0);
            stgBomUpper.setUlPartNumber(bomUpperObject.get("ManufacturedItemNumber").asText());
            stgBomUpper.setAlternate(bomUpperObject.get("BOMId").asText());
            stgBomUpper.setBomConfigId(bomUpperObject.get("BOMId").asText());
            stgBomUpper.setHostLastImportDate(getDateObjectFromHostRecord(bomUpperObject.get("TTCreatedDateTime_BOMVersion")));
            stgBomUpper.setHostLastModifiedDate(getDateObjectFromHostRecord(bomUpperObject.get("TTModifiedDateTime_BOMVersion")));
            stgBomUpper.setHostOrganization(bomUpperObject.get("dataAreaId").asText());
        }
        return stgBomUpper;
    }

    public StgBomLower populateBomLowerFromJSON(JsonNode bomLowerObject, StgBomLower stgBomLower, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if(EnumTypes.D365_AGENT_TABLE.BOMLOWERLINESV3.equals(agentName)){
            stgBomLower.setLlOrder(BigDecimal.valueOf(bomLowerObject.get("LineCreationSequenceNumber").asDouble()));
            stgBomLower.setLlPartNumber(bomLowerObject.get("ItemNumber").asText());
            stgBomLower.setLlQuantity(BigDecimal.valueOf(bomLowerObject.get("Quantity").asDouble()));
            stgBomLower.setLlComponentType(bomLowerObject.get("LineType").asText());
            stgBomLower.setLlEffectStartDate(getDateObjectFromHostRecord(bomLowerObject.get("ValidFromDate")));
            stgBomLower.setLlEffectEndDate(getDateObjectFromHostRecord(bomLowerObject.get("ValidToDate")));
            stgBomLower.setStepOrder(bomLowerObject.get("RouteOperationNumber").asLong());
        } else if(EnumTypes.D365_AGENT_TABLE.RELEASEDPRODUCTSV2.equals(agentName)){
            stgBomLower.setTraceBySerialNumber(bomLowerObject.get("TrackingDimensionGroupName").asText());
            stgBomLower.setTraceByLotCode(bomLowerObject.get("TrackingDimensionGroupName").asText());
            stgBomLower.setTraceByDateCode(bomLowerObject.get("TrackingDimensionGroupName").asText());
            stgBomLower.setItemType(bomLowerObject.get("ProductType").asText());
        } else if(EnumTypes.D365_AGENT_TABLE.TRACKINGDIMENSIONGROUPS.equals(agentName)) {
            // TODO: these properties are already being fetched by ReleasedProductsV2 api, and same value
            stgBomLower.setTraceBySerialNumber(bomLowerObject.get("GroupName").asText());
            stgBomLower.setTraceByLotCode(bomLowerObject.get("GroupName").asText());
        } else if(EnumTypes.D365_AGENT_TABLE.TRACKINGNUMBERGROUPENTITY.equals(agentName)){
            stgBomLower.setTraceByDateCode(bomLowerObject.get("InclExpectedDate").asText());
        } else if(EnumTypes.D365_AGENT_TABLE.PRODUCTIONORDERS.equals(agentName)){
            stgBomLower.setTraceByWorkOrder(bomLowerObject.get("SourceBOMId").asText());
        }

        return stgBomLower;
    }

    public StgRouting populateRoutingFromJSON(
            AgentInfoDTO agentInfo, JsonNode routeVersion, JsonNode routeOperation, JsonNode productionOrder,
            JsonNode operation, JsonNode routeOperationProperties, JsonNode resourceEntity
    ) {
        StgRouting stgRouting = new StgRouting();

        stgRouting.generateDefaultValues(agentInfo);
        stgRouting.setRoutingSequenceId(1L);
        stgRouting.setSupersedePrev("F");
        stgRouting.setLaunchExternalType("N");
        stgRouting.setAltOperation("N");
        stgRouting.setRouteType("S");
        stgRouting.setRouteReleased("F");

        stgRouting.setRouteCode(extractText(routeVersion, "RouteId", null));
        stgRouting.setOperationCode(extractText(routeOperation, "OperationId", null));
        // This relation, productionOrder(SourceRouteId) <----> routeOperation(OperationId),
        // routeOperation(OperationId) == productionOrder(SourceRouteId)
        // so taking routeOperation(OperationId) instead of productionOrder(SourceRouteId) for now.
        // TODO: confirm this
        // stgRouting.setWorkOrder(productionOrder.get("SourceRouteId").asText());
        stgRouting.setWorkOrder(extractText(routeOperation, "OperationId", null));
        stgRouting.setRouteDesc(extractText(routeVersion, "VersionName", null));
        stgRouting.setStepOrder(extractLong(routeOperation, "OperationNumber", 0L));
        stgRouting.setOperationDesc(extractText(operation, "OperationName", null));
        stgRouting.setWorkCenter(extractText(routeOperationProperties, "RequiredOperationsResourceId", null)); // TODO: Multiple Field given
        stgRouting.setWhoModified(extractText(routeVersion, "ModifiBy", null));
        stgRouting.setDateModified(extractDate(routeVersion, "ModifiDateTime", null));
        stgRouting.setStepOrderDesc(extractText(operation, "OperationName", null));
        stgRouting.setHostLastModifiedDate(extractDate(routeVersion, "ModifiDateTime", null));
        stgRouting.setHostLastImportDate(extractDate(routeVersion, "CreatDateTime", null));
        stgRouting.setHostOrganization(extractText(routeVersion, "dataAreaId", null));
        stgRouting.setRoutingSequenceId(extractLong(routeOperation, "NextRouteOperationNumber", 0L));
        stgRouting.setRouteNumber(extractLong(routeVersion, "RouteId", 0L));

        return stgRouting;
    }

    public StgPoLineItem populatePoLineFromJSON(JsonNode poLineObject, AgentInfoDTO agentInfo) {
        StgPoLineItem stgPoLineItem = new StgPoLineItem();

        stgPoLineItem.setPoNumber(poLineObject.get("PURCHASEORDERNUMBER").asText());
        stgPoLineItem.setPoLine(poLineObject.get("LINENUMBER").asLong());
        stgPoLineItem.setShipmentQty(poLineObject.get("ORDEREDPURCHASEQUANTITY").asLong());
        stgPoLineItem.setScheduleDate(new Date(poLineObject.get("DELIVERYDATE").asLong()));
        stgPoLineItem.setDateOrgPromised(new Date(poLineObject.get("CONFIRMEDDELIVERYDATE").asLong()));
        stgPoLineItem.setPartNumber(poLineObject.get("ITEMNUMBER").asText());
        stgPoLineItem.setSupplier(poLineObject.get("ORDERVENDORACCOUNTNUMBER").asText());
        stgPoLineItem.setSupplierPartNumber(poLineObject.get("EXTERNALITEMNUMBER").asText());
        stgPoLineItem.setPoLineStatus(poLineObject.get("PURCHASEORDERLINESTATUS").asText()); /// TODO: Multiple Field given
        stgPoLineItem.setInspRequired(poLineObject.get("ITEMRELATION").asText());
        stgPoLineItem.setHostOrganization(poLineObject.get("dataAreaId").asText());
        stgPoLineItem.setHostLastImportDate(new Date(poLineObject.get("TTCREATEDDATETIME_PURCHTABLE").asLong()));
        stgPoLineItem.setHostLastModifiedDate(new Date(poLineObject.get("TTMODIFIEDDATETIME_PURCHTABLE").asLong()));

        return stgPoLineItem;
    }

    public StgPoLineItemClause populatePoLineItemClauseFromJSON(JsonNode poLineItemClauseObject, AgentInfoDTO agentInfo) {
        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();

        stgPoLineItemClause.setTransType("A");
        stgPoLineItemClause.setrStatus("A");

        stgPoLineItemClause.setPoNumber(poLineItemClauseObject.get("PURCHASEORDERNUMBER").asText());
        stgPoLineItemClause.setPoLine(poLineItemClauseObject.get("LINENUMBER").asLong());
        stgPoLineItemClause.setClauseCode(poLineItemClauseObject.get("NAME").asText()); // TODO: Field Name Given : NAME & TYPEID
        stgPoLineItemClause.setClauseDesc(poLineItemClauseObject.get("NOTES").asText()); // TODO: Field Name Given : NOTES & TYPEID
        stgPoLineItemClause.setHostOrganization(poLineItemClauseObject.get("DataEntity").asText());
        stgPoLineItemClause.setHostLastImportDate(new Date(poLineItemClauseObject.get("CREATEDDATETIME1").asLong()));
        stgPoLineItemClause.setHostLastModifiedDate(new Date(poLineItemClauseObject.get("Modified_Date").asLong()));

        return stgPoLineItemClause;
    }

    public StgVendor populateVendorFromJSON(JsonNode vendorObject, AgentInfoDTO agentInfo) {
        StgVendor stgVendor = new StgVendor();

        stgVendor.generateDefaultValues(agentInfo);
        stgVendor.setSubtierType("P");
        stgVendor.setVNumber(vendorObject.get("VendorAccountNumber").asText());
        stgVendor.setVName(vendorObject.get("VendorOrganizationName").asText()); // TODO: Field Name Given : NAME & TYPEID
        stgVendor.setVType(vendorObject.get("VendorGroupId").asText()); // TODO: Field Name Given : NOTES & TYPEID
        stgVendor.setHostOrganization(vendorObject.get("dataAreaId").asText());
        stgVendor.setHostLastImportDate(new Date(vendorObject.get("TTCreatedDateTime_VendTable").asLong()));
        stgVendor.setHostLastModifiedDate(new Date(vendorObject.get("TTCreatedDateTime_VendTable").asLong()));
        return stgVendor;
    }

    public StgVendorSites populateVendorSitesFromJSON(JsonNode vendorSitesObject, AgentInfoDTO agentInfo) {
        StgVendorSites stgVendorSites = new StgVendorSites();

        stgVendorSites.generateDefaultValues(agentInfo);

        stgVendorSites.setvNumber(vendorSitesObject.get("VendorAccountNumber").asText());
        stgVendorSites.setAdd1(vendorSitesObject.get("AddressStreet").asText());
        stgVendorSites.setAdd2(vendorSitesObject.get("AddressDescription").asText());
        stgVendorSites.setCity(vendorSitesObject.get("AddressCity").asText());
        stgVendorSites.setState(vendorSitesObject.get("AddressStateId").asText());
        stgVendorSites.setZip(vendorSitesObject.get("AddressZipCode").asText());
        stgVendorSites.setFax(vendorSitesObject.get("PrimaryFaxNumber").asText());
        stgVendorSites.setProvince(vendorSitesObject.get("AddressStateId").asText());
        stgVendorSites.setCounty(vendorSitesObject.get("AddressCountyId").asText());
        stgVendorSites.setCountry(vendorSitesObject.get("AddressCountryRegionISOCode").asText());
        stgVendorSites.setContact1Phone(vendorSitesObject.get("PrimaryPhoneNumber").asText());
        stgVendorSites.setContact1Email(vendorSitesObject.get("PrimaryEmailAddress").asText());
        stgVendorSites.setvName2(vendorSitesObject.get("VendorSearchName").asText());

        return stgVendorSites;
    }

    public StgProject getProject() {
        StgProject stgProject = new StgProject();
        stgProject.setProject("PROJID");
        stgProject.setProjectDesc("NAME");
        stgProject.setTaskNumber("WBSID");
        stgProject.setTaskName("TaskName");
        stgProject.setContract("PROJINVOICEPROJID");
        // todo: need HostLastImportData as Date Type
        //stgProject.setHostLastImportDate("CREATED_DATE");
        stgProject.setHostOrganization("DATA_AREA");
        // todo: need HostLastModifiedDate as Date Type
        //stgProject.setHostLastModifiedDate("MODIFIED_DATE");
        return stgProject;
    }

    public StgRepairOrder getRepairOrder() {
        StgRepairOrder stgRepairOrder = new StgRepairOrder();
        // todo: OrderId Data Type Long
        //stgRepairOrder.setRepairOrderId("PURCHASEORDERNUMBER");
        stgRepairOrder.setRepairNumber("RETURNITEMNUM");
        stgRepairOrder.setPartNumber("ITEMNUMBER");
        // todo: Quantity Data Type BigDecimal
        //stgRepairOrder.setQuantity("ORDEREDPURCHASEQUANTITY");
        stgRepairOrder.setUnitOfMeasure("PURCHASEUNITSYMBOL");
        // todo: HostLastImportDate Data type Date
        //stgRepairOrder.setHostLastImportDate("Created_Date");
        stgRepairOrder.setHostOrganization("Data_Area");
        // todo: HostLastModifiedDAte Data type Date
        //stgRepairOrder.setHostLastModifiedDate("Modified_Date");
        return stgRepairOrder;
    }

    public StgPersonnel getPersonnel() {
        StgPersonnel stgPersonnel = new StgPersonnel();
        return stgPersonnel;
    }

    private Date getDateObjectFromHostRecord(JsonNode nodeObj) throws ParseException {
        if(nodeObj == null) {
            return  null;
        }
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

    public StgRepairOrder populateRepairOrderFromJSON(JsonNode repairOrderObject, StgRepairOrder stgRepairOrder, EnumTypes.D365_AGENT_TABLE agentName) throws ParseException {
        if(EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_HEADERS.equals(agentName)) {
            stgRepairOrder.setRepairOrderId(repairOrderObject.get("PurchaseOrderNumber").asLong());
            stgRepairOrder.setRepairNumber(repairOrderObject.get("ReturnItemNum").asText());
            stgRepairOrder.setDateCreated(getDateObjectFromHostRecord(repairOrderObject.get("CreateDateTime")));
            stgRepairOrder.setHostLastImportDate(getDateObjectFromHostRecord(repairOrderObject.get("CreateDateTime")));
            stgRepairOrder.setHostOrganization(repairOrderObject.get("dataAreaId").asText());
            stgRepairOrder.setHostLastModifiedDate(getDateObjectFromHostRecord(repairOrderObject.get("ModifyDateTime")));
        }else if(EnumTypes.D365_AGENT_TABLE.TT_PURCHASE_RETURN_ORDER_LINES.equals(agentName)){
            stgRepairOrder.setPartNumber(repairOrderObject.get("ItemNumber").asText());
            stgRepairOrder.setQuantity(BigDecimal.valueOf(repairOrderObject.get("OrderedPurchaseQuantity").asDouble()));
            stgRepairOrder.setUnitOfMeasure(repairOrderObject.get("PurchaseUnitSymbol").asText());
        }
        return stgRepairOrder;
    }

    public StgReceiverStock populateReceiverStockFromJSON(JsonNode receiverStockObject, StgReceiverStock stgReceiverStock) throws Exception {
        stgReceiverStock.setReceiverNum(receiverStockObject.get("PackingSlipId").asText());
        stgReceiverStock.setQtyStocked(receiverStockObject.get("Qty").decimalValue());
        stgReceiverStock.setHostLastModifiedDate(getDateObjectFromHostRecord(receiverStockObject.get("ModifiDateTime")));
        stgReceiverStock.setHostOrganization(receiverStockObject.get("dataAreaId").asText());
        return stgReceiverStock;
    }
    public StgWorkCenter populateWorkCenterFromJSON(JsonNode workCenterObject, StgWorkCenter stgWorkCenter, AgentInfoDTO agentInfo) throws Exception {
        stgWorkCenter.generateDefaultValues(agentInfo);
        stgWorkCenter.setWorkCenter(workCenterObject.get("WrkCtrId").asText());
        stgWorkCenter.setWcDesc(workCenterObject.get("Name").asText());
        stgWorkCenter.setHostOrganization(workCenterObject.get("LegalEntity").asText());
        stgWorkCenter.setHostLastModifiedDate(getDateObjectFromHostRecord(workCenterObject.get("ModifiDateTime")));
        return stgWorkCenter;
    }

    public StgOperation populateOperationFromJSON(JsonNode operationObject, JsonNode ttQualityAssociationEntityJson, AgentInfoDTO agentInfo) throws Exception {
        StgOperation stgOperation = new StgOperation();
        stgOperation.setrStatus("A");
        stgOperation.setTransType("A");
        stgOperation.setHostMrpType(agentInfo.getMrpType());
        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
        // stgOperation.setOperationId(operationObject.get("OPERATIONID").asLong()); // TODO: This mapping does not make sense. The json has string.
        stgOperation.setHostOrganization((operationObject.get("dataAreaId") != null) ? operationObject.get("dataAreaId").asText() : "");
        stgOperation.setOperationCode((operationObject.get("OperationId") != null) ? operationObject.get("OperationId").asText() : "");
        stgOperation.setOperationDesc(operationObject.get("OperationName").asText());
        // stgOperation.setStandardOperationId(operationObject.get("OperationId").asLong()); // TODO: This mapping does not make sense. The json has string.
        stgOperation.setHostLastModifiedDate(new Date(operationObject.get("TTModifiedDateTime_RouteOprTable").asLong())); // TODO: Confirm mapping
        stgOperation.setHostLastImportDate(new Date(operationObject.get("TTCreatedDateTime_RouteOprTable").asLong())); // TODO: Confirm mapping
        // TODO: set using ttQualityAssociationEntityJson
        // stgOperation.setOpControlInspection();
        // stgOperation.setOpControlManufacturing();
        // stgOperation.setOpControlOsp();
        return stgOperation;
    }

    private static String extractText(JsonNode jsonNode, String filedName, String defaultValue) {
        return Optional.ofNullable(jsonNode)
                       .map(node -> node.get(filedName))
                       .map(JsonNode::asText)
                       .orElse(defaultValue);
    }

    private static Date extractDate(JsonNode jsonNode, String filedName, Date defaultDate) {
        return Optional.ofNullable(jsonNode)
                       .map(node -> node.get(filedName))
                       .map(JsonNode::asLong)
                       .map(Date::new)
                       .orElse(defaultDate);
    }

    private static Long extractLong(JsonNode jsonNode, String filedName, Long defaultLong) {
        return Optional.ofNullable(jsonNode)
                       .map(node -> node.get(filedName))
                       .map(JsonNode::asLong)
                       .orElse(defaultLong);
    }

    public StgPersonnel populatePersonnelFromJSON(AgentInfoDTO agentInfo, JsonNode worker, JsonNode userInformation, JsonNode employment) {
        StgPersonnel stgPersonnel = new StgPersonnel();
        stgPersonnel.generateDefaultValues(agentInfo);
        stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnel.setTmAcRecord("T");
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
        stgPersonnel.setValidDl("F");
        stgPersonnel.setDevPlanCreated("F");

        stgPersonnel.setPersonnelId(extractText(worker, "PersonnelNumber", null));
        stgPersonnel.setLoginid(extractText(userInformation, "Alias", null));
        stgPersonnel.setLoginidAlias(extractText(userInformation, "Alias", null));
        stgPersonnel.setFirstname(extractText(worker, "FirstName", null));
        stgPersonnel.setMiddleInitial(extractText(worker, "MiddleName", null));
        stgPersonnel.setLastname(extractText(worker, "LastName", null));
        stgPersonnel.setPhone(extractText(worker, "PrimaryContactPhone", null));
        stgPersonnel.setEmail(extractText(worker, "PrimaryContactEmail", null));
        stgPersonnel.setPersonnelType(extractText(worker, "WorkerType", null));
        stgPersonnel.setDateHired(extractDate(employment, "ValidFrom", null));
        stgPersonnel.setHostOrganization(extractText(worker, "DataAreaId1", null));
        stgPersonnel.setHostLastModifiedDate(extractDate(worker, "TTModifiedDateTime_HcmWorker", null));
        stgPersonnel.setHostLastImportDate(extractDate(worker, "TTCreatedDateTime_HcmWorker", null));

        return stgPersonnel;
    }

    public StgPersonnelBum populatePersonnelBumFromJSON(AgentInfoDTO agentInfo, JsonNode worker, JsonNode userInformation) {
        StgPersonnelBum stgPersonnelBum = new StgPersonnelBum();
        stgPersonnelBum.setTransType("A");
        stgPersonnelBum.setrStatus("A");
        stgPersonnelBum.setBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnelBum.setAcAllowBuAccess("T");
        stgPersonnelBum.setTmAllowBuAccess("T");
        stgPersonnelBum.setInstructor("F");
        stgPersonnelBum.setShowPartCost("F");
        stgPersonnelBum.setProjectAccess("D");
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
        stgPersonnelBum.setTransType("A");

        stgPersonnelBum.setLoginid(extractText(userInformation, "Alias", null));
        stgPersonnelBum.setPersonnelTitle(extractText(worker, "PersonalTitle", null));
        stgPersonnelBum.setPersonnelId(extractText(worker, "PersonnelNumber", null));
        stgPersonnelBum.setHostLastImportDate(extractDate(worker, "TTCreatedDateTime_HcmWorker", null));
        return stgPersonnelBum;
    }

    public StgReceiver populateReceiverFromJSON(String receiverNumber, AgentInfoDTO agentInfo, ReceiverD365ViewToStgDTO viewToStgDTO) throws  Exception {
        JsonNode receipt = viewToStgDTO.getVendorReceipts().get(receiverNumber);
        JsonNode receiptLine = viewToStgDTO.getVendorReceiptsLine().get(receiverNumber);
        List<JsonNode> traceInfo = viewToStgDTO.getTraceabilityInfo().get(receiverNumber);
        String purchaseOrderInfo = viewToStgDTO.getVendorReceipts().get(receiverNumber).get("PurchId").asText();
        JsonNode purchaseLine = viewToStgDTO.getPurchaseOrderLineV2().get(purchaseOrderInfo);
        String itemId = receiptLine == null ? null : receiptLine.get("ItemId").asText();
        JsonNode qualityAssociation = isNullorEmpty(itemId) ? null : viewToStgDTO.getQualityAssociationEntity().get(itemId); // TODO : Will be used Later Insp_Qty
        Date hostLastImportDate = dateUtils.getCurrentUTCDate();
        StgReceiver stgReceiver = new StgReceiver();
        stgReceiver.generateDefaultValues(agentInfo);
        stgReceiver.setReceiverNum(receiverNumber);
        stgReceiver.setPartNumber(itemId);
        stgReceiver.setSupplier(receipt.get("OrderAccount").asText());
        stgReceiver.setProject( purchaseLine != null && purchaseLine.get("ProjectId") != null ? purchaseLine.get("ProjectId").asText() : null);
        stgReceiver.setPoNumber(purchaseOrderInfo);
        stgReceiver.setLineNumber(receiptLine != null && receiptLine.get("LineNum") != null ? receiptLine.get("LineNum").asLong() : null);
        stgReceiver.setInspRequired("F"); /// TODO Q Asked
        stgReceiver.setLotQty(receiptLine != null ? getJsonNodeAsBigDecimal(receiptLine.get("Qty")): null);//new BigDecimal(1.00)); // TODO: ASK Q
        stgReceiver.setDateRec(receiptLine != null ? getDateObjectFromHostRecord(receiptLine.get("DeliveryDate")) : null);
        stgReceiver.setPurchPrice(purchaseLine != null ? getJsonNodeAsBigDecimal(purchaseLine.get("PurchasePrice")) : null);
        stgReceiver.setLocation(receiptLine != null && receiptLine.get("InventSiteId") != null ? receiptLine.get("InventSiteId").asText() : null); // TODO : Same As Location code. Need to popualte in Subagent.
        stgReceiver.setWarehouse(receiptLine != null && receiptLine.get("InventLocationId") != null ? receiptLine.get("InventLocationId").asText() : null);
        stgReceiver.setDateCompleted(getDateObjectFromHostRecord(receipt.get("CreatedDateTime_VendPackingSlipJour")));
        stgReceiver.setUnitOfMeasure(receiptLine != null && receiptLine.get("PurchUnit") != null ? receiptLine.get("PurchUnit").asText() : null);
        stgReceiver.setSupplierPartNumber(receiptLine != null && receiptLine.get("ExternalItemId") != null ? receiptLine.get("ExternalItemId").asText() : null);
        stgReceiver.setReceiptLine(receiptLine != null && receiptLine.get("LineNum") != null ? receiptLine.get("LineNum").asLong() : null); // TODO check whether conversion is done properly
        stgReceiver.setLotNumber(extractLotCode(traceInfo));
        stgReceiver.setTransactionType(EnumTypes.RECEIVER_TRANSACTION_TYPE.RECEIVE.getValue());
        stgReceiver.setShipmentNum(1L);
        stgReceiver.setAttachmentOnlyUpdate("F");
        stgReceiver.setHostLastImportDate(hostLastImportDate);
        stgReceiver.setHostOrganization(receipt.get("dataAreaId") != null ? receipt.get("dataAreaId").asText() : null);
        stgReceiver.setHostLastModifiedDate(getDateObjectFromHostRecord( (traceInfo != null && traceInfo.size() > 0 ) ? traceInfo.get(0).get("TT_ModifiedDateTime") : null));
        stgReceiver.setProjectId(purchaseLine != null && purchaseLine.get("ProjectId") != null ? purchaseLine.get("ProjectId").asLong() : null);
        return stgReceiver;
    }

    String extractLotCode(List<JsonNode> traceabilityList) {
        if(traceabilityList == null || traceabilityList.size() == 0) {
            return "";
        }
        for(JsonNode node: traceabilityList) {
            if( node.get("INVENTBATCHID") != null && !isNullorEmpty(node.get("INVENTBATCHID").asText())) {
                return node.get("INVENTBATCHID").asText();
            }
        }
        return "";
    }

    private BigDecimal getJsonNodeAsBigDecimal(JsonNode node) {
        return node == null || node.isNull() || isNullorEmpty(node.asText()) ? null : BigDecimal.valueOf(node.asDouble());
    }

    public StgSerialNum populateReceiverSerialNumberFromJSON(JsonNode serialNumberObject, StgReceiver stgReceiver, AgentInfoDTO agentInfo) {
        StgSerialNum stgSerialNum = new StgSerialNum();
        stgSerialNum.generateDefaultValues(agentInfo);
        stgSerialNum.setReceiverNum(stgReceiver.getReceiverNum());
        stgSerialNum.setSerialNumber(serialNumberObject.get("inventSerialId") != null ? serialNumberObject.get("inventSerialId").asText() : null);
        stgSerialNum.setQuantity(stgReceiver.getLotQty());
        if (stgSerialNum.getQuantity() == null || BigDecimal.ZERO.compareTo(stgSerialNum.getQuantity()) == 0) {
            stgSerialNum.setQuantity(BigDecimal.ONE);
        }
        stgSerialNum.setDateCode(serialNumberObject.get("DatePhysical") != null ? serialNumberObject.get("DatePhysical").asText() : null);
        stgSerialNum.setLotCode(serialNumberObject.get("inventBatchId") != null ? serialNumberObject.get("inventBatchId").asText() : null);
        stgSerialNum.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        stgSerialNum.setHostOrganization(stgReceiver.getHostOrganization());
        stgSerialNum.setHostOrderNumber(serialNumberObject.get("OrigPurchid") != null ? serialNumberObject.get("OrigPurchid").asText() : null);
        return stgSerialNum;

    }

    public StgReceiverDates populateReceiverDatesFromJSON(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver, AgentInfoDTO agentInfo) throws Exception {
        StgReceiverDates stgReceiverDates = new StgReceiverDates();
        JsonNode receiptLine = viewToStgDTO.getVendorReceiptsLine().get(stgReceiver.getReceiptNum());
        String purchaseOrderInfo = viewToStgDTO.getVendorReceipts().get(stgReceiver.getReceiverNum()).get("PurchId").asText();
        JsonNode purchaseHeader = viewToStgDTO.getGetPurchaseOrderHeaderV2().get(purchaseOrderInfo);
        stgReceiverDates.generateDefaultValues(agentInfo);
        stgReceiverDates.setReceiverNum(stgReceiver.getReceiverNum());
        stgReceiverDates.setDateOrgPromised(purchaseHeader != null ? getDateObjectFromHostRecord(purchaseHeader.get("ConfirmedDeliveryDate")) : null ); // TODO: Server Sending a very Old Date
        stgReceiverDates.setScheduleDate(receiptLine != null ? getDateObjectFromHostRecord(receiptLine.get("DeliveryDate")) : null);
        stgReceiverDates.setLotQty(stgReceiver.getLotQty());
        stgReceiverDates.setShipmentNum(1L);
        stgReceiverDates.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        return stgReceiverDates;
    }

    public StgPoDistributions populatePoDistributionFromJSON(ReceiverD365ViewToStgDTO viewToStgDTO, StgReceiver stgReceiver,
                                                             AgentInfoDTO agentInfo, JsonNode purchaseLine) {
        StgPoDistributions stgPoDistributions = new StgPoDistributions();
        stgPoDistributions.generateDefaultValues(agentInfo);
        stgPoDistributions.setReceiverNum(stgReceiver.getReceiverNum());
        stgPoDistributions.setPoNumber(stgReceiver.getPoNumber());
        stgPoDistributions.setPoLine(stgReceiver.getLineNumber());
        stgPoDistributions.setQuantityOrdered(purchaseLine != null ? getJsonNodeAsBigDecimal(purchaseLine.get("OrderedPurchaseQuantity")) : null);
        stgPoDistributions.setProject(isNullorEmpty(stgReceiver.getProject()) ? "N/A" : stgReceiver.getProject());
        stgPoDistributions.setProjectId(stgReceiver.getProjectId());
        stgPoDistributions.setHostLastImportDate(stgReceiver.getHostLastImportDate());
        stgPoDistributions.setHostOrganization(stgReceiver.getHostOrganization());
        return  stgPoDistributions;
    }

}
