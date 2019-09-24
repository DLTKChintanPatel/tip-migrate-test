// LINT_TAG 1B11C37269E744345B1774F19A82CB19B2A08967DAF2F9F913FA030CD18CFD43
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
