// LINT_TAG B13F8BAE03E32722D9B39483D35F73A4C7BE79E0D731F2C0AB44D3A511BF4AF4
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
