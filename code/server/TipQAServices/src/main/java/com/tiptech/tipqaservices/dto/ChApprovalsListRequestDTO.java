// LINT_TAG 2A473A4D57653E72535D6400B1DAD242AF3346AB936600E9925398917E0C2090
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ChApprovalsListRequestDTO {
    
    private long chsn;
    private String businessUnit;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getChsn() == 0) {
            String message = "CH Approvals List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+
                    "\nCHSN : " + getChsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
