// LINT_TAG 626D13B796B76011D48F079F25BCE5A132DE93DFE634E4F256C7084F4E275F74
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
public class TmPersonnelMasterAuditRequestDTO {
    private long pisn;
    private String businessUnit;
    private boolean isFromTmPmBumScreen;

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsFromTmPmBumScreen() {
        return isFromTmPmBumScreen;
    }

    public void setIsFromTmPmBumScreen(boolean isFromTmPmBumScreen) {
        this.isFromTmPmBumScreen = isFromTmPmBumScreen;
    }
    
    
}
