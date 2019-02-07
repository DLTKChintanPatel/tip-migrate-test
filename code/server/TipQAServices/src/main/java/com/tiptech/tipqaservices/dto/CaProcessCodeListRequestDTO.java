// LINT_TAG 8A0B8F80D185B135FC313F97F08D5FD442008ADD7421D01DE17B8A7D010AF572
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author lgh
 */
public class CaProcessCodeListRequestDTO extends BaseRequestDTO {

    private String caType;
    private String useCaToProcess;

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getUseCaToProcess() {
        return useCaToProcess;
    }

    public void setUseCaToProcess(String useCaToProcess) {
        this.useCaToProcess = useCaToProcess;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CaProcessCodeListRequestDTO{" + "caType=" + caType + ", useCaToProcess=" + useCaToProcess + '}';
    }
    
    
}
