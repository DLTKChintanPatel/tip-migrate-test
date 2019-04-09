// LINT_TAG A2A7D678FA7CB9745AC0628D0CF539375CCD1C00279D59711B7A35517D470114
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetInventoryRecordForTransactionOutRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private String workOrder;
    private String transactionType;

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
    
}
