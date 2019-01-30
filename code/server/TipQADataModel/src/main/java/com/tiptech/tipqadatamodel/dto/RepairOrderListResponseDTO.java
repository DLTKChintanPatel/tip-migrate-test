// LINT_TAG DBA6FA9A8CA743F6C28E649505DA1E0E47B0FBC638B3A943B3F6F0B76AA86425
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
