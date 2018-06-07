/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class WorkOrderResponseDTO extends BaseDTO {

    private GWorkOrders workOrder;

    public WorkOrderResponseDTO () {
    }

    public GWorkOrders getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( GWorkOrders workOrder ) {
        this.workOrder = workOrder;
    }

}
