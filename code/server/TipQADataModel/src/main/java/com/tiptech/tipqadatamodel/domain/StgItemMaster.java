// LINT_TAG D8C946D3A29220FF93AC8F2A794F1A26F9A983C5E3AEA19554905133067C5770

package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_ITEM_MASTER")
public class StgItemMaster extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ITEM_MASTER_ID")
    private long itemMasterId;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "PART_DESC", length = 240)
    private String partDesc;
    @Column(name = "WAREHOUSE", length = 8)
    private String warehouse;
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
    @Column(name = "PROD_GROUP", length = 16)
    private String prodGroup;
    @Column(name = "SHELF_LIFE")
    private Long shelfLife;
    @Column(name = "PATTERN_NUMBER", length = 40)
    private String patternNumber;
    @Column(name = "PART_GROUP", length = 20)
    private String partGroup;
    @Column(name = "FACTORY_CODE", length = 10)
    private String factoryCode;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "TRACE_BY_SERIAL_NUMBER", nullable = false, length = 1)
    private String traceBySerialNumber;
    @Column(name = "TRACE_BY_LOT_CODE", nullable = false, length = 1)
    private String traceByLotCode;
    @Column(name = "TRACE_BY_DATE_CODE", nullable = false, length = 1)
    private String traceByDateCode;
    @Column(name = "TRACE_BY_RECEIVER_NUMBER", nullable = false, length = 1)
    private String traceByReceiverNumber;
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
    @Column(name = "PART_FAMILY", length = 50)
    private String partFamily;
    @Column(name = "PART_CRITICALITY_CODE", length = 15)
    private String partCriticalityCode;
    @Column(name = "ITEM_CFE_GFE", nullable = false, length = 1)
    private String itemCfeGfe;
    @Column(name = "PROPRIETARY", nullable = false, length = 1)
    private String proprietary;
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
    @Column(name = "ITEM_TYPE", nullable = false, length = 1)
    private String itemType;
    @Column(name = "SOFTWARE_TYPE", nullable = false, length = 1)
    private String softwareType;
    @Column(name = "LINE_REPLACEABLE_UNIT", nullable = false, length = 1)
    private String lineReplaceableUnit;
    @Column(name = "MSL_LEVEL", nullable = false, length = 2)
    private String mslLevel;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "COTS_ITEM", nullable = false, length = 1)
    private String cotsItem;
    @Column(name = "EXTERNALLY_MANAGED", nullable = false, length = 1)
    private String externallyManaged;
    @Column(name = "DFLT_LOCATION_ACCEPT", length = 60)
    private String dfltLocationAccept;

    public long getItemMasterId() {
        return itemMasterId;
    }

    public void setItemMasterId(long itemMasterId) {
        this.itemMasterId = itemMasterId;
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

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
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

    public String getProdGroup() {
        return prodGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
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

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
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

    public String getCotsItem() {
        return cotsItem;
    }

    public void setCotsItem(String cotsItem) {
        this.cotsItem = cotsItem;
    }

    public String getExternallyManaged() {
        return externallyManaged;
    }

    public void setExternallyManaged(String externallyManaged) {
        this.externallyManaged = externallyManaged;
    }

    public String getDfltLocationAccept() {
        return dfltLocationAccept;
    }

    public void setDfltLocationAccept(String dfltLocationAccept) {
        this.dfltLocationAccept = dfltLocationAccept;
    }

    @Override
    public String toString() {
        return "StgItemMaster{" +
                "itemMasterId=" + itemMasterId +
                ", partNumber='" + partNumber + '\'' +
                ", partDesc='" + partDesc + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", commRefNum='" + commRefNum + '\'' +
                ", partDesc2='" + partDesc2 + '\'' +
                ", partStdCost=" + partStdCost +
                ", classCode='" + classCode + '\'' +
                ", invCode='" + invCode + '\'' +
                ", partBuyer='" + partBuyer + '\'' +
                ", partPlanner='" + partPlanner + '\'' +
                ", prodGroup='" + prodGroup + '\'' +
                ", shelfLife=" + shelfLife +
                ", patternNumber='" + patternNumber + '\'' +
                ", partGroup='" + partGroup + '\'' +
                ", factoryCode='" + factoryCode + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", traceBySerialNumber='" + traceBySerialNumber + '\'' +
                ", traceByLotCode='" + traceByLotCode + '\'' +
                ", traceByDateCode='" + traceByDateCode + '\'' +
                ", traceByReceiverNumber='" + traceByReceiverNumber + '\'' +
                ", unitOfMeasure='" + unitOfMeasure + '\'' +
                ", modelNumber='" + modelNumber + '\'' +
                ", itemMake='" + itemMake + '\'' +
                ", itemBuy='" + itemBuy + '\'' +
                ", inspRequired='" + inspRequired + '\'' +
                ", riPlanningRequired='" + riPlanningRequired + '\'' +
                ", designAuthority='" + designAuthority + '\'' +
                ", traceByHeatCode='" + traceByHeatCode + '\'' +
                ", traceByTraceCode='" + traceByTraceCode + '\'' +
                ", autoGenSerialNumber='" + autoGenSerialNumber + '\'' +
                ", startingSerialNumber='" + startingSerialNumber + '\'' +
                ", lastSerialNumberUsed='" + lastSerialNumberUsed + '\'' +
                ", partFamily='" + partFamily + '\'' +
                ", partCriticalityCode='" + partCriticalityCode + '\'' +
                ", itemCfeGfe='" + itemCfeGfe + '\'' +
                ", proprietary='" + proprietary + '\'' +
                ", countryCode='" + countryCode + '\'' +
                ", traceByUid='" + traceByUid + '\'' +
                ", drawingNumber='" + drawingNumber + '\'' +
                ", traceByWorkOrder='" + traceByWorkOrder + '\'' +
                ", configurationRequired='" + configurationRequired + '\'' +
                ", prvntWoCloseOpenIp='" + prvntWoCloseOpenIp + '\'' +
                ", prvntWoCloseOpenNc='" + prvntWoCloseOpenNc + '\'' +
                ", prvntWoCloseMissingConfig='" + prvntWoCloseMissingConfig + '\'' +
                ", prvntWoCloseIncompConfig='" + prvntWoCloseIncompConfig + '\'' +
                ", prvntWoCloseDeviceConfig='" + prvntWoCloseDeviceConfig + '\'' +
                ", prvntWoCloseRoutedQty='" + prvntWoCloseRoutedQty + '\'' +
                ", endingSerialNumber='" + endingSerialNumber + '\'' +
                ", traceByShelfLife='" + traceByShelfLife + '\'' +
                ", lifeCycleDuration=" + lifeCycleDuration +
                ", timeControlledItem='" + timeControlledItem + '\'' +
                ", softwareRequired='" + softwareRequired + '\'' +
                ", hazmatControlled='" + hazmatControlled + '\'' +
                ", msdsNumber='" + msdsNumber + '\'' +
                ", nationalStockNumber='" + nationalStockNumber + '\'' +
                ", itemType='" + itemType + '\'' +
                ", softwareType='" + softwareType + '\'' +
                ", lineReplaceableUnit='" + lineReplaceableUnit + '\'' +
                ", mslLevel='" + mslLevel + '\'' +
                ", productSubgroup='" + productSubgroup + '\'' +
                ", cotsItem='" + cotsItem + '\'' +
                ", externallyManaged='" + externallyManaged + '\'' +
                ", dfltLocationAccept='" + dfltLocationAccept + '\'' +
                '}';
    }
}