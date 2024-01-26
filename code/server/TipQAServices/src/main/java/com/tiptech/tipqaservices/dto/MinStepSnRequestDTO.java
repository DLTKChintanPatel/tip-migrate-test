// LINT_TAG 805D70A1EC32A07CB7D6A1AAC9B2015935F479A8C16CCF17FF442A0827722026
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class MinStepSnRequestDTO {
    
    public long stepSn;
    public String businessUnit;

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (this.getStepSn() == 0 || this.getBusinessUnit() == null) {
            String message = "Query request expects a value for the following : \nReceived the values : "
                    +"\nstepSn : "+getStepSn()
                    +"\nbusinessUnit : "+getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
