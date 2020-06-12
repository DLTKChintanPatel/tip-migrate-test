// LINT_TAG 8D6F6B58DC6F041C70A0082263467EE36B8C8FC01CFD51E344876A66124CD731
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import org.apache.commons.lang3.StringUtils;

public class WorkOrderRequestDTO extends BaseDTO {
    private String workOrder;
    private String businessUnit;

    public String getWorkOrder() {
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

    public boolean validate() throws Exception {
        StringBuffer message = new StringBuffer(500);
        if (StringUtils.isEmpty(workOrder)) {
            message.append("Expects a value for the following :").append("\nReceived the values :").append(
                    "\nWork Order : ").append(workOrder);
        }
        if (StringUtils.isEmpty(businessUnit)) {
            if (message.length() > 0) {
                message.append("\n");
            }
            message.append("Expects a value for the following :").append("\nReceived the values :").append(
                    "\nBusiness Unit : ").append(businessUnit);
        }
        if (message.length() > 0) {
            throw new IllegalArgumentException(message.toString());
        }
        return true;
    }

    @Override
    public String toString() {
        return "WorkOrderRequestDTO{" + "workOrder=" + workOrder + ", businessUnit=" + businessUnit + '}';
    }
    
    
}
