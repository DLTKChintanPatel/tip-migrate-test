package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_ITEM_MASTER_AUDIT")
public class GItemMasterAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_ITEM_MASTER_AUDIT_PK")
    private long GItemMasterAuditPk;
    @Column(name = "G_ITEM_MASTER_PK", nullable = false)
    private long GItemMasterPk;
    @Column(name = "REVISION")
    private long revision;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "PART_DESC", length = 240)
    private String partDesc;
    @Column(name = "COMM_REF_NUM", length = 81)
    private String commRefNum;
    @Column(name = "PART_DESC2", length = 240)
    private String partDesc2;
    @Column(name = "PART_STD_COST")
    private BigDecimal partStdCost;
    @Column(name = "CLASS_CODE", length = 6)
    private String classCode;
    @Column(name = "INV_CODE", length = 30)
    private String invCode;
    @Column(name = "PART_BUYER", length = 12)
    private String partBuyer;
    @Column(name = "PART_PLANNER", length = 12)
    private String partPlanner;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "PROD_GROUP", length = 16)
    private String prodGroup;
    @Column(name = "ROUTE_CODE_SN", length = 50)
    private String routeCodeSn;
    @Column(name = "SHELF_LIFE")
    private Long shelfLife;
    @Column(name = "PATTERN_NUMBER", length = 40)
    private String patternNumber;
    @Column(name = "TARIFF_CODE", length = 20)
    private String tariffCode;
    @Column(name = "PART_GROUP", length = 20)
    private String partGroup;
    @Column(name = "PRIMARY_LOCATION", length = 10)
    private String primaryLocation;
    @Column(name = "FACTORY_CODE", length = 10)
    private String factoryCode;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TRACE_BY_SERIAL_NUMBER", nullable = false, length = 1)
    private String traceBySerialNumber;
    @Column(name = "TRACE_BY_LOT_CODE", nullable = false, length = 1)
    private String traceByLotCode;
    @Column(name = "TRACE_BY_DATE_CODE", nullable = false, length = 1)
    private String traceByDateCode;
    @Column(name = "TRACE_BY_RECEIVER_NUMBER", nullable = false, length = 1)
    private String traceByReceiverNumber;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "UNIT_OF_MEASURE", length = 4)
    private String unitOfMeasure;
    @Column(name = "MODEL_NUMBER", length = 50)
    private String modelNumber;
    @Column(name = "ITEM_MAKE", nullable = false, length = 1)
    private String itemMake;
    @Column(name = "ITEM_BUY", nullable = false, length = 1)
    private String itemBuy;
    @Column(name = "INSP_REQUIRED", nullable = false, length = 1)
    private String inspRequired;
    @Column(name = "RI_PLANNING_REQUIRED", nullable = false, length = 1)
    private String riPlanningRequired;
    @Column(name = "DESIGN_AUTHORITY", length = 10)
    private String designAuthority;
    @Column(name = "APPLIES_TO_FRACAS", nullable = false, length = 1)
    private String appliesToFracas;
    @Column(name = "TRACE_BY_HEAT_CODE", nullable = false, length = 1)
    private String traceByHeatCode;
    @Column(name = "TRACE_BY_TRACE_CODE", nullable = false, length = 1)
    private String traceByTraceCode;
    @Column(name = "AUTO_GEN_SERIAL_NUMBER", nullable = false, length = 1)
    private String autoGenSerialNumber;
    @Column(name = "STARTING_SERIAL_NUMBER", length = 40)
    private String startingSerialNumber;
    @Column(name = "LAST_SERIAL_NUMBER_USED", length = 40)
    private String lastSerialNumberUsed;
    @Column(name = "SERIAL_NUMBER_UNIQUENESS", nullable = false, length = 1)
    private String serialNumberUniqueness;
    @Column(name = "PART_FAMILY", length = 50)
    private String partFamily;
    @Column(name = "PART_CRITICALITY_CODE", length = 15)
    private String partCriticalityCode;
    @Column(name = "ITEM_CFE_GFE", nullable = false, length = 1)
    private String itemCfeGfe;
    @Column(name = "PROPRIETARY", nullable = false, length = 1)
    private String proprietary;
    @Column(name = "CLASS_K_DEFECT_LIMIT", nullable = false)
    private Long classKDefectLimit;
    @Column(name = "COUNTRY_CODE", length = 3)
    private String countryCode;
    @Column(name = "TRACE_BY_UID", nullable = false, length = 1)
    private String traceByUid;
    @Column(name = "DRAWING_NUMBER", length = 30)
    private String drawingNumber;
    @Column(name = "TRACE_BY_WORK_ORDER", nullable = false, length = 1)
    private String traceByWorkOrder;
    @Column(name = "CONFIGURATION_REQUIRED", nullable = false, length = 1)
    private String configurationRequired;
    @Column(name = "EXCESSIVE_REWORK_LIMIT", nullable = false)
    private Long excessiveReworkLimit;
    @Column(name = "EXCESSIVE_DELIDDING_LIMIT", nullable = false)
    private Long excessiveDeliddingLimit;
    @Column(name = "PRVNT_WO_CLOSE_OPEN_IP", nullable = false, length = 1)
    private String prvntWoCloseOpenIp;
    @Column(name = "PRVNT_WO_CLOSE_OPEN_NC", nullable = false, length = 1)
    private String prvntWoCloseOpenNc;
    @Column(name = "PRVNT_WO_CLOSE_MISSING_CONFIG", nullable = false, length = 1)
    private String prvntWoCloseMissingConfig;
    @Column(name = "PRVNT_WO_CLOSE_INCOMP_CONFIG", nullable = false, length = 1)
    private String prvntWoCloseIncompConfig;
    @Column(name = "PRVNT_WO_CLOSE_DEVICE_CONFIG", nullable = false, length = 1)
    private String prvntWoCloseDeviceConfig;
    @Column(name = "PRVNT_WO_CLOSE_ROUTED_QTY", nullable = false, length = 1)
    private String prvntWoCloseRoutedQty;
    @Column(name = "ENDING_SERIAL_NUMBER", length = 40)
    private String endingSerialNumber;
    @Column(name = "TRACE_BY_SHELF_LIFE", nullable = false, length = 1)
    private String traceByShelfLife;
    @Column(name = "LIFE_CYCLE_DURATION")
    private Long lifeCycleDuration;
    @Column(name = "TIME_CONTROLLED_ITEM", nullable = false, length = 1)
    private String timeControlledItem;
    @Column(name = "SOFTWARE_REQUIRED", nullable = false, length = 1)
    private String softwareRequired;
    @Column(name = "HAZMAT_CONTROLLED", nullable = false, length = 1)
    private String hazmatControlled;
    @Column(name = "MSDS_NUMBER", length = 10)
    private String msdsNumber;
    @Column(name = "NATIONAL_STOCK_NUMBER", length = 15)
    private String nationalStockNumber;
    @Column(name = "PART_IS_ON_HOLD", nullable = false, length = 1)
    private String partIsOnHold;
    @Column(name = "ITEM_TYPE", nullable = false, length = 1)
    private String itemType;
    @Column(name = "SOFTWARE_TYPE", nullable = false, length = 1)
    private String softwareType;
    @Column(name = "HOST_MRP_TYPE", length = 12)
    private String hostMrpType;
    @Column(name = "HOST_ORGANIZATION", length = 10)
    private String hostOrganization;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 7)
    private Date hostLastImportDate;
    @Column(name = "LINE_REPLACEABLE_UNIT", nullable = false, length = 1)
    private String lineReplaceableUnit;
    @Column(name = "MSL_LEVEL", nullable = false, length = 2)
    private String mslLevel;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "RELEASED", nullable = false, length = 1)
    private String released;
    @Column(name = "COTS_ITEM", nullable = false, length = 1)
    private String cotsItem;
    @Column(name = "PROMPT_CUST_SN_INFO", nullable = false, length = 1)
    private String promptCustSnInfo;
    @Column(name = "MANAGE_BY_ASSET_NUMBER", nullable = false, length = 1)
    private String manageByAssetNumber;
    @Column(name = "CUSTOMER_REPORTABLE", nullable = false, length = 1)
    private String customerReportable;
    @Column(name = "EXTERNALLY_MANAGED", nullable = false, length = 1)
    private String externallyManaged;
    @Column(name = "ALLOW_QTY_GREATER_THAN_ONE", nullable = false, length = 1)
    private String allowQtyGreaterThanOne;
    @Column(name = "ROUTE_NUMBER")
    private Long routeNumber;
    @Column(name = "ROUTING_SEQUENCE_ID")
    private Long routingSequenceId;
    @Column(name = "ALLOW_SN_SPECIAL_CHARS", nullable = false, length = 1)
    private String allowSnSpecialChars;
    @Column(name = "ALLOW_DUP_LL_FOR_A_QTY", nullable = false, length = 1)
    private String allowDupLlForAQty;
    @Column(name = "ALLOW_DUP_LL_FOR_QTY")
    private Long allowDupLlForQty;
    @Column(name = "RECEIVING_OPPORTUNITY_COUNT")
    private Long receivingOpportunityCount;
    @Column(name = "DFLT_LOCATION_ACCEPT", length = 60)
    private String dfltLocationAccept;
    @Column(name = "PART_TYPE", length = 20)
    private String partType;

    public long getGItemMasterAuditPk() {
        return GItemMasterAuditPk;
    }

    public void setGItemMasterAuditPk(long GItemMasterAuditPk) {
        this.GItemMasterAuditPk = GItemMasterAuditPk;
    }

    public long getGItemMasterPk() {
        return GItemMasterPk;
    }

    public void setGItemMasterPk(long GItemMasterPk) {
        this.GItemMasterPk = GItemMasterPk;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartDesc2() {
        return partDesc2;
    }

    public void setPartDesc2(String partDesc2) {
        this.partDesc2 = partDesc2;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getClassCode() {
        return classCode;
    }

    public void setClassCode(String classCode) {
        this.classCode = classCode;
    }

    public String getInvCode() {
        return invCode;
    }

    public void setInvCode(String invCode) {
        this.invCode = invCode;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getProdGroup() {
        return prodGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
    }

    public String getRouteCodeSn() {
        return routeCodeSn;
    }

    public void setRouteCodeSn(String routeCodeSn) {
        this.routeCodeSn = routeCodeSn;
    }

    public Long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(Long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getPatternNumber() {
        return patternNumber;
    }

    public void setPatternNumber(String patternNumber) {
        this.patternNumber = patternNumber;
    }

    public String getTariffCode() {
        return tariffCode;
    }

    public void setTariffCode(String tariffCode) {
        this.tariffCode = tariffCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPrimaryLocation() {
        return primaryLocation;
    }

    public void setPrimaryLocation(String primaryLocation) {
        this.primaryLocation = primaryLocation;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getTraceByReceiverNumber() {
        return traceByReceiverNumber;
    }

    public void setTraceByReceiverNumber(String traceByReceiverNumber) {
        this.traceByReceiverNumber = traceByReceiverNumber;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getItemMake() {
        return itemMake;
    }

    public void setItemMake(String itemMake) {
        this.itemMake = itemMake;
    }

    public String getItemBuy() {
        return itemBuy;
    }

    public void setItemBuy(String itemBuy) {
        this.itemBuy = itemBuy;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getRiPlanningRequired() {
        return riPlanningRequired;
    }

    public void setRiPlanningRequired(String riPlanningRequired) {
        this.riPlanningRequired = riPlanningRequired;
    }

    public String getDesignAuthority() {
        return designAuthority;
    }

    public void setDesignAuthority(String designAuthority) {
        this.designAuthority = designAuthority;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getAutoGenSerialNumber() {
        return autoGenSerialNumber;
    }

    public void setAutoGenSerialNumber(String autoGenSerialNumber) {
        this.autoGenSerialNumber = autoGenSerialNumber;
    }

    public String getStartingSerialNumber() {
        return startingSerialNumber;
    }

    public void setStartingSerialNumber(String startingSerialNumber) {
        this.startingSerialNumber = startingSerialNumber;
    }

    public String getLastSerialNumberUsed() {
        return lastSerialNumberUsed;
    }

    public void setLastSerialNumberUsed(String lastSerialNumberUsed) {
        this.lastSerialNumberUsed = lastSerialNumberUsed;
    }

    public String getSerialNumberUniqueness() {
        return serialNumberUniqueness;
    }

    public void setSerialNumberUniqueness(String serialNumberUniqueness) {
        this.serialNumberUniqueness = serialNumberUniqueness;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getItemCfeGfe() {
        return itemCfeGfe;
    }

    public void setItemCfeGfe(String itemCfeGfe) {
        this.itemCfeGfe = itemCfeGfe;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public Long getClassKDefectLimit() {
        return classKDefectLimit;
    }

    public void setClassKDefectLimit(Long classKDefectLimit) {
        this.classKDefectLimit = classKDefectLimit;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getConfigurationRequired() {
        return configurationRequired;
    }

    public void setConfigurationRequired(String configurationRequired) {
        this.configurationRequired = configurationRequired;
    }

    public Long getExcessiveReworkLimit() {
        return excessiveReworkLimit;
    }

    public void setExcessiveReworkLimit(Long excessiveReworkLimit) {
        this.excessiveReworkLimit = excessiveReworkLimit;
    }

    public Long getExcessiveDeliddingLimit() {
        return excessiveDeliddingLimit;
    }

    public void setExcessiveDeliddingLimit(Long excessiveDeliddingLimit) {
        this.excessiveDeliddingLimit = excessiveDeliddingLimit;
    }

    public String getPrvntWoCloseOpenIp() {
        return prvntWoCloseOpenIp;
    }

    public void setPrvntWoCloseOpenIp(String prvntWoCloseOpenIp) {
        this.prvntWoCloseOpenIp = prvntWoCloseOpenIp;
    }

    public String getPrvntWoCloseOpenNc() {
        return prvntWoCloseOpenNc;
    }

    public void setPrvntWoCloseOpenNc(String prvntWoCloseOpenNc) {
        this.prvntWoCloseOpenNc = prvntWoCloseOpenNc;
    }

    public String getPrvntWoCloseMissingConfig() {
        return prvntWoCloseMissingConfig;
    }

    public void setPrvntWoCloseMissingConfig(String prvntWoCloseMissingConfig) {
        this.prvntWoCloseMissingConfig = prvntWoCloseMissingConfig;
    }

    public String getPrvntWoCloseIncompConfig() {
        return prvntWoCloseIncompConfig;
    }

    public void setPrvntWoCloseIncompConfig(String prvntWoCloseIncompConfig) {
        this.prvntWoCloseIncompConfig = prvntWoCloseIncompConfig;
    }

    public String getPrvntWoCloseDeviceConfig() {
        return prvntWoCloseDeviceConfig;
    }

    public void setPrvntWoCloseDeviceConfig(String prvntWoCloseDeviceConfig) {
        this.prvntWoCloseDeviceConfig = prvntWoCloseDeviceConfig;
    }

    public String getPrvntWoCloseRoutedQty() {
        return prvntWoCloseRoutedQty;
    }

    public void setPrvntWoCloseRoutedQty(String prvntWoCloseRoutedQty) {
        this.prvntWoCloseRoutedQty = prvntWoCloseRoutedQty;
    }

    public String getEndingSerialNumber() {
        return endingSerialNumber;
    }

    public void setEndingSerialNumber(String endingSerialNumber) {
        this.endingSerialNumber = endingSerialNumber;
    }

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public Long getLifeCycleDuration() {
        return lifeCycleDuration;
    }

    public void setLifeCycleDuration(Long lifeCycleDuration) {
        this.lifeCycleDuration = lifeCycleDuration;
    }

    public String getTimeControlledItem() {
        return timeControlledItem;
    }

    public void setTimeControlledItem(String timeControlledItem) {
        this.timeControlledItem = timeControlledItem;
    }

    public String getSoftwareRequired() {
        return softwareRequired;
    }

    public void setSoftwareRequired(String softwareRequired) {
        this.softwareRequired = softwareRequired;
    }

    public String getHazmatControlled() {
        return hazmatControlled;
    }

    public void setHazmatControlled(String hazmatControlled) {
        this.hazmatControlled = hazmatControlled;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public String getNationalStockNumber() {
        return nationalStockNumber;
    }

    public void setNationalStockNumber(String nationalStockNumber) {
        this.nationalStockNumber = nationalStockNumber;
    }

    public String getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(String partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getSoftwareType() {
        return softwareType;
    }

    public void setSoftwareType(String softwareType) {
        this.softwareType = softwareType;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getReleased() {
        return released;
    }

    public void setReleased(String released) {
        this.released = released;
    }

    public String getCotsItem() {
        return cotsItem;
    }

    public void setCotsItem(String cotsItem) {
        this.cotsItem = cotsItem;
    }

    public String getPromptCustSnInfo() {
        return promptCustSnInfo;
    }

    public void setPromptCustSnInfo(String promptCustSnInfo) {
        this.promptCustSnInfo = promptCustSnInfo;
    }

    public String getManageByAssetNumber() {
        return manageByAssetNumber;
    }

    public void setManageByAssetNumber(String manageByAssetNumber) {
        this.manageByAssetNumber = manageByAssetNumber;
    }

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
    }

    public String getExternallyManaged() {
        return externallyManaged;
    }

    public void setExternallyManaged(String externallyManaged) {
        this.externallyManaged = externallyManaged;
    }

    public String getAllowQtyGreaterThanOne() {
        return allowQtyGreaterThanOne;
    }

    public void setAllowQtyGreaterThanOne(String allowQtyGreaterThanOne) {
        this.allowQtyGreaterThanOne = allowQtyGreaterThanOne;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(Long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAllowSnSpecialChars() {
        return allowSnSpecialChars;
    }

    public void setAllowSnSpecialChars(String allowSnSpecialChars) {
        this.allowSnSpecialChars = allowSnSpecialChars;
    }

    public String getAllowDupLlForAQty() {
        return allowDupLlForAQty;
    }

    public void setAllowDupLlForAQty(String allowDupLlForAQty) {
        this.allowDupLlForAQty = allowDupLlForAQty;
    }

    public Long getAllowDupLlForQty() {
        return allowDupLlForQty;
    }

    public void setAllowDupLlForQty(Long allowDupLlForQty) {
        this.allowDupLlForQty = allowDupLlForQty;
    }

    public Long getReceivingOpportunityCount() {
        return receivingOpportunityCount;
    }

    public void setReceivingOpportunityCount(Long receivingOpportunityCount) {
        this.receivingOpportunityCount = receivingOpportunityCount;
    }

    public String getDfltLocationAccept() {
        return dfltLocationAccept;
    }

    public void setDfltLocationAccept(String dfltLocationAccept) {
        this.dfltLocationAccept = dfltLocationAccept;
    }

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }
}