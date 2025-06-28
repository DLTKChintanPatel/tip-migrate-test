// LINT_TAG 36F2D957AA850F0522716391E90878E70B8E9B079595D8E95B0D9EF57D9DF404
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultTextDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderManufacturingDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveWorkOrderResponseDTO extends BaseDTO{
    private GWorkOrders workOrder;
    private List<WorkOrderQueryResult> workOrderQueryResult;
    private String routeCodeSn;
    private List<WoOpStepResultTextDTO> woOperationStepsList;
    private WorkOrderManufacturingDTO workOrderManufacturingPlan;

    public WorkOrderManufacturingDTO getWorkOrderManufacturingPlan() {
        return workOrderManufacturingPlan;
    }

    public void setWorkOrderManufacturingPlan(WorkOrderManufacturingDTO workOrderManufacturingPlan) {
        this.workOrderManufacturingPlan = workOrderManufacturingPlan;
    }

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public List<WorkOrderQueryResult> getWorkOrderQueryResult() {
        return workOrderQueryResult;
    }

    public void setWorkOrderQueryResult(List<WorkOrderQueryResult> workOrderQueryResult) {
        this.workOrderQueryResult = workOrderQueryResult;
    }

    public String getRouteCodeSn() {
        return routeCodeSn;
    }

    public void setRouteCodeSn(String routeCodeSn) {
        this.routeCodeSn = routeCodeSn;
    }

//    public List<WoOpStepResultDTO> getWoOperationStepsList() {
//        return woOperationStepsList;
//    }
//
//    public void setWoOperationStepsList(List<WoOpStepResultDTO> woOperationStepsList) {
//        this.woOperationStepsList = woOperationStepsList;
//    }

    public List<WoOpStepResultTextDTO> getWoOperationStepsList() {
        return woOperationStepsList;
    }

    public void setWoOperationStepsList(List<WoOpStepResultTextDTO> woOperationStepsList) {
        this.woOperationStepsList = woOperationStepsList;
    }
    
}
