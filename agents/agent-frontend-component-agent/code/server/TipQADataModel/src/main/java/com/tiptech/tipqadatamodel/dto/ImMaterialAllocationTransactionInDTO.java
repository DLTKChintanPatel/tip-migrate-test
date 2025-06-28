// LINT_TAG 42F312D08EC154EB56151C7E50042A92E5E98039CCE40D98E3AB4EC738401D65
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class ImMaterialAllocationTransactionInDTO {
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
    private Date dateCured;
    private String ovenAutoclave;
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;

    public ImMaterialAllocationTransactionInDTO(Object[] element) {
        int i = 0;
        this.imMaterialAllocationPk = ((BigDecimal)element[i]).longValue();
        i++;
        this.workOrder = (String)element[i++];
        this.inventoryItemNumber = (String)element[i++];
        this.allocationStatus = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.businessUnit = (String)element[i++];
        this.elementId = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.isCured = (String)element[i++];
        this.cureLoginId = (String)element[i++];
        this.dateCured = (Date) element[i++];
        this.ovenAutoclave = (String)element[i++];
        this.coolerExpirationDate = (Date) element[i++];
        this.remainingCoolerMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.coolerLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.coolerLifeWarningMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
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

    public void setCoolerLifeMinutes(Long coolerLifeMinutes){
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public Long getCoolerLifeMinutes(){
        return this.coolerLifeMinutes;
    }

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }
}
