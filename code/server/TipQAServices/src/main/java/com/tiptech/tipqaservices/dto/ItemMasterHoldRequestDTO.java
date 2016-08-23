package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;

public class ItemMasterHoldRequestDTO extends UserLoginResponseDTO{
    public String partNumber;
    public ItemMasterHoldCheck holdCheck;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public ItemMasterHoldCheck getHoldCheck() {
        return holdCheck;
    }

    public void setHoldCheck(ItemMasterHoldCheck holdCheck) {
        this.holdCheck = holdCheck;
    }
}
