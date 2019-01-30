// LINT_TAG EBCE1D50F0F646B557463168C7029251F204BD090FC6075CCE923CEE3CF7C1B5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;

/**
 *
 * @author rs
 */
public class RepairOrderUpdateRequestDTO extends BaseRequestDTO {
    private GRepairOrders repairOrderRecord;
    private boolean isNew;

    public GRepairOrders getRepairOrderRecord() {
        return repairOrderRecord;
    }

    public void setRepairOrderRecord(GRepairOrders repairOrderRecord) {
        this.repairOrderRecord = repairOrderRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
