/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SFEOperationNotesRequestDTO extends BaseRequestDTO{
    
    public Long stepSn;

    public Long getStepSn() {
        return stepSn;
    }

    public void setStepSn(Long stepSn) {
        this.stepSn = stepSn;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getStepSn() == null && this.getBusinessUnit() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
