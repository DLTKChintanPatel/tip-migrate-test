// LINT_TAG 80FB41190F0B3667B3E3278BC2EE5FA3A8073AFC93B7AC6EDEA311F0D8068D12
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetInventoryRecordForTransactionOutRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;

    public GetInventoryRecordForTransactionOutRequestDTO() {
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
    
}
