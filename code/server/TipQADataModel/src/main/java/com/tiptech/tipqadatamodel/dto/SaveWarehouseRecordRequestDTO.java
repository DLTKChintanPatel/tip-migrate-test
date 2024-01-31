// LINT_TAG 64BB7A892F98ED0FDBCB9DCD0614883AB154BCBE12890151EE36EF6E7B651DEF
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
