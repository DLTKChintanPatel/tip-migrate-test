// LINT_TAG ABAE4AD314E46BC9964661DA7093B84101573C6A9E882F049E9C74A6AF4B8790
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author selva
 */
public class RskTypeRequestDTO extends BaseRequestDTO {

    private String type;
    private String useRisk;

    public String getUseRisk() {
        return useRisk;
    }

    public void setUseRisk(String useRisk) {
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
        return "RskTypeRequestDTO{" + "type=" + type + '}';
    }
    
    
}
