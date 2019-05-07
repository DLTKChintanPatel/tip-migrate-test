// LINT_TAG 3E0A3C6862473D39993481C50BAD1C11BDFF3C057135DB1ED15B3BB69960A13F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class TcmInventoryStatusByStatusTypeResponseDTO extends BaseDTO {
    private List<TCMInventoryStatus> inventoryStatusList;

    public TcmInventoryStatusByStatusTypeResponseDTO() {
    }

    public List<TCMInventoryStatus> getInventoryStatusList() {
        return inventoryStatusList;
    }

    public void setInventoryStatusList(List<TCMInventoryStatus> inventoryStatusList) {
        this.inventoryStatusList = inventoryStatusList;
    }
}
