// LINT_TAG DB9FA64F196504F1F94481E441EA0CE4AD110D978F4C97F822EF711C03BF2369

package com.tiptech.tipqadatamodel.domain;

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
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_BOM_LOWER")
public class StgBomLower extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "BOM_LOWER_ID")
    private long bomLowerId;
    @Column(name = "BOM_UPPER_ID", nullable = false)
    private long bomUpperId;
    @Column(name = "LL_ORDER", nullable = false)
    private BigDecimal llOrder;
    @Column(name = "LL_PART_NUMBER", nullable = false, length = 50)
    private String llPartNumber;
    @Column(name = "LL_PART_REV", length = 20)
    private String llPartRev;
    @Column(name = "LL_QUANTITY")
    private BigDecimal llQuantity;
    @Column(name = "LL_CUST_CODE", length = 20)
    private String llCustCode;
    @Column(name = "LL_REF_DESIGNATOR", length = 255)
    private String llRefDesignator;
    @Column(name = "TRACE_BY_SERIAL_NUMBER", nullable = false, length = 1)
    private String traceBySerialNumber;
    @Column(name = "TRACE_BY_LOT_CODE", nullable = false, length = 1)
    private String traceByLotCode;
    @Column(name = "TRACE_BY_DATE_CODE", nullable = false, length = 1)
    private String traceByDateCode;
    @Column(name = "TRACE_BY_RECEIVER_NUMBER", nullable = false, length = 1)
    private String traceByReceiverNumber;
    @Column(name = "LL_QTY_TYPE", length = 1)
    private String llQtyType;
    @Column(name = "LL_COMPONENT_FIND_NUMBER", length = 4)
    private String llComponentFindNumber;
    @Column(name = "LL_COMPONENT_LN_NUMBER")
    private Long llComponentLnNumber;
    @Column(name = "LL_COMPONENT_TYPE", length = 1)
    private String llComponentType;
    @Column(name = "LL_COMPONENT_RELEASE", nullable = false, length = 1)
    private String llComponentRelease;
    @Column(name = "LL_COMPONENT_RELEASE_DATE", length = 8)
    private Date llComponentReleaseDate;
    @Column(name = "LL_COMPONENT_BOM_CONFIG_ID", length = 20)
    private String llComponentBomConfigId;
    @Column(name = "LL_MAKE_BUY", length = 1)
    private String llMakeBuy;
    @Column(name = "LL_EFFECT_START_DATE", length = 8)
    private Date llEffectStartDate;
    @Column(name = "LL_EFFECT_END_DATE", length = 8)
    private Date llEffectEndDate;
    @Column(name = "TRACE_BY_UID", nullable = false, length = 1)
    private String traceByUid;
    @Column(name = "TRACE_BY_HEAT_CODE", nullable = false, length = 1)
    private String traceByHeatCode;
    @Column(name = "TRACE_BY_WORK_ORDER", nullable = false, length = 1)
    private String traceByWorkOrder;
    @Column(name = "TRACE_BY_SHELF_LIFE", nullable = false, length = 1)
    private String traceByShelfLife;
    @Column(name = "LIFE_CYCLE_DURATION")
    private Long lifeCycleDuration;
    @Column(name = "TIME_CONTROLLED_ITEM", nullable = false, length = 1)
    private String timeControlledItem;
    @Column(name = "SOFTWARE_REQUIRED", nullable = false, length = 1)
    private String softwareRequired;
    @Column(name = "ITEM_TYPE", nullable = false, length = 1)
    private String itemType;
    @Column(name = "SOFTWARE_TYPE", nullable = false, length = 1)
    private String softwareType;
    @Column(name = "PHANTOM_NEXT_ASSEMBLY", length = 50)
    private String phantomNextAssembly;
    @Column(name = "ECP_NUMBER", length = 30)
    private String ecpNumber;
    @Column(name = "LL_CUST_MTSN")
    private Long llCustMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "LL_SUPPLY_TYPE", length = 80)
    private String llSupplyType;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "LL_HOST_LAST_MODIFIED_DATE", length = 8)
    private Date llHostLastModifiedDate;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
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