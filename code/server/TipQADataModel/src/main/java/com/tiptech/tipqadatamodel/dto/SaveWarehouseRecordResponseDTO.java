// LINT_TAG 20BABA2B2DED2BB63FACD6B5BFAF355609944578D47A5FECC43431731F8C7587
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
