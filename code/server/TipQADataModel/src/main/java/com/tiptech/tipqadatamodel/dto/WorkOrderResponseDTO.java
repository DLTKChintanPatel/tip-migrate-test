// LINT_TAG 54B9DD10B5EA470B6F35C53506B3753D99F07320E60349571715ECC89C8C735D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;

import java.util.List;

/**
 *
 * @author Paul
 */
public class WorkOrderResponseDTO extends BaseDTO {

    private GWorkOrders workOrder;
    private GWorkOrderType workOrderType;
    private List<GWorkOrders> updatedWorkOrderList;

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

    public List<GWorkOrders> getUpdatedWorkOrderList() {
        return updatedWorkOrderList;
    }

    public void setUpdatedWorkOrderList(List<GWorkOrders> updatedWorkOrderList) {
        this.updatedWorkOrderList = updatedWorkOrderList;
    }

    @Override
    public String toString() {
        return "WorkOrderResponseDTO{" + "workOrder=" + workOrder + ", workOrderType=" + workOrderType + '}';
    }

}
