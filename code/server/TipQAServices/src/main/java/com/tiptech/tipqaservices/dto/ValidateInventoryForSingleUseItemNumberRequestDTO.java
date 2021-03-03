// LINT_TAG E3DA9CA9859A89EDA8C87A30600EB6451492729ACF7D5C0830A7BF82D36C9A32
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ValidateInventoryForSingleUseItemNumberRequestDTO extends BaseRequestDTO{
    //Material Allocation and TraceableConfig
    private String inventoryItemNumber;
    private String partNumber;

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
