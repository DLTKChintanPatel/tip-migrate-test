// LINT_TAG 502E567D8841E8C48657C7DAC24E9B30560C76022BC967AFAD112410F691E7F8
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class IMInventoryTransactionRecordDTO {

    private String workOrder;
    private String childWorkOrder;
    private String allocationStatus;
    private String inventoryItemNumber;
    private String inventoryStatus;
    private String partNumber;
    private String partDesc;
    private String lotCode;
    private long container;
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
    private String preReleaseNumber;
    private String businessUnit;
    private Long shelfLifeWarningDays;

    public IMInventoryTransactionRecordDTO() {
    }

    public IMInventoryTransactionRecordDTO(Object[] element, boolean forWorkOrder) {
        int i = 0;
        this.inventoryItemNumber = (String) element[i++];
        this.inventoryStatus = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.container = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.shelfLifeExpirationDate = (Date) element[i++];
        this.remainingRoomMinutes = (Long) element[i++];
        this.preReleaseNumber = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.shelfLifeWarningDays = (Long) element[i++];
        if(forWorkOrder){
            
        }
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getChildWorkOrder() {
        return childWorkOrder;
    }

    public void setChildWorkOrder(String childWorkOrder) {
        this.childWorkOrder = childWorkOrder;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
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

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public long getContainer() {
        return container;
    }

    public void setContainer(long container) {
        this.container = container;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

}
