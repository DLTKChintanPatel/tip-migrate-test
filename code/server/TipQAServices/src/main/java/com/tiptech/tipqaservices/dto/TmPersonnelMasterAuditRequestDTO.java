// LINT_TAG 843FCA716CBEB1A5A8DE1E8963B34C085F1B225651B926DCF2F83845CF78C225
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
