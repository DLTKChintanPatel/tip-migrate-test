// LINT_TAG 444A12C54F0DD0B90A8F876E90133D4D4349AAB9FE500EBC3CD6E135DD67DCDB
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
