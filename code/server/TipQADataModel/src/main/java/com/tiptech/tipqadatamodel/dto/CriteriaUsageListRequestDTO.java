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
public class CriteriaUsageListRequestDTO extends BaseRequestDTO{
    private long critSn;
    private String critCode;

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    
    
    
    @Override
     public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCritCode() == null || this.getCritSn() == 0) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() +"\nCrit Code: "+getCritCode()+"\nCrit Code: " +getCritSn();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }
}
