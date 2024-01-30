// LINT_TAG 22C340C701A2C2E1F82D7D8D951B0EE47E416B550D9882EF379BD163F8A184A8
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWarehouse;

public class SaveWarehouseRecordResponseDTO extends BaseDTO{
    private GWarehouse warehouseRecord;

    public SaveWarehouseRecordResponseDTO() {
    }

    public GWarehouse getWarehouseRecord() {
        return warehouseRecord;
    }

    public void setWarehouseRecord(GWarehouse warehouseRecord) {
        this.warehouseRecord = warehouseRecord;
    }
    
}
