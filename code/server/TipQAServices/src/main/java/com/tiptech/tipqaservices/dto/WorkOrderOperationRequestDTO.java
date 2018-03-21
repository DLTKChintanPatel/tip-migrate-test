/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author mob
 */
public class WorkOrderOperationRequestDTO extends BaseRequestDTO {
    
    private String workOrder;
    private long routeRev;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }
    
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getWorkOrder() == null) {
            String message = "Work Order Operation request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nWork Order : " + getWorkOrder();
            throw new IllegalArgumentException(message);            
        }
        result = true;

        return result;
    }
}
