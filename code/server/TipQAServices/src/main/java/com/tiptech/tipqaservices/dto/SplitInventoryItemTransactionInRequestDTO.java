// LINT_TAG 8F5EF5862AC4E088AAD8EB4D1EF988B31F6B0D7E841754D01F3376A2916E847A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SplitInventoryItemTransactionInRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private long splitNumber;

    public SplitInventoryItemTransactionInRequestDTO() {
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public long getSplitNumber() {
        return splitNumber;
    }

    public void setSplitNumber(long splitNumber) {
        this.splitNumber = splitNumber;
    }
    
}
