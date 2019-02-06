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
public class WoSerialNumbersRequestDTO extends BaseRequestDTO{
    
    private String workOrder;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    @Override
    public String toString() {
        return "WoSerialNumbersRequestDTO{" + "workOrder=" + workOrder + '}';
    }
    
    
    
}
