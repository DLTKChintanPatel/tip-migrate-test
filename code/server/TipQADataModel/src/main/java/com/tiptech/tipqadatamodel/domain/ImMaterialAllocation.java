// LINT_TAG C379AD609264E3D690EC0E6DA480256995D1E6160CB75FDD9E41E38561852388
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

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
    //@JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateCured;
    private String ovenAutoclave;
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;
    private String suppressMatAllocToHost;
    private Date lifeLimitExpDate;
    private Long snLowerLevelPk;

    public String getSuppressMatAllocToHost() {
        return suppressMatAllocToHost;
    }

    public void setSuppressMatAllocToHost(String suppressMatAllocToHost) {
        this.suppressMatAllocToHost = suppressMatAllocToHost;
    }

  
    
    public ImMaterialAllocation() {
        
    }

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
}
