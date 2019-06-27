// LINT_TAG A60D1D0ABB8E98CEDC531089DF22027E14AEBEAFA69F765E0D3B9D8F0EA3469C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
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
        if ( StringUtils.isEmpty(workOrder) ) {
            StringBuffer message;
            message = new StringBuffer(500)
                    .append("Expects a value for the following :")
                    .append("\nReceived the values :")
                    .append("\nWork Order : ").append(workOrder);
            throw new IllegalArgumentException(message.toString());

        }
        return true;
    }

    @Override
    public String toString() {
        return "WorkOrderRequestDTO{" + "workOrder=" + workOrder + ", businessUnit=" + businessUnit + '}';
    }
    
    
}
