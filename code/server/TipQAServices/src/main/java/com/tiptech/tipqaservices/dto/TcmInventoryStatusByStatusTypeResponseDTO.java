// LINT_TAG 2F685FD14BEAA487723492FB1BF115F8A67C667B535E02F88B39CD506E11E5C4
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
