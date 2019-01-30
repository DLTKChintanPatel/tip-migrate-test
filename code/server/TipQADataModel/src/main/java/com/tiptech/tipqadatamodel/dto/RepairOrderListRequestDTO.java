// LINT_TAG 7189DF598BB3EF791DB92A6783A4201AD498E856816531D594F0B8205ABC6EFE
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
