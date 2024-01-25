// LINT_TAG FB22B6E933C5EFFBAFAEE4805A5A3BAB6ABDCA3E193798F6AC700F3D4C45DA67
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
