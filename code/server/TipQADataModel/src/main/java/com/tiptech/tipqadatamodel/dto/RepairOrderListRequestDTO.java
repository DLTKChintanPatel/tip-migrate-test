// LINT_TAG 5BD7196C7231287EB1B950C72E8F6B4D89D7ECABFFAEDE2A094D0C26F8ACCB1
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
public class RepairOrderListRequestDTO extends BaseRequestDTO {
    private GRepairOrders repairOrder = new GRepairOrders();

    public GRepairOrders getRepairOrder() {
        return repairOrder;
    }

    public void setRepairOrder(GRepairOrders repairOrder) {
        this.repairOrder = repairOrder;
    }

}
