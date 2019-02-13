// LINT_TAG 7966476D4767673DB320EFD6E7F906732C7C0A9B5DFDFE5BD2E0D775F9D275BB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionRecordRequestDTO  extends BaseDTO{
   
     private long risn;
     private String businessUnit;
     
    public ReceivingInspectionRecordRequestDTO() {
    }
   
    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    

}
