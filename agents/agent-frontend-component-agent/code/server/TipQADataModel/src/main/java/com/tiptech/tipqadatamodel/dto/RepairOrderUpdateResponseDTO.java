// LINT_TAG 6828EEF1576CCCCD2C8F3013C2034CCAAB51A53188D89DFBF87C29BF93CC7617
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
