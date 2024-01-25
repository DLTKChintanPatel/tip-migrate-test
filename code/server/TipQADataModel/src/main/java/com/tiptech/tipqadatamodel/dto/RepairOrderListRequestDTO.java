// LINT_TAG FA5D8704DD8AFB3930BD83F11BA5ABD4F97F215EE57C4264DF736A6CE0C962AF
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
