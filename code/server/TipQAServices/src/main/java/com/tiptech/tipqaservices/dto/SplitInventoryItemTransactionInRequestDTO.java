// LINT_TAG 2FF412E19A38617F2BFD994329855A9136657655B86B4A177DC710D6B8DB732D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;

public class SplitInventoryItemTransactionInRequestDTO extends BaseRequestDTO{
    private IMInventoryTransactionRecordDTO inventory;
    private long splitNumber;
    private String partNumber;

    public SplitInventoryItemTransactionInRequestDTO() {
    }

    public IMInventoryTransactionRecordDTO getInventory() {
        return inventory;
    }

    public void setInventory(IMInventoryTransactionRecordDTO inventory) {
        this.inventory = inventory;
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
