// LINT_TAG 85A8F031BD3E6CFD6144D79288EDEE6041F13E05E3F390E85A851E3145CCF2EB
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
