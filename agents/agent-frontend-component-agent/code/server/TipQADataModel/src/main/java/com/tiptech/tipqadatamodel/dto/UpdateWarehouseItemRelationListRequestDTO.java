// LINT_TAG ED9FB4D20E9D3F7BDB73841DF5A1CDA84A0EE0AEC17F62ED99EC1E18B9E1D6D2
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class UpdateWarehouseItemRelationListRequestDTO {
    private List<WarehouseItemRelationDTO> warehouseItemRelationList;

    public List<WarehouseItemRelationDTO> getWarehouseItemRelationList() {
        return warehouseItemRelationList;
    }

    public void setWarehouseItemRelationList(List<WarehouseItemRelationDTO> warehouseItemRelationList) {
        this.warehouseItemRelationList = warehouseItemRelationList;
    }
}
