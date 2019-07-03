// LINT_TAG C9528202F66F624425CC4E64758100C4CD28D091EF44878E885A7FE84FC58C18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;

/**
 *
 * @author mob
 */
public class AssetUsageIpSnRequestDTO extends WorkOrderOperationRequestDTO {
    
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    private String inspStatus;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getWorkOrder() == null || this.getOperationCode() == null || this.getStepOrder() == null || this.getSubStepOrder() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nStock : " + getWorkOrder()
                    + ":\nStock : " + getOperationCode()
                    + ":\nStock : " + getStepOrder()
                    + ":\nStock : " + getSubStepOrder();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
