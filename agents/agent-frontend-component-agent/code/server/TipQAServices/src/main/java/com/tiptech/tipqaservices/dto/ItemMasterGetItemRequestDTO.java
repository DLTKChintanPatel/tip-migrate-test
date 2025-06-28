/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

public class ItemMasterGetItemRequestDTO {
    
    private String partNum;
    private String businessUnit;
    private String masterBusinessUnit;

    public String getPartNum() {
        return partNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
        
}
