// LINT_TAG DB9FA64F196504F1F94481E441EA0CE4AD110D978F4C97F822EF711C03BF2369

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class StgBomLower extends StgBase {
    private long bomLowerId;
    private long bomUpperId;
    private BigDecimal llOrder;
    private String llPartNumber;
    private String llPartRev;
    private BigDecimal llQuantity;
    private String llCustCode;
    private String llRefDesignator;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByReceiverNumber;
    private String llQtyType;
    private String llComponentFindNumber;
    private Long llComponentLnNumber;
    private String llComponentType;
    private String llComponentRelease;
    private Date llComponentReleaseDate;
    private String llComponentBomConfigId;
    private String llMakeBuy;
    private Date llEffectStartDate;
    private Date llEffectEndDate;
    private String traceByUid;
    private String traceByHeatCode;
    private String traceByWorkOrder;
    private String traceByShelfLife;
    private Long lifeCycleDuration;
    private String timeControlledItem;
    private String softwareRequired;
    private String itemType;
    private String softwareType;
    private String phantomNextAssembly;
    private String ecpNumber;
    private Long llCustMtsn;
    private long attachmentGrp;
    private Long stepOrder;
    private String llSupplyType;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date llHostLastModifiedDate;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date hostLastImportDate;

    public String getLlSupplyType() {
        return llSupplyType;
    }

    public void setLlSupplyType(String llSupplyType) {
        this.llSupplyType = llSupplyType;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getBomLowerId() {
        return bomLowerId;
    }

    public void setBomLowerId(long bomLowerId) {
        this.bomLowerId = bomLowerId;
    }

    public long getBomUpperId() {
        return bomUpperId;
    }

    public void setBomUpperId(long bomUpperId) {
        this.bomUpperId = bomUpperId;
    }

    public BigDecimal getLlOrder() {
        return llOrder;
    }

    public void setLlOrder(BigDecimal llOrder) {
        this.llOrder = llOrder;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlPartRev() {
        return llPartRev;
    }

    public void setLlPartRev(String llPartRev) {
        this.llPartRev = llPartRev;
    }

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getLlCustCode() {
        return llCustCode;
    }

    public void setLlCustCode(String llCustCode) {
        this.llCustCode = llCustCode;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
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

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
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

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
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

    public Date getLlHostLastModifiedDate() {
        return llHostLastModifiedDate;
    }

    public void setLlHostLastModifiedDate(Date llHostLastModifiedDate) {
        this.llHostLastModifiedDate = llHostLastModifiedDate;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgBomLower{" +
                "bomLowerId=" + bomLowerId +
                ", bomUpperId=" + bomUpperId +
                ", llOrder=" + llOrder +
                ", llPartNumber='" + llPartNumber + '\'' +
                ", llPartRev='" + llPartRev + '\'' +
                ", llQuantity=" + llQuantity +
                ", llCustCode='" + llCustCode + '\'' +
                ", llRefDesignator='" + llRefDesignator + '\'' +
                ", traceBySerialNumber='" + traceBySerialNumber + '\'' +
                ", traceByLotCode='" + traceByLotCode + '\'' +
                ", traceByDateCode='" + traceByDateCode + '\'' +
                ", traceByReceiverNumber='" + traceByReceiverNumber + '\'' +
                ", llQtyType='" + llQtyType + '\'' +
                ", llComponentFindNumber='" + llComponentFindNumber + '\'' +
                ", llComponentLnNumber=" + llComponentLnNumber +
                ", llComponentType='" + llComponentType + '\'' +
                ", llComponentRelease='" + llComponentRelease + '\'' +
                ", llComponentReleaseDate=" + llComponentReleaseDate +
                ", llComponentBomConfigId='" + llComponentBomConfigId + '\'' +
                ", llMakeBuy='" + llMakeBuy + '\'' +
                ", llEffectStartDate=" + llEffectStartDate +
                ", llEffectEndDate=" + llEffectEndDate +
                ", traceByUid='" + traceByUid + '\'' +
                ", traceByHeatCode='" + traceByHeatCode + '\'' +
                ", traceByWorkOrder='" + traceByWorkOrder + '\'' +
                ", traceByShelfLife='" + traceByShelfLife + '\'' +
                ", lifeCycleDuration=" + lifeCycleDuration +
                ", timeControlledItem='" + timeControlledItem + '\'' +
                ", softwareRequired='" + softwareRequired + '\'' +
                ", itemType='" + itemType + '\'' +
                ", softwareType='" + softwareType + '\'' +
                ", phantomNextAssembly='" + phantomNextAssembly + '\'' +
                ", ecpNumber='" + ecpNumber + '\'' +
                ", llCustMtsn=" + llCustMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", stepOrder=" + stepOrder +
                ", llSupplyType='" + llSupplyType + '\'' +
                ", llHostLastModifiedDate=" + llHostLastModifiedDate +
                '}';
    }
}
