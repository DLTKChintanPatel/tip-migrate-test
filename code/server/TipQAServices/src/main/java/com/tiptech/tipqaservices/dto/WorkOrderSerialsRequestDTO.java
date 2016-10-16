/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class WorkOrderSerialsRequestDTO extends BaseDTO{
    private String workOrder;
    private String businessUnit;

    public String getWoOrder() {
        return workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
