// LINT_TAG C40FC98CE197633B361358547F2189CE06320EA9D090F62ECE936E3778D2C4D2
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgSnConfig extends StgMasterBase {
    private long stgSnConfigId;
    private String ecpNumber;
    private String buildComment;
    private String llComponentBomConfigId;
    private String llComponentFindNumber;
    private long componentId;
    private Long llComponentLnNumber;
    private String llComponentRelease;
    private Date llComponentReleaseDate;
    private long componentRev;
    private String llComponentType;
    private String llCustCode;
    private Long llCustMtsn;
    private String llCustomerReportable;
    private String dateCode;
    private String llDrawingNumber;
    private String llDrawingRev;
    private Date llEffectEndDate;
    private Date llEffectStartDate;
    private String heatCode;
    private String itemType;
    private Long lifeCycleDuration;
    private String llLineReplaceableUnit;
    private String lotCode;
    private String llMakeBuy;
    private long llOrder;
    private String phantomNextAssembly;
    private String llPartNumber;
    private String llQtyType;
    private BigDecimal llQuantity;
    private String receiverNumber;
    private String llRefDesignator;
    private String llRev;
    private String llSerialNumber;
    private String softwareCscName;
    private String softwareRequired;
    private String softwareType;
    private String softwareVersion;
    private String timeControlledItem;
    private String traceCode;
    private String llWorkOrder;
    private String ulOperation;
    private String programCode;
    private String traceByHeatCode;
    private String traceByDateCode;
    private String traceByLotCode;
    private String traceByTraceCode;
    private String traceByReceiverNumber;
    private String traceBySerialNumber;
    private String traceByShelfLife;
    private String traceByUid;
    private String traceByWorkOrder;
    private Date configEffDate;
    private Long ulConfigMtsn;
    private String ulCustomerReportable;
    private String ulDateCode;
    private String ulDrawingNumber;
    private String ulDrawingRev;
    private String ulHeatCode;
    private String ulLineReplaceableUnit;
    private String ulLotCode;
    private String ulPartNumber;
    private BigDecimal ulQuantity;
    private String ulReceiverNumber;
    private BigDecimal ulRev;
    private String ulSerialNumber;
    private String ulSystemRevision;
    private String ulSystemVersion;
    private String ulTraceCode;
    private String ulWorkOrder;
    private String llSupplyType;
    private String ulInventoryItemNumber;
    private String llInventoryItemNumber;
    private String llContainer;
    private Date llShelfLifeExpiration;
    private Date llShelfLifeWipExpiration;
    private BigDecimal llIssuedQuantity;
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