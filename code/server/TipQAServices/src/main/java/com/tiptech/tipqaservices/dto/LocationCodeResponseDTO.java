/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


/**
 *
 * @author mob
 */
public class LocationCodeResponseDTO {

    private String locateCode;
    private String locateCodeDesc;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getLocateCodeDesc() {
        return locateCodeDesc;
    }

    public void setLocateCodeDesc(String locateCodeDesc) {
        this.locateCodeDesc = locateCodeDesc;
    }

    @Override
    public String toString() {
        return "LocationCodeResponseDTO{" + "locateCode=" + locateCode + ", locateCodeDesc=" + locateCodeDesc + '}';
    }
    
}
