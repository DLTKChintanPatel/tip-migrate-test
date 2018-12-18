// LINT_TAG F9F6076D953396F0E12E6A8F0EAA758D8FFB6077AC34CE6143C8DD4784F52A6E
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
