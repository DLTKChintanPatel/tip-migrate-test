/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class WoOpStepRelRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private Long routeRev;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(Long routeRev) {
        this.routeRev = routeRev;
    }
    
}
