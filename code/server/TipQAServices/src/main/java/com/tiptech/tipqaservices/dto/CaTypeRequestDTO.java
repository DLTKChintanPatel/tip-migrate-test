// LINT_TAG 5069CC523115F518BF58BECDD1C231611F9FFA50C6FB310A37F9799EE70CEC02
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
public class CaTypeRequestDTO extends BaseRequestDTO {

    private String type;
    private boolean useRisk;

    public boolean isUseRisk() {
        return useRisk;
    }

    public void setUseRisk(boolean useRisk) {
        this.useRisk = useRisk;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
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
        return "CaTypeRequestDTO{" + "type=" + type + '}';
    }
    
    
}
