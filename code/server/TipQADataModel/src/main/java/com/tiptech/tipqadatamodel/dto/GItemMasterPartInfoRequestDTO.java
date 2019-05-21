// LINT_TAG 765E445DA3A8BF786AABE230FFF39FBC3F80134A3EEA5914C0D10B32304C3E70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class GItemMasterPartInfoRequestDTO {
    @JsonProperty(value="partNumber")
    private String partNumber;
    private String businessUnit;
    private String masterBusinessUnit;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getPartNumber() == null || this.getMasterBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nMaster Business Unit : " + getMasterBusinessUnit()
                    + ":\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
        
}
