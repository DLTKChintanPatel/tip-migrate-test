// LINT_TAG 7FF2FF6E48E5B55298E2C4C626869BB1D7CDD3640539D4978B6E219C02869746
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class TcmInventoryListMassCompeletionRequestDTO extends BaseRequestDTO {
    private List<TcmInventoryWorkOrderDataDTO> inventoryWorkOrderDataDTOList;

    public List<TcmInventoryWorkOrderDataDTO> getInventoryWorkOrderDataDTOList() {
        return inventoryWorkOrderDataDTOList;
    }

    public void setInventoryWorkOrderDataDTOList(List<TcmInventoryWorkOrderDataDTO> inventoryWorkOrderDataDTOList) {
        this.inventoryWorkOrderDataDTOList = inventoryWorkOrderDataDTOList;
    }
}
