/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class GetTotalNcQtyForLinkedNCRequestDTO {
    private String businessUnit;
    private Long modLinkSN;
    private String modLinkFrom;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getModLinkSN() {
        return modLinkSN;
    }

    public void setModLinkSN(Long modLinkSN) {
        this.modLinkSN = modLinkSN;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getModLinkFrom()== null || this.getModLinkFrom() == null) {
            String message = "GetTotalNcQtyForLinkedNCRequestDTO expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nmodLinkSN: " + getModLinkSN() + ":\nmodLinkFrom " + getModLinkFrom();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
