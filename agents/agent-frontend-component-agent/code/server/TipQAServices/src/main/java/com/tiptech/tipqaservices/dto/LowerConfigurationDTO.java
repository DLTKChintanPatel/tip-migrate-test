// LINT_TAG 7B09BBC4EBDA5B941558B36A69D3E46C079D336F17877A60A48FF2D9CBEF0B60
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;
import java.util.Objects;

public class LowerConfigurationDTO {

    private long llUlsn;
    private String llSerialNumber;
    private String llPartNumber;
    private String llCustCode;
    private long llsn;
    private String llPartRevision;
    private BigDecimal ulRev;
    private Long risn;
    private Long llCustMtsn;
    private String llRefDesignator;
    private String businessUnit;
    private long llOrder;
    private long attachmentGrp;
    private String lotCode;
    private String dateCode;
    private String receiverNumber;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByReceiverNumber;
    private String heatCode;
    private String traceCode;
    private String traceByHeatCode;
    private String traceByTraceCode;
    private String uidConfirmed;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private BigDecimal llQuantity;
    private String llQtyType;
    private String llComponentFindNumber;
    private Long llComponentLnNumber;
    private String llComponentType;
    private String llMakeBuy;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llEffectStartDate;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llEffectEndDate;
    private String llComponentRelease;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llComponentReleaseDate;
    private String llComponentBomConfigId;
    private String traceByUid;
    private String rawUid;
    private String concatenatedUid;
    private String traceByWorkOrder;
    private String workOrder;
    private String llDesignRevision;
    private String allowRevDifference;
    private String traceByShelfLife;
    private Long lifeCycleDuration;
    private String timeControlledItem;
    private String softwareRequired;
    private String itemType;
    private String softwareType;
    private String softwareCscName;
    private String softwareVersion;
    private String removedLlSerialNumber;
    private String buildComment;
    private String lineReplaceableUnit;
    private long componentId;
    private long componentRev;
    private String qaConfirmed;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateQaConfirmed;
    private String whoQaConfirmed;
    private String drawingRev;
    private String drawingNumber;
    private String supplier;
    private Long faiNumber;
    private String customerReportable;
    private String llPartPlanner;
    private String phantomNextAssembly;
    private String ecpNumber;
    private String partDesc;
    private String llcustText;
    private boolean isTextRevised;
    private boolean isDeleted;
    private boolean isModified;
    private boolean isInserted;
    private BigDecimal totalQuantity;
    private boolean validateLotCode;
    private boolean validateDateCode;
    private boolean validateTraceCode;
    private boolean validateHeatCode;
    private boolean validateSerialNumber;
    private boolean validatePartNumber;
    private boolean validateReceiverNumber;
    private boolean validateInventoryItemNumber;
    private boolean validateShelfLifeExpire;
    private boolean validateShelfLifeWipExpire;
    private boolean validateWorkOrder;
    private int id;
    private Long stepOrder;
    private BigDecimal issuedQuantity;
    private String llSupplyType;
    
    //From snLowerLevelExt
    private String container;
    private String inventoryItemNumber;
    private String traceByInventoryItemNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date shelfLifeExpiration;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpiration;
    private Long stepOrderSub;
    private Long cureStepOrder;
    private Long cureSubStepOrder;

    // Custom Element Data
    private Map<Long, TraceableCustomData> customElementDataMap;

    public void setContainer(String container) {
        this.container = container;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public String getContainer() {
        return container;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public String getLlCustCode() {
        return llCustCode;
    }

    public void setLlCustCode(String llCustCode) {
        this.llCustCode = llCustCode;
    }

    public String getLlPartRevision() {
        return llPartRevision;
    }

    public void setLlPartRevision(String llPartRevision) {
        this.llPartRevision = llPartRevision;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getLlOrder() {
        return llOrder;
    }

    public void setLlOrder(long llOrder) {
        this.llOrder = llOrder;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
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

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getLlQtyType() {
        return llQtyType;
    }

    public void setLlQtyType(String llQtyType) {
        this.llQtyType = llQtyType;
    }

    public String getLlComponentFindNumber() {
        return llComponentFindNumber;
    }

    public void setLlComponentFindNumber(String llComponentFindNumber) {
        this.llComponentFindNumber = llComponentFindNumber;
    }

    public Long getLlComponentLnNumber() {
        return llComponentLnNumber;
    }

    public void setLlComponentLnNumber(Long llComponentLnNumber) {
        this.llComponentLnNumber = llComponentLnNumber;
    }

    public String getLlComponentType() {
        return llComponentType;
    }

    public void setLlComponentType(String llComponentType) {
        this.llComponentType = llComponentType;
    }

    public String getLlMakeBuy() {
        return llMakeBuy;
    }

    public void setLlMakeBuy(String llMakeBuy) {
        this.llMakeBuy = llMakeBuy;
    }

    public Date getLlEffectStartDate() {
        return llEffectStartDate;
    }

    public void setLlEffectStartDate(Date llEffectStartDate) {
        this.llEffectStartDate = llEffectStartDate;
    }

    public Date getLlEffectEndDate() {
        return llEffectEndDate;
    }

    public void setLlEffectEndDate(Date llEffectEndDate) {
        this.llEffectEndDate = llEffectEndDate;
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

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getAllowRevDifference() {
        return allowRevDifference;
    }

    public void setAllowRevDifference(String allowRevDifference) {
        this.allowRevDifference = allowRevDifference;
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

    public String getSoftwareCscName() {
        return softwareCscName;
    }

    public void setSoftwareCscName(String softwareCscName) {
        this.softwareCscName = softwareCscName;
    }

    public String getSoftwareVersion() {
        return softwareVersion;
    }

    public void setSoftwareVersion(String softwareVersion) {
        this.softwareVersion = softwareVersion;
    }

    public String getRemovedLlSerialNumber() {
        return removedLlSerialNumber;
    }

    public void setRemovedLlSerialNumber(String removedLlSerialNumber) {
        this.removedLlSerialNumber = removedLlSerialNumber;
    }

    public String getBuildComment() {
        return buildComment;
    }

    public void setBuildComment(String buildComment) {
        this.buildComment = buildComment;
    }

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
    }

    public long getComponentId() {
        return componentId;
    }

    public void setComponentId(long componentId) {
        this.componentId = componentId;
    }

    public long getComponentRev() {
        return componentRev;
    }

    public void setComponentRev(long componentRev) {
        this.componentRev = componentRev;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public Long getFaiNumber() {
        return faiNumber;
    }

    public void setFaiNumber(Long faiNumber) {
        this.faiNumber = faiNumber;
    }

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
    }

    public String getLlPartPlanner() {
        return llPartPlanner;
    }

    public void setLlPartPlanner(String llPartPlanner) {
        this.llPartPlanner = llPartPlanner;
    }

    public String getPhantomNextAssembly() {
        return phantomNextAssembly;
    }

    public void setPhantomNextAssembly(String phantomNextAssembly) {
        this.phantomNextAssembly = phantomNextAssembly;
    }

    public String getEcpNumber() {
        return ecpNumber;
    }

    public void setEcpNumber(String ecpNumber) {
        this.ecpNumber = ecpNumber;
    }

    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }
    

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getLlDesignRevision() {
        return llDesignRevision;
    }

    public void setLlDesignRevision(String llDesignRevision) {
        this.llDesignRevision = llDesignRevision;
    }

    public Long getLlCustMtsn() {
        return llCustMtsn;
    }

    public void setLlCustMtsn(Long llCustMtsn) {
        this.llCustMtsn = llCustMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public long getLlUlsn() {
        return llUlsn;
    }

    public void setLlUlsn(long llUlsn) {
        this.llUlsn = llUlsn;
    }

    public long getLlsn() {
        return llsn;
    }

    public void setLlsn(long llsn) {
        this.llsn = llsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getLlcustText() {
        return llcustText;
    }

    public void setLlcustText(String llcustText) {
        this.llcustText = llcustText;
    }

    public boolean isIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(boolean isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public boolean isIsModified() {
        return isModified;
    }

    public void setIsModified(boolean isModified) {
        this.isModified = isModified;
    }

    public boolean isIsInserted() {
        return isInserted;
    }

    public void setIsInserted(boolean isInserted) {
        this.isInserted = isInserted;
    }

    public BigDecimal getTotalQuantity() {
        return totalQuantity;
    }

    public void setTotalQuantity(BigDecimal totalQuantity) {
        this.totalQuantity = totalQuantity;
    }

    public boolean isValidateDateCode() {
        return validateDateCode;
    }

    public void setValidateDateCode(boolean validateDateCode) {
        this.validateDateCode = validateDateCode;
    }

    public boolean isValidateTraceCode() {
        return validateTraceCode;
    }

    public void setValidateTraceCode(boolean validateTraceCode) {
        this.validateTraceCode = validateTraceCode;
    }

    public boolean isValidateHeatCode() {
        return validateHeatCode;
    }

    public void setValidateHeatCode(boolean validateHeatCode) {
        this.validateHeatCode = validateHeatCode;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public boolean isValidateSerialNumber() {
        return validateSerialNumber;
    }

    public void setValidateSerialNumber(boolean validateSerialNumber) {
        this.validateSerialNumber = validateSerialNumber;
    }

    public boolean isValidateReceiverNumber() {
        return validateReceiverNumber;
    }

    public void setValidateReceiverNumber(boolean validateReceiverNumber) {
        this.validateReceiverNumber = validateReceiverNumber;
    }

    public boolean isValidatePartNumber() {
        return validatePartNumber;
    }

    public void setValidatePartNumber(boolean validatePartNumber) {
        this.validatePartNumber = validatePartNumber;
    }

    public boolean isValidateInventoryItemNumber() {
        return validateInventoryItemNumber;
    }

    public void setValidateInventoryItemNumber(boolean validateInventoryItemNumber) {
        this.validateInventoryItemNumber = validateInventoryItemNumber;
    }

    public boolean isValidateShelfLifeExpire() {
        return validateShelfLifeExpire;
    }

    public void setValidateShelfLifeExpire(boolean validateShelfLifeExpire) {
        this.validateShelfLifeExpire = validateShelfLifeExpire;
    }

    public boolean isValidateShelfLifeWipExpire() {
        return validateShelfLifeWipExpire;
    }

    public void setValidateShelfLifeWipExpire(boolean validateShelfLifeWipExpire) {
        this.validateShelfLifeWipExpire = validateShelfLifeWipExpire;
    }

    public boolean isValidateWorkOrder() {
        return validateWorkOrder;
    }

    public void setValidateWorkOrder(boolean validateWorkOrder) {
        this.validateWorkOrder = validateWorkOrder;
    }

    public String getQaConfirmed() {
        return qaConfirmed;
    }

    public void setQaConfirmed(String qaConfirmed) {
        this.qaConfirmed = qaConfirmed;
    }

    public String getWhoQaConfirmed() {
        return whoQaConfirmed;
    }

    public void setWhoQaConfirmed(String whoQaConfirmed) {
        this.whoQaConfirmed = whoQaConfirmed;
    }

    public Date getDateQaConfirmed() {
        return dateQaConfirmed;
    }

    public void setDateQaConfirmed(Date dateQaConfirmed) {
        this.dateQaConfirmed = dateQaConfirmed;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Date getShelfLifeExpiration() {
        return shelfLifeExpiration;
    }

    public void setShelfLifeExpiration(Date shelfLifeExpiration) {
        this.shelfLifeExpiration = shelfLifeExpiration;
    }

    public Date getShelfLifeWipExpiration() {
        return shelfLifeWipExpiration;
    }

    public void setShelfLifeWipExpiration(Date shelfLifeWipExpiration) {
        this.shelfLifeWipExpiration = shelfLifeWipExpiration;
    }

    public BigDecimal getIssuedQuantity() {
        return issuedQuantity;
    }

    public void setIssuedQuantity(BigDecimal issuedQuantity) {
        this.issuedQuantity = issuedQuantity;
    }

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public Long getCureSubStepOrder() {
        return cureSubStepOrder;
    }

    public void setCureSubStepOrder(Long cureSubStepOrder) {
        this.cureSubStepOrder = cureSubStepOrder;
    }

    public String getLlSupplyType() {
        return llSupplyType;
    }

    public void setLlSupplyType(String llSupplyType) {
        this.llSupplyType = llSupplyType;
    }

    @Override
    public String toString() {
        return "LowerConfigurationDTO{" + "llSerialNumber=" + llSerialNumber +
                ", lotCode=" + lotCode +
                ", heatCode=" + heatCode +
                ", llQuantity=" + llQuantity +
                ", llPartNumber=" + llPartNumber +
                ", partDesc=" + partDesc +
                ", llRefDesignator=" + llRefDesignator +
                ", llDesignRevision=" + llDesignRevision +
                ", llCustMtsn=" + llCustMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", llOrder=" + llOrder +
                ", traceBySerialNumber=" + traceBySerialNumber +
                ", traceByLotCode=" + traceByLotCode +
                ", traceByHeatCode=" + traceByHeatCode +
                ", llUlsn=" + llUlsn +
                ", llsn=" + llsn +
                ", ulRev=" + ulRev +
                ", llcustText=" + llcustText +
                ", isTextRevised=" + isTextRevised +
                ", llComponentBomConfigId=" + llComponentBomConfigId +
                ", isDeleted=" + isDeleted +
                ", isModified=" + isModified +
                ", isInserted=" + isInserted +
                ", totalQuantity=" + totalQuantity +
                ", qaConfirmed=" + qaConfirmed +
                ", whoQaConfirmed=" + whoQaConfirmed + 
                ", dateQaConfirmed=" + dateQaConfirmed + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = hash ^ Objects.hashCode(this.llSerialNumber);
        hash = hash ^ Objects.hashCode(this.lotCode);
        hash = hash ^ Objects.hashCode(this.heatCode);
        hash = hash ^ Objects.hashCode(this.llQuantity);
        hash = hash ^ Objects.hashCode(this.llPartNumber);
        hash = hash ^ Objects.hashCode(this.partDesc);
        hash = hash ^ Objects.hashCode(this.llRefDesignator);
        hash = hash ^ Objects.hashCode(this.llDesignRevision);
        hash = hash ^ Objects.hashCode(this.llCustMtsn);
        hash = hash ^ (int) (this.attachmentGrp ^ (this.attachmentGrp >>> 32));
        hash = hash ^ (int) (this.llOrder ^ (this.llOrder >>> 32));
        hash = hash ^ Objects.hashCode(this.traceBySerialNumber);
        hash = hash ^ Objects.hashCode(this.traceByLotCode);
        hash = hash ^ Objects.hashCode(this.traceByHeatCode);
        hash = hash ^ (int) (this.llUlsn ^ (this.llUlsn >>> 32));
        hash = hash ^ (int) (this.llsn ^ (this.llsn >>> 32));
        hash = hash ^ Objects.hashCode(this.ulRev);
        hash = hash ^ Objects.hashCode(this.llcustText);
        hash = hash ^ (this.isTextRevised ? 1 : 0);
        hash = hash ^ Objects.hashCode(this.llComponentBomConfigId);
        hash = hash ^ (this.isDeleted ? 2 : 0);
        hash = hash ^ (this.isModified ? 4 : 0);
        hash = hash ^ (this.isInserted ? 8: 0);
        hash = hash ^ Objects.hashCode(this.totalQuantity);
        hash = hash ^ (this.validateLotCode ? 16 : 0);
        hash = hash ^ Objects.hashCode(this.qaConfirmed);
        hash = hash ^ Objects.hashCode(this.whoQaConfirmed);
        hash = hash ^ Objects.hashCode(this.dateQaConfirmed);
        hash = hash ^ Objects.hashCode(this.llCustCode);
        hash = hash ^ Objects.hashCode(this.llPartRevision);
        hash = hash ^ Objects.hashCode(this.risn);
        hash = hash ^ Objects.hashCode(this.businessUnit);
        hash = hash ^ Objects.hashCode(this.llOrder);
        hash = hash ^ Objects.hashCode(this.dateCode);
        hash = hash ^ Objects.hashCode(this.receiverNumber);
        hash = hash ^ Objects.hashCode(this.traceByDateCode);
        hash = hash ^ Objects.hashCode(this.traceByReceiverNumber);
        hash = hash ^ Objects.hashCode(this.traceCode);
        hash = hash ^ Objects.hashCode(this.traceByTraceCode);
        hash = hash ^ Objects.hashCode(this.uidConfirmed);
        hash = hash ^ Objects.hashCode(this.dateConfirmed);
        hash = hash ^ Objects.hashCode(this.whoConfirmed);
        hash = hash ^ Objects.hashCode(this.storedUid);
        hash = hash ^ Objects.hashCode(this.llQtyType);
        hash = hash ^ Objects.hashCode(this.llComponentFindNumber);
        hash = hash ^ Objects.hashCode(this.llComponentLnNumber);
        hash = hash ^ Objects.hashCode(this.llComponentType);
        hash = hash ^ Objects.hashCode(this.llMakeBuy);
        hash = hash ^ Objects.hashCode(this.llEffectStartDate);
        hash = hash ^ Objects.hashCode(this.llEffectEndDate);
        hash = hash ^ Objects.hashCode(this.llComponentRelease);
        hash = hash ^ Objects.hashCode(this.llComponentReleaseDate);
        hash = hash ^ Objects.hashCode(this.traceByUid);
        hash = hash ^ Objects.hashCode(this.rawUid);
        hash = hash ^ Objects.hashCode(this.concatenatedUid);
        hash = hash ^ Objects.hashCode(this.traceByWorkOrder);
        hash = hash ^ Objects.hashCode(this.workOrder);
        hash = hash ^ Objects.hashCode(this.allowRevDifference);
        hash = hash ^ Objects.hashCode(this.traceByShelfLife);
        hash = hash ^ Objects.hashCode(this.lifeCycleDuration);
        hash = hash ^ Objects.hashCode(this.timeControlledItem);
        hash = hash ^ Objects.hashCode(this.softwareRequired);
        hash = hash ^ Objects.hashCode(this.itemType);
        hash = hash ^ Objects.hashCode(this.softwareType);
        hash = hash ^ Objects.hashCode(this.softwareCscName);
        hash = hash ^ Objects.hashCode(this.softwareVersion);
        hash = hash ^ Objects.hashCode(this.removedLlSerialNumber);
        hash = hash ^ Objects.hashCode(this.buildComment);
        hash = hash ^ Objects.hashCode(this.lineReplaceableUnit);
        hash = hash ^ Objects.hashCode(this.componentId);
        hash = hash ^ Objects.hashCode(this.componentRev);
        hash = hash ^ Objects.hashCode(this.drawingRev);
        hash = hash ^ Objects.hashCode(this.drawingNumber);
        hash = hash ^ Objects.hashCode(this.supplier);
        hash = hash ^ Objects.hashCode(this.faiNumber);
        hash = hash ^ Objects.hashCode(this.customerReportable);
        hash = hash ^ Objects.hashCode(this.llPartPlanner);
        hash = hash ^ Objects.hashCode(this.phantomNextAssembly);
        hash = hash ^ Objects.hashCode(this.ecpNumber);
        hash = hash ^ Objects.hashCode(this.stepOrder);
        hash = hash ^ Objects.hashCode(this.stepOrderSub);
        hash = hash ^ Objects.hashCode(this.llSupplyType);
    
        hash = 53 * hash + (this.validateDateCode ? 1 : 0);
        hash = 53 * hash + (this.validateTraceCode ? 1 : 0);
        hash = 53 * hash + (this.validateHeatCode ? 1 : 0);
        hash = 53 * hash + (this.validateSerialNumber ? 1 : 0);
        hash = 53 * hash + (this.validateReceiverNumber ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.workOrder);
//        hash = 53 * hash + (int) (this.llsn ^ (this.llsn >>> 32));
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null) {
            return false;
        }
        if (getClass() != obj.getClass()) {
            return false;
        }
        final LowerConfigurationDTO other = (LowerConfigurationDTO) obj;
        if (!Objects.equals(this.llSerialNumber, other.llSerialNumber)) {
            return false;
        }
        if (!Objects.equals(this.llPartNumber, other.llPartNumber)) {
            return false;
        }
        return true;
    }

    public Map<Long, TraceableCustomData> getCustomElementDataMap() {
        return customElementDataMap;
    }

    public void setCustomElementDataMap(Map<Long, TraceableCustomData> customElementDataMap) {
        this.customElementDataMap = customElementDataMap;
    }
}
