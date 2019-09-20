// LINT_TAG E75E41FD1B60CCA3E824D9B6368D1EBA4BAC232DD0368E980D7CADC6D9E61079
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SplitInventoryItemTransactionInRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;
    private long splitNumber;
    private String partNumber;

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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }


    
    
    
}
