// LINT_TAG 1CDE98323E55DBBEBEBEDE591A8252055DCD14F3D63FAC96DCFC1EE350A3318
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWarehouse;

public class SaveWarehouseRecordRequestDTO {
    private GWarehouse warehouseRecord;
    private boolean isNew;

    public SaveWarehouseRecordRequestDTO() {
    }

    public GWarehouse getWarehouseRecord() {
        return warehouseRecord;
    }

    public void setWarehouseRecord(GWarehouse warehouseRecord) {
        this.warehouseRecord = warehouseRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
