// LINT_TAG BA3FB4BA46C02E74AA4F3B8685FBB07E50E3BE933C5B2E47F60BB9BFA0E10DFF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetInventoryRecordForTransactionOutRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private String workOrder;
    private String transactionType;
    private String partNumber;

    public GetInventoryRecordForTransactionOutRequestDTO(String inventoryItemNumber, String workOrder, String transactionType, String partNumber
    , String businessUnit) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.workOrder = workOrder;
        this.transactionType = transactionType;
        this.partNumber = partNumber;
        this.setBusinessUnit(businessUnit);
    }

    public GetInventoryRecordForTransactionOutRequestDTO() {
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
