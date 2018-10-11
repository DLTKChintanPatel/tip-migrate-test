// LINT_TAG D6EA9759668AFFD38C5023A162658E9A66039BD39F0309AA379E81D11D2C9F24
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetWarehouseItemRelationListResponseDTO extends BaseDTO{
    private List<WarehouseItemRelationDTO> warehouseItemRelationList;

    public GetWarehouseItemRelationListResponseDTO() {
    }

    public List<WarehouseItemRelationDTO> getWarehouseItemRelationList() {
        return warehouseItemRelationList;
    }

    public void setWarehouseItemRelationList(List<WarehouseItemRelationDTO> warehouseItemRelationList) {
        this.warehouseItemRelationList = warehouseItemRelationList;
    }
    
}
