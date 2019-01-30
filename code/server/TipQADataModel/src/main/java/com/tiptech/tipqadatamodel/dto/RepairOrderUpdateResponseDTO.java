// LINT_TAG A2E0C023B4493A8FA9D64583E5366642DEA78A3C2D939D6FC632CCBD60490F5B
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
public class RepairOrderUpdateResponseDTO extends BaseDTO{
    private GRepairOrders repairOrderRecord;

    public GRepairOrders getRepairOrderRecord() {
        return repairOrderRecord;
    }

    public void setRepairOrderRecord(GRepairOrders repairOrderRecord) {
        this.repairOrderRecord = repairOrderRecord;
    }

}
