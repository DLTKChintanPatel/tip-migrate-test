// LINT_TAG 7B5ED8143651D5363F383C75411D063FB6979C87C2BFFAE3B106D7ABB6757B31
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtProgramToLoginRequestDTO extends BaseRequestDTO  {
    private String programCode;
     private String loginid;
     private String businessUnit;
     private String origBusinessUnit;
     private long gtProgramToLoginPk;
     private boolean isNew;

    

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getGtProgramToLoginPk() {
        return gtProgramToLoginPk;
    }

    public void setGtProgramToLoginPk(long gtProgramToLoginPk) {
        this.gtProgramToLoginPk = gtProgramToLoginPk;
    }
    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
     
}
