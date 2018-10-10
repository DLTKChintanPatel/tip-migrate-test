// LINT_TAG 7CD0588FAFAB396575DE6FC7627A89497731C6B31CF174E764CFCB770F591FB5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWarehouse;
import java.util.List;

public class GetWarehouseListResponseDTO extends BaseDTO {

    private List<GWarehouse> warehouseList;

    public GetWarehouseListResponseDTO() {
    }

    public List<GWarehouse> getWarehouseList() {
        return warehouseList;
    }

    public void setWarehouseList(List<GWarehouse> warehouseList) {
        this.warehouseList = warehouseList;
    }

}
