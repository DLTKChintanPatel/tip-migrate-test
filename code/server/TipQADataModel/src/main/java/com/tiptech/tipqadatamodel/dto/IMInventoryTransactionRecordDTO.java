// LINT_TAG E8947C57F8B84A3771921E69469FEFA039A62FDB1DCCAFC26DC3E3EFDB8D234F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;

public class IMInventoryTransactionRecordDTO {

    private String workOrder;
    private String parentWorkOrder;
    private String allocationStatus;
    private String inventoryItemNumber;
    private String inventoryStatus;
    private String partNumber;
    private String partDesc;
    private String lotCode;
    private String container;
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
    private String preReleaseNumber;
    private String businessUnit;
    private Long shelfLifeWarningDays;
    private Date shelfLifeWipExpirationDate;
    private Long coolerLifeWarningMinutes;

    public IMInventoryTransactionRecordDTO() {
    }

    public IMInventoryTransactionRecordDTO(Object[] element, boolean forWorkOrder) {
        int i = 0;
        this.inventoryItemNumber = (String) element[i++];
        this.inventoryStatus = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.container = (String) element[i++];
        this.shelfLifeExpirationDate = (Date) element[i++];
        this.remainingRoomMinutes = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.preReleaseNumber = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.shelfLifeWarningDays = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.shelfLifeWipExpirationDate = (Date) element[i++];
        this.coolerLifeWarningMinutes = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        if(forWorkOrder){
          this.workOrder = (String) element[i++];
          this.allocationStatus = (String) element[i++];
          this.parentWorkOrder = (String) element[i++];
          if(StringHelper.isNullorEmpty(this.parentWorkOrder)) {
              this.parentWorkOrder = this.workOrder;
              this.workOrder = null;
          }
        }
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getParentWorkOrder() {
        return parentWorkOrder;
    }

    public void setParentWorkOrder(String parentWorkOrder) {
        this.parentWorkOrder = parentWorkOrder;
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

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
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

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }
    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }

}
