// LINT_TAG 439D12F3506D0B3147949DB193163C1E9AB3F23BEBAB070EDFC5A1A10E31C7DA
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
