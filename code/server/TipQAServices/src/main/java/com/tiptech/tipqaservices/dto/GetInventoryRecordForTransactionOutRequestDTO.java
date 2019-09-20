// LINT_TAG C7C64766B8EE991FA05017F08A02F2E4B9907D555B4F69F00A5DAB11C5226648
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetInventoryRecordForTransactionOutRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private String workOrder;
    private String transactionType;
    private String partNumber;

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
