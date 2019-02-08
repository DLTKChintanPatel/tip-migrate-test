// LINT_TAG 2A54F8D20488CE0E69B0ABAF6FC628590C71AAF65C1767363095F14A16A194F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class WorkOrderResponseDTO extends BaseDTO {

    private GWorkOrders workOrder;
    private GWorkOrderType workOrderType;

    public WorkOrderResponseDTO () {
    }

    public GWorkOrders getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( GWorkOrders workOrder ) {
        this.workOrder = workOrder;
    }

    public GWorkOrderType getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(GWorkOrderType workOrderType) {
        this.workOrderType = workOrderType;
    }

    @Override
    public String toString() {
        return "WorkOrderResponseDTO{" + "workOrder=" + workOrder + ", workOrderType=" + workOrderType + '}';
    }

}
