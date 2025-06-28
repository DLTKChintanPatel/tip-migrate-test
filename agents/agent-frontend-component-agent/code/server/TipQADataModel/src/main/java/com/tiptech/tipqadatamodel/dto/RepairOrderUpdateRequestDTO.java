// LINT_TAG F7BE4DA99B5068C02049A6F66445C8DC9458B53F694690946240C5F9000D6087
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
