// LINT_TAG BC6DD7B6D0AF1800732314B43EA74901F61B2ADBE83B391B4806DB6B1B5D0135
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TCMInventoryStatusResponseDTO extends BaseDTO {
    
    TCMInventoryStatus tcmInventoryStatus;

    public TCMInventoryStatus getTcmInventoryStatus() {
        return tcmInventoryStatus;
    }

    public void setTcmInventoryStatus(TCMInventoryStatus tcmInventoryStatus) {
        this.tcmInventoryStatus = tcmInventoryStatus;
    }
}
