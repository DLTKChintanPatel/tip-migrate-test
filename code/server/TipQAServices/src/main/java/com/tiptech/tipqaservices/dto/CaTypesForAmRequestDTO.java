// LINT_TAG 24487C77648AFD6628449ADEEC2458CDB17327B163C6B1F356E0C01DE2DE9CF8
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
public class CaTypesForAmRequestDTO {
    private String amType;
    private long amTypeRev;

    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }

    public long getAmTypeRev() {
        return amTypeRev;
    }

    public void setAmTypeRev(long amTypeRev) {
        this.amTypeRev = amTypeRev;
    }
 
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getAmType() == null) {
            String message = "CA Types for AM request expects a value for the following : \nReceived the values :\nAM Type : " + getAmType();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CaTypesForAmRequestDTO{" + "amType=" + amType + ", amTypeRev=" + amTypeRev + '}';
    }
    
    
    
}
