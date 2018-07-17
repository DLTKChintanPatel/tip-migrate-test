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
 * @author Anand
 */
public class SaveWorkOrderResponseDTO extends BaseDTO{
    private GWorkOrders workOrder;

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }
     
}
