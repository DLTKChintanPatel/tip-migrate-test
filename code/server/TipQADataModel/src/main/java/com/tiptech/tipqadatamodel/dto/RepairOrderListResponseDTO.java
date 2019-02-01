// LINT_TAG CE3D36715E1CF4567404DD8072E45715FFD96A362329538FC0C3764416876A38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import java.util.List;

/**
 *
 * @author rs
 */
public class RepairOrderListResponseDTO extends BaseDTO{
    private List<GRepairOrders> repairOrderList;

    public List<GRepairOrders> getRepairOrderList() {
        return repairOrderList;
    }

    public void setRepairOrderList(List<GRepairOrders> repairOrderList) {
        this.repairOrderList = repairOrderList;
    }
}
