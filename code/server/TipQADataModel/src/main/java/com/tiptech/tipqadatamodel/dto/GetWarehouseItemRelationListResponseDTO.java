// LINT_TAG 8898643F699185A4F758EE0AD8EBEB004CD89891CC73AA81C3AEF2C1702739C2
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
