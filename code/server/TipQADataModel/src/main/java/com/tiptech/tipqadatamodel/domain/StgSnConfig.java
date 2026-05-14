// LINT_TAG C40FC98CE197633B361358547F2189CE06320EA9D090F62ECE936E3778D2C4D2
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_SN_CONFIG")
public class StgSnConfig extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_SN_CONFIG_ID")
    private long stgSnConfigId;
    @Column(name = "ECP_NUMBER", length = 30)
    private String ecpNumber;
    @Column(name = "BUILD_COMMENT", length = 40)
    private String buildComment;
    @Column(name = "LL_COMPONENT_BOM_CONFIG_ID", length = 20)
    private String llComponentBomConfigId;
    @Column(name = "LL_COMPONENT_FIND_NUMBER", length = 4)
    private String llComponentFindNumber;
    @Column(name = "COMPONENT_ID", nullable = false)
    private long componentId;
    @Column(name = "LL_COMPONENT_LN_NUMBER")
    private Long llComponentLnNumber;
    @Column(name = "LL_COMPONENT_RELEASE", nullable = false, length = 1)
    private String llComponentRelease;
    @Column(name = "LL_COMPONENT_RELEASE_DATE", length = 7)
    private Date llComponentReleaseDate;
    @Column(name = "COMPONENT_REV", nullable = false)
    private long componentRev;
    @Column(name = "LL_COMPONENT_TYPE", length = 1)
    private String llComponentType;
    @Column(name = "LL_CUST_CODE", length = 10)
    private String llCustCode;
    @Column(name = "LL_CUST_MTSN")
    private Long llCustMtsn;
    @Column(name = "LL_CUSTOMER_REPORTABLE", nullable = false, length = 1)
    private String llCustomerReportable;
    @Column(name = "DATE_CODE", length = 20)
    private String dateCode;
    @Column(name = "LL_DRAWING_NUMBER", length = 30)
    private String llDrawingNumber;
    @Column(name = "LL_DRAWING_REV", length = 10)
    private String llDrawingRev;
    @Column(name = "LL_EFFECT_END_DATE", length = 7)
    private Date llEffectEndDate;
    @Column(name = "LL_EFFECT_START_DATE", length = 7)
    private Date llEffectStartDate;
    @Column(name = "HEAT_CODE", length = 20)
    private String heatCode;
    @Column(name = "ITEM_TYPE", nullable = false, length = 1)
    private String itemType;
    @Column(name = "LIFE_CYCLE_DURATION")
    private Long lifeCycleDuration;
    @Column(name = "LL_LINE_REPLACEABLE_UNIT", nullable = false, length = 1)
    private String llLineReplaceableUnit;
    @Column(name = "LOT_CODE", length = 50)
    private String lotCode;
    @Column(name = "LL_MAKE_BUY", length = 1)
    private String llMakeBuy;
    @Column(name = "LL_ORDER", nullable = false)
    private long llOrder;
    @Column(name = "PHANTOM_NEXT_ASSEMBLY", length = 50)
    private String phantomNextAssembly;
    @Column(name = "LL_PART_NUMBER", length = 50)
    private String llPartNumber;
    @Column(name = "LL_QTY_TYPE", length = 1)
    private String llQtyType;
    @Column(name = "LL_QUANTITY")
    private BigDecimal llQuantity;
    @Column(name = "RECEIVER_NUMBER", length = 50)
    private String receiverNumber;
    @Column(name = "LL_REF_DESIGNATOR", length = 255)
    private String llRefDesignator;
    @Column(name = "LL_REV", length = 10)
    private String llRev;
    @Column(name = "LL_SERIAL_NUMBER", length = 40)
    private String llSerialNumber;
    @Column(name = "SOFTWARE_CSC_NAME", length = 20)
    private String softwareCscName;
    @Column(name = "SOFTWARE_REQUIRED", nullable = false, length = 1)
    private String softwareRequired;
    @Column(name = "SOFTWARE_TYPE", nullable = false, length = 1)
    private String softwareType;
    @Column(name = "SOFTWARE_VERSION", length = 20)
    private String softwareVersion;
    @Column(name = "TIME_CONTROLLED_ITEM", nullable = false, length = 1)
    private String timeControlledItem;
    @Column(name = "TRACE_CODE", length = 60)
    private String traceCode;
    @Column(name = "LL_WORK_ORDER", length = 50)
    private String llWorkOrder;
    @Column(name = "UL_OPERATION", length = 15)
    private String ulOperation;
    @Column(name = "PROGRAM_CODE", length = 10)
    private String programCode;
    @Column(name = "TRACE_BY_HEAT_CODE", nullable = false, length = 1)
    private String traceByHeatCode;
    @Column(name = "TRACE_BY_DATE_CODE", nullable = false, length = 1)
    private String traceByDateCode;
    @Column(name = "TRACE_BY_LOT_CODE", nullable = false, length = 1)
    private String traceByLotCode;
    @Column(name = "TRACE_BY_TRACE_CODE", nullable = false, length = 1)
    private String traceByTraceCode;
    @Column(name = "TRACE_BY_RECEIVER_NUMBER", nullable = false, length = 1)
    private String traceByReceiverNumber;
    @Column(name = "TRACE_BY_SERIAL_NUMBER", nullable = false, length = 1)
    private String traceBySerialNumber;
    @Column(name = "TRACE_BY_SHELF_LIFE", nullable = false, length = 1)
    private String traceByShelfLife;
    @Column(name = "TRACE_BY_UID", nullable = false, length = 1)
    private String traceByUid;
    @Column(name = "TRACE_BY_WORK_ORDER", nullable = false, length = 1)
    private String traceByWorkOrder;
    @Column(name = "CONFIG_EFF_DATE", length = 7)
    private Date configEffDate;
    @Column(name = "UL_CONFIG_MTSN")
    private Long ulConfigMtsn;
    @Column(name = "UL_CUSTOMER_REPORTABLE", nullable = false, length = 1)
    private String ulCustomerReportable;
    @Column(name = "UL_DATE_CODE", length = 20)
    private String ulDateCode;
    @Column(name = "UL_DRAWING_NUMBER", length = 30)
    private String ulDrawingNumber;
    @Column(name = "UL_DRAWING_REV", length = 10)
    private String ulDrawingRev;
    @Column(name = "UL_HEAT_CODE", length = 20)
    private String ulHeatCode;
    @Column(name = "UL_LINE_REPLACEABLE_UNIT", nullable = false, length = 1)
    private String ulLineReplaceableUnit;
    @Column(name = "UL_LOT_CODE", length = 50)
    private String ulLotCode;
    @Column(name = "UL_PART_NUMBER", nullable = false, length = 50)
    private String ulPartNumber;
    @Column(name = "UL_QUANTITY")
    private BigDecimal ulQuantity;
    @Column(name = "UL_RECEIVER_NUMBER", length = 50)
    private String ulReceiverNumber;
    @Column(name = "UL_REV", nullable = false)
    private BigDecimal ulRev;
    @Column(name = "UL_SERIAL_NUMBER", length = 40)
    private String ulSerialNumber;
    @Column(name = "UL_SYSTEM_REVISION", length = 2)
    private String ulSystemRevision;
    @Column(name = "UL_SYSTEM_VERSION", length = 10)
    private String ulSystemVersion;
    @Column(name = "UL_TRACE_CODE", length = 60)
    private String ulTraceCode;
    @Column(name = "UL_WORK_ORDER", length = 50)
    private String ulWorkOrder;
    @Column(name = "LL_SUPPLY_TYPE", length = 80)
    private String llSupplyType;
    @Column(name = "UL_INVENTORY_ITEM_NUMBER", length = 60)
    private String ulInventoryItemNumber;
    @Column(name = "LL_INVENTORY_ITEM_NUMBER", length = 60)
    private String llInventoryItemNumber;
    @Column(name = "LL_CONTAINER", length = 50)
    private String llContainer;
    @Column(name = "LL_SHELF_LIFE_EXPIRATION", length = 7)
    private Date llShelfLifeExpiration;
    @Column(name = "LL_SHELF_LIFE_WIP_EXPIRATION", length = 7)
    private Date llShelfLifeWipExpiration;
    @Column(name = "LL_ISSUED_QUANTITY")
    private BigDecimal llIssuedQuantity;
    @Column(name = "LL_STEP_ORDER")
    private Long llStepOrder;


    public String getLlSupplyType() {
        return llSupplyType;
    }

    public void setLlSupplyType(String llSupplyType) {
        this.llSupplyType = llSupplyType;
    }

    public long getStgSnConfigId() {
        return stgSnConfigId;
    }

    public void setStgSnConfigId(long stgSnConfigId) {
        this.stgSnConfigId = stgSnConfigId;
    }

    public String getEcpNumber() {
        return ecpNumber;
    }

    public void setEcpNumber(String ecpNumber) {
        this.ecpNumber = ecpNumber;
    }

    public String getBuildComment() {
        return buildComment;
    }

    public void setBuildComment(String buildComment) {
        this.buildComment = buildComment;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public String getLlComponentFindNumber() {
        return llComponentFindNumber;
    }

    public void setLlComponentFindNumber(String llComponentFindNumber) {
        this.llComponentFindNumber = llComponentFindNumber;
    }

    public long getComponentId() {
        return componentId;
    }

    public void setComponentId(long componentId) {
        this.componentId = componentId;
    }

    public Long getLlComponentLnNumber() {
        return llComponentLnNumber;
    }

    public void setLlComponentLnNumber(Long llComponentLnNumber) {
        this.llComponentLnNumber = llComponentLnNumber;
    }

    public String getLlComponentRelease() {
        return llComponentRelease;
    }

    public void setLlComponentRelease(String llComponentRelease) {
        this.llComponentRelease = llComponentRelease;
    }

    public Date getLlComponentReleaseDate() {
        return llComponentReleaseDate;
    }

    public void setLlComponentReleaseDate(Date llComponentReleaseDate) {
        this.llComponentReleaseDate = llComponentReleaseDate;
    }

    public long getComponentRev() {
        return componentRev;
    }

    public void setComponentRev(long componentRev) {
        this.componentRev = componentRev;
    }

    public String getLlComponentType() {
        return llComponentType;
    }

    public void setLlComponentType(String llComponentType) {
        this.llComponentType = llComponentType;
    }

    public String getLlCustCode() {
        return llCustCode;
    }

    public void setLlCustCode(String llCustCode) {
        this.llCustCode = llCustCode;
    }

    public Long getLlCustMtsn() {
        return llCustMtsn;
    }

    public void setLlCustMtsn(Long llCustMtsn) {
        this.llCustMtsn = llCustMtsn;
    }

    public String getLlCustomerReportable() {
        return llCustomerReportable;
    }

    public void setLlCustomerReportable(String llCustomerReportable) {
        this.llCustomerReportable = llCustomerReportable;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLlDrawingNumber() {
        return llDrawingNumber;
    }

    public void setLlDrawingNumber(String llDrawingNumber) {
        this.llDrawingNumber = llDrawingNumber;
    }

    public String getLlDrawingRev() {
        return llDrawingRev;
    }

    public void setLlDrawingRev(String llDrawingRev) {
        this.llDrawingRev = llDrawingRev;
    }

    public Date getLlEffectEndDate() {
        return llEffectEndDate;
    }

    public void setLlEffectEndDate(Date llEffectEndDate) {
        this.llEffectEndDate = llEffectEndDate;
    }

    public Date getLlEffectStartDate() {
        return llEffectStartDate;
    }

    public void setLlEffectStartDate(Date llEffectStartDate) {
        this.llEffectStartDate = llEffectStartDate;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public Long getLifeCycleDuration() {
        return lifeCycleDuration;
    }

    public void setLifeCycleDuration(Long lifeCycleDuration) {
        this.lifeCycleDuration = lifeCycleDuration;
    }

    public String getLlLineReplaceableUnit() {
        return llLineReplaceableUnit;
    }

    public void setLlLineReplaceableUnit(String llLineReplaceableUnit) {
        this.llLineReplaceableUnit = llLineReplaceableUnit;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getLlMakeBuy() {
        return llMakeBuy;
    }

    public void setLlMakeBuy(String llMakeBuy) {
        this.llMakeBuy = llMakeBuy;
    }

    public long getLlOrder() {
        return llOrder;
    }

    public void setLlOrder(long llOrder) {
        this.llOrder = llOrder;
    }

    public String getPhantomNextAssembly() {
        return phantomNextAssembly;
    }

    public void setPhantomNextAssembly(String phantomNextAssembly) {
        this.phantomNextAssembly = phantomNextAssembly;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlQtyType() {
        return llQtyType;
    }

    public void setLlQtyType(String llQtyType) {
        this.llQtyType = llQtyType;
    }

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getLlRev() {
        return llRev;
    }

    public void setLlRev(String llRev) {
        this.llRev = llRev;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getSoftwareCscName() {
        return softwareCscName;
    }

    public void setSoftwareCscName(String softwareCscName) {
        this.softwareCscName = softwareCscName;
    }

    public String getSoftwareRequired() {
        return softwareRequired;
    }

    public void setSoftwareRequired(String softwareRequired) {
        this.softwareRequired = softwareRequired;
    }

    public String getSoftwareType() {
        return softwareType;
    }

    public void setSoftwareType(String softwareType) {
        this.softwareType = softwareType;
    }

    public String getSoftwareVersion() {
        return softwareVersion;
    }

    public void setSoftwareVersion(String softwareVersion) {
        this.softwareVersion = softwareVersion;
    }

    public String getTimeControlledItem() {
        return timeControlledItem;
    }

    public void setTimeControlledItem(String timeControlledItem) {
        this.timeControlledItem = timeControlledItem;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getLlWorkOrder() {
        return llWorkOrder;
    }

    public void setLlWorkOrder(String llWorkOrder) {
        this.llWorkOrder = llWorkOrder;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getTraceByReceiverNumber() {
        return traceByReceiverNumber;
    }

    public void setTraceByReceiverNumber(String traceByReceiverNumber) {
        this.traceByReceiverNumber = traceByReceiverNumber;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public Long getUlConfigMtsn() {
        return ulConfigMtsn;
    }

    public void setUlConfigMtsn(Long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public String getUlCustomerReportable() {
        return ulCustomerReportable;
    }

    public void setUlCustomerReportable(String ulCustomerReportable) {
        this.ulCustomerReportable = ulCustomerReportable;
    }

    public String getUlDateCode() {
        return ulDateCode;
    }

    public void setUlDateCode(String ulDateCode) {
        this.ulDateCode = ulDateCode;
    }

    public String getUlDrawingNumber() {
        return ulDrawingNumber;
    }

    public void setUlDrawingNumber(String ulDrawingNumber) {
        this.ulDrawingNumber = ulDrawingNumber;
    }

    public String getUlDrawingRev() {
        return ulDrawingRev;
    }

    public void setUlDrawingRev(String ulDrawingRev) {
        this.ulDrawingRev = ulDrawingRev;
    }

    public String getUlHeatCode() {
        return ulHeatCode;
    }

    public void setUlHeatCode(String ulHeatCode) {
        this.ulHeatCode = ulHeatCode;
    }

    public String getUlLineReplaceableUnit() {
        return ulLineReplaceableUnit;
    }

    public void setUlLineReplaceableUnit(String ulLineReplaceableUnit) {
        this.ulLineReplaceableUnit = ulLineReplaceableUnit;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public BigDecimal getUlQuantity() {
        return ulQuantity;
    }

    public void setUlQuantity(BigDecimal ulQuantity) {
        this.ulQuantity = ulQuantity;
    }

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlSystemRevision() {
        return ulSystemRevision;
    }

    public void setUlSystemRevision(String ulSystemRevision) {
        this.ulSystemRevision = ulSystemRevision;
    }

    public String getUlSystemVersion() {
        return ulSystemVersion;
    }

    public void setUlSystemVersion(String ulSystemVersion) {
        this.ulSystemVersion = ulSystemVersion;
    }

    public String getUlTraceCode() {
        return ulTraceCode;
    }

    public void setUlTraceCode(String ulTraceCode) {
        this.ulTraceCode = ulTraceCode;
    }

    public String getUlWorkOrder() {
        return ulWorkOrder;
    }

    public void setUlWorkOrder(String ulWorkOrder) {
        this.ulWorkOrder = ulWorkOrder;
    }

    public String getUlInventoryItemNumber() {
        return ulInventoryItemNumber;
    }

    public void setUlInventoryItemNumber(String ulInventoryItemNumber) {
        this.ulInventoryItemNumber = ulInventoryItemNumber;
    }

    public String getLlInventoryItemNumber() {
        return llInventoryItemNumber;
    }

    public void setLlInventoryItemNumber(String llInventoryItemNumber) {
        this.llInventoryItemNumber = llInventoryItemNumber;
    }

    public String getLlContainer() {
        return llContainer;
    }

    public void setLlContainer(String llContainer) {
        this.llContainer = llContainer;
    }

    public Date getLlShelfLifeExpiration() {
        return llShelfLifeExpiration;
    }

    public void setLlShelfLifeExpiration(Date llShelfLifeExpiration) {
        this.llShelfLifeExpiration = llShelfLifeExpiration;
    }

    public Date getLlShelfLifeWipExpiration() {
        return llShelfLifeWipExpiration;
    }

    public void setLlShelfLifeWipExpiration(Date llShelfLifeWipExpiration) {
        this.llShelfLifeWipExpiration = llShelfLifeWipExpiration;
    }

    public BigDecimal getLlIssuedQuantity() {
        return llIssuedQuantity;
    }

    public void setLlIssuedQuantity(BigDecimal llIssuedQuantity) {
        this.llIssuedQuantity = llIssuedQuantity;
    }

    public Long getLlStepOrder() {
        return llStepOrder;
    }

    public void setLlStepOrder(Long llStepOrder) {
        this.llStepOrder = llStepOrder;
    }

    @Override
    public String toString() {
        return "StgSnConfig{" +
                "stgSnConfigId=" + stgSnConfigId +
                ", ecpNumber='" + ecpNumber + '\'' +
                ", buildComment='" + buildComment + '\'' +
                ", llComponentBomConfigId='" + llComponentBomConfigId + '\'' +
                ", llComponentFindNumber='" + llComponentFindNumber + '\'' +
                ", componentId=" + componentId +
                ", llComponentLnNumber=" + llComponentLnNumber +
                ", llComponentRelease='" + llComponentRelease + '\'' +
                ", llComponentReleaseDate=" + llComponentReleaseDate +
                ", componentRev=" + componentRev +
                ", llComponentType='" + llComponentType + '\'' +
                ", llCustCode='" + llCustCode + '\'' +
                ", llCustMtsn=" + llCustMtsn +
                ", llCustomerReportable='" + llCustomerReportable + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", llDrawingNumber='" + llDrawingNumber + '\'' +
                ", llDrawingRev='" + llDrawingRev + '\'' +
                ", llEffectEndDate=" + llEffectEndDate +
                ", llEffectStartDate=" + llEffectStartDate +
                ", heatCode='" + heatCode + '\'' +
                ", itemType='" + itemType + '\'' +
                ", lifeCycleDuration=" + lifeCycleDuration +
                ", llLineReplaceableUnit='" + llLineReplaceableUnit + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", llMakeBuy='" + llMakeBuy + '\'' +
                ", llOrder=" + llOrder +
                ", phantomNextAssembly='" + phantomNextAssembly + '\'' +
                ", llPartNumber='" + llPartNumber + '\'' +
                ", llQtyType='" + llQtyType + '\'' +
                ", llQuantity=" + llQuantity +
                ", receiverNumber='" + receiverNumber + '\'' +
                ", llRefDesignator='" + llRefDesignator + '\'' +
                ", llRev='" + llRev + '\'' +
                ", llSerialNumber='" + llSerialNumber + '\'' +
                ", softwareCscName='" + softwareCscName + '\'' +
                ", softwareRequired='" + softwareRequired + '\'' +
                ", softwareType='" + softwareType + '\'' +
                ", softwareVersion='" + softwareVersion + '\'' +
                ", timeControlledItem='" + timeControlledItem + '\'' +
                ", traceCode='" + traceCode + '\'' +
                ", llWorkOrder='" + llWorkOrder + '\'' +
                ", ulOperation='" + ulOperation + '\'' +
                ", programCode='" + programCode + '\'' +
                ", traceByHeatCode='" + traceByHeatCode + '\'' +
                ", traceByDateCode='" + traceByDateCode + '\'' +
                ", traceByLotCode='" + traceByLotCode + '\'' +
                ", traceByTraceCode='" + traceByTraceCode + '\'' +
                ", traceByReceiverNumber='" + traceByReceiverNumber + '\'' +
                ", traceBySerialNumber='" + traceBySerialNumber + '\'' +
                ", traceByShelfLife='" + traceByShelfLife + '\'' +
                ", traceByUid='" + traceByUid + '\'' +
                ", traceByWorkOrder='" + traceByWorkOrder + '\'' +
                ", configEffDate=" + configEffDate +
                ", ulConfigMtsn=" + ulConfigMtsn +
                ", ulCustomerReportable='" + ulCustomerReportable + '\'' +
                ", ulDateCode='" + ulDateCode + '\'' +
                ", ulDrawingNumber='" + ulDrawingNumber + '\'' +
                ", ulDrawingRev='" + ulDrawingRev + '\'' +
                ", ulHeatCode='" + ulHeatCode + '\'' +
                ", ulLineReplaceableUnit='" + ulLineReplaceableUnit + '\'' +
                ", ulLotCode='" + ulLotCode + '\'' +
                ", ulPartNumber='" + ulPartNumber + '\'' +
                ", ulQuantity=" + ulQuantity +
                ", ulReceiverNumber='" + ulReceiverNumber + '\'' +
                ", ulRev=" + ulRev +
                ", ulSerialNumber='" + ulSerialNumber + '\'' +
                ", ulSystemRevision='" + ulSystemRevision + '\'' +
                ", ulSystemVersion='" + ulSystemVersion + '\'' +
                ", ulTraceCode='" + ulTraceCode + '\'' +
                ", ulWorkOrder='" + ulWorkOrder + '\'' +
                ", llSupplyType='" + llSupplyType + '\'' +
                ", ulInventoryItemNumber='" + ulInventoryItemNumber + '\'' +
                ", llInventoryItemNumber='" + llInventoryItemNumber + '\'' +
                ", llContainer='" + llContainer + '\'' +
                ", llShelfLifeExpiration=" + llShelfLifeExpiration +
                ", llShelfLifeWipExpiration=" + llShelfLifeWipExpiration +
                ", llIssuedQuantity=" + llIssuedQuantity +
                ", llStepOrder=" + llStepOrder +
                '}';
    }
}