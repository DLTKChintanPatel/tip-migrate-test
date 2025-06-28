// LINT_TAG 34B1AF4E48EA08B7E0042B93413B7ED16CCB5C6F2C2D4542D212D916023504FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import java.util.List;

/**
 *
 * @author rs
 */
public class WorkOrderRepairNumListResponseDTO extends BaseDTO{
    private List<GWorkOrders> workOrderList;

    public List<GWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<GWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }
}
