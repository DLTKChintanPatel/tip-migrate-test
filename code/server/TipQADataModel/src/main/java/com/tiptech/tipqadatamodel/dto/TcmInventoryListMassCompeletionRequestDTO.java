// LINT_TAG 18664F9BAEA713DE09FF5C36BEFE58C1F7DF305CC2E9659BDCED58BC70DFD33A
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
