// LINT_TAG 269125270CF0EEF0F6EC8E76D8B9E99D5F9FDFC05D58EA55D009A81DBFC569F7
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class ImMaterialAllocation {
    private long imMaterialAllocationPk;
    private String workOrder;
    private String inventoryItemNumber;
    private String allocationStatus;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    private Long elementId;
    private String isCured;
    private String cureLoginId;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateCured;
    private String ovenAutoclave;
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;
    private String suppressMatAllocToHost;
    private Date lifeLimitExpDate;
    private Long snLowerLevelPk;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date matHandlingExpLifeDate;
    private Long remHandlingLifeMinCure;
    private Long transactionSn;
    private String partNumber;
    private Long remRoomMinAtCure;

    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;

    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long commentMtsn;
    private Long attachmentGrp;
    private BigDecimal issuedQuantity;
    private String location;
    private String reasonCode;
    private String invAbbr;
    private String warehouse;
    private String customerCode;
    private String transactionType;
    private Long remainingHandlingLifeMinutes;
    private Long handlingLifeMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date handlingLifeExpirationDate;

    private Long remStagingLifeMinCure;

    public String getSuppressMatAllocToHost() {
        return suppressMatAllocToHost;
    }

    public void setSuppressMatAllocToHost(String suppressMatAllocToHost) {
        this.suppressMatAllocToHost = suppressMatAllocToHost;
    }

    public ImMaterialAllocation() {}

    public void setImMaterialAllocationPk(long imMaterialAllocationPk) {
        this.imMaterialAllocationPk = imMaterialAllocationPk;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getImMaterialAllocationPk() {
        return imMaterialAllocationPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
    }

    public String getIsCured() {
        return isCured;
    }

    public void setIsCured(String isCured) {
        this.isCured = isCured;
    }

    public String getCureLoginId() {
        return cureLoginId;
    }

    public void setCureLoginId(String cureLoginId) {
        this.cureLoginId = cureLoginId;
    }

    public Date getDateCured() {
        return dateCured;
    }

    public void setDateCured(Date dateCured) {
        this.dateCured = dateCured;
    }

    public String getOvenAutoclave() {
        return ovenAutoclave;
    }

    public void setOvenAutoclave(String ovenAutoclave) {
        this.ovenAutoclave = ovenAutoclave;
    }

    public Date getCoolerExpirationDate() {
        return coolerExpirationDate;
    }

    public void setCoolerExpirationDate(Date coolerExpirationDate) {
        this.coolerExpirationDate = coolerExpirationDate;
    }

    public Long getRemainingCoolerMinutes() {
        return remainingCoolerMinutes;
    }

    public void setRemainingCoolerMinutes(Long remainingCoolerMinutes) {
        this.remainingCoolerMinutes = remainingCoolerMinutes;
    }

    public Date getLifeLimitExpDate() {
        return lifeLimitExpDate;
    }

    public void setLifeLimitExpDate(Date lifeLimitExpDate) {
        this.lifeLimitExpDate = lifeLimitExpDate;
    }

    public Long getSnLowerLevelPk() {
        return snLowerLevelPk;
    }

    public void setSnLowerLevelPk(Long snLowerLevelPk) {
        this.snLowerLevelPk = snLowerLevelPk;
    }

    public Date getMatHandlingExpLifeDate() {
        return matHandlingExpLifeDate;
    }

    public void setMatHandlingExpLifeDate(Date matHandlingExpLifeDate) {
        this.matHandlingExpLifeDate = matHandlingExpLifeDate;
    }

    public Long getRemHandlingLifeMinCure() {
        return remHandlingLifeMinCure;
    }

    public void setRemHandlingLifeMinCure(Long remHandlingLifeMinCure) {
        this.remHandlingLifeMinCure = remHandlingLifeMinCure;
    }

    public Long getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(Long transactionSn) {
        this.transactionSn = transactionSn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Long getRemRoomMinAtCure() {
        return remRoomMinAtCure;
    }

    public void setRemRoomMinAtCure(Long remRoomMinAtCure) {
        this.remRoomMinAtCure = remRoomMinAtCure;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(Long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public BigDecimal getIssuedQuantity() {return issuedQuantity;}

    public void setIssuedQuantity(BigDecimal issuedQuantity) {this.issuedQuantity = issuedQuantity;}

    public String getLocation() {return location;}

    public void setLocation(String location) {this.location = location;}

    public String getReasonCode() {
        return reasonCode;
    }

    public void setReasonCode(String reasonCode) {
        this.reasonCode = reasonCode;
    }

    public String getInvAbbr() {
        return invAbbr;
    }

    public void setInvAbbr(String invAbbr) {
        this.invAbbr = invAbbr;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getCustomerCode() {
        return customerCode;
    }

    public void setCustomerCode(String customerCode) {
        this.customerCode = customerCode;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public Long getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(Long remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Date getHandlingLifeExpirationDate() {
        return handlingLifeExpirationDate;
    }

    public void setHandlingLifeExpirationDate(Date handlingLifeExpirationDate) {
        this.handlingLifeExpirationDate = handlingLifeExpirationDate;
    }

    public Long getRemStagingLifeMinCure() {
        return remStagingLifeMinCure;
    }

    public void setRemStagingLifeMinCure(Long remStagingLifeMinCure) {
        this.remStagingLifeMinCure = remStagingLifeMinCure;
    }

    @Override
    public String toString() {
        return "ImMaterialAllocation{" +
                "imMaterialAllocationPk=" + imMaterialAllocationPk +
                ", workOrder='" + workOrder + '\'' +
                ", inventoryItemNumber='" + inventoryItemNumber + '\'' +
                ", allocationStatus='" + allocationStatus + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", businessUnit='" + businessUnit + '\'' +
                ", elementId=" + elementId +
                ", isCured='" + isCured + '\'' +
                ", cureLoginId='" + cureLoginId + '\'' +
                ", dateCured=" + dateCured +
                ", ovenAutoclave='" + ovenAutoclave + '\'' +
                ", coolerExpirationDate=" + coolerExpirationDate +
                ", remainingCoolerMinutes=" + remainingCoolerMinutes +
                ", suppressMatAllocToHost='" + suppressMatAllocToHost + '\'' +
                ", lifeLimitExpDate=" + lifeLimitExpDate +
                ", snLowerLevelPk=" + snLowerLevelPk +
                ", matHandlingExpLifeDate=" + matHandlingExpLifeDate +
                ", remHandlingLifeMinCure=" + remHandlingLifeMinCure +
                ", transactionSn=" + transactionSn +
                ", remRoomMinAtCure=" + remRoomMinAtCure +
                ", remRoomMinAtCure=" + issuedQuantity +
                ", remRoomMinAtCure=" + location +
                '}';
    }
}
