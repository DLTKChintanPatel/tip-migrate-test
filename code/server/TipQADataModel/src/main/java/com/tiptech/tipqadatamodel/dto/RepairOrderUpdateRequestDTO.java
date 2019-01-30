// LINT_TAG 41BD638B4835C0DA6130172E57FB17EF3524DC7E726BDBA8BFA4BB3F4A835BA8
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
