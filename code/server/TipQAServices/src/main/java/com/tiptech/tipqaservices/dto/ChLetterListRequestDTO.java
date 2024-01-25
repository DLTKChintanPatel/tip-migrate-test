// LINT_TAG 639603535482F5C2076E464EF396D81F946C745E241F25B5C96A796A3E1B9CBB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ChLetterListRequestDTO {
    
    private long chsn;
    private String businessUnit;
    private String status;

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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getBusinessUnit() == null) {
            String message = "Ch Letter List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+
                    "\nCHSN : " + getChsn();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
