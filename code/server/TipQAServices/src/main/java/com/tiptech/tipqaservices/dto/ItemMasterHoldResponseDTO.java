package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ItemMasterHoldResponseDTO extends BaseDTO {
    GItemMasterHold gItemMasterHold;
    boolean isOnHold;

    public GItemMasterHold getgItemMasterHold() {
        return gItemMasterHold;
    }

    public void setgItemMasterHold(GItemMasterHold gItemMasterHold) {
        this.gItemMasterHold = gItemMasterHold;
    }

    public boolean isIsOnHold() {
        return isOnHold;
    }

    public void setIsOnHold(boolean isOnHold) {
        this.isOnHold = isOnHold;
    }
}
